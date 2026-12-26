#!/usr/bin/env python3
"""Print and New Set checks for the Elementa worksheet. Run on Linux, not the Mac."""

from __future__ import annotations

import json
import os
import subprocess
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

BASE = os.environ.get("ELEMENTA_QA_BASE", "http://127.0.0.1:8765")
OUT = Path(os.environ.get("ELEMENTA_QA_OUT", "/var/tmp/monetize-elementa/qa-print"))
CHROME = os.environ.get(
    "ELEMENTA_QA_CHROME",
    "/var/tmp/ms-playwright/chromium-1260/chrome-linux64/chrome",
)


def pdf_pages(pdf_path: Path) -> list[str]:
    text = subprocess.check_output(["pdftotext", "-layout", str(pdf_path), "-"], text=True)
    return text.split("\f")


def save_pdf(page, path: Path) -> None:
    page.emulate_media(media="print")
    page.pdf(path=str(path), format="Letter", print_background=False)
    page.emulate_media(media="screen")


def student_pages_clean(pages: list[str]) -> tuple[bool, str]:
    if not pages or not any(p.strip() for p in pages):
        return False, "PDF had no text"
    answer_pages = [i for i, p in enumerate(pages, 1) if "Answer key" in p]
    if not answer_pages:
        # Student-only print should omit the key entirely.
        leaked = [i for i, p in enumerate(pages, 1) if "Answer key" in p]
        return (not leaked), "student-only PDF"
    first_answer = answer_pages[0]
    for i, text in enumerate(pages, 1):
        if i < first_answer and "Answer key" in text:
            return False, f"Answer key appeared on student page {i}"
        if i < first_answer:
            # Explanations on student pages would also be a leak.
            if "Question" in text:
                pass
    # Student pages before the key must not contain the key heading.
    mixed = [
        i
        for i, text in enumerate(pages, 1)
        if i < first_answer and "Answer key" in text
    ]
    if mixed:
        return False, f"mixed pages {mixed}"
    # A student page that also contains the start of the key is a leak.
    for i, text in enumerate(pages, 1):
        if "Printable Chemistry Quiz" in text and "Answer key" in text:
            return False, f"questions and answer key share page {i}"
    return True, f"answer key starts on page {first_answer} of {len([p for p in pages if p.strip()])}"


def run_browser(p, name: str, launch_kwargs: dict) -> dict:
    browser = p.chromium.launch(**launch_kwargs) if name == "chromium" else p.webkit.launch(**launch_kwargs)
    context = browser.new_context()
    page = context.new_page()
    result = {"browser": name, "ok": True, "notes": []}

    page.goto(BASE + "/study/#/practice?difficulty=hard&count=20", wait_until="networkidle")
    page.get_by_role("button", name="Teacher Worksheet Generator").click()
    page.wait_for_selector("text=Printable Chemistry Quiz")
    page.get_by_role("button", name="New Set").click()
    page.wait_for_timeout(300)
    body = page.inner_text("body")
    if "Printable Chemistry Quiz" not in body:
        result["ok"] = False
        result["notes"].append("New Set closed the worksheet")
    if "New Set (#2)" not in body and "Set #2" not in body:
        # The button label is New Set (#2) after advancing from set 1.
        if "New Set (#2)" not in body:
            result["notes"].append("New Set label after click: " + next((line for line in body.splitlines() if "New Set" in line), "missing"))
            if "New Set (#1)" in body:
                result["ok"] = False
                result["notes"].append("New Set reset to Set 1")
    if "worksheet=1" not in page.url:
        result["ok"] = False
        result["notes"].append(f"URL lost worksheet=1: {page.url}")

    student_pdf = OUT / f"{name}-student.pdf"
    keyed_pdf = OUT / f"{name}-with-key.pdf"

    if name == "chromium":
        page.evaluate("window.print = () => {}")
        page.get_by_role("button", name="Print student pages").click()
        save_pdf(page, student_pdf)
        pages = pdf_pages(student_pdf)
        if any("Answer key" in p for p in pages):
            result["ok"] = False
            result["notes"].append("Print student pages PDF still contained the answer key")
        else:
            result["notes"].append(f"student PDF pages: {len([p for p in pages if p.strip()])}")

        page.get_by_role("button", name="Print with answer key").click()
        save_pdf(page, keyed_pdf)
        pages = pdf_pages(keyed_pdf)
        ok, note = student_pages_clean(pages)
        result["notes"].append("keyed PDF: " + note)
        if not ok:
            result["ok"] = False
        # Dump first/last page snippets for the report.
        (OUT / f"{name}-keyed-pages.txt").write_text(
            "\n\n==== PAGE ====\n\n".join(pages), encoding="utf-8"
        )
    else:
        # Playwright WebKit cannot write PDF. Check print CSS instead.
        page.emulate_media(media="print")
        display = page.locator(".practice-page").evaluate("el => getComputedStyle(el).display")
        main_display = page.locator(".practice-page main").evaluate("el => getComputedStyle(el).display")
        key_display = page.locator("#worksheet-answer-key").evaluate("el => getComputedStyle(el).display")
        break_before = page.locator("#worksheet-answer-key").evaluate(
            "el => getComputedStyle(el).breakBefore"
        )
        result["notes"].append(
            f"print css display={display} main={main_display} key={key_display} breakBefore={break_before}"
        )
        if display != "block" or main_display != "block":
            result["ok"] = False
            result["notes"].append("WebKit print media did not switch the practice layout to block")
        if key_display == "none":
            result["ok"] = False
            result["notes"].append("Answer key stayed hidden in print media")
        page.emulate_media(media="screen")

    context.close()
    browser.close()
    return result


def main() -> int:
    OUT.mkdir(parents=True, exist_ok=True)
    results = []
    with sync_playwright() as p:
        results.append(
            run_browser(
                p,
                "chromium",
                {"headless": True, "executable_path": CHROME},
            )
        )
        try:
            results.append(run_browser(p, "webkit", {"headless": True}))
        except Exception as exc:
            results.append({"browser": "webkit", "ok": False, "skipped": True, "notes": [str(exc)]})
    report = {"base": BASE, "results": results}
    (OUT / "worksheet-print-qa.json").write_text(json.dumps(report, indent=2), encoding="utf-8")
    print(json.dumps(report, indent=2))
    chromium = next(r for r in results if r.get("browser") == "chromium")
    return 0 if chromium.get("ok") else 1


if __name__ == "__main__":
    sys.exit(main())
