/**
 * Client-side glue for the interactive periodic table on `/` and `/<locale>/`.
 *
 * Reads localized templates and the localized `/element/` base path from
 * `data-*` attributes emitted by `PeriodicTable.astro` / `HomePage.astro`,
 * falling back to English defaults when omitted (e.g. in JSDOM unit tests).
 */

import { SITE } from "../config";
import { shareOrCopy, shareFeedback, type SharePayload, type ShareOutcome } from "../lib/share";
import {
  isNavKey,
  nextCellIndex,
  firstVisibleIndex,
  type NavCell,
} from "../lib/grid-nav";

declare global {
  interface Window {
    umami?: { track: (event: string, data: Record<string, string>) => void };
  }
}

interface PanelState {
  slug: string;
  symbol: string;
  name: string;
  number: string;
  category: string;
  mass: string;
}

const articleCache = new Map<string, string>();

function normalizeSearch(text: string, lang: string): string {
  const lowered = lang ? text.toLocaleLowerCase(lang) : text.toLowerCase();
  const base = lowered
    .replace(/[A-Za-z\u00C0-\u024F\u1E00-\u1EFF]/g, (ch) =>
      ch.normalize("NFD").replace(/[\u0300-\u036f]/g, ""),
    )
    .replace(/[أإآ]/g, "ا")
    .replace(/[\u064B-\u065F]/g, "");
  return lang === "hi"
    ? base.normalize("NFD").replace(/\u093C/g, "").replace(/\u0901/g, "\u0902")
    : base;
}

function tpl(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (m, k: string) =>
    Object.prototype.hasOwnProperty.call(vars, k) ? String(vars[k]) : m,
  );
}

export function initInteractiveTable(): void {
  const search = document.querySelector<HTMLInputElement>("#pt-search");
  const searchStatus = document.querySelector<HTMLElement>(".js-search-status");
  const table = document.querySelector<HTMLElement>(".js-periodic-table");
  const cells = Array.from(
    document.querySelectorAll<HTMLAnchorElement>(".js-cell"),
  );
  const backdrop = document.querySelector<HTMLElement>(".js-backdrop");
  const panel = document.querySelector<HTMLElement>(".js-panel");
  const panelTitle = document.querySelector<HTMLElement>(".js-panel-title");
  const panelSub = document.querySelector<HTMLElement>(".js-panel-sub");
  const panelBody = document.querySelector<HTMLElement>(".js-panel-body");
  const panelShare = document.querySelector<HTMLButtonElement>(".js-panel-share");
  const panelMore = document.querySelector<HTMLAnchorElement>(".js-panel-more");
  const panelClose = document.querySelector<HTMLButtonElement>(".js-panel-close");
  const toast = document.querySelector<HTMLElement>(".js-toast");

  if (!panel || !backdrop || !panelBody) return;

  const elementBase =
    panel.dataset.elementBase ?? `${import.meta.env.BASE_URL || "/"}element/`;
  const msgNoMatches =
    table?.dataset.msgNoMatches ??
    "No elements match “{query}”. Press Escape to clear.";
  const msgShownCount =
    table?.dataset.msgShownCount ?? "{shown} of {total} elements shown";
  const msgElementSub = panel.dataset.msgElementSub ?? "Element {number}";
  const msgLoading = panel.dataset.msgLoading ?? "Loading article…";
  const msgUnavailable =
    panel.dataset.msgUnavailable ??
    "Article unavailable. Open the full page instead.";
  const msgLoadError =
    panel.dataset.msgLoadError ??
    "Could not load the article here. Use “Show more →” to open the full page.";
  const shareTitleTpl =
    panel.dataset.shareTitleTpl ??
    `{name} ({symbol}): Electron Configuration, Properties & Quiz | ${SITE.name}`;
  const shareTextTpl =
    panel.dataset.shareTextTpl ??
    "{name}: element {number} on the periodic table.";

  function localizedToast(outcome: ShareOutcome): string {
    if (outcome === "shared" && toast?.dataset.msgShared) {
      return toast.dataset.msgShared;
    }
    if (outcome === "copied" && toast?.dataset.msgCopied) {
      return toast.dataset.msgCopied;
    }
    if (outcome === "unavailable" && toast?.dataset.msgUnavailable) {
      return toast.dataset.msgUnavailable;
    }
    return shareFeedback(outcome);
  }

  let lastFocused: HTMLElement | null = null;
  let current: PanelState | null = null;

  const navCells = (): NavCell[] =>
    cells.map((c) => ({
      x: Number(c.dataset.x),
      y: Number(c.dataset.y),
      hidden: c.hidden,
    }));

  function setTabStop(index: number): void {
    cells.forEach((c, i) => {
      c.tabIndex = i === index ? 0 : -1;
    });
  }

  if (cells.length > 0) setTabStop(0);

  table?.addEventListener("keydown", (e) => {
    const target = e.target as HTMLElement;
    if (!target.classList.contains("js-cell") || !isNavKey(e.key)) return;
    const from = cells.indexOf(target as HTMLAnchorElement);
    const to = nextCellIndex(navCells(), from, e.key);
    if (to === null) {
      e.preventDefault();
      return;
    }
    e.preventDefault();
    setTabStop(to);
    cells[to]?.focus();
  });

  table?.addEventListener("focusin", (e) => {
    const target = e.target as HTMLElement;
    if (!target.classList.contains("js-cell")) return;
    const i = cells.indexOf(target as HTMLAnchorElement);
    if (i !== -1) setTabStop(i);
  });

  function applyFilter(): void {
    if (!search) return;
    const lang = document.documentElement.lang || "";
    const q = normalizeSearch(search.value.trim(), lang);
    let shown = 0;
    for (const cell of cells) {
      const hay = cell.dataset.search ?? "";
      cell.hidden = q.length > 0 && !hay.includes(q);
      if (!cell.hidden) shown++;
    }
    table?.classList.toggle("filtering", q.length > 0);
    if (searchStatus) {
      searchStatus.textContent =
        q.length === 0
          ? ""
          : shown === 0
            ? tpl(msgNoMatches, { query: search.value.trim() })
            : tpl(msgShownCount, { shown, total: cells.length });
    }
    const stop = cells.findIndex((c) => c.tabIndex === 0);
    if (stop === -1 || cells[stop]!.hidden) {
      const first = firstVisibleIndex(navCells());
      if (first !== null) setTabStop(first);
    }
  }

  search?.addEventListener("input", applyFilter);
  search?.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && search.value !== "") {
      e.preventDefault();
      search.value = "";
      applyFilter();
    }
  });

  let toastTimer: ReturnType<typeof setTimeout> | undefined;
  function showToast(msg: string): void {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  function elementHref(slug: string): string {
    return `${elementBase}${slug}/`;
  }

  function openPanel(state: PanelState, trigger: HTMLElement): void {
    current = state;
    window.umami?.track("element-open", { element: state.slug });
    lastFocused = trigger;
    if (panelTitle) {
      panelTitle.textContent =
        document.documentElement.dir === "rtl"
          ? `${state.name} (\u2066${state.symbol}\u2069)`
          : `${state.name} (${state.symbol})`;
    }
    if (panelSub) {
      panelSub.textContent = tpl(msgElementSub, { number: state.number });
    }
    if (panelMore) panelMore.href = elementHref(state.slug);

    backdrop!.classList.add("open");
    panel!.classList.add("open");
    panel!.inert = false;
    document.body.style.overflow = "hidden";
    panelClose?.focus();

    void loadArticle(state.slug);
  }

  function closePanel(): void {
    backdrop!.classList.remove("open");
    panel!.classList.remove("open");
    panel!.inert = true;
    document.body.style.overflow = "";
    current = null;
    lastFocused?.focus();
  }

  panel.addEventListener("keydown", (e) => {
    if (e.key !== "Tab") return;
    const focusables = Array.from(
      panel!.querySelectorAll<HTMLElement>(
        'button, a[href], [tabindex]:not([tabindex="-1"])',
      ),
    ).filter((el) => el.offsetParent !== null);
    if (focusables.length === 0) return;
    const first = focusables[0]!;
    const last = focusables[focusables.length - 1]!;
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });

  async function loadArticle(slug: string): Promise<void> {
    if (!panelBody) return;
    const url = elementHref(slug);
    const cached = articleCache.get(url);
    if (cached) {
      panelBody.innerHTML = cached;
      return;
    }
    const p = document.createElement("p");
    p.className = "loading";
    p.textContent = msgLoading;
    panelBody.replaceChildren(p);
    try {
      const res = await fetch(url, { credentials: "same-origin" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const html = await res.text();
      const doc = new DOMParser().parseFromString(html, "text/html");
      const article = doc.querySelector(".article");
      if (article) {
        const markup = article.outerHTML;
        articleCache.set(url, markup);
        if (current?.slug === slug) panelBody.innerHTML = markup;
      } else if (current?.slug === slug) {
        const fallback = document.createElement("p");
        fallback.textContent = msgUnavailable;
        panelBody.replaceChildren(fallback);
      }
    } catch {
      if (current?.slug === slug) {
        const err = document.createElement("p");
        err.textContent = msgLoadError;
        panelBody.replaceChildren(err);
      }
    }
  }

  for (const cell of cells) {
    cell.addEventListener("click", (event) => {
      if (
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      event.preventDefault();
      openPanel(
        {
          slug: cell.dataset.slug ?? "",
          symbol: cell.dataset.symbol ?? "",
          name: cell.dataset.name ?? "",
          number: cell.dataset.number ?? "",
          category: cell.dataset.shareCategory ?? cell.dataset.category ?? "",
          mass: cell.dataset.mass ?? "",
        },
        cell,
      );
    });
  }

  panelShare?.addEventListener("click", async () => {
    if (!current) return;
    const payload: SharePayload = {
      title: tpl(shareTitleTpl, {
        name: current.name,
        symbol: current.symbol,
        number: current.number,
      }),
      text: tpl(shareTextTpl, {
        name: current.name,
        symbol: current.symbol,
        number: current.number,
        category: current.category,
        mass: current.mass,
      }),
      url: new URL(elementHref(current.slug), window.location.origin).href,
    };
    const outcome = await shareOrCopy(navigator, payload);
    showToast(localizedToast(outcome));
  });

  panelClose?.addEventListener("click", closePanel);
  backdrop.addEventListener("click", closePanel);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && panel.classList.contains("open")) closePanel();
  });

  wireStandaloneShareButtons(showToast);
}

export function wireStandaloneShareButtons(
  showToast: (msg: string) => void,
): void {
  const toast = document.querySelector<HTMLElement>(".js-toast");
  const buttons = document.querySelectorAll<HTMLButtonElement>(".js-share");
  for (const btn of buttons) {
    btn.addEventListener("click", async () => {
      const payload: SharePayload = {
        title: btn.dataset.shareTitle ?? document.title,
        text: btn.dataset.shareText ?? "",
        url: btn.dataset.shareUrl ?? window.location.href,
      };
      const outcome = await shareOrCopy(navigator, payload);
      const msg =
        outcome === "shared" && toast?.dataset.msgShared
          ? toast.dataset.msgShared
          : outcome === "copied" && toast?.dataset.msgCopied
            ? toast.dataset.msgCopied
            : outcome === "unavailable" && toast?.dataset.msgUnavailable
              ? toast.dataset.msgUnavailable
              : shareFeedback(outcome);
      showToast(msg);
    });
  }
}
