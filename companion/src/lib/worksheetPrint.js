/**
 * Isolated same-origin worksheet printing so app chrome and answer keys
 * cannot leak into student printouts via CSS overrides.
 */

function createElement(doc, tag, text) {
  const node = doc.createElement(tag);
  if (text !== undefined) node.textContent = text;
  return node;
}

/**
 * Populate a target Document with either a student worksheet (options only)
 * or a teacher answer key (answer + explanation).
 */
export function populateWorksheetPrintDocument(targetDoc, questions, mode = "student") {
  const isKey = mode === "key";
  const headingText = isKey ? "Teacher answer key" : "Student chemistry worksheet";
  targetDoc.title = headingText;
  if (targetDoc.documentElement) {
    targetDoc.documentElement.lang = "en";
  }

  const style = targetDoc.createElement("style");
  style.textContent =
    "@page{margin:16mm}body{font:12pt/1.5 Georgia,serif;color:#151515;margin:0}h2{font:700 18pt system-ui,sans-serif;margin:0 0 12pt}li{break-inside:avoid;margin-bottom:10pt}.opts{margin-top:4pt}.ans{display:block;margin-top:4pt}";
  targetDoc.head.replaceChildren(style);

  const section = createElement(targetDoc, "section");
  section.className = "el-print-paper";
  section.append(createElement(targetDoc, "h2", `${headingText} (${questions.length} ${questions.length === 1 ? "Question" : "Questions"})`));

  const list = createElement(targetDoc, "ol");
  for (const q of questions) {
    const row = createElement(targetDoc, "li");
    row.append(createElement(targetDoc, "p", q.prompt));
    if (isKey) {
      const correctOpt = q.options.find((o) => o.slug === q.correctSlug);
      const ans = createElement(targetDoc, "strong", `Answer: ${correctOpt?.label || q.target?.name || ""}`);
      ans.className = "ans";
      row.append(ans);
      if (q.explanation) {
        row.append(createElement(targetDoc, "p", q.explanation));
      }
    } else {
      const opts = createElement(targetDoc, "ol");
      opts.type = "A";
      opts.className = "opts";
      for (const opt of q.options) {
        opts.append(createElement(targetDoc, "li", opt.label));
      }
      row.append(opts);
    }
    list.append(row);
  }
  section.append(list);
  targetDoc.body.replaceChildren(section);
}

/**
 * Print the selected worksheet questions inside a temporary isolated iframe.
 * Falls back to window.print() if iframe printing is unavailable in the host.
 */
export function printWorksheetIsolated(questions, mode = "student", doc = typeof document !== "undefined" ? document : null) {
  if (!doc || !Array.isArray(questions) || questions.length === 0) return;
  const frame = doc.createElement("iframe");
  frame.title = "Selected worksheet print version";
  frame.style.cssText = "position:fixed;width:1px;height:1px;bottom:0;left:0;border:0";
  doc.body.append(frame);

  const targetDoc = frame.contentDocument;
  const frameWin = frame.contentWindow;
  if (!targetDoc || !frameWin || typeof frameWin.print !== "function") {
    frame.remove();
    if (typeof window !== "undefined" && typeof window.print === "function") {
      window.print();
    }
    return;
  }

  populateWorksheetPrintDocument(targetDoc, questions, mode);
  frameWin.addEventListener("afterprint", () => frame.remove(), { once: true });
  frameWin.focus();
  frameWin.print();
}
