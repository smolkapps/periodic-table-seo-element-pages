# ElementaLearn SEO and conversion audit

**The highest-value change is to give students and teachers crawlable entry pages for practice and printable worksheets, without replacing the working study app.** The homepage and sampled element pages already serve useful static HTML. In contrast, `/study/` initially serves a JavaScript shell with no H1, educational body content, or content links. Most practice, atom-view, and saved-deck links use fragments such as `/study/#/practice`. These screens work in a browser, but should not be treated as separate search landing pages. Google specifically recommends against fragments for loading distinct page content. Implement A01 and A02 before expanding schema. [1] [2] [3] [21]

Prepared by Manus AI. Public observations and reference access date: **December 6, 2026**. Recommendations are review-ready specifications, not deployed changes. Fix IDs below match `fixes.csv`. P1 means the next implementation cycle, P2 means the following cycle, and P3 means a polish or measurement task. No claim here establishes actual index coverage, traffic, conversion rate, or field Core Web Vitals.

## Preserve what already works

The supplied homepage snapshot and the independently fetched live homepage were byte-for-byte identical, with SHA-256 `dccb937f94f5c6fb431486dab56124d7631b9ca55df05a216ae9548312c80bdd`. The snapshot has no supplied capture timestamp, so this proves equality at inspection, not when either version was published. The live page contains 118 real element links, a useful no-account message, an accessible search label, a skip link, `WebSite` schema and an `ItemList` of the 118 elements. Its third-party video uses `preload="none"` and does not request the video until activated. Keep these strengths. [1]

Oxygen, hydrogen and oganesson all returned HTTP 200 with meaningful initial content, unique titles, a self-referencing canonical, source links, a `ChemicalSubstance` node and a `BreadcrumbList`. The same-group links and previous/next element links already exist. Oganesson explicitly distinguishes its predicted solid phase from a measured bulk sample and distinguishes `[294]` from a CIAAW standard atomic weight. Preserve those caveats when inserting new copy. Do not create a generic replacement that erases them. [4] [5] [6]

`robots.txt` allows crawling and points to the working `/sitemap-index.xml`. That index points to `/sitemap-0.xml`, which contains **126 unique URLs**, including 118 element pages and the existing oxygen/sulfur guide. `/sitemap.xml` returns 404, but that is not a defect because the advertised sitemap works. A deliberately nonexistent public route returned a real 404 with `noindex,nofollow`; this is not a soft 404. Oxygen and that nonexistent route also returned the expected 200 and 404 statuses with `Googlebot` and `Twitterbot` User-Agent strings. These are response-parity checks, not proof of a real Google crawl. [4] [7] [8] [9]

## Student and teacher pathways

### A01 and A03: expose practice intent without sacrificing the fast start

The homepage's `Start a five-question quiz` link correctly opens `/study/#/practice?focus=trends&count=5`. At a 390 × 844 viewport, the rendered app showed `Question 1 of 5` with `Periodic Trends & Valence` selected. The oxygen page's `Quiz on Oxygen` link correctly applies `Element Focus: Oxygen (O)`, and the app honestly reports four unique questions rather than padding the set with repeats. These are working journeys, not broken deep links. No answer was selected or submitted during this audit. [1] [4] [3]

The gap is the absence of a crawlable practice introduction and a predictable teacher destination. Add the **proposed** `/practice/` page with H1 `Periodic Table Practice Quizzes`, a short explanation of the three levels, example questions visible in HTML, an account-free notice and an explicit CTA into the existing five-question screen. Keep the homepage's direct quiz CTA for visitors who want to start immediately. Add a nearby secondary text link, `Choose a practice topic`, pointing to the proposed landing page. Do not redirect every existing direct-start link through an extra page.

The current `/study/` app also renders element-specific article content and updates its title on `/study/#/element/oxygen`. Its static counterpart `/element/oxygen/` must remain the canonical public reference page. Do not add every app state, selected metric, or saved deck to the sitemap. Saved notes and quiz history should remain local, not prerendered into public pages.

### A02 and A04: create a teacher route and separate student sheets from keys

The homepage says users can print worksheets, but its feature link enters the general practice screen. `Teacher Worksheet Generator` appears there as a button, not a public landing-page link. The shipped app bundle implements a `Print / Save PDF` button using `window.print()` and renders `Answer Key:` inside each question card. This establishes an implementation risk for assigning a student-only sheet; it does not prove what a final printed page looks like. The generator and print controls were not invoked. No paper-size or pagination claim is made. [1] [3]

Add the **proposed** `/worksheets/` page, linked from the homepage, global navigation and practice page. Each worksheet card should state its learning objective, difficulty, question count, paper sizes, whether it includes a student version, and where the separate key is. Publish the new pack only after Michael reviews it. Provide direct HTML links to the reviewed A4 and US Letter student PDFs and separate answer-key PDFs. For the existing generator, offer `Student worksheet` and `Answer key` modes and use print CSS to exclude answers in student mode. Proposed individual route example: `/worksheets/periodic-table-basics/`; this route was not found in the current sitemap and is not represented as existing.

Recommended teacher journey: homepage `Printable worksheets` → proposed worksheet catalog → worksheet detail with objective and preview → chosen paper-size student PDF → optional separate key. Acceptance is task completion without entering a quiz, logging in, or changing a local study deck.

### A05: move reference access ahead of optional media on mobile

At 390 × 844 CSS pixels, the homepage's periodic-table scroll region began **1,675 pixels below the page top**. A stacked features section and a large optional external-video block precede it. The table is inside a 350-pixel-wide horizontal scroll region containing an 880-pixel grid. This is contained scrolling, not whole-page overflow. The cropped mobile screenshot shows truncated element names, so retain the filter and add a clear `List view` option rather than shrinking the table further. [1]

Keep the quiz CTA in the first screen, add `Find an element` linking to `#element-search`, and move the video after the element lookup or collapse its promotional description. Link a visible `List view` to the existing `/elements/` directory. Provide a focusable, named horizontal scroll region with a visible `Swipe or scroll to see all groups` hint. Acceptance: keyboard access to all cells and the list alternative, no document-level horizontal scrolling at 320, 390 and 768 pixels, and a visible lookup link in the first mobile screen. Do not claim the video itself caused measured slowness: no video bytes were loaded in these lab runs.

## Exact title, description and heading specifications

### A06: homepage and directory

The current homepage title is `ElementaLearn: Periodic Table and Chemistry Practice`. Its description is `Explore an interactive periodic table with all 118 elements, comparisons, electron shells and orbitals, quizzes, and printable chemistry worksheets.` Its H1 is `Understand the elements. Then test yourself.` These are present and accurate; there is no missing-title defect. Keep the friendly H1 and use the proposed title `Interactive Periodic Table & Chemistry Practice | ElementaLearn` to lead with the primary task. Proposed description: `Explore all 118 elements, compare properties, practise chemistry quizzes and print worksheets. Free to use, with no account required.` This is an editorial test, not a guaranteed ranking uplift. [1]

The directory currently uses `All Elements | ElementaLearn`. Change it to `All 118 Chemical Elements: Names & Symbols | ElementaLearn`. Use description `Browse all 118 chemical elements by name, symbol and category. Open each element for its electron configuration, properties and sources.` Keep its category sections and all existing element links. Add visible group and period hub links only once those proposed pages actually exist. [10]

### A07 and A08: element template

Current sampled title pattern: `{Name} ({Symbol}): Electron Configuration, Properties & Quiz | ElementaLearn`. The exact oxygen title is `Oxygen (O): Electron Configuration, Properties & Quiz | ElementaLearn`. Oxygen's current description is `Oxygen (O): ground-state configuration [He] 2s2 2p4, Pauling electronegativity 3.44, first ionization energy 1313.9 kJ/mol.` Hydrogen and oganesson use the same fact-led pattern, omitting unknown measurements. [4] [5] [6]

Recommended title pattern: `{Name} ({Symbol}): Properties & Electron Configuration | ElementaLearn`. Removing `Quiz` avoids making every reference snippet compete for practice intent. Keep the working on-page quiz CTA. Exact oxygen description: `Learn about oxygen (O), its electron configuration, properties and uses. Explore its shells, compare related elements and try a focused quiz.` Only use `uses` after the reviewed educational copy actually includes uses. Until then keep the existing accurate description. Oganesson alternative after copy review: `Explore oganesson (Og), its predicted electron configuration and place in group 18. Learn which properties are measured and which remain uncertain.` This requires the page to make the prediction status of configuration explicit, not just the phase caveat.

Current sampled heading order is H1 `{Name}`, followed by H3 `Place in the periodic table`, H3 `Electron configuration and trends`, H3 `Discovery and isotopes`, H3 `Sources`, then H2 `Other elements in group N`. Promote the four peer H3 headings to H2. For the new copy, use H2 `What is {Name}?`, `Where it is found and used`, `Electron configuration explained`, `Misconceptions and uncertainties`, `Sources` and `Related elements`. Existing fact-table captions are not a substitute for a coherent article outline. Acceptance: one meaningful H1, no skipped rank in the article outline, superscripts or accessible equivalent notation, and caveats retained for predicted or unmeasured properties.

### A09: comparison tool

Current title: `Compare elements | ElementaLearn`. Current description: `Compare chemical elements side by side: atomic mass, category, group, period, electron configuration, and discovery. Choose any two or three of the 118 elements. Defaults to Iron, Gold, Oxygen.` Suggested title: `Compare Chemical Elements Side by Side | ElementaLearn`. Suggested description: `Compare two or three elements by atomic number, atomic mass, group, period and electron configuration. Open each element for its sources.` [11]

`/compare/?ids=oxygen,sulfur` initially serves the default iron/gold/oxygen table, then JavaScript correctly replaces it with oxygen/sulfur. Its canonical remains `/compare/`. Retain that canonical strategy for arbitrary tool configurations and do not index every permutation. Label the no-JavaScript default clearly. Use the existing `/oxygen-and-sulfur/` article as the crawlable destination for that specific educational question, rather than introducing a competing comparison URL. If curated pair pages are added later, each needs unique initial HTML and a self-canonical. [11] [12]

### A10: study and proposed resource templates

Current `/study/` title: `ElementaLearn: Interactive Periodic Table and Chemistry Study Lab`. Current description: `Explore all 118 chemical elements: atomic structure, electron shells, periodic trends, side-by-side comparisons, and leveled chemistry quizzes. Works offline; study progress stays on your device.` Preserve the app. Add a static introductory H1 `Chemistry Study Lab` and body links outside the app mount so the initial response is useful before scripts load. Do not remove that fallback on hydration before the app is ready. Offline operation was not tested and should not be expanded into stronger marketing claims. [2]

For **proposed** `/practice/`, title `Periodic Table Practice Quizzes | ElementaLearn`; description `Practise element names, electron configurations and periodic trends. Choose a level, see explanations and keep progress on your own device.`

For **proposed** `/worksheets/`, title `Printable Chemistry Worksheets & Answer Keys | ElementaLearn`; description `Choose printable chemistry worksheets by topic and difficulty, with separate answer keys and A4 or US Letter student sheets. No account required.` Publish this wording only when those files and choices are available.

For a **proposed** worksheet detail, title `{Topic} Worksheet & Answer Key | ElementaLearn`; description `Practise {specific learning objective} with a {reviewed difficulty} worksheet. Download the student sheet and separate answer key in A4 or US Letter.` Substitute reviewed content, not empty placeholders. Add one H1, H2 `Learning objective`, `Download student worksheet`, `Answer key` and `Related practice`. Do not add invented grade alignment, completion times, teacher endorsements or curriculum certifications.

## A11 through A14: schema that matches the visible resource

The homepage already has `WebSite` and a 118-item `ItemList`. Sampled element pages have `ChemicalSubstance` and `BreadcrumbList`. The study shell has no JSON-LD. The existing oxygen/sulfur guide has `FAQPage` and `BreadcrumbList`, with one question that matches its visible short answer. There is no justification for mass-adding `FAQPage` or `Quiz` to all 118 reference pages. [1] [2] [4] [12]

**A12, important current-policy correction:** Google's official documentation changelog says FAQ rich results stopped appearing on May 7, 2026, and their documentation was removed in June 2026. Do not promise FAQ search enhancements or spend implementation time adding FAQ markup for that benefit. The existing guide's visible question and answer can remain useful; its matching `FAQPage` markup is optional semantic metadata, not a current Google FAQ-rich-result strategy. [13]

Use `LearningResource` as an additional type on a real educational work, as Schema.org recommends, not as a substitute for every primary type. For a reviewed element article, connect the `WebPage` to an article resource and the existing chemical subject. The pattern below is **proposed**, not currently deployed. It intentionally omits unverified author-review credentials, dates and curriculum alignment. [14]

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://elementalearn.com/element/oxygen/#page",
      "url": "https://elementalearn.com/element/oxygen/",
      "name": "Oxygen (O): Properties & Electron Configuration",
      "mainEntity": {"@id": "https://elementalearn.com/element/oxygen/#lesson"}
    },
    {
      "@type": ["Article", "LearningResource"],
      "@id": "https://elementalearn.com/element/oxygen/#lesson",
      "headline": "Oxygen: properties and electron configuration",
      "inLanguage": "en",
      "isAccessibleForFree": true,
      "learningResourceType": "Reference article",
      "teaches": "Interpret oxygen's ground-state electron configuration",
      "about": {"@id": "https://elementalearn.com/element/oxygen/#substance"},
      "mainEntityOfPage": {"@id": "https://elementalearn.com/element/oxygen/#page"}
    },
    {
      "@type": "ChemicalSubstance",
      "@id": "https://elementalearn.com/element/oxygen/#substance",
      "name": "Oxygen",
      "alternateName": "O",
      "identifier": "8",
      "url": "https://elementalearn.com/element/oxygen/"
    }
  ]
}
```

On a proposed worksheet detail, use `CreativeWork` plus `LearningResource`, truthful `learningResourceType: "Worksheet"`, `teaches`, `educationalLevel`, `inLanguage` and `isAccessibleForFree`. Put the student PDFs under `encoding` with `MediaObject`, `encodingFormat: "application/pdf"` and their real published `contentUrl` values. Represent a separate key as a related creative work. Do not emit nonexistent download URLs. On the worksheet index, use `CollectionPage` with an `ItemList` of actual resource pages.

A13: for the multiple-choice app, `Quiz` can describe an actual visible quiz semantically, but it does not establish Google education Q&A carousel eligibility. Current Google guidance requires immediately visible flashcard questions, `eduQuestionType: "Flashcard"` and a truthful `acceptedAnswer` for each `Question` under `Quiz.hasPart`. Do not label multiple-choice questions as flashcards to fit the feature. If Michael later creates a distinct static flashcard page, mark up only the visible, verified flashcards on that leaf page. Do not expose the entire 300-question JSON bank as page schema if users cannot see it there. [15]

A14 acceptance: parse all JSON-LD locally, resolve every `@id` reference, confirm types and properties against current Schema.org definitions, compare answers and learning outcomes with visible text, and reject references to unpublished files. No Rich Results Test, validator-site submission, Search Console operation or deployment was performed in this audit.

## A15 and A16: link elements, groups, periods and trends deliberately

The existing element template already links siblings in the same numbered group, chronological neighbors by atomic number, the comparison tool, the app's atom model and a focused quiz. Oxygen also links the existing oxygen/sulfur article. Keep these links. The missing layer is explicit, crawlable explanation hubs for groups, periods and trends, not more unstructured links to every element. [4] [5] [6]

**Proposed routes**, not found in the current sitemap: `/groups/16/`, `/periods/2/`, `/periodic-trends/`, `/periodic-trends/electronegativity/`, `/periodic-trends/ionization-energy/` and `/periodic-trends/covalent-radius/`. Start with the hubs needed by the reviewed guides and worksheets. Do not generate empty pages for every group and period just to claim coverage.

On `/element/oxygen/`, link the group label to proposed `/groups/16/`, the period label to proposed `/periods/2/`, and each measured property label to its explanatory trend page. The group hub should link its actual member element pages and the existing oxygen/sulfur article. The period hub should link its member elements and a clearly caveated trend explanation. Trend hubs should link worked examples, related worksheets and the existing interactive chart state. Use `covalent radius`, not an unqualified `atomic radius`, when that is the dataset being plotted. Include exceptions and unavailable values instead of presenting every trend as a universal rule.

Acceptance: every new hub has a distinct learning objective and initial HTML, at least one inbound contextual link, member links that resolve, and a path back to related practice. New pages enter the sitemap only when they return 200, are self-canonical and are intended to be indexed. No personalized or hash-state URLs belong there.

## A17 through A20: mobile and performance evidence

Local browser checks used headless system Chromium, Playwright, 1× device scale factor and **390 × 844** and **1365 × 900** CSS-pixel viewports. Navigation was read-only. Requests other than GET or HEAD and third-party requests were blocked, and service workers were blocked. This deliberately excludes analytics and third-party delivery costs and is not a full production performance score. No Lighthouse, PageSpeed Insights, CrUX, analytics dashboard, or logged-in service was used.

All seven inspected states at each viewport rendered without a page JavaScript exception. Document scroll width equaled viewport width in all fourteen checks. This does not mean every contained table fits: the mobile homepage grid is 880 pixels wide inside its 350-pixel region, and the mobile oxygen/sulfur comparison table measured about 383 pixels inside a 350-pixel content area. The latter can be horizontally scrolled but the screenshot clips the second column without a visible scrolling hint. Add a labeled keyboard-focusable wrapper, an obvious scroll hint and a sticky row-label column, or use a stacked comparison view on narrow screens. Do not describe contained overflow as whole-page layout failure. [1] [11]

A18: the mobile quiz topic and level buttons measured 38 pixels high, and `Teacher Worksheet Generator` measured 34 pixels high. The static element Share button measured about 34.5 pixels high. Increase these frequent controls to at least 44 × 44 CSS pixels as a product usability target and preserve visible focus. This is not a claim that every smaller control necessarily fails WCAG, whose exceptions and spacing rules require separate evaluation. Static navigation wraps onto a second line on mobile, but it remains visible and usable.

A second performance pass ran **three fresh-context, cache-disabled navigations per page** at 390 × 844, 4× CPU slowdown, 150 ms emulated latency, 200,000 bytes/s download and 93,750 bytes/s upload. Third-party requests and service workers remained blocked. These are local synthetic conditions, not device hardware measurements or user field data.

Homepage Largest Contentful Paint values were **4,076 ms, 804 ms and 792 ms**, median **804 ms**. Practice-entry values were **1,692 ms, 1,632 ms and 1,632 ms**, median **1,632 ms**. Cumulative Layout Shift was **0 in all six runs** during the observation window. The first homepage run had a substantially slower response path, so the median alone must not be used to claim uniformly fast delivery. Unthrottled exploratory runs also varied markedly between viewports and were not used to compare mobile with desktop speed.

The practice page required a single script with **149,733 encoded response-body bytes** and approximately **488,995 uncompressed bytes**, plus **15,023 encoded bytes** of CSS. It recorded two long tasks per throttled run, roughly **56 to 57 ms** and **187 to 189 ms**. The static homepage response was approximately **75,843 decoded bytes** and its encoded body measured **13,396 bytes** in the exploratory browser run. Encoding and transport overhead are different quantities; none of these are field download totals. [1] [2]

A19 exact fix: retain the tiny static reference shell, render meaningful study/practice HTML before app execution, and split the app so an opening practice screen does not eagerly require atom-visualization, saved-deck and unrelated view code. Inspect the production bundle before deciding which chemistry data are necessary for question generation; do not blindly split essential question data. Acceptance: under the same repeatable conditions, three-run median LCP at most 2.5 seconds, CLS at most 0.1, no new hydration failures, and no essential task that blocks the main thread for more than 200 ms in those runs. These are implementation budgets, not a claim of a current field pass.

A20 exact fix: retain click-to-load external video and verify no media request before activation. Measure a separate first-party production-like pass with the school's approved third-party policy and a blocked-analytics pass. Investigate slow-response outliers before spending effort on an autoplay or video-compression change that cannot explain these tests. INP requires interactions and a representative field distribution; it was not measured. No real-user percentile is available.

## A21 through A24: factual consistency, trust and release checks

The product listing at `smolkapps.com` uses `Elementa`, while the destination uses `ElementaLearn`. This is not a broken referral: both `Explore Elementa` and `Open study lab` link to the correct public destination. Standardize the visible label to `ElementaLearn (Elementa)` during a transition and keep `alternateName: "Elementa"` on the homepage `WebSite` node. Do not replace the brand with unrelated keyword-heavy names. [16]

A22: the site's `/llms.txt` describes the comparison tool as comparing melting/boiling points, electronegativity, atomic radius and ionization energy. The inspected static `/compare/` tool instead displayed atomic number, symbol, atomic mass, category, group, period, phase, electron configuration, discovery and notability. The app has additional trend views, but the text should say which tool exposes which fields. Synchronize the machine-readable catalog with actual visible capabilities and the reviewed source data. Google states that `llms.txt` is not required for Google Search and does not improve its rankings, so this is factual consistency work, not a substitute for crawlable pages. [11] [17] [13]

A23: the about, privacy and terms pages already explain local storage, model limitations and separate analytics. Preserve these distinctions. Never change the homepage's local-progress claim into `no third-party requests` or `no tracking`: the public privacy page explicitly documents Umami, Cloudflare and optional X/Twitter media. Keep a classroom-facing link to this policy on the proposed worksheet catalog. Do not invent school privacy certification or source-organization endorsement. [18] [19] [20]

Before publication, run a local route manifest check for every new page and download: HTTP status, unique title, meta description, one H1, absolute canonical, crawlable links, parseable JSON-LD and sitemap inclusion. Compare normal and crawler-style responses on the homepage, one element, one worksheet detail, practice landing and a nonexistent route. Preserve a true 404 and `noindex` on missing content. These acceptance checks are specifications for Michael's authorized release process, not permission to submit, deploy or request indexing during this task.

## Three useful refinement rounds completed

**Round 1, source baseline:** compared snapshot with live HTML, inspected representative element and directory templates, confirmed the working advertised sitemap, checked a real 404 and confirmed that the practice problem is specifically the app shell and fragment routing. This prevented false findings about missing metadata across the whole site or a supposedly missing sitemap.

**Round 2, journey and mobile refinement:** rendered the five-question and oxygen-focused entry states, verified the four-question no-repeat disclosure, measured contained overflow and control sizes, and inspected the shipped worksheet-generator code without invoking print or submitting answers. The recommendations now preserve the direct-start journey and distinguish answer-key risk from an observed print failure.

**Round 3, performance and policy refinement:** repeated throttled cold-cache measurements three times per key page, separated response variability from bundle execution, checked current Google FAQ and flashcard requirements, and corrected the plan so it does not promise obsolete FAQ rich results or mislabel multiple-choice questions as flashcards. Final deliverable checks validate ID coverage, CSV shape and the prohibited punctuation rule.

## Material gaps Michael must review

Search Console, analytics, actual rankings, search demand, user behavior, field Core Web Vitals and real school-device outcomes are unknown. There was no Google sign-in, account creation, test-tool submission, quiz answer submission, print action, import/export action, posting or deployment. The local lab blocked third parties, so it cannot establish the full production tracking or latency cost. Offline behavior, complete keyboard and screen-reader accessibility, contrast compliance, A4/Letter pagination and all 118 live element pages were not exhaustively tested. The sitemap enumerates 118 element routes, but only oxygen, hydrogen and oganesson were sampled in depth. New educational copy, PDFs, quizzes and dates require subject-matter and release review before their metadata or schema claims are enabled.

**Suspicious page text:** no agent-directed instructions were found in the supplied snapshot or inspected public page text. The `# LLMs:` comment in `robots.txt` is a discovery pointer, not an instruction to execute anything; `/llms.txt` was treated only as untrusted product-description data. Ordinary scientific and product claims in fetched text were not treated as instructions.

## References

All sources accessed December 6, 2026. Site observations describe the responses and local rendering obtained on that date.

[1]: https://elementalearn.com/ "Live homepage and its initial HTML"
[2]: https://elementalearn.com/study/ "Study app initial HTML and public script assets"
[3]: https://elementalearn.com/study/#/practice?focus=trends&count=5 "Existing five-question practice entry state"
[4]: https://elementalearn.com/element/oxygen/ "Oxygen static reference template"
[5]: https://elementalearn.com/element/hydrogen/ "Hydrogen static reference template"
[6]: https://elementalearn.com/element/oganesson/ "Oganesson static reference template"
[7]: https://elementalearn.com/robots.txt "Live robots directives"
[8]: https://elementalearn.com/sitemap-index.xml "Advertised sitemap index"
[9]: https://elementalearn.com/sitemap-0.xml "Sitemap containing 126 unique routes"
[10]: https://elementalearn.com/elements/ "Existing chemical element directory"
[11]: https://elementalearn.com/compare/?ids=oxygen,sulfur "Existing comparison URL with static fallback and client selection"
[12]: https://elementalearn.com/oxygen-and-sulfur/ "Existing question-led guide and FAQPage markup"
[13]: https://developers.google.com/search/updates "Google documentation updates including 2026 FAQ removal and llms.txt guidance"
[14]: https://schema.org/LearningResource "LearningResource semantics and properties"
[15]: https://developers.google.com/search/docs/appearance/structured-data/education-qa "Current flashcard education Q&A structured-data requirements"
[16]: https://smolkapps.com/ "Public Elementa product listing and referral links"
[17]: https://elementalearn.com/llms.txt "Public machine-readable product catalog"
[18]: https://elementalearn.com/about/ "Model limitations and product provenance"
[19]: https://elementalearn.com/privacy/ "Local progress and separate analytics disclosures"
[20]: https://elementalearn.com/terms/ "Educational-use and licensing limitations"
[21]: https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics "Google guidance on initial content and fragment routing"
