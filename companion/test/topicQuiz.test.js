import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { populateWorksheetPrintDocument } from "../src/lib/worksheetPrint.js";

test("topicQuizBank.json provides 600 validated questions across 30 topics and 3 levels", () => {
  const bank = JSON.parse(
    fs.readFileSync(path.resolve("src/data/topicQuizBank.json"), "utf8")
  );
  assert.equal(bank.topics.length, 30);
  assert.equal(bank.questions.length, 600);

  const ids = new Set();
  for (const [idx, topic] of bank.topics.entries()) {
    const expectedPerDiff = idx < 10 ? 10 : 5;
    for (const diff of ["easy", "standard", "hard"]) {
      const subset = bank.questions.filter(
        (q) => q.topic === topic.id && q.difficulty === diff
      );
      assert.equal(
        subset.length,
        expectedPerDiff,
        `${topic.id} ${diff} should have ${expectedPerDiff} questions`
      );
    }
  }

  for (const q of bank.questions) {
    assert.ok(!ids.has(q.id), `Duplicate question ID ${q.id}`);
    ids.add(q.id);
    assert.equal(q.options.length, 4);
    assert.ok(q.answer_index >= 0 && q.answer_index < 4);
    assert.ok(q.explanation.length > 10);
    assert.ok(Array.isArray(q.sources) && q.sources.length > 0);
  }
});

test("Practice.jsx keeps student worksheet output free of inline Answer Key text", () => {
  const src = fs.readFileSync(path.resolve("src/pages/Practice.jsx"), "utf8");
  assert.match(src, /Student worksheet \(no keys\)/);
  assert.match(src, /worksheetMode === "student"/);
  assert.match(src, /printWorksheetIsolated/);
  assert.doesNotMatch(src, /Answer Key: \{q\.target\.name\}/);
});

test("populateWorksheetPrintDocument omits answer explanations in student mode and includes them in key mode", () => {
  const makeNode = (tag) => {
    const node = {
      tagName: tag,
      textContent: "",
      className: "",
      type: "",
      children: [],
      append(...items) {
        this.children.push(...items);
      },
      replaceChildren(...items) {
        this.children = [...items];
      },
    };
    return node;
  };
  const collectText = (node) =>
    [node.textContent || "", ...(node.children || []).map(collectText)].join(" ");

  const sampleQuestions = [
    {
      prompt: "Which element has Z=8?",
      correctSlug: "oxygen",
      explanation: "UNIQUE_KEY_MARKER_EXPLANATION",
      options: [
        { slug: "nitrogen", label: "Nitrogen" },
        { slug: "oxygen", label: "Oxygen" },
      ],
    },
  ];

  const studentDoc = {
    title: "",
    documentElement: { lang: "" },
    head: makeNode("head"),
    body: makeNode("body"),
    createElement: makeNode,
  };
  populateWorksheetPrintDocument(studentDoc, sampleQuestions, "student");
  const studentText = collectText(studentDoc.body);
  assert.match(studentText, /Which element has Z=8\?/);
  assert.match(studentText, /Nitrogen/);
  assert.doesNotMatch(studentText, /UNIQUE_KEY_MARKER_EXPLANATION/);
  assert.doesNotMatch(studentText, /Answer:/);

  const keyDoc = {
    title: "",
    documentElement: { lang: "" },
    head: makeNode("head"),
    body: makeNode("body"),
    createElement: makeNode,
  };
  populateWorksheetPrintDocument(keyDoc, sampleQuestions, "key");
  const keyText = collectText(keyDoc.body);
  assert.match(keyText, /Answer: Oxygen/);
  assert.match(keyText, /UNIQUE_KEY_MARKER_EXPLANATION/);
});
