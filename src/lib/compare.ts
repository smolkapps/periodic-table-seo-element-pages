/**
 * Element-comparison logic — pure, deterministic, and locale-aware.
 *
 * Defaults to `EN_PACK` so unit tests and the default client bundle stay
 * lightweight without bundling all 23 locale packs into browser JS.
 */

import {
  ELEMENTS,
  type Element,
  getElementBySlug,
} from "./elements";
import {
  categoryLabelFor,
  formatMass,
  highlightFor,
} from "./article";
import { densityForZ, formatDensityValue } from "../data/density";
import { toSuperscriptConfig } from "../i18n/bidi";
import { EN_PACK } from "../i18n/packs/en";
import type { LocalePack } from "../i18n/types";

/** How many elements can be compared at once (min 2 for a meaningful diff). */
export const MIN_COMPARE = 2;
export const MAX_COMPARE = 3;

/** The trio shown when the page is opened with no explicit selection. */
export const DEFAULT_COMPARE_SLUGS: readonly string[] = [
  "iron",
  "gold",
  "oxygen",
];

/** One property row of the comparison table. */
export interface ComparisonRow {
  label: string;
  values: string[];
  maxIndex: number | null;
}

export interface Comparison {
  elements: Element[];
  rows: ComparisonRow[];
}

/** Compact JSON payload serialized onto localized /<locale>/compare/ pages. */
export interface ClientCompareLocaleData {
  code: string;
  elementBasePath: string;
  hintTwoDifferent: string;
  hintAtLeastTwo: string;
  fBlockLabel: string;
  notEstablished: string;
  antiquity: string;
  names: Record<string, string>;
  categories: Record<string, string>;
  phases: Record<string, string>;
  predictedPhases?: Record<string, string>;
  highlights: Record<string, string>;
  factLabels: {
    atomicNumber: string;
    symbol: string;
    atomicMass: string;
    category: string;
    group: string;
    period: string;
    phaseAtStp: string;
    densityAtStp: string;
    electronConfiguration: string;
    discovered: string;
    notability: string;
  };
}

type Numeric = ((el: Element) => number) | null;

interface RowSpec {
  label: string;
  value: (el: Element) => string;
  numeric: Numeric;
}

const NO_TRAILING_PERIOD_CODES = new Set(["th"]);
const CJK_FULL_STOP_CODES = new Set(["ja", "zh-Hans", "zh-Hant"]);
const DANDA_CODES = new Set(["hi"]);
const MYANMAR_STOP_CODES = new Set(["my"]);

function sentenceCaseForLocale(s: string, code: string): string {
  if (!s) return s;
  const first = s[0]!;
  const cased =
    first.toLocaleLowerCase(code) !== first.toLocaleUpperCase(code)
      ? first.toLocaleUpperCase(code) + s.slice(1)
      : s;
  if (/[.。।။]$/.test(cased) || NO_TRAILING_PERIOD_CODES.has(code)) {
    return cased;
  }
  if (CJK_FULL_STOP_CODES.has(code)) return `${cased}。`;
  if (DANDA_CODES.has(code)) return `${cased}।`;
  if (MYANMAR_STOP_CODES.has(code)) return `${cased}။`;
  return `${cased}.`;
}

function argMax(nums: number[]): number | null {
  if (nums.length === 0) return null;
  let best = 0;
  let ties = 0;
  for (let i = 1; i < nums.length; i++) {
    if (nums[i]! > nums[best]!) {
      best = i;
      ties = 0;
    } else if (nums[i]! === nums[best]!) {
      ties++;
    }
  }
  return ties > 0 ? null : best;
}

function rowSpecsFor(pack: LocalePack | ClientCompareLocaleData): RowSpec[] {
  const isPack = "article" in pack;
  const fl = isPack ? pack.article.factLabels : pack.factLabels;
  const code = pack.code;
  const fBlock = isPack
    ? code === "en"
      ? "f-block"
      : pack.ui.elementFBlockLabel
    : pack.fBlockLabel;
  const notEst = isPack ? pack.article.notEstablished : pack.notEstablished;
  const antiq = isPack ? pack.article.antiquity : pack.antiquity;

  return [
    {
      label: fl.atomicNumber,
      value: (e) => String(e.number),
      numeric: (e) => e.number,
    },
    { label: fl.symbol, value: (e) => e.symbol, numeric: null },
    {
      label: fl.atomicMass,
      value: (e) => formatMass(e),
      numeric: (e) => e.atomicMass,
    },
    {
      label: fl.category,
      value: (e) =>
        isPack
          ? categoryLabelFor(e.category, pack)
          : (pack.categories[e.category] ?? e.category),
      numeric: null,
    },
    {
      label: fl.group,
      value: (e) => (e.group !== null ? String(e.group) : fBlock),
      numeric: null,
    },
    { label: fl.period, value: (e) => String(e.period), numeric: null },
    {
      label: fl.phaseAtStp,
      value: (e) => {
        const base = pack.phases[e.phase] ?? e.phase;
        if (e.number >= 104) {
          return isPack
            ? pack.article.predictedPhaseLabel(base)
            : (pack.predictedPhases?.[e.phase] ?? base);
        }
        return base;
      },
      numeric: null,
    },
    {
      label: fl.densityAtStp,
      value: (e) => formatDensityValue(e.number) ?? notEst,
      numeric: (e) => densityForZ(e.number) ?? -Infinity,
    },
    {
      label: fl.electronConfiguration,
      value: (e) =>
        code === "en" ? e.electronConfig : toSuperscriptConfig(e.electronConfig),
      numeric: null,
    },
    {
      label: fl.discovered,
      value: (e) => {
        if (e.discoveredYear === null) return antiq;
        if (code === "zh-Hans" || code === "zh-Hant") {
          return `${e.discoveredYear} 年`;
        }
        if (code === "ja") return `${e.discoveredYear}年`;
        if (code === "ko") return `${e.discoveredYear}년`;
        return String(e.discoveredYear);
      },
      numeric: (e) => e.discoveredYear ?? -Infinity,
    },
    {
      label: fl.notability,
      value: (e) =>
        sentenceCaseForLocale(
          isPack
            ? highlightFor(e, pack)
            : (pack.highlights[e.symbol] ?? e.name),
          code,
        ),
      numeric: null,
    },
  ];
}

export function buildComparison(
  elements: Element[],
  pack: LocalePack | ClientCompareLocaleData = EN_PACK,
): Comparison {
  const specs = rowSpecsFor(pack);
  const rows: ComparisonRow[] = specs.map((spec) => {
    const values = elements.map(spec.value);
    const maxIndex =
      spec.numeric && elements.length > 1
        ? argMax(elements.map(spec.numeric))
        : null;
    return { label: spec.label, values, maxIndex };
  });
  return { elements, rows };
}

export function toClientCompareLocaleData(
  pack: LocalePack,
  elementBasePath: string,
): ClientCompareLocaleData {
  const fl = pack.article.factLabels;
  return {
    code: pack.code,
    elementBasePath,
    hintTwoDifferent: pack.ui.compareHintTwoDifferent,
    hintAtLeastTwo: pack.ui.compareHintAtLeastTwo,
    fBlockLabel: pack.code === "en" ? "f-block" : pack.ui.elementFBlockLabel,
    notEstablished: pack.article.notEstablished,
    antiquity: pack.article.antiquity,
    names: { ...pack.names },
    categories: { ...pack.categories },
    phases: { ...pack.phases },
    predictedPhases: {
      solid: pack.article.predictedPhaseLabel(pack.phases.solid),
      liquid: pack.article.predictedPhaseLabel(pack.phases.liquid),
      gas: pack.article.predictedPhaseLabel(pack.phases.gas),
    },
    highlights: { ...pack.highlights },
    factLabels: {
      atomicNumber: fl.atomicNumber,
      symbol: fl.symbol,
      atomicMass: fl.atomicMass,
      category: fl.category,
      group: fl.group,
      period: fl.period,
      phaseAtStp: fl.phaseAtStp,
      densityAtStp: fl.densityAtStp,
      electronConfiguration: fl.electronConfiguration,
      discovered: fl.discovered,
      notability: fl.notability,
    },
  };
}

export function resolveComparisonSlugs(slugs: string[]): Element[] {
  const seen = new Set<string>();
  const out: Element[] = [];
  for (const raw of slugs) {
    const el = getElementBySlug(raw.trim());
    if (!el || seen.has(el.slug)) continue;
    seen.add(el.slug);
    out.push(el);
    if (out.length >= MAX_COMPARE) break;
  }
  if (out.length === 0) {
    return DEFAULT_COMPARE_SLUGS.map((s) => getElementBySlug(s)!).filter(
      Boolean,
    );
  }
  return out;
}

export const COMPARE_OPTIONS: readonly Element[] = ELEMENTS;
