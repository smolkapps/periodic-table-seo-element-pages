import type { APIContext } from "astro";
import { buildIndexJson } from "../i18n/catalog";

export function GET(_context: APIContext) {
  return new Response(buildIndexJson("en"), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}
