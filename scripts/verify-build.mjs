#!/usr/bin/env node
/**
 * Post-build site-finishing & multi-locale integrity gate.
 * Run after `npm run build`:
 *   node scripts/verify-build.mjs
 */
import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const DIST = join(process.cwd(), "dist");
if (!existsSync(DIST)) {
  console.error("dist/ not found — run `npm run build` first.");
  process.exit(1);
}

const localesConfig = JSON.parse(
  readFileSync(join(process.cwd(), "src/i18n/locales.json"), "utf8"),
);
const ACTIVE = localesConfig.active;
const LOCALE_META = new Map(localesConfig.locales.map((l) => [l.code, l]));

const errors = [];

// 1. Required finishing & multi-locale assets.
const required = [
  "favicon.svg",
  "og-default.png",
  "site.webmanifest",
  "apple-touch-icon.png",
  "icon-192.png",
  "icon-512.png",
  "robots.txt",
  "llms.txt",
  "index.json",
  "sitemap.xml",
  "sitemap-index.xml",
  "sitemap-0.xml",
  "rss.xml",
  "404.html",
];
for (const code of ACTIVE) {
  const prefix = code === "en" ? "" : `${code}/`;
  required.push(
    `${prefix}index.html`,
    `${prefix}elements/index.html`,
    `${prefix}compare/index.html`,
    `${prefix}oxygen-and-sulfur/index.html`,
    `${prefix}about/index.html`,
    `${prefix}privacy/index.html`,
    `${prefix}terms/index.html`,
    `${prefix}element/oxygen/index.html`,
    `${prefix}element/silicon/index.html`,
    `${prefix}llms.txt`,
    `${prefix}index.json`,
  );
}
for (const f of required) {
  if (!existsSync(join(DIST, f))) errors.push(`Missing required asset: ${f}`);
}

// 2. Verify shipped CSS contains `prefers-color-scheme: dark`.
function walkExt(dir, ext) {
  const out = [];
  for (const entry of readdirSync(dir)) {
    const p = join(dir, entry);
    const s = statSync(p);
    if (s.isDirectory()) out.push(...walkExt(p, ext));
    else if (entry.endsWith(ext)) out.push(p);
  }
  return out;
}
const astroCssFiles = existsSync(join(DIST, "_astro"))
  ? walkExt(join(DIST, "_astro"), ".css")
  : [];
const hasDarkMedia = astroCssFiles.some((f) =>
  readFileSync(f, "utf8").includes("prefers-color-scheme:dark") ||
  readFileSync(f, "utf8").includes("prefers-color-scheme: dark"),
);
if (!hasDarkMedia) {
  errors.push("Shipped _astro/*.css lacks prefers-color-scheme: dark rule.");
}

// 3. Validate all 23 index.json and llms.txt mirrors.
for (const code of ACTIVE) {
  const prefix = code === "en" ? "" : `${code}/`;
  const jsonPath = join(DIST, `${prefix}index.json`);
  if (existsSync(jsonPath)) {
    try {
      const parsed = JSON.parse(readFileSync(jsonPath, "utf8"));
      if (parsed.site?.locale !== code || parsed.elements?.length !== 118) {
        errors.push(`Invalid index.json structure for locale ${code}`);
      }
    } catch (e) {
      errors.push(`Malformed JSON in ${prefix}index.json: ${e.message}`);
    }
  }
  const llmsPath = join(DIST, `${prefix}llms.txt`);
  if (existsSync(llmsPath)) {
    const txt = readFileSync(llmsPath, "utf8");
    if (!txt.includes("element/oganesson/") || /\{[a-zA-Z0-9_]+\}/.test(txt)) {
      errors.push(`Incomplete or uninterpolated ${prefix}llms.txt`);
    }
  }
}

// 4. Walk all built HTML files.
const htmlFiles = walkExt(DIST, ".html");

const resolvable = new Set();
function addResolvable(absPath) {
  const rel = "/" + relative(DIST, absPath).split("\\").join("/");
  resolvable.add(rel);
  if (rel.endsWith("/index.html")) {
    const dir = rel.slice(0, -"index.html".length);
    resolvable.add(dir);
    resolvable.add(dir.replace(/\/$/, ""));
    if (dir === "/") resolvable.add("/");
  }
}
function addAllFiles(dir) {
  for (const entry of readdirSync(dir)) {
    const p = join(dir, entry);
    const s = statSync(p);
    if (s.isDirectory()) addAllFiles(p);
    else addResolvable(p);
  }
}
addAllFiles(DIST);

const hrefRe = /(?:href|src)="([^"]+)"/g;
const imgRe = /<img\b[^>]*>/g;
const ogImageRe =
  /(?:property="og:image"|name="twitter:image") content="([^"]+)"/g;
const jsonLdRe = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g;
const doctypeRe = /<!doctype html>/gi;

let linkCount = 0;
for (const file of htmlFiles) {
  const html = readFileSync(file, "utf8");
  const where = "/" + relative(DIST, file).split("\\").join("/");

  // No duplicate <!doctype html>.
  const doctypes = html.match(doctypeRe) ?? [];
  if (doctypes.length > 1) {
    errors.push(`Duplicate <!doctype html> in ${where}`);
  }

  // Validate JSON-LD blocks on reference pages.
  let jld;
  while ((jld = jsonLdRe.exec(html))) {
    try {
      JSON.parse(jld[1]);
    } catch (e) {
      errors.push(`Malformed JSON-LD in ${where}: ${e.message}`);
    }
  }

  // Check lang/dir & hreflang on reference pages (outside /study/ and /404.html).
  if (!where.startsWith("/study/") && where !== "/404.html") {
    const firstSeg = where.split("/")[1];
    const expectedLocale = LOCALE_META.has(firstSeg) ? firstSeg : "en";
    const meta = LOCALE_META.get(expectedLocale);
    if (!html.includes(`<html lang="${meta.code}" dir="${meta.dir}"`)) {
      errors.push(
        `Expected <html lang="${meta.code}" dir="${meta.dir}"> in ${where}`,
      );
    }
    const hreflangCount = (
      html.match(/<link rel="alternate" hreflang="/g) ?? []
    ).length;
    if (hreflangCount !== ACTIVE.length + 1) {
      errors.push(
        `Expected ${ACTIVE.length + 1} hreflang alternates in ${where}, got ${hreflangCount}`,
      );
    }
  }

  let m;
  while ((m = hrefRe.exec(html))) {
    const href = m[1];
    if (
      /^(https?:)?\/\//.test(href) ||
      href.startsWith("#") ||
      href.startsWith("mailto:") ||
      href.startsWith("data:") ||
      href.startsWith("tel:")
    ) {
      continue;
    }
    if (!href.startsWith("/")) continue;
    const clean = href.split("#")[0].split("?")[0];
    if (clean === "") continue;
    linkCount++;
    const candidates = [
      clean,
      clean.endsWith("/") ? clean.slice(0, -1) : clean + "/",
      join(clean, "index.html").split("\\").join("/").replace(/^(?!\/)/, "/"),
    ];
    const ok = candidates.some((c) => resolvable.has(c));
    if (!ok) errors.push(`Dead internal link in ${where}: ${href}`);
  }

  let im;
  while ((im = imgRe.exec(html))) {
    if (!/\balt=/.test(im[0])) {
      errors.push(`<img> without alt in ${where}: ${im[0].slice(0, 80)}`);
    }
  }

  let og;
  while ((og = ogImageRe.exec(html))) {
    let path;
    try {
      path = new URL(og[1]).pathname;
    } catch {
      errors.push(`Unparseable og:image URL in ${where}: ${og[1]}`);
      continue;
    }
    if (!resolvable.has(path)) {
      errors.push(`og:image points at a missing file in ${where}: ${path}`);
    }
    if (path.endsWith(".svg")) {
      errors.push(
        `og:image is an SVG in ${where} (social crawlers reject SVG): ${path}`,
      );
    }
  }
}

if (errors.length) {
  console.error(`\nverify-build: ${errors.length} problem(s) found:\n`);
  for (const e of errors.slice(0, 50)) console.error("  ✗ " + e);
  if (errors.length > 50) {
    console.error(`  ... and ${errors.length - 50} more.`);
  }
  process.exit(1);
}

console.log(
  `verify-build: OK — ${htmlFiles.length} HTML pages across ${ACTIVE.length} locales, ${linkCount} internal links checked, all finishing & mirror assets valid.`,
);
