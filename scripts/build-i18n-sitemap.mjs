#!/usr/bin/env node
/**
 * Deterministic multi-locale XML sitemap generator (`sitemap.xml`,
 * `sitemap-0.xml`, and `sitemap-index.xml`).
 *
 * Ensures every localized route across all 23 active locales carries the full
 * `<xhtml:link rel="alternate" hreflang="..." />` + `x-default` set, includes
 * `/study/`, `/llms.txt`, `/index.json`, and localized `/llms.txt` +
 * `/index.json` mirrors, and excludes `404.html` / noindex pages.
 */
import { readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";

const ORIGIN = "https://elementalearn.com";
const DIST = join(process.cwd(), "dist");
const localesData = JSON.parse(
  readFileSync(join(process.cwd(), "src/i18n/locales.json"), "utf8"),
);
const DEFAULT_LOCALE = localesData.default;
const ACTIVE = localesData.active;
const NON_DEFAULT = new Set(ACTIVE.filter((c) => c !== DEFAULT_LOCALE));

function escapeXml(s) {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function localeUrl(code, routeKey) {
  const clean = routeKey.replace(/^\/+/, "");
  if (code === DEFAULT_LOCALE) {
    return `${ORIGIN}/${clean}`;
  }
  return clean.length > 0
    ? `${ORIGIN}/${code}/${clean}`
    : `${ORIGIN}/${code}/`;
}

// Discover canonical English directory routes from dist/ (excluding 404, study, and locale subdirs).
function discoverEnglishRouteKeys(dir, out = []) {
  for (const entry of readdirSync(dir)) {
    const abs = join(dir, entry);
    const rel = relative(DIST, abs).split("\\").join("/");
    const top = rel.split("/")[0];
    if (NON_DEFAULT.has(top) || top === "study" || top === "_astro" || top === "og") {
      continue;
    }
    const st = statSync(abs);
    if (st.isDirectory()) {
      discoverEnglishRouteKeys(abs, out);
    } else if (entry === "index.html") {
      const routeKey = rel === "index.html" ? "" : rel.slice(0, -"index.html".length);
      out.push(routeKey);
    }
  }
  return out.sort();
}

const routeKeys = discoverEnglishRouteKeys(DIST);
const urlEntries = [];

for (const routeKey of routeKeys) {
  const alternates = [
    ...ACTIVE.map(
      (code) =>
        `    <xhtml:link rel="alternate" hreflang="${escapeXml(code)}" href="${escapeXml(localeUrl(code, routeKey))}" />`,
    ),
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(localeUrl(DEFAULT_LOCALE, routeKey))}" />`,
  ].join("\n");

  for (const code of ACTIVE) {
    urlEntries.push(
      `  <url>\n    <loc>${escapeXml(localeUrl(code, routeKey))}</loc>\n${alternates}\n  </url>`,
    );
  }
}

// Standalone non-alternated endpoints (Study Lab SPA + machine-readable mirrors).
const extraPaths = [
  "study/",
  "llms.txt",
  "index.json",
  ...ACTIVE.filter((c) => c !== DEFAULT_LOCALE).flatMap((c) => [
    `${c}/llms.txt`,
    `${c}/index.json`,
  ]),
];
for (const p of extraPaths) {
  urlEntries.push(`  <url>\n    <loc>${escapeXml(`${ORIGIN}/${p}`)}</loc>\n  </url>`);
}

const urlsetXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urlEntries.join("\n")}\n</urlset>\n`;

const indexXml = `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <sitemap>\n    <loc>${ORIGIN}/sitemap-0.xml</loc>\n  </sitemap>\n</sitemapindex>\n`;

writeFileSync(join(DIST, "sitemap-0.xml"), urlsetXml, "utf8");
writeFileSync(join(DIST, "sitemap.xml"), urlsetXml, "utf8");
writeFileSync(join(DIST, "sitemap-index.xml"), indexXml, "utf8");
console.log(
  `build-i18n-sitemap: emitted sitemap.xml + sitemap-0.xml (${urlEntries.length} URLs across ${ACTIVE.length} locales).`,
);
