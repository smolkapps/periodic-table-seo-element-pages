# Worklog

## January 2, 2027: 22-locale Pass-2 native editorial audit & 9-locale cross-family canary gate

Goal: complete full native-speaker linguistic, scientific-terminology, grammar, bidi, search, and template verification across all 22 non-English locales (`ar`, `de`, `es`, `fr`, `he`, `hi`, `id`, `it`, `ja`, `ko`, `my`, `nl`, `pl`, `pt`, `ru`, `sv`, `th`, `tr`, `uk`, `vi`, `zh-Hans`, `zh-Hant`), run an independent 9-locale cross-family canary audit (`ar`, `de`, `fr`, `he`, `hi`, `ja`, `my`, `ru`, `zh-Hant`), verify all tests/build/browser checks, and deploy atomically to `https://elementalearn.com/`.

### What changed

- **Factual dataset corrections:** updated Silicon (`Si`, Z=14) discovery year from `1823` to `1824` (Jöns Jacob Berzelius) and Indium (`In`, Z=49) co-discoverer spelling to `Hieronymus Theodor Richter` in `src/data/elements.ts` and `companion/src/data/elementsData.js`.
- **Structural, search, bidi, and UI fixes:**
  - Locale-aware search normalization (`src/scripts/table-ui.ts`): Turkish dotted/dotless `I`/`ı`, French/European diacritic folding, Arabic alef/ta-marbuta/ya normalization, and Devanagari chandrabindu/anusvara (`तांबा`/`ताँबा`) + nukta (`जिंक`/`ज़िंक`) folding.
  - RTL bidi isolation (`src/i18n/bidi.ts`, `src/i18n/catalog.ts`): balanced Unicode LTR Isolate (`U+2066`..`U+2069`) on scientific tokens, symbols, masses, and electron configurations across element articles and localized `llms.txt`.
  - Comparison table alignment (`src/lib/compare.ts`): superheavy (`Z >= 104`) STP phases now use each locale's `predictedPhaseLabel` on both SSR and interactive client updates, matching element pages; Chinese discovery years format consistently with fact cards (`1774 年`).
  - Progressive localized 404 (`src/pages/404.astro`): preserves static English fallback and HTTP 404 while localizing `<html lang dir>`, title, heading, body, and home/elements links for all 22 non-English path prefixes.
- **22-locale Pass-2 native editorial audit:** applied 2,796 key refinements + 4 manual Aufbau notes + 159 prose-template fixes across all 22 non-English packs (grammatical gender/case agreement in `es`/`pt`/`fr`/`de`/`ru`/`uk`/`pl`/`he`/`ar`, Slavic plurals including Polish Z=21, French mute/aspirated `h` elision and NBSP typography, Korean batchim particle inflection and KCS terminology, Taiwan NAER vs Mainland CCS terminology separation, Thai/Vietnamese/Indonesian/Turkish/Swedish/Dutch/Italian/Burmese idiomatic chemistry phrasing).
- **9-locale cross-family canary pass (`ar`, `de`, `fr`, `he`, `hi`, `ja`, `my`, `ru`, `zh-Hant`):** applied 1,203 additional key refinements plus localized discoverer institutes (`JINR`, `LBNL`, `GSI`, `LLNL`, `ORNL`, `RIKEN`) and `et al.` phrasing, Arabic tanwin normalization (`ـًا`), Hebrew dual proton/electron agreement and superscript isotope notation, Hindi masculine `-ā` oblique case before postpositions, German compound nouns and institute prepositions, French superscript isotopes and full meta ionization-energy phrasing, Burmese spelling standardization and present/missing trend sentences, Russian `Intl.PluralRules` and predicted superheavy noble-gas/halogen phrasing, and Taiwan Traditional Chinese disambiguated `placeBody`/`structureBody`/`discoveryBody` sentences.
- **Regression tests:** expanded `test/i18n.test.ts` to assert Pass-2 and canary invariants across all `23 × 118 = 2,714` rendered element articles.

### Verification

- `npm run check`: 0 errors, 0 warnings, 0 hints (`100` files).
- `npm run build`: 2,876 Astro pages + `/study/` = 2,877 HTML pages; `sitemap.xml` + `sitemap-0.xml` emitted 2,922 URLs across 23 locales.
- `npm test`: 13/13 files, 161/161 tests pass.
- `npm run verify`: OK — 2,877 HTML pages across 23 locales, 158,186 internal links checked, all finishing and mirror assets valid.
- `companion`: 49/49 tests pass; `eslint` and `tsc` clean.
- `python3 test/promote-elementa.test.py`: 7/7 pass.
- Headless Chrome CDP QA against `dist/`: 68/68 checks pass (desktop-light `1440×900` & mobile-dark `390×844` across 21 routes, 0 horizontal overflow, 0 console/runtime/network errors, multilingual search, async drawer loads, `/zh-Hant/compare/` predicted phase, and progressive localized 404).

## December 26, 2026: Make Elementa findable, usable, and honest about money

Goal: get elementalearn.com to the point where a stranger can find it, use it, understand it, and pay only if a real paid offer exists. Finish and release what already exists before building anything new.

Worktree: `/Volumes/Studio 10TB/Builds/monetize-elementa` on branch `monetize/elementa-20261226`, from `origin/main` `4c7436e`. Primary checkout `/Users/michael/Documents/projects/2026/periodic-table-seo-element-pages` left untouched. Canonical main checkout `/Users/michael/Documents/projects/elementa-domain-launch-20261030` is clean and matches origin/main.

### Measured starting state (2026-12-26 ~05:27 UTC)

- Live `https://elementalearn.com/release.json` reports `source_revision` `4c7436e00b08ee8f2679a8f84e574b2d23a37fd6`, matching origin/main.
- Umami 28-day table dated 2026-12-25: 405 sessions, 570 views, 64 US sessions.
- No App Store listing for `org.smolkapps.elementa`. This campaign does not start Xcode.
- About page states the product is free. Printable worksheets are advertised. `/worksheets/` returns 404; worksheet UI lives in the study lab.
- No Stripe checkout is wired. CHANNELS.md has no Elementa brand account.

### First-time visitor findings (live 4c7436e)

Worked: homepage to oxygen drawer to full article; compare iron/gold/oxygen; oxygen quiz with explanation; atom shells; 375px homepage.

P1: Teacher Worksheet Generator printed the answer key on the student page, with no print stylesheet.

P2: Homepage print-worksheets card opened `/study/#/practice`, not the worksheet view.

Money: stay free. Worksheets already exist as a free classroom tool. No checkout. Reusing another product's Stripe link would sell the wrong thing.

### Fix in this branch

- Worksheet questions no longer show answers inline. Teachers can reveal the key on screen. Print CSS hides chrome and starts the answer key on a later page.
- Homepage practice card now links to `/study/#/practice?worksheet=1`.
- Checks on alienware: astro check 0/0/0; root tests 159; verify-build 2877 HTML / 158186 links; companion 49/49; lint/typecheck clean; promote-elementa 7/7.
- EnricoQA five personas on the staged build: all five reached first success, no P0/P1 findings.

### Measurement baseline (2026-12-26)

Umami hostname `elementalearn.com`, window 2026-12-12T00:00Z to 2026-12-26T00:00Z: 381 pageviews, 339 visitors, 359 visits, 355 bounces. Custom events: `element-open` 1. Prior 28 days: 608 pageviews, 414 visitors, 560 visits. Details in `docs/monetize-20261226/umami-baseline.md`.

Live site still reports `source_revision` `4c7436e`. Homepage practice card still links to `/study/#/practice` without `worksheet=1`.

### Independent review block (2026-12-26)

[Elementa independent claims and patch review](t3-thread://v2/0b42d97b-511d-4c22-a9e5-a8f488b37be3/thread:delegated-task:command%3Amcp%3A06e032cb-3bb4-482f-ac53-be2ac71094c1%3Adelegate-task%3Ab688c9ef-1cbf-4983-ae09-d6af9abf11e2) returned BLOCK.

Fixes in this worktree, not yet released:
- Print CSS sets `.practice-page` and `main` to `display:block` so WebKit does not keep answers on a student page.
- `worksheet` is part of the practice route key. New Set, topic, level, and length keep `worksheet=1` when the worksheet is open.
- Teachers can print student pages without the answer key, or print with the key on a later page.
- Homepage video credit no longer names Gemini or Antigravity. DeepMind and Tom Lehrer credits stay.

Retest on alienware after the blocker fixes: astro check 0/0/0; root tests 159; verify-build 2877 HTML / 158186 links; companion 49/49; lint/typecheck clean; promote-elementa 7/7. Chromium 20-question worksheet: student PDF 3 pages with no answer key; keyed PDF answer key starts on page 4. New Set kept the worksheet and `worksheet=1`. EnricoQA five personas: first success, no findings. Linux WebKit could not launch (missing system libraries). Safari print is still unverified.

### Re-review (2026-12-26)

[Elementa re-review after worksheet blockers](t3-thread://v2/0b42d97b-511d-4c22-a9e5-a8f488b37be3/thread:delegated-task:command%3Amcp%3A5eb4f6be-3ed9-4465-8f90-842ae1f2ec5b%3Adelegate-task%3A21d0cb22-4999-4ddd-836c-6c6045680788) returned NO BLOCK. System WebKit print of the staged build kept student pages free of answers. New Set kept the worksheet.

Follow-up before release:
- Print options use one column so long answers do not collide.
- Answer key includes the A-D letter.
- Copy warns that the browser Print command includes the key, and that two-sided printing can put answers on the back only when student pages end on an odd page.
- Choosing an empty Study Deck leaves the worksheet.

Retest after that follow-up: same check/test/verify counts. Chromium 20-question hard sheet with one-column options: student PDF 4 pages, no key; keyed PDF key starts on page 5. EnricoQA still clean.

### Release (2026-12-26)

PR 31 merged to main as `2fd91e6a8af948dca3aef5283c543c95fc10a4b5`. Auto-release published CI run `51907169350` at 2026-12-26T06:13:17Z. Remote backup: `/var/backups/elementa-auto-20261226T061317Z-2fd91e6a8af9`. Local restore copy of the previous live site: `/Volumes/Studio 10TB/Builds/monetize-elementa-live-backup-20261226`.

Live outside check: `https://elementalearn.com/release.json` reports `2fd91e6`; homepage card links to `/study/#/practice?worksheet=1`; homepage no longer names Gemini or Antigravity; study JS includes Print student pages and Print with answer key; About still says the product is free.

Money: stay free. No checkout. No Elementa social account, so the eight posts stay drafts.


## November 25, 2026: Persistent `/llms.txt` endpoint and AI crawler rules

Goal: ship a persistent `/llms.txt` index for answer engines and agentic browsers on `elementalearn.com`, explicitly allow AI search/training crawlers in `robots.txt`, and wire `llms.txt` into the post-build verification and atomic release manifest gates so future CI or `auto-release-elementa` promotions never delete it.

Changed `src/pages/llms.txt.ts` (generates `/llms.txt` at build time covering all 118 elements by category, interactive tools, study lab, and trend questions), updated `src/pages/robots.txt.ts` (`OAI-SearchBot`, `ChatGPT-User`, `GPTBot`, `Claude-SearchBot`, `Claude-User`, `ClaudeBot`, `PerplexityBot`, `Perplexity-User`, `Google-Extended`, `Applebot-Extended`, plus `# LLMs: https://elementalearn.com/llms.txt`), added `'llms.txt'` to `REQUIRED` in `scripts/verify-build.mjs`, `scripts/release-manifest.mjs`, and `~/.local/share/elementa-auto-release/release-manifest.mjs`, and added build-output assertion in `test/build-output.test.ts`.

Verified: `astro check` 0 errors/warnings/hints; root Vitest 100% pass; `verify-build.mjs` OK (127 HTML pages, 4016 internal links, all finishing assets including `llms.txt`); `companion` 48/48 pass + lint/typecheck clean; `promote-elementa.test.py` 7/7 pass. Deployed via atomic `publish-elementa.mjs` release swap (`d6331798740978a9077515c9939fc6e45245f15f`) and verified `https://elementalearn.com/llms.txt` and `https://elementalearn.com/robots.txt` return `HTTP 200`.

## November 22, 2026: element page indexing content

Goal: make all 118 `/element/<slug>/` pages more specific and useful so Google has distinct titles, descriptions, and source-backed facts, and so breadcrumb items have names.

Changed the shared article builder. Each page now has one use sentence, a place/neighbor paragraph, the ground-state configuration (with the existing Aufbau exception note where the study data has one), Pauling electronegativity, NIST first ionization energy, and Cordero covalent radius from the study dataset, plus CIAAW weight wording. Thorium, protactinium, and uranium keep their standard weights instead of a bracketed mass number. The old repeated highlight sentence is gone. Titles use `Name (Symbol): Electron Configuration, Properties & Quiz | ElementaLearn`. Breadcrumbs are a named list in both HTML and JSON-LD. Each page links the other elements in its group, or the rest of its f-block series. Public site text uses ElementaLearn and no em dash in the reference pages.

Verified: `astro check` clean; root tests 152 passed; `verify-build` 127 HTML pages and 4016 internal links; study tests 48 passed, typecheck and lint clean. Sitemap has 126 URLs, including all 118 element pages and `/oxygen-and-sulfur/`. Desktop and narrow screenshots of iron and chlorine showed the new title block, breadcrumb, and article. A live check of `http://elementalearn.com` returned 308 to HTTPS from Cloudflare, not 500. The repo Caddy snippet has no HTTP listener.

Next: merge to main is what publishes the site. This branch does not deploy by itself.

Follow-up: replaced remaining em dashes in study-lab quiz strings, trend headlines, compare and saved-element labels, and other rendered study copy. Compact missing trend values use "n/a" or "Not established". Comments and the progress-export `app` field were left unchanged.

## November 11, 2026: Automatic checked website releases

Michael explicitly requested continuing Gemini Carbon improvements and automatic publication after fixes. This bounded work owns release scripts/CI only, preserving the root reference, auth-free study deployment and separate tutor. Fresh main was01a295c; other worktrees were preserved. Existing CI is routed to hosted Ubuntu by a repository variable, so adding existing private-mesh SSH to the hosted runner would require new credentials. Chosen path: checked static artifact from main CI, existing-auth Studio LaunchAgent polls every3minutes, existing ctdsu SSH publishes it atomically after checksum/source checks. No new account, deployment key, host, service cost or inbound port.

Prepared required root type check and strict lockfile install in CI, trusted-main-only artifact/identity inventory, stale-main checks, atomic full-directory exchange, public readback/rollback, task-owned3-snapshot retention and500MiB free-space gate. Historical snapshots and shared Caddy/security configuration remain untouched. CTDSU initial free space1.7GiB/site12MiB. Full type check0errors/0warnings/0hints, reference+studybuild,124HTML/2797link finishing guard,146root+32studytests/0failed/0skipped, study lint/typecheck passed. Focused5Node selection/integrity tests passed;7Python filesystem cases cover promotion, public-readback rollback, corruption, failed rollback preservation, disk pressure, scoped retention and backup-maintenance reporting. Linux disposable-/tmp replay uses actual renameat2 and never touches live website paths. Actual worker/next-main release verification remains pending; no installation/publication claimed yet.

Completion checkpoint23:30UTC: PR15passed bothCIruns35s/44s and merged2aeab66f47ed6c90c0675a8dbdc797a09e186d29. MainCI43119927646passed, artifact13900042849/7,826,218bytes/digesta3d008da6c7c6f5bf55e6c01c2ec9cc091309b24f7cec7254c885fbf0715b8c3. Installed gui/501/org.smolkapps.elementa-auto-release using180sinterval/privateexisting-authcontrolfiles. InitialRunAtLoadreturned0withoutpublishingpendingCI; ordinarytimertick2publishedtheexactartifactat2026-11-11T23:30:22.483Z,exit0,warnings[]. Publicrelease.jsonmatchesfullrevision/run; sevenhome-screenPNGreadbacksindependentlymatchmanifesthashesandopaqueRGB180/192/512dimensions/MIMEs. Priorwebsitebackup/var/backups/elementa-auto-20261111T233022Z-2aeab66f47ed. No manualpublisherinvocation or kickstart was used to manufacture this automatic result. NewCarbonappchanges remainfor the lead's separatelyreviewedfeaturePR; the pipeline onlypublishedexistingMainapplicationinputs.

## 2026-10-16 — Studio CI migration

Goal: run CI on the local Mac Studio with a simple hosted rollback.
Changed only runner selection; original triggers, job names and test/build steps remain.
Same-repository revisions use the dedicated serial Studio runner; public fork PRs retain free hosted Ubuntu validation.
Set repository variable `STUDIO_CI_UBUNTU_LATEST` to the JSON string `"ubuntu-latest"` to restore hosted execution.
Structural YAML comparison passed. Actual migration run is queued for local validation; final receipts and controller instructions are in `smolkapps/new-app-publisher-agent/tools/studio-ci/`.
Next: inspect the actual CI result; retain existing failures separately from runtime setup failures.


# Elementa dedicated-domain launch — October 30, 2026

Goal: launch the existing chemistry reference on its own domain while preserving the separate experimental learning companion.

Source: based on canonical main 800162f. Reapplied crawlable element links without losing keyboard navigation, filter feedback or social cards. New origin is https://elementalearn.com/ with a root base. Brand, manifest, opaque Apple/Android icons and social card match Elementa. Reference links and 2025 Smolk Apps credit are present. Existing Umami property is preserved, with an element-open learning activation.

Observed/fixed regression: automatic analytics attributes on anchors navigated away after opening the drawer. Activation now uses the optional tracker API directly, and the regression test checks both normal drawer clicks and preserved new-tab gestures.

Verified: type check 0 errors/warnings/hints; static build 122 pages; finishing guard 2,289 internal links; 134 tests passed, 0 failed, 0 skipped. Desktop 1365×900 and narrow browser 390×844 inspected. Public search → drawer → full element article → compare selection and shareable URL pass. Narrow browser testing is not physical-device compatibility. Native sharing, full accessibility audit, Search Console ownership and revenue are not claimed. Existing locked dependencies report 20 audit advisories; no broad dependency upgrade is included.

Delivery: new domain registered for one year, auto-renew off. Provider nameserver API automatically retired its old DNSSEC DS; removal and Cloudflare delegation verified directly at the registry before publishing. Cloudflare Free proxy/strict TLS and existing CDN-only origin guard are active. Both apex and www have valid HTTPS; www redirects to apex. Both working legacy app aliases redirect301 with their paths/queries preserved. The existing smolkapps.com Elementa card now links directly to the new domain. Other apps and the Caddy process were preserved. Deployment records/backups remain private.

The separate Base44 prototype has not replaced this static SEO surface. Its additional scientific data, quizzes, saved study progress and monetization hypotheses need review before integration or public release. No app-store submission, paid feature activation, or revenue claim was made.

Next: verify Search Console/indexing, improve selected articles with useful source-backed explanations, measure actual learning activation and demand, and review the companion before merging its features. Avoid thin bulk SEO content.


# Elementa completion

## Requested outcome — October 31, 2026

Verify Elementa's smolkapps.com listing; add deterministic portfolio registration guidance and tooling; merge the launch; retain complete local source, including Base44's companion; complete iOS/Android and Chrome deliverables with direct verification. Public store release remains subject to the standing final-release approval; prepare and test artifacts first.

## Verified starting state

- elementalearn.com is live; smolkapps.com features Elementa at that URL.
- Release commit 1d7a740 is pushed on codex/elementa-domain-launch-20261030, not merged. Checkout clean. Previous verification: 134 tests, 122 static pages, 2289 internal links.
- Base44 project 6ae50b61c2c546db2966fa6a is private/unpublished. Companion generation exists, but no verified local export or store/Chrome builds were completed.
- Original source/audit checkout is preserved at ../2026/periodic-table-seo-element-pages. Private Base44 records stay out of this public repository.
- Studio: 18 cores / 36 GiB, 70% free memory; existing browsers and other workers preserved. One bounded worker owns registration skill/AGENTS changes; lead owns Elementa source and platform work.

## Next

Check CI and merge the verified launch; authenticate the official Base44 CLI using the existing approved account, export and inspect the companion; verify complete study journeys and platform packaging. Record exact artifacts, checks, merges and any concrete remaining store gates.

## Completion checkpoint

- Launch PR #6 passed both CI runs and merged to main at 6ed4b521404a39ac5425d328bc722f70d95e0705. Local main now tracks that revision. Older divergent local main is preserved as archive/local-main-5b0c592-20261031.
- Official Base44 CLI normal device login completed for the existing account. Source export returned HTTP 200: 106 files, 218353 bytes, SHA-256 7ca8b88cce9d2d4db316338e7209b3e083f6244e41cfc645789d6d13b833f402. Private raw export retained outside this public checkout; editable source at ../elementa-companion pending review/integration.
- Source review found seeded quiz/mastery/notes, incomplete cloud history hydration and silent storage failure. Base44 is correcting these with device-local, honest empty progress and backend-independent startup; independent review will follow.
- Native worker owns iOS/Android packaging; Chrome MV3 packaging will reuse the complete offline companion. No public store release performed.

## User steering — stop extra work

Michael clarified that Base44 should build the app for now and we do not need to do anything else yet. Additional local integration, native packaging, self-hosted companion deployment and uploads are stopped. Both workers were interrupted and instructed to checkpoint only. Preserve existing source and scaffold files; do not resume these tasks merely because earlier messages requested full completion. The already-dispatched Base44 build is allowed to finish; no further builder request is authorized by this checkpoint.

- That Base44 turn completed with status ready and no error/paywall. Its claimed fixes/packages remain independently unverified and are not yet a refreshed local export or GitHub merge. The prior 106-file export remains the local backup. Do not confuse the two revisions.
- Native scaffolds exist with Capacitor 8.5.3; org.smolkapps.elementa bundle registered. Apple rejected the name Elementa as already used; no app record, alternate name, compiled package, signing artifact or upload was created. Native worker stopped and closed its owned browser.
- Registration skill linkage exists and Elementa's real no-op passed. Independent forward-testing found four helper gaps (rename title, eligibility, equivalent category markup and whitespace in robots meta). Automation is incomplete; the installed skill will carry an explicit do-not-apply guard until repaired. No new hub mutation was made.


## Tutor branch — October 31

User requested verification of Argon Max builder messages, location of quizzes/atom visuals, and a separate tutor branch. Existing extra local/native delivery pause remains; resume only Base44-directed tutoring work and read-only verification/backup.

- Browser model menu explicitly selected Gemini 4 Argon; effort menu explicitly selected Max. Re-selected and submitted tutor prompt via browser, creating Base44 branch chemistry-tutor-journey. Main remains separate and unmerged.
- Correction: previous CLI turn receipt reports model Base 1 despite browser composer showing Argon 4/Max. Exact CLI model control was not established; do not claim all historical turns used Argon Max. User informed.
- Existing practice quizzes and shell/subshell visualization are in the Base44 companion preview, not elementalearn.com. The original static site remains the deployed version. No migration/deployment resumed.
- Tutor brief requests context-sensitive Socratic teaching, real AI with explicit unavailable states, server-side provider isolation and portable source/config, no exposed keys, local chats, honest privacy, and actual journey/build/test checks. No publication, spending, GitHub grant or store work.

- Saved conversation metadata proves tutor Argon+Max, not only UI labels. Initial main build/review prompts also prove Argon+Max; automatic interrupted-turn continuation used Argon/medium, and the later generic CLI send used Base1/default.
- Main quizzes and both Oxygen Bohr/subshell views were exercised in Base44. Screenshots and fresh complete main export are retained privately; 126 files / 389357 bytes / SHA256 8579a07aca9ddc6a9e9223eb4d878b5677ab719f9f69ce23ded24c33c635820c. This updates the source backup without changing the local native scaffolds or deploying anything.


## Explicit website deployment and marketing resume — October31

Michael now explicitly requests all Base44 main features deployed on elementalearn.com (tutor remains separate), marketing, continued Argon work and the credited video from @GoogleDeepMind tweet2112557925264752930. Website integration/deployment resumes; native/store work remains paused. Lead owns integration/build/deploy, bounded workers own official video embed component and search/indexing/marketing evidence. Preserve crawlable Astro reference pages; expose the complete standalone companion with obvious feature entry points.

- Imported the complete current Base44 main into companion/ in the canonical repo, preserving the unrelated native scaffold checkout. Added a plain Vite deployment config and deterministic assembly under /study/ with hash routing, scoped manifest, complete asset precache, cache namespace isolation and correct social metadata. CI installs/tests/builds both applications.
- Public reference pages now link directly to practice, the study lab and each element's shell/orbital view. Hero describes actual learning capabilities. Sitemap includes /study/. Original static articles remain available to crawlers.
- Initial combined check: zero errors/warnings/hints;137 root tests and23 companion tests pass,0skips. Build123HTMLpages/2775internal links before video integration. Browser completed a real fixture quiz with one deliberate wrong answer (4/5); after reload Saved shows one session/80% and missed Caesium in the deck. This is QA, not demand.
- Network inspection found an unnecessary Base44 SDK analytics POST to /api/apps/undefined/analytics/track/batch, even without auth. Removed the unused AuthProvider/bootstrap from the main app; standalone bundle dropped558→422KB. Must rerun network/offline checks on the final source before publishing.
- Video component d9a5bc1 uses the official original X player and nearby GoogleDeepMind/GeminiArgon/Antigravity/TomLehrer attribution. Child verified actual advancing playback at1365×900 and390×844 with no requests before click. Integrated on homepage; final live replay still pending.
- Argon4/Max is concurrently improving main production portability/sharing/empty-deck handling. Tutor branch remains separate; integration-credit clarification queued there. Do not export a partial build or merge tutor.
- Marketing packet docs/marketing-20261031 contains technical/baseline receipts and3unsent social drafts. Existing31pageviews/22sessions includes ownerQA. Google SearchConsole actual IAB account is signed out and offers an existing passkey. No newGoogle owner grant made; no socialposts/spend/outsideemail. IndexNow changed-URL submission waits for real deployment.

- Argon main production turn finished; imported its complete127file/395937byte export, SHA2568eab79abb93161a85a879493050d23eba2cbe0d1f2bbc4184e7c33ada89c9a6d. Kept the plain production build and removed unused auth bootstrap/owner-only blueprint from learner routes. Adopted newer Argon sharing/empty-deck/type fixes instead of duplicate local helpers.
- Current checks:137reference/integration tests +28companion tests pass,0skips; lint clean;123HTMLpages/2775links; Astrocheck0errors/warnings/hints. Full companion typecheck retains57unrouted template diagnostics, with used learning files clean. Do not report full typecheck as passed.
- Deployment-specific SW Cache-Control added through validated Caddy reload; MainPID unchanged. Backup /var/backups/elementa-cache-20261101T014103Z. No other vhost changed. New deployment command validates both apps and backs up this domain before per-file atomic rsync updates, retaining old hashed assets for open tabs.
- Fresh integrated desktop1365×900 and390×844 captures inspected; no horizontal overflow. Root source scan found no credential-pattern matches in companion. Public deployment and final readback are next.


## Public release verified — October31,21:44Eastern

- Source45281f6 deployed via the checked one-command script; backup /var/backups/elementa-20261101T014443Z/html. PR7 passed both CI runs and merged to main9eaa77ae8c5ebe6e74a6fb22c03891271268e446. All core learning features are public under /study/, original118staticarticles retained, tutor absent from public routes.
- Live public quiz completed5/5 and retained1session/100%afterfullreload; Oxygen shell/subshell views and a clearly labeled ReleaseQA note saved/reloaded. These are disposable ownerQA fixtures, not traction. Original official video played on the public homepage (pausedfalse,time0.152s,duration88.483s,readyState4,noerror); second advancement/capture and finalmobilepass still due.
- Fifteen live assets exactly matched frozenbuild. Found exported study PNGs carried an alpha channel; assembly now flattens/removes it for opaqueRGBhome-screenicons. This finishing fix needs deployment/readback.
- Cloudflare's default14400sBrowserCacheTTLoverrodeSWoriginrevalidation. Set onlythisdomain to RespectExistingHeaders(value0), verified APIreadback and public Cache-Control no-cache,max-age0,must-revalidate. Other zone/browser protection unchanged.
- IndexNow122URLfirstsubmission403preserved. Exact public-key-file-only PageRule c53a8a10a71c897d6d4df2b5ec306d61 allows verificationclient; defaultPythonGETchanged403→200/exactkey. SecondboundedsubmissionafterfixacceptedHTTP200 at02:01:43UTC. No indexing/trafficclaim.
- Marketingactual: featuredhubcarddescriptionupdatedusingfreshSHAguard/backup, homepageunchanged. HubSHA49ba2288005f908f4970185a270a5382e0d64059b0710de416a51c7a9f8fedde; backup /var/backups/elementa-hub-20261101T015210Z. GitHubhomepage/description/eightaccuratetopicsupdated/readback. Launchposton@MichaelSmolkinpreparedandapprovalpending; do notpostoncurrentlylogged@TweetLensApp. No spend/outsideemail.
- Tutor branch completedintegration-creditdefaultInvokeLLM; full136file434981byteZIPbackup ee22d68f86b632284c9c6d4d36b66cf28032b4ce84754ef429518535d0bac82a. A real Oxygen liveAIreplytestisrunninginBase44preview. Branchremainsunmerged/unpublished.
- Argon4/Max is continuing a bounded MAINqualitypass against current publicGitHubsource, resolvingremaining57unused-template type errors withoutdisablingchecks and aligningauthlesslearnerentry. Do notrepresentthatin-flightpassasreviewed/deployed.


## Argon quality pass independently reviewed — October31

- Argon4/Max finished the bounded main pass. Complete export:127 files,398043 bytes,SHA25663d74f2d36ab4f48607ce74b3f14d90f48cc690dc67aab4a65361554f52c3c30; retained privately in the original audit checkout. Imported the actual type/focus/deck fixes; retained our auth-free production entry, README and unchanged typecheck scope. Dropped whitespace-only differences and one generated source-string test that did not exercise keyboard behavior.
- Independent companion typecheck now exits0, lint exits0,28 tests pass0fail/0skip; combined standalone build succeeds. Added the now-passing typecheck/lint gate to CI and the deployment command. No new exclusions or suppression directives added.
- Browser replay on rebuilt local site: drawer opens with Close focused; Tab from last source wraps to Save; Escape restores the exact opening trigger. Quiz answer focuses Next; Enter advances and focuses the next answer. Fresh localhost origin starts at0/118 with empty deck. Public playback previously advanced0.152s→88.543s/ended with no error. Tutor live Base44 InvokeLLM reply to the Oxygen question independently observed; source remains private/separate.
- Public RGBicon fix already deployed from0ff8a79 (merged main290986f); backup/var/backups/elementa-20261101T020505Z/html. Final quality-pass publication and matching asset readback next.

- Quality pass deployed successfully; backup /var/backups/elementa-20261101T021357Z/html. All deployment-command checks passed (Astro0errors/warnings/hints,137+28tests0skips,123HTMLpages/2775links,lint/typecheck0). Fresh-device worksheet recovery produced5questions and a populated answer key. Final public readback and GitHub merge are next.


## Final delivery checkpoint — October31,22:22Eastern

- PR9 passed both CI runs and merged at71e179ac674f4e21cbcbab9b8605081e68dd9f80; local main fast-forwarded. Its application tree matches deployed215e5de. All completed non-tutor builder work is public. The earlier gap was a disconnected delivery workflow: Base44 had private preview changes while the domain served only Astro. This is now an explicit export/review/build/deploy workflow; no automatic GitHub/Base44 sync is claimed.
- Final10asset public readback matches frozen build, including opaqueRGB180/192/512 icons and maskable512. Initial readback caught stale CDN PNGs; purged only7changed PNG URLs and confirmed exact bytes afterward. Service worker revalidates. Final1365×900 and390×844 public layouts inspected; phone-sized quiz started successfully with zero relevant console errors/overflow. Official video actual playback ended88.543seconds/error:null. Narrow viewport is not physical-device evidence.
- Portfolio JSON/human views/durable override updated only for Elementa, other rows/counts unchanged. Canonical private operations registry updated with release/hosting/access/marketing/tutor state; unrelated concurrent changes retained through rebase.
- Organic discovery: featured hub card and GitHub metadata updated; all122URLs accepted by IndexNowHTTP200. Three social drafts plus72hour/7day experiment prepared; no social post published. Final approval for @MichaelSmolkin is pending under globalAGENTS, and current task X session is @TweetLensApp, which was preserved. GoogleSearchConsole existing-passkey sign-in did not complete; ownership/indexing/demand remains unverified.
- Argon4/Max dispatched next bounded MAIN scientific-accuracy/learner journey pass, at most3demonstrated fixes with primary references/checks; running, not deployed. Tutor remains separate/private with real InvokeLLM reply verified and complete private source backup. Native/store work stays paused.
- Evidence in ignored docs/marketing-20261031 includes final desktop/mobile/home/quiz captures, quality-live-assets.json, icon-cache-purge.json and accepted IndexNow receipt. No secret values/token URLs in public docs. Close owned preview helper and extra research tabs; preserve Base44 main/tutor and public deliverable tabs.


## First approved social placement — October31,23:02Eastern

- User approved the launch copy, then delegated choice among three owned accounts. Checked their actual profiles/recent posts; selected GlobalAITeacher for interactive-learning positioning. Normal sign-in was completed by the user. Preserved the observed opening edit to “Elementa is live, btw:” with the rest unchanged.
- Published once as@GlobalAITeacher: https://x.com/GlobalAITeacher/status/2116727564441911523 . X confirmed sent; opened permalink and verified author, full feature/privacy wording and branded preview. The t.co link resolvesHTTP200 to the exact canonical UTM URL. Both optional content-disclosure toggles were verified off. No duplicate/cross-post/paid promotion/API spend.
- Frozen receipt/body hash/link headers/screenshot retained in ignored marketing evidence. Three alternate audience drafts remain unsent. Use the actual publication window for72hour/7day readouts; ownerQA/zero initial counters are not customer acquisition. No application source changed or deployment required.


## Main reconciliation — October31

- Reconciled the preserved August crawlable-cell commit with the completed domain/study release. Current keyboard navigation, filter feedback, analytics and sharing remain in place; restored the linked-cell hover invariant and strengthened build tests to inspect actual anchors.
- The separate tutor stays outside the public app. Private historical Base44 audit records and exports remain in their original local packet, rather than being copied into this public source. No website deployment, store release or new social action is part of this source merge.


## Main/tutor parity and one-click follow-up — November 1

Requested outcome: homepage video plays on its first activation, and the separate tutor branch includes completed Main updates before switching its preview. Video repair is deployed and merged through PR10 at5616bd1; both viewport tests observed advancing inline playback after exactly one click. The earlier acceptance criterion incorrectly allowed loading the full tweet then pressing Play. Base44's last five-persona reply suggested running Testing Agent, without establishing that those browser personas actually ran.

- Native tutor sync imported the first Main snapshot and resolved AtomVisualizer/Compare overlaps, preserving tutor-specific source. Independent local39tests/lint/typecheck/build passed. Main branches are snapshots; documented explicit update/review workflow rather than claiming auto-tracking.
- Independent review caught strict quiz-pool leakage, Pa/U isotope wording, atomic-weight units and hover/click shell selection in newer Main source. Two narrow Argon4/Max corrections completed, and all10 changed source/test paths were imported from127-file406291-byte export SHA25676b2a3cbdea9e6fc6bdd10bd92f9652ca3b278a16267adb16604f032c4107784. Retained production entry, deployment config, opaque icons and concurrent crawlability reconciliation.
- Final tutor refresh is running against that completed Main revision. Next: independent release checks, actual scope/shell journeys, deploy/readback, final tutor parity/live response verification, then source/operations receipts. Tutor remains separate from public non-tutor routes.

- Completed independent141root+32companion tests (0fail/0skip), lint/typecheck/build and123HTML/2775link gates. Deployed reviewed Main, backup /var/backups/elementa-20261101T050411Z/html. Independent review confirmed all118single-element pools stay scoped, then caught the remaining comparison mass-unit label. Corrected it with an explanatory bracket legend and behavior assertion; exact edits were applied/checkpointed in Base44 Main and pulled into Tutor.
- Actual public browser: Oxygen worksheet4questions/allanswersO; Cu/Ag5questions/allanswersCuorAg; fresh single-Sodium deck4questions, real4/4session saved and mastery retained after reload. Mouse click selects shell, keyboardSpace selects another, phone-sized selection nooverflow. These are ownerQAfixtures, not demand or physical-device evidence.
- Final native sync reports0pending Main messages, no Main code changes, clear conflicts, idle/no blocker. Actual Base44 InvokeLLM corrected a wrong Oxygen-pairing answer with graduated Hund-rule hints and an orbital follow-up; saved chat count increased0→1. Final exported-source refresh/local check and save/reload still finishing.

- Completion: PR11 passed both CI runs and merged at647c475dd526710085e04af981c6791d4f91826a; localmain fast-forwarded. Final10asset byte readback matched deployed JS/CSS/icons, manifest/SWmatch and SWrevalidates. HTML has edge transformations and is not claimed byte-identical.
- Final tutor source137files, all127Main paths present/115identical/12intentional differences,10tutor-only paths; export SHA2569e522bee6b4f87dc80f3b2561251733180d17cc4ae015f6c242066c8b28b0d49. After native sync, export returned409source_not_ready; an official tutor checkpoint materialized the saved source. Independent40tests/0fail/0skip, lint/typecheck/standalonebuild pass.
- Separate Git branch chemistry-tutor-journey pushed atd75f21b, based on647c475, and editable worktree preserved at/Users/michael/Documents/projects/elementa-chemistry-tutor-journey. Main auth-free deployment boundary retained with a Tutor route only on that branch. No tutor deployment.
- LiveAIwrongOxygen answer received genuine graduated Hund-rule hints. SaveChat showed1 but full editor reload showed0; editor exposes sandbox/static preview origins, so that persistence check is NOT passed. Stable localhost LocalCoach saved2turns, reloadedwith1savedchat and restoredboth. Self-hosted LiveAI provider remains unconfigured/untested; raw preview readiness can overstate availability outsideBase44. Base44 integration credits remain the current working preview route. No five-persona/physical-device claim.
- Updated only Elementa's portfolio record/human views/durable override, preserving other products. Private operations receipts updated. Remaining outside this request: measured marketing outcomes/SearchConsole, tutor release readiness and provider configuration if moved offBase44, existing same-count comparison-route state edge.


## Distribution preparation and one-time setup — November 1

Michael requested verified developer-posting rules and tailored community/directory drafts,14element-of-the-day X posts with checked links, teacher outreach and ShowHN copy, SearchConsole setup and CommonSenseEducation/TpT/ChemEdX/ProductHunt submissions. Feature announcement is conditional on longer quizzes/difficulty actually shipping; current Main calls buildDeterministicQuiz(pool,5,quizMode) and has no difficulty control. No early feature announcement.

- Fresh origin/mainf0a7f88; isolated clean worktree/branch codex/elementa-distribution-20261101. Existing tutor/native/public site boundary preserved. Two bounded workers research community rules and directory requirements only, with disjoint owned files and no posting/login authority. Host measured41%free; no heavyweight builds started.
- Google operational accountsmolkapps@gmail.com is already authenticated in IAB SearchConsole. Actual property menu lacksElementa, so new-property setup is in progress. Other properties preserved.
- Drafting uses existing repository marketing documentation destination and plain professional voice. No style-retrieval tool available; no claim of retrieved writing examples. Current request authorizes directory setup/submission; final concrete publication approval and actual service terms/access gates will be handled at their specific actions. No Reddit/X/HN/outreach posts sent.

- Completed community matrix and tailored Reddit/HNdrafts from official sources with explicit cached/public-access limits: SideProjectstandalone, TeachingResourcescontributorapproval, chemistrymodmailfirst; excludedTeacher/ScienceTeacher/IIBtargets. HNcurrenthuman-authorshiprule means its working draft requires Michael's own rewrite. No community posts/modmail sent.
- Wrote14Xposts, sourcecheckedRSCfacts and actualtrackedElementalearnURLs. All14HTTP200/matchingtitles/canonicals; allweightedlength<=280(longest240). CSV/JSON/Markdown provided. Teacher outreach remains unsent.
- Directory review: CommonSenseEdreviews/curatedadditionspaused; TPTsellerfee/realresource/majoritypaidstore rules make a promotional website-only listing unsuitable. ChemEdXprivate Article suitability inquiry sent with creator affiliation and no classroom-outcome claims: actual successnotice confirms editor-team notified. FirstCleanTalktooquickerror, one retry after statedcooldown succeeded; no bypass. Privatecopy/screenshotoutsideGit. ManuscriptAIackdoesn'testablishcontactformrequirement.
- ProductHuntactualGoogleconsent forbusinessaccount reached; unrelatedGitHubmyastroapp2FAroute preserved. Prepared exactfree listing/makercomment forfinalapproval. SearchConsolebusinesssessionalreadyvalid; generateddomainverificationproposal and privatelysnapshotted3existingDNSrecords,0verificationTXT. Approvals requested fornewverifiedownershipandPHaccountterms/publiclisting; not yet executed.
- Created quietdaily threadheartbeat watch-elementa-quiz-release using nativeautomationtool. Currentlongquiz/difficultybaselineabsent; verifyactualmerged/livefeatures and preparefinalcopyforapprovalonlyafterrelease. No automaticpost/deploy/spend.

- New evidence: current Base44Main chat/export now reports/contains5/10/20question lengths andEasy/Standard/Hard controls, a proposedElementaLearn rename and2026footer. Publicorigin/mainstillf0a7f88(max5); no marketing claim that preview features are live. The prior builder brief says a separate actor handles website fixes. This marketing task inspected/backed up source read-only and will NOTtakeover codeimport/deploy. Flag2026copyright conflict againststanding2025SmolkApps for sourceowner; announcement remainspublic-release gated.
- Prepared realPHassets from deployedUI with noDOMedits: two1270x760RGBscreens (Oxygenorbitals,4-questionworksheet), existing512logo unchanged; provenance records operatorQAstate. Homepage reference excluded from gallery because it includes the credited third-party demo. Prepared a genuine two-page independentOxygen/SulfurworksheetPDF+editableHTML/directions/key with8questions, renderedqualitychecks; noTPTpaidstore started.
- ChemEdXcontactform hasnoBCCfield; sentone receipt/exactpitch copy toMichael only via authenticatedGmail, envelope deduplicated. Gmailreceipt1a199477787da885, not proof of editor acceptance.

- Final community extension covers all13names in the recovered brief, plusTeachingResources/ChemicalEducationalternatives andShowHN. AddedGCSERevisionResources and6thFormOfferingHelp drafts;APChem/APStudentsneedmodapproval,alevelhasadvertising+AI-disclosuregates,chemhelpnoverifiedlaunchroute/AI-tutorlinkban;APchemistry404isdistinctfromAPChem. No community posts or permission messages were sent.
- Proportional final checks:14trackedXlinks200/canonical/titlematch, weightedXlengths<=280; PHfields8/55/296characters within40/60/500limits; allpacketJSON parses, credential-pattern scan returnednofiles,8-questionPDF2Letterpages/renderhash035432c047939ddb02d07d81897c32d7ff6ba8814ddcccad32bcbf875e2575d2 independently inspected. Actual1270x760galleryscreens inspected and provenance saved. Application code unchanged; no redundantlocalappbuild/tests for the docs-only packet. GSCownership andPHaccountterms/publiclisting still require the pendingspecificapprovals; no newowner/DNS/OAuthgrant or marketplacefee/publicsocialpost claimed.

- PR12passed both CI runs(35s/47s) and merged at1a0234d; marketingworktreefast-forwarded. No application code was changed.
- Michael explicitly approvedElementaverification. Added exactly1GoogleTXT to verifiedCloudflarezone0ad4b8a322fada44459845fe72506e5e; all3existingDNSrecords preserved and publicresolverexactmatch. ActualGoogleUI:Ownershipverified(Domainnameprovider), propertysc-domain:elementalearn.com underbusinessaccountsmolkapps@gmail.com. Submittedchecked sitemap-index.xml once; Googleconfirmed submission and thenSitemapindexprocessedsuccessfully. InitialCouldNotFetchstatusclearedwithoutresubmissionorprotectionchange. Publicsitemapchildhas122URLs; noindexing/demandclaim. Keep verificationTXT. ProductHunt's separate question has not been answered, so no consent, newaccountterms or publiclisting executed.

- Final access/readback: actualTPTsellerpage showsloggedout andBasicSeller$29one-time(waivedexisting), Exclusive$59.95/year; noJoinNow/auth/terms/purchase/upload action. Allapp/sourceworktreechangesremainmarketingdocs/assets only. CanonicalElementamaincheckoutcleanfast-forwarded to9bebbd1. Sharedoperationscheckoutisnowcleanbutownedon docs/central-telemetry-architecture-20261020, so preservedwithoutcheckout/merge; canonicalprivateorigin/maincontainsour9ccc47brecord. The ProductHuntapproval remains unanswered; preservedGoogleconsenttab as a handoff withoutgrantingconsent.


## Multi-locale 23-language periodic table, RTL/tall-script UI, and JSON/LLM mirrors — December 25, 2026

- Completed full 23-locale static internationalization across `en` and 22 localized `/<locale>/` route trees (`de`, `es`, `fr`, `it`, `pt`, `nl`, `ru`, `ja`, `ko`, `zh-Hans`, `zh-Hant`, `ar`, `he`, `hi`, `tr`, `pl`, `sv`, `uk`, `vi`, `th`, `id`, `my`): home interactive periodic table and slide-over drawer, `/elements/` directory, all 118 `/element/<slug>/` reference pages, `/compare/` side-by-side picker, `/oxygen-and-sulfur/` FAQ explainer, `/about/`, and Two-Tier Governing-Law `/privacy/` and `/terms/` pages.
- Enforced terminology and script invariants: Taiwan NAER `zh-Hant` (`矽/鉀/鈉/鈍氣`) vs Mainland `zh-Hans` (`硅/钾/钠/稀有气体`), Korean dynamic batchim particles, RTL (`ar`, `he`) logical CSS + Unicode Bidi isolation (`U+2066..U+2069` and `<bdi dir="ltr">`) on chemical formulas and electron configurations while preserving the universal 18-column IUPAC grid layout, Burmese (`my`) and tall-script line-height breathing room, and an accessible monochrome SVG globe locale switcher.
- Added full 24-tag `hreflang` (`23 locales + x-default`) in `<head>` and `sitemap.xml` / `sitemap-0.xml` (`scripts/build-i18n-sitemap.mjs`), plus public machine-readable `/index.json` and `/<locale>/index.json` mirrors alongside `/llms.txt` and `/<locale>/llms.txt`, enforced in `scripts/verify-build.mjs`, `scripts/release-manifest.mjs`, and `scripts/promote-elementa.py`.
