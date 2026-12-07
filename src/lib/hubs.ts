export interface HubSource {
  title: string;
  url: string;
  accessed: string;
}

export interface TrendGuide {
  slug: "electronegativity" | "ionization-energy" | "covalent-radius";
  name: string;
  pageTitle: string;
  lead: string;
  definition: string;
  definitionCitations: number[];
  example: string;
  exampleCitations: number[];
  caution: string;
  compareSlugs: [string, string];
  worksheet: { slug: string; title: string };
  sources: HubSource[];
}

export const COORDINATE_HUB_SOURCES: readonly HubSource[] = [
  {
    title: "OpenStax Chemistry 2e: 2.5 The Periodic Table",
    url: "https://openstax.org/books/chemistry-2e/pages/2-5-the-periodic-table",
    accessed: "2026-12-07",
  },
  {
    title: "OpenStax Chemistry 2e: 6.4 Electronic Structure of Atoms",
    url: "https://openstax.org/books/chemistry-2e/pages/6-4-electronic-structure-of-atoms-electron-configurations",
    accessed: "2026-12-07",
  },
];

export const TREND_GUIDES: readonly TrendGuide[] = [
  {
    slug: "electronegativity",
    name: "Electronegativity",
    pageTitle: "Electronegativity: A Periodic Trend Guide",
    lead: "How strongly does a bonded atom attract the electrons it shares? Use a named scale and compare two atoms within that scale.",
    definition:
      "Electronegativity describes the attraction of a bonded atom for electrons. The Pauling scale expresses relative values; it is not an energy in kJ/mol.",
    definitionCitations: [1],
    example:
      "On the Pauling scale, oxygen has a higher value than sulfur. In an O-S bond the shared electrons are drawn more strongly toward oxygen. That comparison is about a bond, not about the energy needed to remove an electron from a free atom.",
    exampleCitations: [1, 3, 4],
    caution:
      "A blank entry is not a value of zero. If a pair lacks a value on your chosen scale, choose another comparison rather than filling the gap by guessing.",
    compareSlugs: ["oxygen", "sulfur"],
    worksheet: {
      slug: "u09-size-patterns-with-evidence",
      title: "Size patterns with evidence",
    },
    sources: [
      {
        title: "Royal Society of Chemistry: atomic data definitions",
        url: "https://periodic-table.rsc.org/Help/AtomicData",
        accessed: "2026-12-07",
      },
      {
        title: "OpenStax Chemistry 2e: 6.5 Periodic Variations in Element Properties",
        url: "https://openstax.org/books/chemistry-2e/pages/6-5-periodic-variations-in-element-properties",
        accessed: "2026-12-07",
      },
      {
        title: "Royal Society of Chemistry: Oxygen",
        url: "https://periodic-table.rsc.org/element/8/oxygen",
        accessed: "2026-12-07",
      },
      {
        title: "Royal Society of Chemistry: Sulfur",
        url: "https://periodic-table.rsc.org/element/16/sulfur",
        accessed: "2026-12-07",
      },
    ],
  },
  {
    slug: "ionization-energy",
    name: "First ionization energy",
    pageTitle: "First ionization energy: A Periodic Trend Guide",
    lead: "Separate a general pattern from its exceptions by asking which electron is removed from a gaseous atom.",
    definition:
      "First ionization energy is the energy needed to remove the most loosely bound electron from an isolated gaseous ground-state atom. Do not confuse it with removing another electron from the resulting ion.",
    definitionCitations: [2],
    example:
      "Magnesium loses a 3s electron; aluminium loses a 3p electron. The aluminium value is lower even though aluminium is farther right in period 3. Subshell energies matter: position alone is not a complete explanation.",
    exampleCitations: [2, 3, 4],
    caution:
      "Always state whether you mean the first or a successive ionization. Missing measurements do not become established simply because neighboring values are known.",
    compareSlugs: ["magnesium", "aluminium"],
    worksheet: {
      slug: "u10-ionization-energy-is-not-a-slogan",
      title: "Ionization energy is not a slogan",
    },
    sources: [
      {
        title: "Royal Society of Chemistry: atomic data definitions",
        url: "https://periodic-table.rsc.org/Help/AtomicData",
        accessed: "2026-12-07",
      },
      {
        title: "OpenStax Chemistry 2e: 6.5 Periodic Variations in Element Properties",
        url: "https://openstax.org/books/chemistry-2e/pages/6-5-periodic-variations-in-element-properties",
        accessed: "2026-12-07",
      },
      {
        title: "Royal Society of Chemistry: Magnesium",
        url: "https://periodic-table.rsc.org/element/12/magnesium",
        accessed: "2026-12-07",
      },
      {
        title: "Royal Society of Chemistry: Aluminium",
        url: "https://periodic-table.rsc.org/element/13/aluminium",
        accessed: "2026-12-07",
      },
    ],
  },
  {
    slug: "covalent-radius",
    name: "Covalent radius",
    pageTitle: "Covalent radius: A Periodic Trend Guide",
    lead: "Define what you mean by size before ranking atoms. Compare covalent radii from one dataset, not numbers from unrelated radius tables.",
    definition:
      "A covalent radius can be estimated using half the distance between the nuclei of two identical covalently bonded atoms. An ionic radius measures something different. Keep the definition and dataset fixed.",
    definitionCitations: [1, 2],
    example:
      "In OpenStax Table 6.2 the covalent radii for fluorine and chlorine are 64 pm and 99 pm. Within that dataset chlorine is larger. The values need not be identical to those in another compilation.",
    exampleCitations: [2],
    caution:
      "A trend in one family does not make an exact radius predictable for every element. If a value is not established on the selected scale, label the gap.",
    compareSlugs: ["fluorine", "chlorine"],
    worksheet: {
      slug: "u09-size-patterns-with-evidence",
      title: "Size patterns with evidence",
    },
    sources: [
      {
        title: "Royal Society of Chemistry: atomic data definitions",
        url: "https://periodic-table.rsc.org/Help/AtomicData",
        accessed: "2026-12-07",
      },
      {
        title: "OpenStax Chemistry 2e: 6.5 Periodic Variations in Element Properties",
        url: "https://openstax.org/books/chemistry-2e/pages/6-5-periodic-variations-in-element-properties",
        accessed: "2026-12-07",
      },
      {
        title: "Royal Society of Chemistry: Fluorine",
        url: "https://periodic-table.rsc.org/element/9/fluorine",
        accessed: "2026-12-07",
      },
      {
        title: "Royal Society of Chemistry: Chlorine",
        url: "https://periodic-table.rsc.org/element/17/chlorine",
        accessed: "2026-12-07",
      },
    ],
  },
];

export function getTrendGuide(slug: string): TrendGuide | undefined {
  return TREND_GUIDES.find((t) => t.slug === slug);
}
