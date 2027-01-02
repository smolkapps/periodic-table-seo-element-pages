/**
 * Deterministic multi-locale verification across all 23 active locales
 * (Layer 1-4 Localization Playbook gates + static build verification).
 */
import { describe, it, expect } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import {
  ACTIVE,
  ACTIVE_LOCALES,
  NON_DEFAULT_LOCALES,
  getLocalePack,
  isRtl,
  localeAbsUrl,
  localePath,
  stripLocaleFromPathname,
} from "../src/i18n";
import { buildIndexJson, buildLlmsTxt } from "../src/i18n/catalog";
import { ELEMENTS, getElementByNumber, getElementBySymbol } from "../src/lib/elements";
import { buildArticle, elementNameFor } from "../src/lib/article";
import { buildComparison } from "../src/lib/compare";

const DIST = join(process.cwd(), "dist");
const hasBuild = existsSync(DIST);
const dBuild = hasBuild ? describe : describe.skip;

describe("multi-locale packs & terminology invariants (23 locales)", () => {
  it("loads all 23 active locales with 118 element names and 118 highlights each", () => {
    expect(ACTIVE_LOCALES).toHaveLength(23);
    for (const code of ACTIVE_LOCALES) {
      const pack = getLocalePack(code);
      expect(pack.code).toBe(code);
      for (const el of ELEMENTS) {
        const name = pack.names[el.symbol];
        const hl = pack.highlights[el.symbol];
        expect(name && name.trim().length > 0, `${code} missing name for ${el.symbol}`).toBe(true);
        expect(hl && hl.trim().length > 0, `${code} missing highlight for ${el.symbol}`).toBe(true);
      }
    }
  });

  it("enforces Taiwan NAER chemical terminology on zh-Hant vs Mainland CCS on zh-Hans", () => {
    const hant = getLocalePack("zh-Hant");
    const hans = getLocalePack("zh-Hans");
    expect(hant.names.Si).toBe("矽");
    expect(hant.names.K).toBe("鉀");
    expect(hant.names.Na).toBe("鈉");
    expect(hans.names.Si).toBe("硅");
    expect(hans.names.K).toBe("钾");
    expect(hans.names.Na).toBe("钠");

    // Zero Mainland UI/chemistry leaks in zh-Hant UI strings
    const hantUiBlob = Object.values(hant.ui).join("\n");
    for (const banned of ["硅", "稀有氣體", "软件", "数据", "设置", "默认"]) {
      expect(hantUiBlob).not.toContain(banned);
    }
  });

  it("produces deterministic, em-dash-free articles <= 160 code points metaDescription in all 23 locales", () => {
    const sampleElements = [
      getElementByNumber(1)!, // Hydrogen (first, Z=1)
      getElementByNumber(14)!, // Silicon
      getElementByNumber(24)!, // Chromium (Aufbau exception)
      getElementByNumber(26)!, // Iron
      getElementByNumber(79)!, // Gold (Antiquity + mononuclidic + Aufbau)
      getElementByNumber(83)!, // Bismuth (primordial 209Bi)
      getElementByNumber(92)!, // Uranium (238U/235U)
      getElementByNumber(118)!, // Oganesson (last, synthetic predicted phase)
    ];

    for (const code of ACTIVE_LOCALES) {
      const pack = getLocalePack(code);
      for (const el of sampleElements) {
        const art = buildArticle(el, pack);
        expect([...art.metaDescription].length, `${code}:${el.symbol} meta too long`).toBeLessThanOrEqual(160);
        expect(art.sections).toHaveLength(3);
        expect(art.facts.length).toBeGreaterThanOrEqual(14);
        const blob = [
          art.summary,
          art.metaDescription,
          ...art.sections.map((s) => s.body),
          ...art.facts.map((f) => f.value),
        ].join(" ");
        expect(blob, `${code}:${el.symbol} contains em-dash`).not.toContain("\u2014");
        expect(blob, `${code}:${el.symbol} leaked {placeholder}`).not.toMatch(/\{[a-zA-Z0-9_]+\}/);

        if (code === "ko") {
          expect(blob, `ko:${el.symbol} has unresolved particle parens`).not.toMatch(/은\(는\)|이\(가\)|을\(를\)/);
        }
        if (isRtl(code)) {
          // RTL articles wrap chemical configs/symbols in Unicode LTR Isolate U+2066..U+2069
          expect(art.sections[1]!.body).toContain("\u2066");
          expect(art.sections[1]!.body).toContain("\u2069");
        }
      }
    }
  });

  it("enforces Pass-2 invariants across ALL 23 x 118 = 2,714 element pages and UI strings", () => {
    for (const code of ACTIVE_LOCALES) {
      const pack = getLocalePack(code);
      expect(
        pack.ui.panelLoadError.includes(pack.ui.panelShowMoreLabel),
        `${code}: panelLoadError must match panelShowMoreLabel`,
      ).toBe(true);

      for (const [k, v] of Object.entries(pack.ui)) {
        expect(v, `${code}: ui.${k} em-dash`).not.toContain("\u2014");
        if (code === "fr") {
          expect(v, `fr: ui.${k} ASCII space before French punct`).not.toMatch(/(?: [;:?!%»]|« )/);
        }
        if (code === "he") {
          expect(v, `he: ui.${k} stray Arabic char`).not.toMatch(/[\u0600-\u06FF]/);
        }
        if (code === "my") {
          expect(v, `my: ui.${k} stray Thai/guillemet`).not.toMatch(/[\u0E00-\u0E7F«»]/);
        }
      }

      for (const el of ELEMENTS) {
        const art = buildArticle(el, pack);
        expect([...art.metaDescription].length, `${code}:${el.symbol} meta > 160`).toBeLessThanOrEqual(160);
        const texts = [
          pack.article.pageTitle(elementNameFor(el, pack), el.symbol),
          art.metaDescription,
          art.summary,
          art.sourceNote,
          ...art.sections.map((s) => s.body),
          ...art.facts.map((f) => f.value),
          ...art.citations.map((c) => c.title),
        ];
        for (const txt of texts) {
          expect(txt, `${code}:${el.symbol} em-dash`).not.toContain("\u2014");
          expect(txt, `${code}:${el.symbol} leaked placeholder`).not.toMatch(/\{[a-zA-Z0-9_]+\}/);
          expect(txt, `${code}:${el.symbol} double period`).not.toMatch(/(?<!\.)\.\.(?!\.)/);
          if (code === "ja" || code === "zh-Hans" || code === "zh-Hant") {
            expect(txt, `${code}:${el.symbol} CJK period+space`).not.toMatch(/。\s/);
          }
          if (code === "fr") {
            expect(txt, `fr:${el.symbol} ASCII space before French punct`).not.toMatch(/(?: [;:?!%»]|« )/);
          }
          if (code === "he") {
            expect(txt, `he:${el.symbol} stray Arabic char`).not.toMatch(/[\u0600-\u06FF]/);
          }
          if (code === "my") {
            expect(txt, `my:${el.symbol} stray Thai/guillemet`).not.toMatch(/[\u0E00-\u0E7F«»]/);
          }
          if (isRtl(code)) {
            const opens = (txt.match(/\u2066/g) ?? []).length;
            const closes = (txt.match(/\u2069/g) ?? []).length;
            expect(opens, `${code}:${el.symbol} balanced bidi LRI/PDI`).toBe(closes);
          }
          if (code === "ko") {
            expect(txt, `ko:${el.symbol} unresolved particle`).not.toMatch(/은\(는\)|이\(가\)|을\(를\)/);
          }
        }
      }
    }
  });

  it("enforces Pass-2 grammar, gender, plural, elision, and terminology fixes", () => {
    // Polish Z=21 (Scandium) must use genitive plural, not singular
    const plSc = buildArticle(getElementBySymbol("Sc")!, getLocalePack("pl"));
    expect(plSc.sections[1]!.body).toContain("21 protonów i 21 elektronów");
    const plH = buildArticle(getElementBySymbol("H")!, getLocalePack("pl"));
    expect(plH.sections[1]!.body).toContain("1 proton i 1 elektron");
    const plHe = buildArticle(getElementBySymbol("He")!, getLocalePack("pl"));
    expect(plHe.sections[1]!.body).toContain("2 protony i 2 elektrony");

    // Grammatical gender agreement: es/pt/ru/uk/pl/he/ar
    expect(buildArticle(getElementBySymbol("Ag")!, getLocalePack("es")).sections[2]!.body).toContain("La plata se conoce");
    expect(buildArticle(getElementBySymbol("Ag")!, getLocalePack("pt")).sections[2]!.body).toContain("A prata é conhecida");
    expect(buildArticle(getElementBySymbol("Pt")!, getLocalePack("pt")).sections[2]!.body).toContain("A platina foi descoberta");
    expect(buildArticle(getElementBySymbol("Fe")!, getLocalePack("ru")).sections[2]!.body).toContain("Железо известно");
    expect(buildArticle(getElementBySymbol("Pt")!, getLocalePack("ru")).sections[2]!.body).toContain("Платина была открыта");
    expect(buildArticle(getElementBySymbol("Fe")!, getLocalePack("uk")).sections[2]!.body).toContain("Залізо відоме");
    expect(buildArticle(getElementBySymbol("Pt")!, getLocalePack("uk")).sections[2]!.body).toContain("Платину відкрито");
    expect(buildArticle(getElementBySymbol("Fe")!, getLocalePack("pl")).sections[2]!.body).toContain("Żelazo jest znane");
    expect(buildArticle(getElementBySymbol("Pt")!, getLocalePack("pl")).sections[2]!.body).toContain("Platyna została odkryta");
    expect(buildArticle(getElementBySymbol("S")!, getLocalePack("he")).summary).toContain("גופרית היא");
    expect(buildArticle(getElementBySymbol("Hg")!, getLocalePack("he")).summary).toContain("כספית היא");
    expect(buildArticle(getElementBySymbol("Ag")!, getLocalePack("ar")).summary).toContain("عنصر الفضة هو");

    // French elision (mute h vs aspirated h) and NBSP
    const frH = buildArticle(getElementBySymbol("H")!, getLocalePack("fr"));
    expect(frH.sections[2]!.body).toContain("L’hydrogène");
    expect(frH.sections[1]!.body).toContain("\u00a0:");
    const frHf = buildArticle(getElementBySymbol("Hf")!, getLocalePack("fr"));
    expect(frHf.sections[2]!.body).toContain("Le hafnium");
    const frAt = buildArticle(getElementBySymbol("At")!, getLocalePack("fr"));
    expect(frAt.sections[2]!.body).toContain("de l’astate");
    const frTc = buildArticle(getElementBySymbol("Tc")!, getLocalePack("fr"));
    expect(frTc.sections[2]!.body).toContain("du technétium");

    // Korean numeric particles, KCS Pauling spelling, post-transition label
    const koPack = getLocalePack("ko");
    expect(koPack.categories["post-transition metal"]).toBe("전이후 금속");
    const koH = buildArticle(getElementBySymbol("H")!, koPack);
    expect(koH.sections[2]!.body).toContain("1.008은");
    expect(koH.sections[1]!.body).toContain("폴링 전기음성도");
    const koU = buildArticle(getElementBySymbol("U")!, koPack);
    expect(koU.sections[2]!.body).toContain("238.03으로");

    // Chinese simplified modern standard characters
    const hans = getLocalePack("zh-Hans");
    expect(hans.names.Cn).toBe("鿔");
    expect(hans.names.Nh).toBe("鿭");
    expect(hans.names.Og).toBe("鿫");

    // Double period collapsed on Seaborg et al.
    expect(buildArticle(getElementBySymbol("Pu")!, getLocalePack("en")).sections[2]!.body).not.toContain("et al..");
    expect(buildArticle(getElementBySymbol("Pu")!, getLocalePack("fr")).sections[2]!.body).not.toContain("et al..");

    // Cross-family canary factual & idiomatic grammar fixes
    expect(getElementBySymbol("Si")!.discoveredYear).toBe(1824);
    expect(getElementBySymbol("In")!.discoveredBy).toContain("Hieronymus Theodor Richter");

    // German canary: compound Wasserstoffatom & institute preposition
    expect(buildArticle(getElementBySymbol("H")!, getLocalePack("de")).sections[1]!.body).toContain("Wasserstoffatom");
    expect(buildArticle(getElementBySymbol("Nh")!, getLocalePack("de")).sections[2]!.body).toContain("vom RIKEN");

    // French canary: mononuclidic superscript, full IE meta phrase, CIAAW article
    const frAu = buildArticle(getElementBySymbol("Au")!, getLocalePack("fr"));
    expect(frAu.sections[2]!.body).toContain("¹⁹⁷Au");
    expect(frAu.metaDescription).toContain("première énergie d’ionisation");

    // Japanese canary: localized institute names & Pauling scale wording
    expect(buildArticle(getElementBySymbol("Nh")!, getLocalePack("ja")).sections[2]!.body).toContain("理化学研究所");
    expect(buildArticle(getElementBySymbol("H")!, getLocalePack("ja")).sections[1]!.body).toContain("ポーリングの電気陰性度");

    // Arabic canary: Pauling scale, f-block label, et al. localization, unified tanwin
    const arCe = buildArticle(getElementBySymbol("Ce")!, getLocalePack("ar"));
    expect(arCe.sections[0]!.body).toContain("الفئة");
    expect(arCe.sections[1]!.body).toContain("بمقياس باولنغ");
    expect(buildArticle(getElementBySymbol("Pu")!, getLocalePack("ar")).sections[2]!.body).toContain("وآخرين");
    expect(arCe.sections.map((s) => s.body).join(" ")).not.toContain("\u0627\u064b");

    // Hebrew canary: dual He, Pauling phrasing, superscript isotope, institute localization, footerAnd
    const heHe = buildArticle(getElementBySymbol("He")!, getLocalePack("he"));
    expect(heHe.sections[1]!.body).toContain("שני פרוטונים ושני אלקטרונים");
    expect(buildArticle(getElementBySymbol("H")!, getLocalePack("he")).sections[1]!.body).toContain("אלקטרושליליות לפי פאולינג");
    expect(buildArticle(getElementBySymbol("Au")!, getLocalePack("he")).sections[2]!.body).toContain("¹⁹⁷Au");
    expect(buildArticle(getElementBySymbol("Og")!, getLocalePack("he")).sections[2]!.body).toContain("המכון המאוחד למחקר גרעיני");
    expect(getLocalePack("he").ui.footerAnd).toBe("ו-");

    // Hindi canary: oblique masculine -ā nouns before postpositions & et al. localization
    expect(buildArticle(getElementBySymbol("Cu")!, getLocalePack("hi")).sections[1]!.body).toContain("ताँबे के");
    expect(buildArticle(getElementBySymbol("Hg")!, getLocalePack("hi")).sections[0]!.body).toContain("सोने (Au) के बाद");
    expect(buildArticle(getElementBySymbol("Pu")!, getLocalePack("hi")).sections[2]!.body).toContain("और उनके सहयोगियों ने की थी");

    // Burmese canary (Codex gpt-6.2-sol): standardized spelling, discoverer plural/institutions, period terminology
    const myPack = getLocalePack("my");
    expect(myPack.names.Li).toBe("လစ်သီယမ်");
    expect(myPack.names.F).toBe("ဖလိုရင်း");
    expect(buildArticle(getElementBySymbol("Og")!, myPack).sections[2]!.body).toContain("ပူးတွဲနျူကလီးယား သုတေသနဌာန (JINR)");
    expect(buildArticle(getElementBySymbol("Pu")!, myPack).sections[2]!.body).toContain("နှင့် အဖွဲ့ တို့က");

    // Russian canary (Codex gpt-6.2-sol): phase/category wording, predicted noble-gas phrasing, institutions & Intl.PluralRules
    const ruPack = getLocalePack("ru");
    expect(ruPack.phases.solid).toBe("Твёрдое вещество");
    const ruOg = buildArticle(getElementBySymbol("Og")!, ruPack);
    expect(ruOg.sections[0]!.body).toContain("элемент группы благородных газов");
    expect(ruOg.sections[2]!.body).toContain("ОИЯИ");
    expect(buildArticle(getElementBySymbol("Pu")!, ruPack).sections[2]!.body).toContain("и соавт.");

    // Traditional Chinese (Taiwan) canary (Codex gpt-6.2-sol): NAER terms, Au ambiguity fix, Og trends/institutes, compare predicted phase & year spacing
    const zhHantPack = getLocalePack("zh-Hant");
    const zhHantAu = buildArticle(getElementBySymbol("Au")!, zhHantPack);
    expect(zhHantAu.sections[0]!.body).toContain("金位於第 11 族、第 6 週期，屬於過渡金屬。");
    expect(buildArticle(getElementBySymbol("Fe")!, zhHantPack).sections[2]!.body).toContain("人們自古就已認識鐵。");
    const zhHantOg = buildArticle(getElementBySymbol("Og")!, zhHantPack);
    expect(zhHantOg.sections[1]!.body).toContain("鮑林電負度與共價半徑尚未確立，第一游離能尚無實測值。");
    expect(zhHantOg.sections[2]!.body).toContain("聯合核子研究所（JINR）、勞倫斯利佛摩國家實驗室（LLNL）");
    expect(zhHantOg.facts.find((f) => f.label === "標準原子量")?.value).toContain("CIAAW 未訂定標準原子量");
    expect(buildArticle(getElementBySymbol("Pu")!, zhHantPack).sections[2]!.body).toContain("Glenn T. Seaborg 等人");
    const zhHantCmp = buildComparison([getElementBySymbol("O")!, getElementBySymbol("Og")!], zhHantPack);
    expect(zhHantCmp.rows.find((r) => r.label === "標準溫壓（STP）下的相態")?.values).toEqual(["氣態", "固態（預測）"]);
    expect(zhHantCmp.rows.find((r) => r.label === "發現紀錄")?.values).toEqual(["1774 年", "2002 年"]);
  });

  it("localizes comparison tables and machine mirrors (llms.txt + index.json) across locales", () => {
    const trio = [
      getElementBySymbol("Fe")!,
      getElementBySymbol("Si")!,
      getElementBySymbol("O")!,
    ];
    for (const code of ["en", "ar", "he", "zh-Hant", "nl", "my"] as const) {
      const pack = getLocalePack(code);
      const cmp = buildComparison(trio, pack);
      expect(cmp.rows.length).toBeGreaterThanOrEqual(10);

      const llms = buildLlmsTxt(code);
      expect(llms).toContain(elementNameFor(trio[1]!, pack));
      expect(llms).not.toMatch(/\{[a-zA-Z0-9_]+\}/);

      const json = JSON.parse(buildIndexJson(code));
      expect(json.site.locale).toBe(code);
      expect(json.elements).toHaveLength(118);
      expect(json.locales).toHaveLength(23);
    }
  });

  it("maps and strips localized pathnames cleanly for switcher and hreflang", () => {
    expect(localePath("en", "element/iron/")).toBe("/element/iron/");
    expect(localePath("ar", "element/iron/")).toBe("/ar/element/iron/");
    expect(localePath("zh-Hant", "")).toBe("/zh-Hant/");
    expect(stripLocaleFromPathname("/zh-Hant/element/silicon/")).toBe("element/silicon/");
    expect(stripLocaleFromPathname("/my/")).toBe("");
    expect(stripLocaleFromPathname("/compare/")).toBe("compare/");
    expect(localeAbsUrl("he", "oxygen-and-sulfur/")).toBe(
      "https://elementalearn.com/he/oxygen-and-sulfur/",
    );
  });
});

dBuild("multi-locale static build output", () => {
  it("emits RTL dir, SVG globe switcher, hreflang+x-default, governing-law banners, sitemap.xml, and index.json", () => {
    for (const meta of ACTIVE) {
      const prefix = meta.code === "en" ? "" : join(meta.code);
      const homeHtml = readFileSync(join(DIST, prefix, "index.html"), "utf8");
      expect(homeHtml).toContain(`<html lang="${meta.code}" dir="${meta.dir}"`);
      expect(homeHtml).toContain('class="lang-switcher js-lang-switcher"');
      expect(homeHtml).toContain('hreflang="x-default" href="https://elementalearn.com/"');
      expect(homeHtml).toContain(`hreflang="${meta.code}"`);

      if (meta.code !== "en") {
        const privHtml = readFileSync(join(DIST, prefix, "privacy", "index.html"), "utf8");
        const termsHtml = readFileSync(join(DIST, prefix, "terms", "index.html"), "utf8");
        expect(privHtml).toContain('class="legal-governing-banner"');
        expect(privHtml).toContain('href="/privacy/"');
        expect(termsHtml).toContain('class="legal-governing-banner"');
        expect(termsHtml).toContain('href="/terms/"');
      }
    }

    const sitemapXml = readFileSync(join(DIST, "sitemap.xml"), "utf8");
    expect(sitemapXml).toContain('hreflang="x-default"');
    expect(sitemapXml).toContain("https://elementalearn.com/ar/element/oxygen/");
    expect(sitemapXml).toContain("https://elementalearn.com/he/element/oxygen/");
    expect(sitemapXml).toContain("https://elementalearn.com/zh-Hant/element/silicon/");
    expect(sitemapXml).toContain("https://elementalearn.com/my/");
    expect(sitemapXml).toContain("https://elementalearn.com/llms.txt");
    expect(sitemapXml).toContain("https://elementalearn.com/index.json");
    expect(sitemapXml).not.toContain("/404");

    for (const code of NON_DEFAULT_LOCALES) {
      expect(existsSync(join(DIST, code, "llms.txt"))).toBe(true);
      expect(existsSync(join(DIST, code, "index.json"))).toBe(true);
    }
  });
});
