import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

describe("Teacher worksheet print contract", () => {
  it("keeps student questions free of inline answers and prints the key on a later page", () => {
    const practice = fs.readFileSync(path.resolve("src/pages/Practice.jsx"), "utf8");
    const css = fs.readFileSync(path.resolve("src/index.css"), "utf8");

    assert.match(practice, /worksheet=1|searchParams.get\("worksheet"\)/);
    assert.match(practice, /Show answer key/);
    assert.match(practice, /Print student pages/);
    assert.match(practice, /Print with answer key/);
    assert.match(practice, /className="worksheet-question/);
    assert.match(practice, /className=\{`worksheet-answers/);
    assert.match(practice, /keepWorksheet/);
    assert.match(practice, /params.get\("worksheet"\) === "1"/);
    assert.doesNotMatch(
      practice,
      /worksheet-question[\s\S]{0,500}q\.explanation/,
      "student question cards must not print the explanation beside the prompt",
    );
    assert.match(css, /@media print/);
    assert.match(css, /\.worksheet-answers/);
    assert.match(css, /break-before:\s*page/);
    assert.match(css, /\.screen-hide-answers/);
    assert.match(css, /display:\s*block\s*!important/);
    assert.match(css, /print-student-only/);
    assert.match(css, /break-inside:\s*avoid/);
    assert.match(css, /\.worksheet-options/);
    assert.match(practice, /worksheet-options/);
    assert.match(practice, /correctSlug/);
  });
});
