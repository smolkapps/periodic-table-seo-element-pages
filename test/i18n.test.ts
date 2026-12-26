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
