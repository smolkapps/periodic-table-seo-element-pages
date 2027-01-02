/**
 * Deterministic per-element article generation across all 23 active locales.
 *
 * Defaults to `EN_PACK` so existing unit tests and single-locale callers work
 * with zero extra bundle weight; Astro pages pass the active `LocalePack`.
 */

import {
  type Element,
  categoryLabel,
  getElementByNumber,
} from "./elements";
import {
  ATOMIC_RADIUS_BY_Z,
  ELECTRONEGATIVITY_BY_Z,
  IONIZATION_ENERGY_BY_Z,
  parseShellsAndSubshells,
} from "../../companion/src/data/elementsData.js";
import { formatDensityValue } from "../data/density";
import { bidiLtrText, toSuperscriptConfig } from "../i18n/bidi";
import { EN_PACK } from "../i18n/packs/en";
import type { LocalePack } from "../i18n/types";

/** Stable elements whose standard weight comes from one naturally occurring nuclide. */
const MONONUCLIDIC_STABLE = new Set([
  4, 9, 11, 13, 15, 21, 25, 27, 33, 39, 41, 45, 53, 55, 59, 65, 67, 69, 79,
]);

export interface TrendFacts {
  electronegativity: number | null;
  ionizationEnergy: number | null;
  covalentRadius: number | null;
  density: string | null;
}

function recordedTrend(
  table: Readonly<Record<number, number>>,
  z: number,
): number | null {
  return Object.prototype.hasOwnProperty.call(table, z) ? table[z]! : null;
}

/** Pauling electronegativity, NIST first ionization energy, covalent radius, and STP density. */
export function trendFacts(element: Element): TrendFacts {
  return {
    electronegativity: recordedTrend(ELECTRONEGATIVITY_BY_Z, element.number),
    ionizationEnergy: recordedTrend(IONIZATION_ENERGY_BY_Z, element.number),
    covalentRadius: recordedTrend(ATOMIC_RADIUS_BY_Z, element.number),
    density: formatDensityValue(element.number),
  };
}

/** Format the atomic mass, bracketing it when there is no CIAAW standard weight. */
export function formatMass(element: Element): string {
  return element.synthetic
    ? `[${Math.round(element.atomicMass)}]`
    : String(element.atomicMass);
}

/** Localized element name from a pack (falling back to canonical English). */
export function elementNameFor(
  element: Element,
  pack: LocalePack = EN_PACK,
): string {
  return pack.names[element.symbol] ?? element.name;
}

/** Localized category label from a pack. */
export function categoryLabelFor(
  category: Element["category"],
  pack: LocalePack = EN_PACK,
): string {
  return pack.categories[category] ?? categoryLabel(category);
}

/** Descriptive document title, without the site name (the layout appends it). */
export function elementPageTitle(
  element: Element,
  pack: LocalePack = EN_PACK,
): string {
  return pack.article.pageTitle(elementNameFor(element, pack), element.symbol);
}

/** Search snippet. A finished sentence, kept within ~160 Unicode code points. */
export function metaDescriptionFor(
  element: Element,
  pack: LocalePack = EN_PACK,
): string {
  const trends = trendFacts(element);
  const cfg =
    pack.code === "en"
      ? element.electronConfig
      : toSuperscriptConfig(element.electronConfig);
  return pack.article.metaDescription({
    name: elementNameFor(element, pack),
    symbol: element.symbol,
    electronConfig: cfg,
    electronegativity: trends.electronegativity,
    ionizationEnergy:
      trends.ionizationEnergy !== null
        ? `${trends.ionizationEnergy} kJ/mol`
        : null,
  });
}

/** Human phrase for discovery (English helper retained for unit-test compatibility). */
export function discoveryPhrase(element: Element): string {
  if (element.discoveredBy === "Ancient" || element.discoveredYear === null) {
    return "has been known since antiquity";
  }
  return `was discovered in ${element.discoveredYear} by ${element.discoveredBy}`;
}

export interface ArticleSection {
  heading: string;
  body: string;
}

export interface Citation {
  source: string;
  title: string;
  url: string;
}

export interface Article {
  summary: string;
  metaDescription: string;
  sections: ArticleSection[];
  facts: { label: string; value: string }[];
  citations: Citation[];
  sourceNote: string;
}

export const SOURCE_NOTE = EN_PACK.article.sourceNote;

/** The highlight clause for an element (curated, or a safe generic fallback). */
export function highlightFor(
  element: Element,
  pack: LocalePack = EN_PACK,
): string {
  return (
    pack.highlights[element.symbol] ??
    EN_PACK.highlights[element.symbol] ??
    `a ${categoryLabel(element.category).toLowerCase()} with atomic number ${element.number}`
  );
}

/**
 * Build the full article for an element in the target locale pack.
 */
export function buildArticle(
  element: Element,
  pack: LocalePack = EN_PACK,
): Article {
  const b = (token: string) => bidiLtrText(token, pack.code);
  const name = elementNameFor(element, pack);
  const mass = formatMass(element);
  const cat = categoryLabelFor(element.category, pack);
  const highlight = highlightFor(element, pack);
  const trends = trendFacts(element);
  const outer = parseShellsAndSubshells(
    element.electronConfig,
  ).outerShellElectrons;
  const superCfg = toSuperscriptConfig(element.electronConfig);
  const displayCfg = pack.code === "en" ? element.electronConfig : superCfg;

  const prevEl = getElementByNumber(element.number - 1);
  const nextEl = getElementByNumber(element.number + 1);
  const phaseLabel = pack.phases[element.phase];
  const isPredictedPhase = element.number >= 104;

  const summary = pack.article.summary(name, highlight);
  const place = pack.article.placeBody({
    name,
    symbol: element.symbol,
    number: element.number,
    category: cat,
    categoryLower: cat.toLocaleLowerCase(pack.code),
    group: element.group,
    period: element.period,
    phase: element.phase,
    phaseLabel,
    isPredictedPhase,
    prev: prevEl
      ? { name: elementNameFor(prevEl, pack), symbol: prevEl.symbol }
      : null,
    next: nextEl
      ? { name: elementNameFor(nextEl, pack), symbol: nextEl.symbol }
      : null,
  });

  const aufbauNote = pack.aufbauNotes[element.symbol] ?? null;
  const ieStr =
    trends.ionizationEnergy !== null
      ? b(`${trends.ionizationEnergy} kJ/mol`)
      : null;
  const radStr =
    trends.covalentRadius !== null ? b(`${trends.covalentRadius} pm`) : null;
  const denStr = trends.density !== null ? b(trends.density) : null;

  const structure = pack.article.structureBody({
    name,
    symbol: element.symbol,
    number: element.number,
    electronConfig: b(displayCfg),
    superscriptConfig: b(superCfg),
    outerElectrons: outer,
    aufbauNote,
    electronegativity: trends.electronegativity,
    ionizationEnergy: ieStr,
    covalentRadius: radStr,
    density: denStr,
  });

  const discovery = pack.article
    .discoveryBody({
      name,
      symbol: element.symbol,
      number: element.number,
      mass: b(mass),
      synthetic: element.synthetic,
      mononuclidic: MONONUCLIDIC_STABLE.has(element.number),
      massNumber: Math.round(element.atomicMass),
      discoveredYear: element.discoveredYear,
      discoveredBy: element.discoveredBy,
    })
    .replace(/et al\.(\u2069?)\./g, "et al.$1");

  const [h1, h2, h3] = pack.article.sectionHeadings;
  const sections: ArticleSection[] = [
    { heading: h1, body: place },
    { heading: h2, body: structure },
    { heading: h3, body: discovery },
  ];

  const fl = pack.article.factLabels;
  const fBlockLabel =
    pack.code === "en" ? "f-block" : pack.ui.elementFBlockLabel;

  const facts: { label: string; value: string }[] = [
    { label: fl.atomicNumber, value: String(element.number) },
    { label: fl.symbol, value: element.symbol },
    {
      label: fl.standardAtomicWeight,
      value: element.synthetic ? pack.article.syntheticWeightNote(mass) : mass,
    },
    { label: fl.category, value: cat },
    {
      label: fl.group,
      value: element.group !== null ? String(element.group) : fBlockLabel,
    },
    { label: fl.period, value: String(element.period) },
    { label: fl.electronConfiguration, value: displayCfg },
    {
      label: fl.highestOccupiedShell,
      value: pack.article.countElectrons(outer),
    },
    {
      label: fl.phaseAtStp,
      value: isPredictedPhase
        ? pack.article.predictedPhaseLabel(phaseLabel)
        : phaseLabel,
    },
    {
      label: fl.densityAtStp,
      value: trends.density ?? pack.article.notEstablished,
    },
    {
      label: fl.paulingElectronegativity,
      value:
        trends.electronegativity !== null
          ? String(trends.electronegativity)
          : pack.article.notEstablished,
    },
    {
      label: fl.firstIonizationEnergy,
      value:
        trends.ionizationEnergy !== null
          ? `${trends.ionizationEnergy} kJ/mol`
          : pack.article.notEstablished,
    },
    {
      label: fl.covalentRadius,
      value:
        trends.covalentRadius !== null
          ? `${trends.covalentRadius} pm`
          : pack.article.notEstablished,
    },
    {
      label: fl.discovered,
      value:
        element.discoveredYear !== null && element.discoveredBy !== "Ancient"
          ? pack.article.discoveredFactValue(
              element.discoveredYear,
              element.discoveredBy,
            )
          : pack.article.antiquity,
    },
  ];

  const citations: Citation[] = [
    {
      source: "PubChem (NCBI / NIH)",
      title: pack.article.citationTitles.pubchem(name),
      url: `https://pubchem.ncbi.nlm.nih.gov/element/${element.number}`,
    },
    {
      source: "Royal Society of Chemistry",
      title: pack.article.citationTitles.rsc(name, element.symbol),
      url: `https://periodic-table.rsc.org/element/${element.number}`,
    },
    {
      source: "NIST Physical Measurement Laboratory",
      title: pack.article.citationTitles.nist,
      url: "https://physics.nist.gov/PhysRefData/ASD/ionEnergy.html",
    },
    {
      source: "IUPAC CIAAW",
      title: pack.article.citationTitles.ciaaw,
      url: "https://ciaaw.org/atomic-weights.htm",
    },
  ];

  return {
    summary,
    metaDescription: metaDescriptionFor(element, pack),
    sections,
    facts,
    citations,
    sourceNote: pack.article.sourceNote,
  };
}
