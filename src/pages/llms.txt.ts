import type { APIContext } from "astro";
import { buildLlmsTxt } from "../i18n/catalog";

export function GET(_context: APIContext) {
  return new Response(buildLlmsTxt("en"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
