/**
 * Shared generator for `/llms.txt`, `/<locale>/llms.txt`, `/index.json`, and
 * `/<locale>/index.json` machine-readable mirrors across all 23 active locales.
 */

import { SITE, absUrl } from "../config";
import { densityForZ } from "../data/density";
import {
  categoryLabelFor,
  elementNameFor,
  formatMass,
  highlightFor,
  trendFacts,
} from "../lib/article";
import { CATEGORY_META, ELEMENTS, type Category } from "../lib/elements";
import {
  ACTIVE,
  DEFAULT_LOCALE,
  bidiLtrText,
  byCode,
  getLocalePack,
  localeAbsUrl,
  type LocaleCode,
  toSuperscriptConfig,
} from "./index";

export function buildLlmsTxt(locale: LocaleCode = DEFAULT_LOCALE): string {
  const pack = getLocalePack(locale);
  const ui = pack.ui;
  const info = byCode(locale);
  const categories = Object.keys(CATEGORY_META) as Category[];

  const lines: string[] = [
    `# ${ui.siteTitle}`,
    "",
    `> ${ui.siteDescription}`,
    "",
    ui.llmsOverview,
    "",
    `## ${ui.llmsCoreHeading}`,
    `- [${SITE.name} (${info.native})](${localeAbsUrl(locale, "")}): ${ui.llmsSectionTableDesc}`,
    `- [${ui.elementsHeading}](${localeAbsUrl(locale, "elements/")}): ${ui.llmsSectionElementsDesc}`,
    `- [${ui.compareHeading}](${localeAbsUrl(locale, "compare/")}): ${ui.llmsSectionCompareDesc}`,
    `- [${ui.navStudyLab}](${absUrl("study/")}): ${ui.llmsSectionStudyDesc}`,
    `- [${ui.homeCtaQuiz}](${absUrl("study/#/practice?focus=trends&count=5")}): ${ui.llmsSectionQuizDesc}`,
    `- [${ui.oxsBreadcrumb}](${localeAbsUrl(locale, "oxygen-and-sulfur/")}): ${ui.llmsSectionOxsDesc}`,
    `- [${ui.aboutTitle}](${localeAbsUrl(locale, "about/")}): ${ui.llmsSectionAboutDesc}`,
    `- [${ui.privacyTitle}](${localeAbsUrl(locale, "privacy/")}) · [${ui.termsTitle}](${localeAbsUrl(locale, "terms/")})`,
    `- [JSON Mirror (${info.code})](${localeAbsUrl(locale, "index.json")}) · [RSS Feed](${absUrl("rss.xml")}) · [XML Sitemap](${absUrl("sitemap.xml")}) · [Sitemap Index](${absUrl("sitemap-index.xml")})`,
    "",
    "## Available Locales (23 Languages)",
    ...ACTIVE.map(
      (l) =>
        `- [${l.native} (${l.en}, \`${l.code}\`)](${localeAbsUrl(l.code, "")}) · [llms.txt](${localeAbsUrl(l.code, "llms.txt")}) · [index.json](${localeAbsUrl(l.code, "index.json")})`,
    ),
    "",
    `## ${ui.llmsFaqHeading}`,
    `- **${ui.llmsFaqQ1}** ${ui.llmsFaqA1}`,
    `- **${ui.llmsFaqQ2}** ${ui.llmsFaqA2}`,
    `- **${ui.llmsFaqQ3}** ${ui.llmsFaqA3}`,
    "",
    `## ${ui.llmsElementsHeading}`,
  ];

  for (const cat of categories) {
    const members = ELEMENTS.filter((el) => el.category === cat);
    if (!members.length) continue;
    const catLabel = categoryLabelFor(cat, pack);
    lines.push("", `### ${catLabel} (${members.length})`);
    for (const el of members) {
      const name = elementNameFor(el, pack);
      const massLabel = el.synthetic
        ? `${formatMass(el)} u`
        : `${el.atomicMass} u`;
      const phaseLabel = pack.phases[el.phase];
      const groupPart =
        el.group !== null
          ? ui.elementGroupNumber.replace("{group}", String(el.group))
          : ui.elementFBlockLabel;
      const periodPart = ui.elementPeriodNumber.replace(
        "{period}",
        String(el.period),
      );
      const hl = highlightFor(el, pack);
      const stop =
        /[.。।။]$/.test(hl) || locale === "th"
          ? ""
          : locale === "ja" || locale === "zh-Hans" || locale === "zh-Hant"
            ? "。"
            : locale === "hi"
              ? "।"
              : locale === "my"
                ? "။"
                : ".";
      const sep = locale === "ar" ? "، " : ", ";
      const colon = locale === "fr" ? "\u00a0: " : ": ";
      const symZ = bidiLtrText(`${el.symbol}, Z=${el.number}`, locale);
      const massBidied = bidiLtrText(massLabel, locale);
      const cfgBidied = bidiLtrText(el.electronConfig, locale);
      lines.push(
        `- [${name} (${symZ})](${localeAbsUrl(locale, `element/${el.slug}/`)})${colon}${periodPart}${sep}${groupPart}${sep}${massBidied}${sep}${phaseLabel}${sep}\`${cfgBidied}\` – ${hl}${stop}`,
      );
    }
  }

  lines.push("");
  return lines.join("\n").replaceAll("\u2014", "–");
}

export function buildIndexJson(locale: LocaleCode = DEFAULT_LOCALE): string {
  const pack = getLocalePack(locale);
  const ui = pack.ui;
  const info = byCode(locale);

  const payload = {
    schemaVersion: "1.0",
    site: {
      name: SITE.name,
      title: ui.siteTitle,
      description: ui.siteDescription,
      url: localeAbsUrl(locale, ""),
      canonicalOrigin: SITE.url,
      locale: info.code,
      languageName: info.en,
      nativeName: info.native,
      dir: info.dir,
      defaultLocale: DEFAULT_LOCALE,
      author: {
        name: SITE.author,
        url: SITE.authorUrl,
      },
      license: "MIT",
      repository:
        "https://github.com/smolkapps/periodic-table-seo-element-pages",
      mirrors: {
        llmsTxt: localeAbsUrl(locale, "llms.txt"),
        indexJson: localeAbsUrl(locale, "index.json"),
        sitemapXml: absUrl("sitemap.xml"),
        sitemapIndexXml: absUrl("sitemap-index.xml"),
        rssXml: absUrl("rss.xml"),
      },
    },
    locales: ACTIVE.map((l) => ({
      code: l.code,
      native: l.native,
      en: l.en,
      dir: l.dir,
      url: localeAbsUrl(l.code, ""),
      llmsTxt: localeAbsUrl(l.code, "llms.txt"),
      indexJson: localeAbsUrl(l.code, "index.json"),
    })),
    sections: [
      {
        id: "periodic-table",
        title: ui.siteTitle,
        description: ui.llmsSectionTableDesc,
        url: localeAbsUrl(locale, ""),
      },
      {
        id: "elements",
        title: ui.elementsHeading,
        description: ui.llmsSectionElementsDesc,
        url: localeAbsUrl(locale, "elements/"),
      },
      {
        id: "compare",
        title: ui.compareHeading,
        description: ui.llmsSectionCompareDesc,
        url: localeAbsUrl(locale, "compare/"),
      },
      {
        id: "study-lab",
        title: ui.navStudyLab,
        description: ui.llmsSectionStudyDesc,
        url: absUrl("study/"),
      },
      {
        id: "practice-quiz",
        title: ui.homeCtaQuiz,
        description: ui.llmsSectionQuizDesc,
        url: absUrl("study/#/practice?focus=trends&count=5"),
      },
      {
        id: "oxygen-and-sulfur",
        title: ui.oxsTitle,
        description: ui.oxsAnswer,
        url: localeAbsUrl(locale, "oxygen-and-sulfur/"),
      },
      {
        id: "about",
        title: ui.aboutTitle,
        description: ui.aboutMetaDesc,
        url: localeAbsUrl(locale, "about/"),
      },
      {
        id: "privacy",
        title: ui.privacyTitle,
        description: ui.privacyMetaDesc,
        url: localeAbsUrl(locale, "privacy/"),
      },
      {
        id: "terms",
        title: ui.termsTitle,
        description: ui.termsMetaDesc,
        url: localeAbsUrl(locale, "terms/"),
      },
    ],
    faq: [
      { question: ui.llmsFaqQ1, answer: ui.llmsFaqA1 },
      { question: ui.llmsFaqQ2, answer: ui.llmsFaqA2 },
      { question: ui.llmsFaqQ3, answer: ui.llmsFaqA3 },
    ],
    elementsCount: ELEMENTS.length,
    elements: ELEMENTS.map((el) => {
      const trends = trendFacts(el);
      return {
        number: el.number,
        symbol: el.symbol,
        slug: el.slug,
        name: elementNameFor(el, pack),
        canonicalEnglishName: el.name,
        category: el.category,
        categoryLabel: categoryLabelFor(el.category, pack),
        group: el.group,
        period: el.period,
        phase: el.phase,
        phaseLabel: pack.phases[el.phase],
        isPredictedPhase: el.number >= 104,
        atomicMass: el.atomicMass,
        formattedMass: formatMass(el),
        synthetic: el.synthetic,
        electronConfig: el.electronConfig,
        superscriptConfig: toSuperscriptConfig(el.electronConfig),
        paulingElectronegativity: trends.electronegativity,
        firstIonizationEnergyKjMol: trends.ionizationEnergy,
        covalentRadiusPm: trends.covalentRadius,
        densityAtStpGCm3: densityForZ(el.number),
        discoveredYear: el.discoveredYear,
        discoveredBy: el.discoveredBy,
        highlight: highlightFor(el, pack),
        url: localeAbsUrl(locale, `element/${el.slug}/`),
        ogImageUrl: absUrl(`og/${el.slug}.png`),
      };
    }),
  };

  return JSON.stringify(payload, null, 2) + "\n";
}
