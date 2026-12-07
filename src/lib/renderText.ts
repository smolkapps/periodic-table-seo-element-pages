/**
 * Lightweight, safe Markdown-to-HTML helper for curated editorial guides.
 * Escapes raw HTML before rendering inline code, bold, italic, and links.
 */

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function sanitizeHref(url: string): string {
  if (url.startsWith("/") || url.startsWith("https://") || url.startsWith("http://")) {
    return escapeHtml(url);
  }
  return "#";
}

export function renderInlineMarkdown(raw: string): string {
  // Extract markdown links and inline code spans before escaping, so URLs and code stay intact.
  const tokens: string[] = [];
  const placeholder = (html: string): string => {
    const idx = tokens.length;
    tokens.push(html);
    return `\u0000TOK${idx}\u0000`;
  };

  let s = raw.replace(/`([^`]+)`/g, (_m, code: string) =>
    placeholder(`<code>${escapeHtml(code)}</code>`),
  );

  s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_m, label: string, url: string) => {
    const href = sanitizeHref(url.trim());
    const inner = renderPlainFormatting(label);
    return placeholder(`<a href="${href}">${inner}</a>`);
  });

  s = renderPlainFormatting(s);
  return s.replace(/\u0000TOK(\d+)\u0000/g, (_m, idx: string) => tokens[Number(idx)] ?? "");
}

function renderPlainFormatting(raw: string): string {
  let s = escapeHtml(raw);
  s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  s = s.replace(/(^|[^*])\*([^*]+)\*(?!\*)/g, "$1<em>$2</em>");
  return s;
}

export function renderMarkdownBlocks(blocks: readonly string[]): string {
  const html: string[] = [];
  for (const block of blocks) {
    const trimmed = block.trim();
    if (/^###\s+/.test(trimmed)) {
      html.push(`<h3>${renderInlineMarkdown(trimmed.replace(/^###\s+/, ""))}</h3>`);
      continue;
    }
    const lines = block.split("\n").map((l) => l.trimEnd());
    if (lines.every((l) => /^\d+\.\s+/.test(l))) {
      const items = lines
        .map((l) => l.replace(/^\d+\.\s+/, ""))
        .map((item) => `<li>${renderInlineMarkdown(item)}</li>`)
        .join("");
      html.push(`<ol>${items}</ol>`);
    } else if (lines.every((l) => /^-\s+/.test(l))) {
      const items = lines
        .map((l) => l.replace(/^-\s+/, ""))
        .map((item) => `<li>${renderInlineMarkdown(item)}</li>`)
        .join("");
      html.push(`<ul>${items}</ul>`);
    } else {
      html.push(`<p>${renderInlineMarkdown(lines.join(" "))}</p>`);
    }
  }
  return html.join("\n");
}
