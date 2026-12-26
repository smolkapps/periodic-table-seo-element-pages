import type { APIContext } from "astro";
import { NON_DEFAULT_LOCALES, type LocaleCode } from "../../i18n";
import { buildIndexJson } from "../../i18n/catalog";

export function getStaticPaths() {
  return NON_DEFAULT_LOCALES.map((locale) => ({
    params: { locale },
    props: { locale },
  }));
}

export function GET({ props }: APIContext) {
  const { locale } = props as { locale: LocaleCode };
  return new Response(buildIndexJson(locale), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}
