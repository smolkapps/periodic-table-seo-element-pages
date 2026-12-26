import data from "./locales.json";
import { absUrl } from "../config";

export type LocaleCode =
  | "en"
  | "de"
  | "es"
  | "fr"
  | "it"
  | "pt"
  | "nl"
  | "ru"
  | "ja"
  | "ko"
  | "zh-Hans"
  | "zh-Hant"
  | "ar"
  | "he"
  | "hi"
  | "tr"
  | "pl"
  | "sv"
  | "uk"
  | "vi"
  | "th"
  | "id"
  | "my";

export interface LocaleInfo {
  code: LocaleCode;
  native: string;
  en: string;
  dir: "ltr" | "rtl";
  ogLocale: string;
}

export const DEFAULT_LOCALE: LocaleCode = data.default as LocaleCode;
export const LOCALES: readonly LocaleInfo[] = Object.freeze(
  data.locales as LocaleInfo[],
);
export const ACTIVE_LOCALES: readonly LocaleCode[] = Object.freeze(
  data.active as LocaleCode[],
);
export const ACTIVE: readonly LocaleInfo[] = Object.freeze(
  LOCALES.filter((l) => ACTIVE_LOCALES.includes(l.code)),
);
export const NON_DEFAULT_LOCALES: readonly LocaleCode[] = Object.freeze(
  ACTIVE_LOCALES.filter((code) => code !== DEFAULT_LOCALE),
);

const BY_CODE = new Map<string, LocaleInfo>(LOCALES.map((l) => [l.code, l]));

export function byCode(code: string): LocaleInfo {
  return BY_CODE.get(code) ?? BY_CODE.get(DEFAULT_LOCALE)!;
}

export function isRtl(code: string): boolean {
  return byCode(code).dir === "rtl";
}

/**
 * Normalize a canonical English route path (e.g. "", "/", "elements/",
 * "/element/iron/", "llms.txt") into a localized root-relative path:
 *  - localePath("en", "") -> "/"
 *  - localePath("de", "") -> "/de/"
 *  - localePath("ar", "element/iron/") -> "/ar/element/iron/"
 *  - localePath("zh-Hant", "llms.txt") -> "/zh-Hant/llms.txt"
 */
export function localePath(locale: LocaleCode, routePath = ""): string {
  const base = import.meta.env.BASE_URL || "/";
  const cleanBase = base.endsWith("/") ? base : `${base}/`;
  const trimmed = routePath.replace(/^\/+/, "");
  if (locale === DEFAULT_LOCALE) {
    return `${cleanBase}${trimmed}`;
  }
  return trimmed.length > 0
    ? `${cleanBase}${locale}/${trimmed}`
    : `${cleanBase}${locale}/`;
}

/**
 * Build an absolute localized URL (`https://elementalearn.com/<locale>/...` or
 * `https://elementalearn.com/...` for `en`).
 */
export function localeAbsUrl(locale: LocaleCode, routePath = ""): string {
  const trimmed = routePath.replace(/^\/+/, "");
  if (locale === DEFAULT_LOCALE) {
    return absUrl(trimmed);
  }
  return absUrl(trimmed.length > 0 ? `${locale}/${trimmed}` : `${locale}/`);
}

/**
 * Extract the locale-neutral canonical route path from `Astro.url.pathname`
 * so the language switcher and `<link rel="alternate" hreflang>` tags always
 * map to the exact equivalent route in every locale.
 */
export function stripLocaleFromPathname(pathname: string): string {
  const base = import.meta.env.BASE_URL || "/";
  let rel = pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
  rel = rel.replace(/^\/+/, "");
  for (const code of NON_DEFAULT_LOCALES) {
    if (rel === code || rel === `${code}/`) {
      return "";
    }
    if (rel.startsWith(`${code}/`)) {
      return rel.slice(code.length + 1);
    }
  }
  return rel;
}
