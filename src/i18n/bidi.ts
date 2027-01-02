import { isRtl, type LocaleCode } from "./locales";

const SUPERSCRIPT_DIGITS: Record<string, string> = {
  "0": "⁰",
  "1": "¹",
  "2": "²",
  "3": "³",
  "4": "⁴",
  "5": "⁵",
  "6": "⁶",
  "7": "⁷",
  "8": "⁸",
  "9": "⁹",
};

/**
 * Convert an ASCII ground-state electron configuration such as
 * `"[Ar] 3d6 4s2"` into textbook superscript form `"[Ar] 3d⁶ 4s²"`.
 * Preserves noble-gas cores (`[He]`, `[Ne]`, `[Ar]`, `[Kr]`, `[Xe]`, `[Rn]`)
 * and principal quantum numbers while converting subshell occupancy counts.
 */
export function toSuperscriptConfig(config: string): string {
  return config.replace(
    /(\d[spdf])(\d+)/g,
    (_match, orbital: string, count: string) =>
      orbital +
      count
        .split("")
        .map((ch) => SUPERSCRIPT_DIGITS[ch] ?? ch)
        .join(""),
  );
}

/**
 * Wrap an LTR scientific token (`[Ar] 3d⁶ 4s²`, `7.874 g/cm³`, `762.5 kJ/mol`,
 * `[294]`, `Fe`) in Unicode Left-to-Right Isolate (`U+2066 ... U+2069`) when
 * embedding inside plain-text RTL strings (`ar`, `he`), preventing the Unicode
 * Bidirectional Algorithm from scrambling brackets, superscripts, or units.
 */
export function bidiLtrText(token: string, locale: LocaleCode): string {
  if (!token || !isRtl(locale)) return token;
  if (token.startsWith("\u2066") && token.endsWith("\u2069")) return token;
  return `\u2066${token}\u2069`;
}

/**
 * Heuristic check for whether a fact/comparison value begins with or represents
 * a technical LTR formula, numeric quantity, unit, or bracketed isotope mass
 * that must render inside `<bdi dir="ltr">` in HTML.
 */
export function isScientificLtrValue(value: string): boolean {
  const trimmed = value.trim();
  return (
    /^[+\-\u2212]?\d+(?:\.\d+)?(?:\s*(?:g\/cm³|kJ\/mol|pm|u|eV|K|°C))?$/.test(
      trimmed,
    ) ||
    /^\[[0-9]+\]$/.test(trimmed) ||
    /^[A-Z][a-z]?$/.test(trimmed) ||
    /^(?:\[[A-Z][a-z]?\]\s*)?(?:\d[spdf][⁰¹²³⁴⁵⁶⁷⁸⁹0-9]+(?:\s+|$))+$/.test(
      trimmed,
    )
  );
}
