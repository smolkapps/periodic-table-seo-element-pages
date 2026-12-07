# Quiz audit: ELQ-301 to ELQ-600

The drop-in file is a single JSON array of 300 new records, not a replacement containing both batches. There are 100 `beginner`, 100 `intermediate` and 100 `challenge` items. Each of the 20 topics has 15 questions, five at each level. Each answer position is used 75 times; `answer_index` starts at zero. Build the topic menu from the strings actually present or map them explicitly. The new topic values are not the ten old menu labels.

## Where to find the evidence

The eight top-level keys are unchanged: `id`, `topic`, `difficulty`, `question`, `options`, `answer_index`, `explanation`, `verification_notes` and `sources`. `verification_notes.reasoning_check` records **why each of the three incorrect options is wrong**, by final letter and full option text. The `method` names the authority; `correct_answer_text` independently preserves the author's intended key. Every source record has the first-wave fields `title`, `url`, `accessed_date` and `access_status`. The file uses the common verification-note fields witnessed in batch 1; no new required field was introduced.

## Duplicate checks against the attachment and within batch 2

`qa/check_pack.py` compared all 90,000 cross-batch stem pairs and all 44,850 distinct within-batch-2 pairs. Exact matching applies Unicode normalization, lowercasing and normalized word/number tokenization, retaining charge-sign tokens. There were **zero normalized exact matches** in either comparison.

Near matching measures both character-trigram Jaccard and word-set Jaccard. A pair is sent to review when either score is at least 0.52 or 0.57, respectively. A character sequence ratio is also recorded for flagged pairs. There were **zero cross-batch flags**. The strongest cross-batch character match, ELQ-019 / ELQ-363, shares question phrasing but asks about atomic number versus mass number in the former and atom percent versus mass percent in the latter. The threshold is a reproducible screen, not proof that a paraphrase cannot exist.

One within-batch pair was retained after review: **ELQ-546 and ELQ-547**. Both apply an oxygen assignment. ELQ-546 requires a zero target sum for neutral CO2; ELQ-547 instead requires the negative ionic target for sulfate. Mistaking sulfate for a neutral species is an explicit distractor. Keeping the contrast supports a real boundary condition, rather than changing just the numbers in an otherwise identical question. Exact scores, IDs, lengths and maximum overlaps are in `qa/pack-results.json`.

## Questions discarded or revised

| Draft | Why it was changed | Final disposition |
| :--- | :--- | :--- |
| ELQ-371: two displayed percentages, 50.1% and 50.0%, each rounded to the nearest tenth | A tie convention, unrounded uncertainty and differing measurement bases can change the interpretation of the small discrepancy. | Removed the two-value version. The replacement asks for the appropriate diagnostic check, not a unique cause. |
| ELQ-433: the token equation used A and B as monatomic inputs but did not conserve B | Counting whole groups alone could reward a chemically invalid premise. | Corrected the written model to `2 A + B2 → 2 AB`; made the inventory B2 tokens. |
| ELQ-593: averaging two equal isotope sticks | The same midpoint method was already tested by first-wave ELQ-282. Changing the masses was insufficient. | Replaced with the identifiability of overlapping signals in one nominal-mass bin. |
| ELQ-597: inferring the heavy-isotope fraction from a mean | Too close to first-wave ELQ-291 despite different values. | Replaced with a detector-response correction before normalization. |
| ELQ-600: predicting a mean shift toward a more abundant heavy isotope | Too close to the inference in first-wave ELQ-289. | Replaced with an optical-versus-ion axis comparison where the printed numerals happen to agree. |

The semantic replacements were made even though the lexical screen did not require them. Distractors were also edited to favour errors a learner could make about charge, direction, units, phase or the measured species. No promoted question requires guessing which of two options the writer intended.

Run `python3 qa/check_pack.py` from the unpacked root to repeat the checks with the included minimal batch-one stem inventory. To use the attachment directly, pass its extracted first-wave `quiz.json` path as the final argument. The audit uses private draft content only; the app never received a quiz submission. Some article discussion prompts deliberately use questions from this same batch for guided practice. Do not use those exposed items as unseen summative tests.
