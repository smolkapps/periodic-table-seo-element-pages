# ElementaLearn | Editorial review pack

**First complete edition · 6 December 2026 · Prepared for Michael Smolkin.** Extract the entire zip before opening a Markdown link. No installation is needed to read the content or print the PDFs. These are review files, not changes to the live site. Nothing was posted, sent, deployed or submitted to an external service.

## Start here

**For the site owner:** Read [the audit](audit.md), then filter [the 24 fixes](fixes.csv) to P1. Start with A01 and A02: give practice quizzes and printable worksheets their own crawlable landing pages. Keep the working app links and the static element URLs. The audit distinguishes actual routes, proposed routes, local mobile tests and unknown field results.

**For a teacher:** Start with [Isotope detective](articles/07-isotope-detective.md). Pair it with unit 20, *Isotope mixtures and weighted means*, in [A4](worksheets/A4/units/U20-students-and-keys.pdf) or [US Letter](worksheets/US-Letter/units/U20-students-and-keys.pdf). In each unit PDF, print pages 1 to 3 for students and reserve pages 4 to 6 for their keys. Use the [print map](worksheets/print-map.csv) to select a single level or find the same page in a full pack. Open the teacher guide in the chosen size for the scope, sequence and sources.

**For an editor or developer:** Open [the element source inventory](element-sources.csv). Each of the 118 entries has a Markdown page and the same cited body in [elements.json](elements/elements.json), keyed by atomic number as a string. `url_path` is the current element route. `body` excludes the title, references and navigation. Inline source numbers map to the record’s `sources` list. The group field is null where the reference lists a series instead of a numeric group. Keep source dates and prediction labels when importing.

## What is included

- `elements/`: 118 original profiles of 150 to 250 words, plus the JSON collection. Configurations describe isolated neutral atoms, not compounds. Lawrencium has a specific evidence note. The darmstadtium and roentgenium pages explain why PubChem and RSC predictions differ.
- `worksheets/`: 20 units on 10 topics. Each has **Foundation, Apply and Challenge** versions, for 60 different student sheets and 60 matching key pages per paper size. The size folders include separate student and key packs, individual units and by-level packs. Edit the materials in `worksheets/source/` to rebuild, rather than changing a PDF by hand.
- [quiz.json](quiz.json): 300 four-choice questions on 10 topics, with explanations, verification notes and dated sources. `answer_index` is zero-based: `options[answer_index]` is the correct choice. The bank contains 100 questions at each of beginner, intermediate and challenge. Configurations in the quiz use ASCII occupancy notation, such as `2p4`. Its emphasis is on main-group elements rather than transition-metal exceptions. Keep explanations and verification fields hidden until after the learner responds.
- `articles/`: 12 student and teacher guides, each within the requested 900 to 1,400 words. Each includes a worked activity, dated sources, a related element profile and both paper sizes of a relevant worksheet.
- [Outreach drafts](outreach-drafts/README.md): teacher email, community discussion draft, X thread, participation plan and one-page flyer in both sizes. For new accounts, the recommendation is to participate without promotion. Do not treat the draft as permission to post it.

## What Michael should check

Before publishing, have a chemistry teacher review course conventions, the proposed difficulty labels and the answer explanations. Proof one unit on an actual school printer. Confirm the content import preserves superscripts, bracketed citation numbers, existing canonical URLs and the difference between site links and package-relative links. The local files link to draft teaching resources that are not represented as live. No classroom trial, actual printer test, Search Console data, analytics, field Core Web Vitals or conversion results were available. No accounts were created and no Google sign-in was attempted.

Review passes covered (1) source extraction and electron accounting, (2) scientific and editorial corrections, including trace natural occurrence and isotope-specific uses, and (3) links, file parity, quiz structure and print pagination. Public references carry access dates; invented learner responses and model datasets in the lessons are teaching examples, not measured results.

## Suspicious page text

No agent-directed instruction was found in the supplied homepage snapshot or the ElementaLearn pages inspected. Some OpenStax pages carried a footer about large language model training, ingestion and requests for permission to incorporate content into AI offerings. This was a source reuse notice, not a task instruction. The guides and exercises are original, not copied chapters. No permission form or other external form was submitted.
