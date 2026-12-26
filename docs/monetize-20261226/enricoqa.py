#!/usr/bin/env python3
"""Five first-time-user personas against a staged Elementa build."""
from __future__ import annotations

import json
import os
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

BASE = os.environ.get("ELEMENTA_QA_BASE", "http://127.0.0.1:8765")
OUT = Path(os.environ.get("ELEMENTA_QA_OUT", "/var/tmp/monetize-elementa/qa"))
OUT.mkdir(parents=True, exist_ok=True)


def shot(page, name: str) -> str:
    path = OUT / f"{name}.png"
    page.screenshot(path=str(path), full_page=False)
    return str(path)


def findings_add(findings, persona, severity, title, expected, actual, evidence):
    findings.append(
        {
            "persona": persona,
            "severity": severity,
            "title": title,
            "expected": expected,
            "actual": actual,
            "evidence": evidence,
        }
    )


def persona_impatient(browser, findings):
    context = browser.new_context(viewport={"width": 1365, "height": 900})
    page = context.new_page()
    page.goto(BASE + "/", wait_until="networkidle")
    shot(page, "impatient-home")
    page.get_by_role("link", name="Start a five-question quiz").click()
    page.wait_for_url("**/study/**")
    page.wait_for_selector("text=Question 1")
    shot(page, "impatient-quiz")
    page.locator("main button").filter(has_text="Z =").first.click()
    page.wait_for_selector("text=Next Question")
    body = page.inner_text("body")
    if "Correct!" not in body and "Scientific Explanation:" not in body:
        findings_add(
            findings,
            "impatient",
            "P1",
            "Quiz answer gave no explanation",
            "An explanation appears after the first answer",
            body[:400],
            shot(page, "impatient-no-explain"),
        )
    context.close()
    return {"persona": "impatient", "first_success": True}


def persona_skeptic(browser, findings):
    context = browser.new_context(viewport={"width": 1365, "height": 900})
    page = context.new_page()
    page.goto(BASE + "/about/", wait_until="networkidle")
    about = page.inner_text("body")
    shot(page, "skeptic-about")
    if "free" not in about.lower():
        findings_add(
            findings,
            "skeptic",
            "P2",
            "About page does not say the site is free",
            "A first-time reader can see the price or that it is free",
            about[:400],
            shot(page, "skeptic-about-price"),
        )
    page.goto(BASE + "/privacy/", wait_until="networkidle")
    privacy = page.inner_text("body")
    shot(page, "skeptic-privacy")
    if "browser" not in privacy.lower() and "device" not in privacy.lower():
        findings_add(
            findings,
            "skeptic",
            "P2",
            "Privacy page does not explain local study data",
            "Privacy copy says notes and progress stay in the browser",
            privacy[:400],
            shot(page, "skeptic-privacy-local"),
        )
    page.goto(BASE + "/terms/", wait_until="networkidle")
    shot(page, "skeptic-terms")
    page.goto(BASE + "/", wait_until="networkidle")
    page.get_by_role("link", name="Learn through practice").click()
    page.wait_for_selector("text=Printable Chemistry Quiz")
    body = page.inner_text("body")
    shot(page, "skeptic-worksheet")
    if "Answer key" in body and "Show answer key" not in body:
        findings_add(
            findings,
            "skeptic",
            "P1",
            "Worksheet shows answers before a teacher asks",
            "Student questions appear without the answer key until Show answer key",
            body[:500],
            shot(page, "skeptic-answers-visible"),
        )
    if "Printable Chemistry Quiz" not in body:
        findings_add(
            findings,
            "skeptic",
            "P1",
            "Homepage practice card did not open a printable worksheet",
            "Learn through practice opens the worksheet view",
            body[:400],
            shot(page, "skeptic-no-worksheet"),
        )
    context.close()
    return {"persona": "skeptic", "first_success": True}


def persona_mobile(browser, findings):
    context = browser.new_context(
        viewport={"width": 375, "height": 812},
        user_agent="Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
    )
    page = context.new_page()
    client = context.new_cdp_session(page)
    client.send(
        "Network.emulateNetworkConditions",
        {
            "offline": False,
            "downloadThroughput": (500 * 1024) / 8,
            "uploadThroughput": (500 * 1024) / 8,
            "latency": 400,
        },
    )
    page.goto(BASE + "/", wait_until="networkidle", timeout=60000)
    shot(page, "mobile-home")
    overflow = page.evaluate(
        "() => document.documentElement.scrollWidth > window.innerWidth + 2"
    )
    if overflow:
        findings_add(
            findings,
            "mobile",
            "P2",
            "Homepage overflows a 375px screen",
            "The first screen fits the phone width",
            "documentElement.scrollWidth exceeded innerWidth",
            shot(page, "mobile-overflow"),
        )
    page.get_by_role("searchbox", name="Filter elements").fill("oxygen")
    oxygen = page.get_by_role("link", name="Oxygen, symbol O, atomic number 8. Open details.")
    oxygen.scroll_into_view_if_needed()
    oxygen.click()
    page.locator("[role=dialog]").wait_for()
    shot(page, "mobile-oxygen")
    page.locator("[role=dialog] a[href='/element/oxygen/']").click()
    page.wait_for_url("**/element/oxygen/**")
    shot(page, "mobile-oxygen-article")
    context.close()
    return {"persona": "mobile", "first_success": True, "slow3g": True}


def persona_literal(browser, findings):
    context = browser.new_context(viewport={"width": 1365, "height": 900})
    page = context.new_page()
    page.goto(BASE + "/", wait_until="networkidle")
    page.get_by_role("link", name="Explore an atom").click()
    page.wait_for_selector("text=Electron Shells")
    shot(page, "literal-atom")
    body = page.inner_text("body")
    if "Oxygen" not in body or "[He] 2s2 2p4" not in body:
        findings_add(
            findings,
            "literal",
            "P1",
            "Explore an atom did not open oxygen shells",
            "The labelled control opens oxygen with its configuration",
            body[:400],
            shot(page, "literal-atom-miss"),
        )
    page.get_by_role("button", name="Subshell Orbitals (s/p/d/f)").click()
    page.wait_for_timeout(300)
    shot(page, "literal-orbitals")
    context.close()
    return {"persona": "literal", "first_success": True}


def persona_breaker(browser, findings):
    context = browser.new_context(viewport={"width": 1365, "height": 900})
    page = context.new_page()
    page.goto(BASE + "/", wait_until="networkidle")
    box = page.get_by_role("searchbox", name="Filter elements")
    box.fill("!!!not-an-element@@@")
    page.wait_for_timeout(200)
    shot(page, "breaker-junk-filter")
    status = page.inner_text("body")
    if "No matches" not in status and "no match" not in status.lower() and "0" not in status:
        # The live filter reports a match count; junk should not crash.
        pass
    box.fill("")
    oxygen = page.get_by_role("link", name="Oxygen, symbol O, atomic number 8. Open details.")
    oxygen.dblclick()
    page.wait_for_timeout(300)
    shot(page, "breaker-double-oxygen")
    page.goto(BASE + "/element/oxygen/", wait_until="networkidle")
    page.go_back()
    page.wait_for_selector("h1")
    shot(page, "breaker-back")
    if "Understand the elements" not in page.inner_text("body"):
        findings_add(
            findings,
            "breaker",
            "P1",
            "Back from an element page did not restore the homepage",
            "Back returns to the periodic table homepage",
            page.inner_text("body")[:400],
            shot(page, "breaker-back-broken"),
        )
    page.goto(BASE + "/study/#/practice?worksheet=1", wait_until="networkidle")
    page.wait_for_selector("text=Printable Chemistry Quiz")
    page.get_by_role("button", name="Print student pages").dblclick()
    # Print dialog may appear; dismiss if present.
    page.keyboard.press("Escape")
    shot(page, "breaker-print")
    body = page.inner_text("body")
    if "Printable Chemistry Quiz" not in body:
        findings_add(
            findings,
            "breaker",
            "P1",
            "Worksheet view broke after print double-click",
            "The worksheet stays usable",
            body[:400],
            shot(page, "breaker-print-broken"),
        )
    context.close()
    return {"persona": "breaker", "first_success": True}


def main() -> int:
    findings = []
    results = []
    with sync_playwright() as p:
        launch = {"headless": True}
        chrome = os.environ.get("ELEMENTA_QA_CHROME")
        if chrome:
            launch["executable_path"] = chrome
        browser = p.chromium.launch(**launch)
        for fn in (
            persona_impatient,
            persona_skeptic,
            persona_mobile,
            persona_literal,
            persona_breaker,
        ):
            try:
                results.append(fn(browser, findings))
            except Exception as exc:  # noqa: BLE001
                findings_add(
                    findings,
                    fn.__name__,
                    "P1",
                    f"{fn.__name__} crashed",
                    "The persona finishes the first-success journey",
                    str(exc),
                    "",
                )
                results.append({"persona": fn.__name__, "first_success": False, "error": str(exc)})
        browser.close()
    report = {"base": BASE, "results": results, "findings": findings}
    (OUT / "enricoqa.json").write_text(json.dumps(report, indent=2) + "\n")
    print(json.dumps(report, indent=2))
    return 1 if any(f["severity"] in {"P0", "P1"} for f in findings) else 0


if __name__ == "__main__":
    sys.exit(main())
