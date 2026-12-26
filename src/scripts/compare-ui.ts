/**
 * Client-side glue for `/compare/` and `/<locale>/compare/`.
 *
 * Reads optional per-locale data from `<script id="compare-i18n-data">` so the
 * interactive picker renders localized names, categories, phases, highlights,
 * and Bidi-safe scientific values without bundling all 23 locales into JS.
 */

import {
  buildComparison,
  resolveComparisonSlugs,
  MIN_COMPARE,
  type ClientCompareLocaleData,
  type Comparison,
} from "../lib/compare";
import { isScientificLtrValue } from "../i18n/bidi";
import { CATEGORY_META, type Element } from "../lib/elements";

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function readClientLocaleData(): ClientCompareLocaleData | null {
  const el = document.querySelector<HTMLScriptElement>("#compare-i18n-data");
  if (!el?.textContent) return null;
  try {
    return JSON.parse(el.textContent) as ClientCompareLocaleData;
  } catch {
    return null;
  }
}

function renderComparison(
  cmp: Comparison,
  localeData: ClientCompareLocaleData | null,
): string {
  const basePath = localeData?.elementBasePath ?? "/element/";
  const heads = cmp.elements
    .map((el) => {
      const accent = CATEGORY_META[el.category].cssVar;
      const displayName = localeData?.names[el.symbol] ?? el.name;
      return `<th scope="col"><a href="${escapeHtml(basePath)}${escapeHtml(el.slug)}/"><span class="cmp-sym" style="--cmp-accent:var(${accent});">${escapeHtml(
        el.symbol,
      )}</span> ${escapeHtml(displayName)}</a></th>`;
    })
    .join("");

  const body = cmp.rows
    .map((row) => {
      const cells = row.values
        .map((v, i) => {
          const cls = row.maxIndex === i ? ' class="cmp-max"' : "";
          const inner = isScientificLtrValue(v)
            ? `<bdi dir="ltr">${escapeHtml(v)}</bdi>`
            : escapeHtml(v);
          return `<td${cls}>${inner}</td>`;
        })
        .join("");
      return `<tr><th scope="row">${escapeHtml(row.label)}</th>${cells}</tr>`;
    })
    .join("");

  return `<table class="cmp-table"><thead><tr><td></td>${heads}</tr></thead><tbody>${body}</tbody></table>`;
}

export function selectionValues(
  selection: Element[],
  slotCount: number,
): string[] | null {
  if (selection.length < MIN_COMPARE) return null;
  return Array.from({ length: slotCount }, (_, i) =>
    i < selection.length ? selection[i]!.slug : "",
  );
}

export function hintForSelection(
  chosenSlugs: string[],
  resolved: Element[],
  localeData?: Pick<
    ClientCompareLocaleData,
    "hintTwoDifferent" | "hintAtLeastTwo"
  > | null,
): string {
  if (resolved.length >= MIN_COMPARE) return "";
  const distinct = new Set(chosenSlugs.map((s) => s.toLowerCase())).size;
  return chosenSlugs.length >= MIN_COMPARE && distinct < MIN_COMPARE
    ? (localeData?.hintTwoDifferent ??
        "Pick two different elements to compare.")
    : (localeData?.hintAtLeastTwo ??
        "Pick at least two elements to compare.");
}

export function initCompare(): void {
  const selects = Array.from(
    document.querySelectorAll<HTMLSelectElement>(".js-compare-select"),
  );
  const result = document.querySelector<HTMLElement>(".js-compare-result");
  if (selects.length === 0 || !result) return;
  const target = result;
  const localeData = readClientLocaleData();

  function chosenSlugs(): string[] {
    return selects.map((s) => s.value).filter((v) => v.length > 0);
  }

  function syncUrl(els: Element[]): void {
    const ids = els.map((e) => e.slug).join(",");
    const url = new URL(window.location.href);
    url.searchParams.set("ids", ids);
    history.replaceState(null, "", url);
  }

  function update(): void {
    const chosen = chosenSlugs();
    const els = resolveComparisonSlugs(chosen);
    if (els.length < MIN_COMPARE) {
      target.innerHTML = `<p class="cmp-hint">${escapeHtml(hintForSelection(chosen, els, localeData))}</p>`;
      return;
    }
    const cmp = localeData
      ? buildComparison(els, localeData)
      : buildComparison(els);
    target.innerHTML = renderComparison(cmp, localeData);
    syncUrl(els);
  }

  const params = new URLSearchParams(window.location.search);
  const idsParam = params.get("ids");
  if (idsParam) {
    const initial = resolveComparisonSlugs(idsParam.split(","));
    const values = selectionValues(initial, selects.length);
    if (values) {
      values.forEach((v, i) => {
        if (selects[i]) selects[i]!.value = v;
      });
    }
    update();
  }

  for (const sel of selects) sel.addEventListener("change", update);
}
