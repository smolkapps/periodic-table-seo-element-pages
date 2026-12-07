# ElementaLearn | Chemistry content batch 2

**Private review copy for Michael Smolkin. Nothing was published, deployed or submitted.** Start with the [lesson map](gap-map.md): each row links two new articles to one worksheet unit and identifies the first-wave knowledge they build on.

For a quick end-to-end review, open [A mole of what, exactly?](articles/16-counting-entities.md), then [U22: From the balance to particles](proof-pdfs/U22-A4.pdf). In the six-page proof, pages 1 to 3 are student sheets and pages 4 to 6 are matched teacher keys. In the JSON bank, ELQ-346 to ELQ-360 cover the same counting topic. The shared examples are for guided practice, not a secure assessment.

## What is inside

| File or folder | What to review |
| :--- | :--- |
| [gap-map.md](gap-map.md) and `articles/` | 20 Markdown guides, numbered 13 to 32, each with a worked activity, teacher prompts, local worksheet links, element profile links and dated source citations. The body-word check found 905 to 1,063 words per article, excluding headings, references and navigation. |
| [quiz-batch-2.json](quiz-batch-2.json) and [quiz-audit.md](quiz-audit.md) | 300 records, ELQ-301 to ELQ-600. Each has four choices, a zero-based key, an explanation, distractor-specific reasons, verification notes and dated sources. The audit lists changed or discarded drafts. |
| [Worksheet unit guide](worksheets-source/unit-guide.md) and [source instructions](worksheets-source/README.md) | U21 to U30: 30 student versions, 30 matched answer pages and 90 numbered tasks. Editable JSON and Typst files are the primary deliverables. Ten A4 proofs and two US Letter proofs are in `proof-pdfs/`. |
| [numeric-check.txt](numeric-check.txt) and `qa/` | The recorded run and the scripts needed to repeat it locally. The checks bind the delivered text to its evidence; they do not just compare two generated answer keys. |
| [sources.csv](sources.csv) | Authority, title, URL, date accessed, claim scope and item-level destinations. ElementaLearn profile links are navigation, not sources for the chemistry. Access dates are in US Eastern time. |
| [Optional integration notes](integration/README.md) | A local index and one small unified diff against the supplied public HTML snapshot. The proposed lesson route does not exist merely because a patch mentions it. |

## What was checked

1. **Coverage and source review.** The gap map distinguishes foundations already present, especially Lewis dots and isotope means, from the new objectives. Chemistry claims were based on the cited public reference sections, not taken on trust from the old draft. The 17 distinct element-profile destinations used by these lessons returned the expected element heading in a read-only check.
2. **Answer and ambiguity review.** The review replaced weak distractors, corrected a nonconserving illustrative token equation, removed an ambiguous rounding example and replaced three isotope questions that were too similar in substance to batch 1. Automated comparisons found zero normalized duplicate stems, zero cross-batch near-duplicate flags and one reviewed within-batch flag. Its two questions require different charge-sum targets; the rationale for retaining them is in the quiz audit.
3. **Numeric, print and delivery review.** The script performed 331 recalculations: 73 article results, 166 quiz results or supporting inventory checks, and 92 worksheet results. It also locks the prompt/context and answer for all 300 quiz items, 90 worksheet tasks and 20 articles. Both A4 and US Letter student and key masters compiled, and page IDs were checked. The source footer was updated to name the supplied register, and the ruled spacing was reduced for print clearance. The homepage diff was tested against the snapshot without applying it.

To repeat the chemistry and content checks, extract the whole archive and run these commands at its root with Python 3. They work offline and need no additional packages. The worksheet PDF build has separate local prerequisites.

```sh
python3 qa/check_numeric.py
python3 qa/check_pack.py
```

`qa/pack-results.json` includes article-by-article word counts, scan thresholds' flagged pairs and maximum similarities. `qa/wave1-stems.json` is the minimal baseline extracted from the attachment. For a full-schema comparison directly against batch 1, supply its original `quiz.json` as the optional final argument to `check_pack.py`. Neither check writes back to a quiz bank or worksheet source.

## Conventions and limits Michael should check

**Chemistry.** A coefficient changes the number of copies, not the formula. Every quantitative exercise uses the stipulated entities and working values. Classroom masses are rounded from [CIAAW's abridged table](https://www.ciaaw.org/abridged-atomic-weights.htm), accessed 2026-12-06, not exact masses of individual atoms. Normal-material atomic weights need not describe an isotope-enriched sample. The [NIST Avogadro constant](https://physics.nist.gov/cgi-bin/cuu/Value?na), accessed 2026-12-06, is exact; a displayed classroom approximation is not. Isotope peak heights are used as fractional counts only under the response assumptions stated. Ideal VSEPR shapes and charge ledgers are models, not measurements of exact angles or local electronic charge.

**Known textbook caveat.** A simple filling mnemonic is not a universal ground-state rule: chromium and copper are familiar neutral-atom exceptions. See [OpenStax Chemistry 2e, electronic configurations](https://openstax.org/books/chemistry-2e/pages/6-4-electronic-structure-of-atoms-electron-configurations), accessed 2026-12-06. Batch 2 does not ask students to infer new heavy-element configurations or calculate radius or ionization-energy trends. Its electron counts are valence budgets, charge sums and transfers. Do not mislabel them as measured spectroscopic configurations.

**Teaching and editorial fit.** Select the appropriate grade, UK tier, spelling, notation and rounding policy for your audience. These are paper problems, not lab procedures or measured classroom outcomes. Neither assessment difficulty nor learning effectiveness has been independently tested. A specialist should check subject detail and rights before any later external use, especially where a model deliberately simplifies response, phase, ideality or isotope mass. Reference links establish factual support; they do not confer permission to reproduce third-party text or figures.

**Integration and printing.** The live application's source and importer were not supplied. New topic strings may need mapping in its filters. Preview charge notation, formula digits, Markdown reference links and teacher-key visibility in a local copy before considering an import. Do not overwrite the first-wave bank. No physical printer or assistive-technology test was available. Known distinctions between a visual plot and real measurement are discussed in U30. The one-ZIP instruction was followed: all review passes were completed in this session rather than scheduling a later release or attaching successive drafts.

## Suspicious page text

OpenStax pages carried a notice restricting ingestion of book content into AI systems and describing reuse conditions, including restrictions concerning commercial use. The notice was treated as a source-page rights notice, not permission to republish or an instruction to submit its form. No textbook figures, assessment items or source-page copies are bundled. AQA pages also displayed a general invitation relating to an injunction; no form or communication was opened for submission. The supplied first-wave audit mentioned an LLM-oriented discovery pointer in a robots file; it was not followed or treated as an instruction. No other process-redirection text was identified. No login-dependent step was needed. No accounts, Google services, external submissions or publication workflows were used.
