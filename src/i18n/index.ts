import { DEFAULT_LOCALE, byCode, type LocaleCode } from "./locales";
import type { LocalePack } from "./types";
import { EN_PACK } from "./packs/en";
import { DE_PACK, ES_PACK, FR_PACK, IT_PACK } from "./packs/west-1";
import { PT_PACK, NL_PACK, SV_PACK } from "./packs/west-2";
import { RU_PACK, UK_PACK, PL_PACK, TR_PACK } from "./packs/east-euro";
import { JA_PACK } from "./packs/cjk-ja";
import { KO_PACK, ZH_HANS_PACK, ZH_HANT_PACK } from "./packs/cjk-rest";
import { AR_PACK, HE_PACK, HI_PACK } from "./packs/rtl-indic";
import { VI_PACK, TH_PACK, ID_PACK, MY_PACK } from "./packs/sea";

export * from "./locales";
export * from "./types";
export * from "./bidi";

export const LOCALE_PACKS: Readonly<Record<LocaleCode, LocalePack>> = Object.freeze({
  en: EN_PACK,
  de: DE_PACK,
  es: ES_PACK,
  fr: FR_PACK,
  it: IT_PACK,
  pt: PT_PACK,
  nl: NL_PACK,
  sv: SV_PACK,
  ru: RU_PACK,
  uk: UK_PACK,
  pl: PL_PACK,
  tr: TR_PACK,
  ja: JA_PACK,
  ko: KO_PACK,
  "zh-Hans": ZH_HANS_PACK,
  "zh-Hant": ZH_HANT_PACK,
  ar: AR_PACK,
  he: HE_PACK,
  hi: HI_PACK,
  vi: VI_PACK,
  th: TH_PACK,
  id: ID_PACK,
  my: MY_PACK,
});

export function getLocalePack(locale: string = DEFAULT_LOCALE): LocalePack {
  const info = byCode(locale);
  return LOCALE_PACKS[info.code] ?? EN_PACK;
}

/**
 * Format a localized UI template string by substituting `{key}` placeholders.
 */
export function formatTemplate(
  template: string,
  vars: Readonly<Record<string, string | number>>,
): string {
  return template.replace(/\{([a-zA-Z0-9_]+)\}/g, (match, key: string) =>
    Object.prototype.hasOwnProperty.call(vars, key) ? String(vars[key]) : match,
  );
}
