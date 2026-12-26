import type { Category, Phase } from "../../data/elements";
import { bidiLtrText } from "../bidi";
import type { LocaleCode } from "../locales";
import type {
  DiscoveryParams,
  FactLabels,
  LocalePack,
  LocaleUiStrings,
  PlaceParams,
  StructureParams,
} from "../types";
import { ELEMENT_NAMES_EURO, EURO_SEARCH_ALIASES } from "../data/element-names-euro";
import { ELEMENT_NAMES_ASIAN, ASIAN_SEARCH_ALIASES } from "../data/element-names-asian";
import { getAufbauNotesForLocale } from "../data/aufbau-notes";
import { HIGHLIGHTS_WEST } from "../data/highlights-west";
import { HIGHLIGHTS_EAST_EURO } from "../data/highlights-east-euro";
import { HIGHLIGHTS_CJK } from "../data/highlights-cjk";
import { HIGHLIGHTS_RTL_INDIC } from "../data/highlights-rtl-indic";
import { HIGHLIGHTS_SEA } from "../data/highlights-sea";

const ALL_NAMES: Record<Exclude<LocaleCode, "en">, Readonly<Record<string, string>>> = {
  ...ELEMENT_NAMES_EURO,
  ...ELEMENT_NAMES_ASIAN,
};

const ALL_ALIASES: Partial<Record<string, Readonly<Record<string, string>>>> = {
  ...EURO_SEARCH_ALIASES,
  ...ASIAN_SEARCH_ALIASES,
};

const ALL_HIGHLIGHTS: Record<Exclude<LocaleCode, "en">, Readonly<Record<string, string>>> = {
  ...HIGHLIGHTS_WEST,
  ...HIGHLIGHTS_EAST_EURO,
  ...HIGHLIGHTS_CJK,
  ...HIGHLIGHTS_RTL_INDIC,
  ...HIGHLIGHTS_SEA,
};

export interface LocalePackInput {
  code: Exclude<LocaleCode, "en">;
  categories: Record<Category, string>;
  phases: Record<Phase, string>;
  ui: LocaleUiStrings;
  factLabels: FactLabels;
  notEstablished: string;
  antiquity: string;
  sectionHeadings: [string, string, string];
  pageTitle: (name: string, symbol: string) => string;
  metaFull: (p: {
    name: string;
    symbol: string;
    cfg: string;
    enPart: string | null;
    iePart: string | null;
  }) => string;
  metaShort: (name: string, symbol: string, cfg: string) => string;
  metaEnPart: (val: string) => string;
  metaIePart: (val: string) => string;
  summary: (name: string, highlight: string) => string;
  placeBody: (p: PlaceParams, b: (s: string) => string) => string;
  structureBody: (p: StructureParams, b: (s: string) => string) => string;
  discoveryBody: (p: DiscoveryParams, b: (s: string) => string) => string;
  syntheticWeightNote: (mass: string) => string;
  predictedPhaseLabel: (phaseLabel: string) => string;
  countElectrons: (n: number) => string;
  discoveredFactValue: (year: number | null, by: string | null) => string;
  citationTitles: {
    pubchem: (name: string) => string;
    rsc: (name: string, symbol: string) => string;
    nist: string;
    ciaaw: string;
  };
  sourceNote: string;
}

export function defineLocalePack(input: LocalePackInput): LocalePack {
  const noEm = (s: string) => s.replaceAll("\u2014", "\u2013");
  const mapNoEm = <T extends object>(obj: T): T =>
    Object.fromEntries(
      Object.entries(obj).map(([k, v]) => [k, typeof v === "string" ? noEm(v) : v]),
    ) as T;
  const names = mapNoEm(ALL_NAMES[input.code]);
  const highlights = mapNoEm(ALL_HIGHLIGHTS[input.code]);
  const aufbauNotes = mapNoEm(getAufbauNotesForLocale(input.code, names));
  const b = (token: string) => bidiLtrText(token, input.code);

  return {
    code: input.code,
    names,
    searchAliases: ALL_ALIASES[input.code],
    categories: mapNoEm(input.categories),
    phases: mapNoEm(input.phases),
    highlights,
    aufbauNotes,
    ui: mapNoEm(input.ui),
    article: {
      pageTitle: (name, symbol) => noEm(input.pageTitle(name, b(symbol))),
      metaDescription: ({
        name,
        symbol,
        electronConfig,
        electronegativity,
        ionizationEnergy,
      }) => {
        const sym = b(symbol);
        const cfg = b(electronConfig);
        const enPart =
          electronegativity !== null
            ? input.metaEnPart(b(String(electronegativity)))
            : null;
        const iePart =
          ionizationEnergy !== null
            ? input.metaIePart(b(ionizationEnergy))
            : null;
        const full = noEm(
          input.metaFull({ name, symbol: sym, cfg, enPart, iePart }),
        );
        // Measure Unicode code points ([...s].length), never UTF-8 bytes!
        if ([...full].length > 160) {
          return noEm(input.metaShort(name, sym, cfg));
        }
        return full;
      },
      summary: (name, hl) => noEm(input.summary(name, hl)),
      sectionHeadings: [
        noEm(input.sectionHeadings[0]),
        noEm(input.sectionHeadings[1]),
        noEm(input.sectionHeadings[2]),
      ],
      placeBody: (p) => noEm(input.placeBody(p, b)),
      structureBody: (p) => noEm(input.structureBody(p, b)),
      discoveryBody: (p) => noEm(input.discoveryBody(p, b)),
      factLabels: mapNoEm(input.factLabels),
      notEstablished: noEm(input.notEstablished),
      antiquity: noEm(input.antiquity),
      syntheticWeightNote: (mass) => noEm(input.syntheticWeightNote(b(mass))),
      predictedPhaseLabel: (phaseLabel) =>
        noEm(input.predictedPhaseLabel(phaseLabel)),
      countElectrons: (n) => noEm(input.countElectrons(n)),
      discoveredFactValue: (year, by) =>
        noEm(year !== null ? input.discoveredFactValue(year, by) : input.antiquity),
      citationTitles: {
        pubchem: (name) => noEm(input.citationTitles.pubchem(name)),
        rsc: (name, symbol) => noEm(input.citationTitles.rsc(name, b(symbol))),
        nist: noEm(input.citationTitles.nist),
        ciaaw: noEm(input.citationTitles.ciaaw),
      },
      sourceNote: noEm(input.sourceNote),
    },
  };
}
