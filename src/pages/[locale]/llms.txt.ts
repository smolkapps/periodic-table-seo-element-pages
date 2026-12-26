import type { APIContext } from "astro";
import { NON_DEFAULT_LOCALES, type LocaleCode } from "../../i18n";
import { buildLlmsTxt } from "../../i18n/catalog";

export function getStaticPaths() {
  return NON_DEFAULT_LOCALES.map((locale) => ({
    params: { locale },
    props: { locale },
  }));
}

export function GET({ props }: APIContext) {
  const { locale } = props as { locale: LocaleCode };
  return new Response(buildLlmsTxt(locale), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
