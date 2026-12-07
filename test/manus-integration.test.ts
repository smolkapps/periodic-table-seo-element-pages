import { describe, it, expect } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { WORKSHEET_UNITS } from "../src/lib/worksheets";
import { STUDY_GUIDES } from "../src/lib/guides";
import { QUIZ_QUESTIONS, QUIZ_TOPICS } from "../src/lib/quiz";

const DIST = join(process.cwd(), "dist");
const hasBuild = existsSync(DIST);
const d = hasBuild ? describe : describe.skip;

describe("Manus editorial data invariants", () => {
  it("provides 30 quiz topics and 600 validated four-choice questions", () => {
    expect(QUIZ_TOPICS).toHaveLength(30);
    expect(QUIZ_QUESTIONS).toHaveLength(600);
    const ids = new Set<string>();
    for (const q of QUIZ_QUESTIONS) {
      expect(ids.has(q.id)).toBe(false);
      ids.add(q.id);
      expect(q.options).toHaveLength(4);
      expect(q.answer_index).toBeGreaterThanOrEqual(0);
      expect(q.answer_index).toBeLessThan(4);
      expect(q.explanation.length).toBeGreaterThan(10);
      expect(q.sources.length).toBeGreaterThan(0);
    }
  });

  it("provides 30 worksheet units and 32 study guides", () => {
    expect(WORKSHEET_UNITS).toHaveLength(30);
    expect(STUDY_GUIDES).toHaveLength(32);
    for (const u of WORKSHEET_UNITS) {
      expect(u.levels).toHaveLength(3);
    }
  });
});

d("Manus static build output", () => {
  it("renders editorial profiles, H2 outlines, and LearningResource JSON-LD on element pages", () => {
    const ox = readFileSync(join(DIST, "element", "oxygen", "index.html"), "utf8");
    expect(ox).toContain("<h2>Occurrence, uses, and context</h2>");
    expect(ox).toContain("Profile references");
    expect(ox).not.toContain("<h3>Place in the periodic table</h3>");
    expect(ox).toContain('"@type":["Article","LearningResource"]');
    const blocks = [...ox.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(
      (m) => JSON.parse(m[1]!) as Record<string, unknown>,
    );
    const graphBlock = blocks.find((b) => Array.isArray(b["@graph"]));
    expect(graphBlock).toBeDefined();
  });

  it("emits /practice/ with static level guidance, 10 topics, and hidden-by-default sample answers", () => {
    const html = readFileSync(join(DIST, "practice", "index.html"), "utf8");
    expect(html).toContain("<title>Periodic Table Practice Quizzes | ElementaLearn</title>");
    expect(html).toContain('<link rel="canonical" href="https://elementalearn.com/practice/"');
    expect(html).toContain("<h1>Periodic Table Practice Quizzes</h1>");
    expect(html).toContain("<details class=\"sample-reveal\">");
    expect(html).not.toContain("\u2014");
    const decoded = html.replaceAll("&amp;", "&");
    for (const topic of QUIZ_TOPICS) {
      expect(decoded).toContain(topic.label);
    }
  });

  it("emits /worksheets/ and all 30 unit detail pages with real PDFs and LearningResource JSON-LD", () => {
    const indexHtml = readFileSync(join(DIST, "worksheets", "index.html"), "utf8");
    expect(indexHtml).toContain("<title>Printable Chemistry Worksheets &amp; Answer Keys | ElementaLearn</title>");
    expect(indexHtml).toContain('<link rel="canonical" href="https://elementalearn.com/worksheets/"');
    expect(indexHtml).not.toContain("\u2014");

    for (const unit of WORKSHEET_UNITS) {
      const unitHtml = readFileSync(join(DIST, "worksheets", unit.slug, "index.html"), "utf8");
      expect(unitHtml).toContain(`<link rel="canonical" href="https://elementalearn.com/worksheets/${unit.slug}/"`);
      expect(unitHtml).toContain('"@type":["CreativeWork","LearningResource"]');
      expect(unitHtml).not.toContain("\u2014");
      expect(existsSync(join(DIST, unit.a4_unit_pdf.replace(/^\//, "")))).toBe(true);
      expect(existsSync(join(DIST, unit.letter_unit_pdf.replace(/^\//, "")))).toBe(true);
    }

    for (const paper of ["a4", "us-letter"]) {
      expect(existsSync(join(DIST, "worksheets", paper, "batch2-students.pdf"))).toBe(true);
      expect(existsSync(join(DIST, "worksheets", paper, "batch2-keys.pdf"))).toBe(true);
      expect(existsSync(join(DIST, "worksheets", paper, "batch2-complete-students-then-keys.pdf"))).toBe(true);
    }
  });

  it("emits /guides/ and all 32 study guide pages with references and JSON-LD", () => {
    const indexHtml = readFileSync(join(DIST, "guides", "index.html"), "utf8");
    expect(indexHtml).toContain("<title>Chemistry Study &amp; Teaching Guides | ElementaLearn</title>");
    expect(indexHtml).not.toContain("\u2014");

    for (const guide of STUDY_GUIDES) {
      const guideHtml = readFileSync(join(DIST, "guides", guide.slug, "index.html"), "utf8");
      expect(guideHtml).toContain(`<link rel="canonical" href="https://elementalearn.com/guides/${guide.slug}/"`);
      expect(guideHtml).toContain('"@type":["Article","LearningResource"]');
      expect(guideHtml).not.toContain("\u2014");
      expect(guideHtml).not.toContain("### ");
    }
  });

  it("emits /learn/batch-2/ lesson index and footer link", () => {
    const batch2Html = readFileSync(join(DIST, "learn", "batch-2", "index.html"), "utf8");
    expect(batch2Html).toContain('<link rel="canonical" href="https://elementalearn.com/learn/batch-2/"');
    expect(batch2Html).toContain("U21: Formula detective");
    expect(batch2Html).toContain("U30: Two spectra, two questions");
    expect(batch2Html).not.toContain("\u2014");

    const homeHtml = readFileSync(join(DIST, "index.html"), "utf8");
    expect(homeHtml).toContain('href="/learn/batch-2/"');
  });

  it("includes /practice/, /worksheets/, and /guides/ in sitemap and llms.txt, and static HTML in /study/", () => {
    const sitemap = readFileSync(join(DIST, "sitemap-0.xml"), "utf8");
    expect(sitemap).toContain("https://elementalearn.com/practice/");
    expect(sitemap).toContain("https://elementalearn.com/worksheets/");
    expect(sitemap).toContain("https://elementalearn.com/guides/");
    expect(sitemap).toContain(`https://elementalearn.com/worksheets/${WORKSHEET_UNITS[0]!.slug}/`);
    expect(sitemap).toContain(`https://elementalearn.com/guides/${STUDY_GUIDES[0]!.slug}/`);

    const llms = readFileSync(join(DIST, "llms.txt"), "utf8");
    expect(llms).toContain("https://elementalearn.com/practice/");
    expect(llms).toContain("https://elementalearn.com/worksheets/");
    expect(llms).toContain("https://elementalearn.com/guides/");

    const studyHtml = readFileSync(join(DIST, "study", "index.html"), "utf8");
    expect(studyHtml).toContain('<h1 id="study-intro-title">Chemistry Study Lab</h1>');
    expect(studyHtml).toContain('id="study-introduction"');
    expect(studyHtml).toContain('href="/worksheets/"');
  });

  it("emits all 30 /practice/<topic>/ pages with 5 visible questions and Quiz JSON-LD", () => {
    for (const topic of QUIZ_TOPICS) {
      const topicHtml = readFileSync(join(DIST, "practice", topic.id, "index.html"), "utf8");
      expect(topicHtml).toContain(`<link rel="canonical" href="https://elementalearn.com/practice/${topic.id}/"`);
      expect(topicHtml).toContain('"@type":["Quiz","LearningResource"]');
      expect(topicHtml).toContain('"@type":"Question"');
      expect(topicHtml).not.toContain("\u2014");
      expect((topicHtml.match(/<details class="sample-reveal">/g) ?? []).length).toBe(5);
    }
  });

  it("emits Group 16, Period 2, and Periodic Trends pages and includes them in sitemap and llms.txt", () => {
    const g16 = readFileSync(join(DIST, "groups", "16", "index.html"), "utf8");
    expect(g16).toContain("Group 16: the oxygen family");
    expect(g16).toContain('href="/element/livermorium/"');
    expect(g16).not.toContain("\u2014");

    const p2 = readFileSync(join(DIST, "periods", "2", "index.html"), "utf8");
    expect(p2).toContain("Period 2: lithium to neon");
    expect(p2).toContain('href="/element/neon/"');
    expect(p2).not.toContain("\u2014");

    const trends = readFileSync(join(DIST, "periodic-trends", "index.html"), "utf8");
    expect(trends).toContain("Periodic trends");
    for (const prop of ["electronegativity", "ionization-energy", "covalent-radius"]) {
      const propHtml = readFileSync(join(DIST, "periodic-trends", prop, "index.html"), "utf8");
      expect(propHtml).toContain(`<link rel="canonical" href="https://elementalearn.com/periodic-trends/${prop}/"`);
      expect(propHtml).not.toContain("\u2014");
    }

    const cm = readFileSync(join(DIST, "element", "curium", "index.html"), "utf8");
    expect(cm).toContain("pds.nasa.gov/data/mpfr-m-apxs-2-edr-v1.0/mprv_0001/document/apxsinst.htm");

    const og = readFileSync(join(DIST, "element", "oganesson", "index.html"), "utf8");
    expect(og).toContain("predicted ground-state configuration");

    const ws1 = readFileSync(join(DIST, "worksheets", "u01-read-an-element-tile", "index.html"), "utf8");
    expect(ws1).toContain("Try a sample problem");
    expect(ws1).toContain("Do not send the full booklet to students");
    expect(ws1).toContain("Teacher notes");

    const sitemap = readFileSync(join(DIST, "sitemap-0.xml"), "utf8");
    expect(sitemap).toContain("https://elementalearn.com/practice/periodic-trends/");
    expect(sitemap).toContain("https://elementalearn.com/groups/16/");
    expect(sitemap).toContain("https://elementalearn.com/periods/2/");
    expect(sitemap).toContain("https://elementalearn.com/periodic-trends/electronegativity/");

    const llms = readFileSync(join(DIST, "llms.txt"), "utf8");
    expect(llms).toContain("https://elementalearn.com/groups/16/");
    expect(llms).toContain("https://elementalearn.com/periods/2/");
    expect(llms).toContain("https://elementalearn.com/periodic-trends/");
  });
});
