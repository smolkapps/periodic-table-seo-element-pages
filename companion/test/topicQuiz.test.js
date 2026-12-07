import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

test("topicQuizBank.json provides 300 validated questions across 10 topics and 3 levels", () => {
  const bank = JSON.parse(
    fs.readFileSync(path.resolve("src/data/topicQuizBank.json"), "utf8")
  );
  assert.equal(bank.topics.length, 10);
  assert.equal(bank.questions.length, 300);

  for (const topic of bank.topics) {
    for (const diff of ["easy", "standard", "hard"]) {
      const subset = bank.questions.filter(
        (q) => q.topic === topic.id && q.difficulty === diff
      );
      assert.equal(
        subset.length,
        10,
        `${topic.id} ${diff} should have 10 questions`
      );
    }
  }

  for (const q of bank.questions) {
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
  assert.doesNotMatch(src, /Answer Key: \{q\.target\.name\}/);
});
