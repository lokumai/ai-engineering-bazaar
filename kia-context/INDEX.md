---
description: >
  The map of the context harness. Says what every folder and file is, what era it covers, and which one
  to open for a given question. Holds no rules of its own — it points at the files that do. Update it
  whenever a context file is added, renamed, moved, split or closed.
  NOT here: any rule, any decision, any technical detail. If something is decided here, it is in the
  wrong file.
authority: map
writes: agent, when files move
status: active
covers: the whole harness
last_updated: 2026-12-30
harness: kiacontext v0.3
---

# 🗺️ INDEX — What each file is, and when to open it

Twelve files. **Read this one, then `specs/ARCHITECTURE.md`, then `logs/PROGRESS.md`.** That is enough
to start work.

---

## 1. The project in five lines

**AI Engineering Bazaar** is a short, human-written course on how modern AI systems are actually
built: **46 modules in 5 levels, 21 of them written, every one in English and Turkish, and the 21 written ones in Persian too; and 21 For Everyone versions (Fundamentals, Intermediate and Ecosystem), each in all three languages** (measured 2026-11-19: modules and `ready` with the `js-yaml` one-liner in `specs/ARCHITECTURE.md` §2; For Everyone with `find mini-courses -path '*/everyone/*.md' ! -name '*_tr.md' ! -name '*_fa.md' | wc -l`, and the same with `_tr` and `_fa`).
It is free, ungated, and published as a static site at `ai-bazaar.lokum.dev` (D92; it was `lokumai.github.io/ai-engineering-bazaar`).

Two halves live in one repository and meet at one file. The **corpus** is markdown under
`mini-courses/`, written by hand by the author. The **application** is a Next.js static export under
`src/`, built by a colleague, which renders it. They share `mini-courses/curriculum.yaml` and nothing
else.

It exists because generating content is now fast and **validating** it is not, so the scarce thing is
a human expert standing behind a claim. It started as an internal need: interns with nowhere to start,
and the same explanation given in person for the third time. See `genesis/GENESIS.md` §1 and §2.

---

## 2. Phases

| Era | What was happening | Where it is recorded |
|---|---|---|
| 2026-07 | The corpus starts as markdown, published with a doc generator | `logs/PROGRESS_1.md` M1 |
| 2026-08 | The site becomes an application, themed as a drawing set | M2 |
| 2026-09 (early) | Accounts, a rebuilt test suite, one central curriculum config | M3, M4, M5 |
| 2026-09 (mid) | Intermediate and Ecosystem written and translated | M6 |
| **2026-09-08** | **The curriculum reordered, and the interface being replaced** | **M7, M8 done** |
| **2026-09-08** | **The interface revision planned in six stages, and the design system replaced** | **M9 to M14** |
| **2026-09-08** | **The vocabulary and the palette replaced; the navbar built** | **M9 and M10 done** |
| **2026-09-09** | **The rails swapped, the module list folded, the diagram contained** | **M10 and M11 done** |
| **2026-09-09** | **The catalog's three views, home A with completion control C, and four progress routes folded into one** | **M12, M13 and M14 done — the interface revision is built** |
| 2026-09-10 | The interface rebuilt from scratch on the design language, in ten stages | `logs/PROGRESS_2.md` M16 |
| 2026-09-11 to 13 | One catalog, the front door and the chrome, the Turkish pages, the module page, the progress page | M17 to M22 |
| 2026-10-11 to 12 | The logo and the reader palettes; the end of a module and its quiz; the readability pass; the Bazaar Street front door | M24 to M27, merged as PRs #23 to #27 |
| **2026-10-12** | **Release v1.0.0** | `logs/PROGRESS_2.md`, after M27 |
| 2026-10-12 | Persian, the third language, right to left at the content level | M28, merged as PR #30 (D80) |
| 2026-10-12 | Both translations rewritten in their own language: readability before faithfulness | M29, merged as PR #31 (D81, MANIFESTO rule 17) |
| 2026-10-12 | Persian by meaning, not by phrase; every sentence for a beginner, in every language | M30, merged as PR #32 (D82, D83, MANIFESTO rule 18) |
| 2026-10-12 | ~~Two 30-second promo videos, one made with HyperFrames and one with /brag~~, removed before merging | M31 (D84, withdrawn) |
| 2026-10-13 | The README rewritten for readers | M32, squash-merged as PR #33 with M31's removal |
| 2026-10-14 | A tray of lokum offered at each door on hover | M33, merged as PR #34 |
| 2026-10-15 | The star count refreshed by the deploy, not by a person | M34, merged as PR #36 (D85) |
| 2026-10-15 | Harness Engineering names the five parts of a harness in plain words | M35, merged as PR #38 |
| 2026-10-18 | Three references for Observability and Context Engineering | M36, merged as PR #42 |
| 2026-11-05 | Ten stale mockups removed from `playground/` | M37, merged as PR #54 |
| 2026-11-05 | The progress page keeps the level circles, the continue card and the data row | M38, merged as PR #55 |
| 2026-11-05 | Two tracks of every module, and the figure formats; ten option pages for the author to pick from | M39, done (D86, D87) |
| 2026-11-05 | The account layer, role paths and record of work removed from the code; the test suite cut by two thirds | M40, merged as PR #56 (D88) |
| 2026-11-05 | The author's website comes first; the instruction files trimmed | M42, merged as PR #58 (D90, superseded by D111) |
| 2026-11-05 | The round-2 picks built: two tracks, the bar, the progress page, the home page, grouped references | M43, M44, M45, done, shipped as PR #59 (D91) |
| 2026-11-09 | One course, two apps: the design may differ, the content and logic may not; the content bundle for the mobile reader | M41, PR #57 (D89, D111) |
| 2026-11-09 | Caravan built as C4 Shadow Play, on sample data until the author's trends land; its content format and its pipeline skill | M91 (D116) |
| 2026-11-10 | Caravan's second round: a taller, closer stage with the puppets on long rods, the two head rows removed, and the trends browsed by search, year, Cards or List, twelve to a page | M93 (D117) |
| 2026-11-10 | Multilingual SEO: `<html lang>` per language on one root layout, absolute hreflang and canonical, a sitemap and robots.txt, planned modules and the sample caravan kept out of search; menus stay English | M96 (D119, D120) |
| 2026-11-10 | The site owner, a contact row in the footer, and the privacy and legal notes on the legend page | M97 (D122) |
| 2026-11-11 | The footer's first row (sheet label, revision, reading record) removed | M111 (D134) |
| 2026-11-10 | Translated objectives: on the Turkish and Persian pages, then in the content bundle as an additive field for the mobile reader | M98 (D123), M99 (D124) |
| 2026-11-10 | The About page's story in the content bundle, for the mobile reader | M100 (D125) |
| 2026-11-10 | Three screen recordings added to the course, and Human in the Loop moved from the Expert level into Agentic UI | M101 (D126) |
| 2026-11-10 | The search filters apply with an Apply button and hold while their panel is shut | M102 (D127) |
| 2026-11-10 | A short section on running a model on your laptop, with Ollama and LM Studio, in Inference Engines | M103 |
| 2026-11-11 | Each module page's word count in the content bundle, for the mobile reader's `25 min · 4,812 words` line | M105 (D128) |
| 2026-11-12 | The translated module titles in the content bundle's index, so the app's catalog, Home and Quiz tab list modules in the reader's language | M118 (D139) |
| 2026-11-11 | In the same pull request: each checklist item's record index in the bundle, the empty rects out of the bundle's diagrams, and five logos without CSS | M106 (D129), M107 (D130), M108 (D131) |
| 2026-11-11 | The About page in Turkish and Persian, at `/tr/about/` and `/fa/about/`, and its story in the bundle in both | M109 (D132) |
| 2026-11-11 to 12 | The module page's own words in Turkish and Persian; a replay button on every recording; the quiz on both tracks; the privacy note covers the mobile app | M110 (D133), M115 (D136), M116 (D137), M117 (D138) |
| 2026-11-14 to 15 | Content: Deployment split into LLM and agent, post-training split into offline and online, compression its own module, two modules moved to follow their neighbours; the MANIFESTO states no counts or durations | M120 to M124 (D140, D141, D142) |
| 2026-11-17 | The footer as owner and two link columns, a Feedback link to an external form, and the privacy note's short summary | M128 (D143) |
| 2026-11-18 | One module-route builder, one guarded `localStorage` accessor, shared motion helpers and icon frame, intrinsic image sizes; then the phone, a bottom tab bar; the specs re-measured | M132, M133, M135 (D146, D148), PR #143, #144 (`specs/ARCHITECTURE.md` §15) |
| 2026-11-19 | CI gates the deploy: a commit deploys only if its own CI run succeeded and it is still `main`'s head; read-only workflows, pinned actions, an audit step | M134 (D147), PR #147 (`specs/ARCHITECTURE.md` §12) |
| 2026-11-19 | Progress moves between the site and the mobile app inside a link: a QR code on the progress page, and `/transfer/` | M130 (D144) |
| 2026-11-19 | The app link files, so the mobile app opens the site's addresses; merged once the store identifiers are filled | M131 (D145) |
| 2026-12-30 | Proposed, for the author to decide: the page a certificate's QR code opens, at `/dogrula/<code>/` | M140 (D150) |

**The harness itself was installed on 2026-09-08**, 107 commits in (`git rev-list --count 4832e2a^`). Everything before that date was
reconstructed from git and is labelled as inferred inside each file.

---

## 3. `kia-context/` — the harness

### `kia-context/genesis/` — where this came from · written at t=0, rarely after

| File | What it holds | State |
|---|---|---|
| `SEED.md` | The first prompts | **Not recovered.** The conversations predate the harness by two months. Paste them or delete the file. |
| `GENESIS.md` | Why the project exists, and who it was built for | Filled from the author's own account on 2026-09-08. **One thing still open: whether success is measured.** |

### `kia-context/specs/` — the law · read-only unless explicitly refactoring

| File | What it holds | State |
|---|---|---|
| `MANIFESTO.md` | 19 numbered rules (the last is found with `grep -n '^19\. ' specs/MANIFESTO.md`), what this is and is NOT | Rules 1–7 are the author's own, from `mini-courses/MANIFEST.md`. Rules 8–19 came out of the work. **16, 17 and 18 are the ones an agent breaks most easily**: the interface talks, it does not explain itself; a translation reads as if it was written in its own language, never word by word (D81); and every sentence is written for a beginner, never short and dense (D83). |
| `ARCHITECTURE.md` | The six rules, the domain, the two lifecycles, what the system refuses, the record, the build, deployment, the vocabulary, the content bundle (§13), Caravan (§14) and the phone (§15) | Brought back in line with the code on 2026-11-19: every count re-measured, every path and symbol it names checked, the account-layer sections struck through rather than deleted. **The only architecture document**: the root `ARCHITECTURE.md` was folded into it and deleted (D11). Sections 1 to 15 (`grep -c '^## [0-9]' specs/ARCHITECTURE.md`); read the six rules, then §2, §3 and §9. |
| `DESIGN.md` | The design **language**: tokens for both themes, colour roles, type scale, layout (including, since 2026-11-19, the phone pattern: a bottom tab bar and its sheet), elevation, shapes, components, and the do-nots | **Deleted and rewritten from scratch 2026-09-09** against the mockups it names in `source:` — `playground/01-theme-T4-ground-G3-powder.html` and its approved dark sibling `01-theme-T4-G3-DARK.html`. Where they disagree the mockup is right and this file is the bug (**D26**). A portable language, not a project specification: no framework class, route, feature or content vocabulary, and **no surface's page layout** (only the shell's grid, in its Layout section) — a surface's layout comes from its own mockup (M16). Held to the mockups mechanically by `tests/unit/design/transcription.test.ts`; the dark palette is a derivation, not a design (**D27**). The phone pattern is derived, not transcribed, because the mockup was never drawn at phone width; what it adds beyond the language is recorded in `NARROW_DEVIATIONS` in `tests/e2e/fidelity.ts`. |

### `kia-context/logs/` — state · written every session

| File | What it holds | State |
|---|---|---|
| `PROGRESS_1.md` | **Part 1, closed.** M1 to M15, their deliverables and acceptance criteria, the order they go in, and the review pass over M10 to M14 | M1–M6 inferred; **M7 to M15 live and done.** The milestone table at the top still lists every milestone including M16, and points at part 2 for it. |
| `PROGRESS_2.md` | **Part 2, closed 2026-11-06.** M16: the interface rebuilt on the design language, in ten stages; M17: three listings folded into one; M18: the home page, the bar and the two ends of a module | **All ten stages shipped.** The stage table, every stage's brief, and seven reports — each of which records what its own brief had wrong, so **read a stage's report before trusting its brief**. It closes with the capability ledger — one row per capability, where it lives, and the behavioural test that proves it survived — then with the review pass: 37 findings, **13 confirmed defects inside a green gate**, and eight more left deliberately as the author's call — read that before quoting any figure from this file — then **M17, the curriculum fold — SHIPPED**, whose report names five things its own brief had wrong, including a breadcrumb that pointed every module page at a retired route with nothing able to fail; then **M18, the front door and the chrome — SHIPPED**, whose report names three defects a screenshot found and no test could. **Every milestone here states its deliverables and acceptance criteria as `- [ ]` checkboxes, ticked as the work lands, and closes with a dated report** — the loop that governs that now lives in the active `PROGRESS.md`, where it moved with the bare-name layout. Then **M20, the catalog's descriptions — SHIPPED**, whose report names five things measured rather than assumed, four of them found by screenshot and one by probing a browser, and none of them visible to 1,138 green tests. Then **M21, the module page and the rail — SHIPPED**, whose report records a one-pixel overflow that a fold latched and a restore could not undo, and a review that caught a regression inside the fix itself. Then **M22, the progress page redesigned — SHIPPED**, whose report records that eight of the ten routes drawing a trail named their page differently from its own heading, and a review that pointed the project's own rule 16 back at the milestone. Then **M19, the second language — SHIPPED less its chrome**: 19 Turkish module pages at `/tr/`, whose report records two capabilities that were being dropped on every one of them in silence because a matcher was written in one language. Then **M23, written and not started** — the interface's own strings, which are authored content in the author's language rather than code. It closes with **M24, the author's requests of 2026-10-11 — SHIPPED and merged as PR #23**, with a same-day follow-up: the logo, the catalog's `View:` row and spacing, a quieter rail, the language menu in the bar, the series map off the site, and three palettes for diagrams and code — whose report records six defects the requests uncovered, among them code highlighting that had been inert since stage 0 — and a follow-up that found the current level chip had carried no visible mark since M17. Then **M25, the end of a module rebuilt — SHIPPED and merged as PR #25**: one completion checkbox, Previous / Next that stand out, and a quick quiz for every written module written by nineteen parallel agents, with the old self-check, submittal, stamps and name prompt gone from the page and their record fields kept. Then **M26, headings and ASD-STE-like English across the corpus — SHIPPED as PR #26**: the author's heading list in both languages, the content additions they asked for, and a wording-only rewrite of all nineteen written modules by nineteen parallel agents under a guard that proved no heading, code block, link or number moved. Then **M27, the front door is Bazaar Street — SHIPPED as PR #27**: an illustrated bazaar the reader walks through on scroll, the four mottos on hanging signs and one door per level, chosen by the author out of three concepts (D79). Then **release v1.0.0**, cut on 2026-10-12 as `release/v1.0.0` and tag `v1.0.0`. Then **M28, Persian — SHIPPED as PR #30**: 19 Persian module pages at `/fa/`, right to left, with the chrome left English (D80). **Then **M29**: both translations rewritten from the English in their own language, natural Turkish and everyday spoken Persian, after the author rejected the literal Persian (D81). It closes with **M30**: the Persian rewritten by meaning by three Opus agents (D82), and a hunt in all three languages for the few short, dense sentences per module (D83). Then **M31**: two 30-second promo videos, one made with HyperFrames and one with /brag (D84), removed at the author's request before they reached `main`; and **M32**: the README rewritten for readers; then **M33**: a tray of lokum offered at each door on hover; then **M34**: the star count refreshed by the deploy (D85); then **M35**: Harness Engineering names its parts in plain words; then **M36**: three references for Observability and Context Engineering; then **M37**: ten stale mockups removed from `playground/`; then **M38**: the progress page slimmed to the level circles, the continue card and the data row; then **M39**: ten playground pages for the two tracks and the front door, and the author's picks; then **M40**: the account layer, the role paths and the record of work removed from the code, and the tests cut to what guards a reader (D88); then **M42**: the author's website comes first (D90), and the instruction files trimmed. Then **M43 to M45**, built from those picks (D91): the two tracks with the bar's switch, the catalog menu's tabs, the flag and the progress page's tabs; the home page's four scenes, its track choice and its two characters; and every References list grouped by kind, merged as PR #59. Then **M46**: the home page's choice, two stalls and the doors tidied at the author's request, and Iran's flag for Persian, merged as PR #60. Then **M47 to M49**: the capital E and the catalog menu's switch, and the round-3 playground (a woman's hand, the people at the gate), picked; **The plan for what was left after M49, and M50 onward, moved to part 3** when the log was split on 2026-11-06. **4,634 lines.** |
| `PROGRESS.md` | **Part 3, and the ACTIVE part, which keeps the bare name** — a new milestone is appended here. It opens with the plan that followed the round-3 playground, then runs from M50 onward, with M41 held from part 2 for PR #57 | Its frontmatter `covers` says how far it runs; the list of milestones lives in the file and is not repeated here, so this row cannot go stale. It holds the loop every session follows. |
| `BRAINSTORM_1.md` | **Part 1, closed.** D1 to D25 — the application, and the two attempts at its interface that D26 replaced. It also carries the entry test and the house style for writing an entry | D1–D6 inferred; **D7–D25 recorded live.** Split at **D26** because that is where the subject changes, not merely where the line count did. |
| `BRAINSTORM_2.md` | **Part 2, closed 2026-11-06.** D26 to D88 and D90 to D96, the rebuild that D26 itself decided, plus open questions O1 to O5 | O1 to O5 are all closed: **D88** answered O5, why CI took 16 to 20 minutes. O1 to O4 are closed: D22 answered O2's progress vocabulary, and M21 answered its second half by cutting the module's info strip to minutes and words. The open questions live in this part because a closed file may not be appended to. One M16 question is still open in the milestone rather than here: whether a wide figure may bleed past the measure (**D43**). The pager's direction label (**D45**) was settled on 2026-10-12. |
| `BRAINSTORM.md` | **Part 3, and the ACTIVE part, which keeps the bare name** — a new decision is appended here. D97 onward, with D89 held from part 2 for PR #57 | Split from part 2 on 2026-11-06 at the author's request, on the phase boundary between the playground picks (D95, D96) and building them. Its own open-questions section starts empty. The decisions themselves are listed in the file, not here. |

---

## 4. `docs/` — human-facing artifacts

No file under `docs/` is tracked: `git ls-files docs` is empty. The colleague's three documents
(`data-flow.md`, `auth-flow.md`, `manager-queries.md`) were removed with the account layer in M40, and
what a human asks for goes there and stays local, because the repository is public: `.gitignore` lists the
local-only files one by one (`docs/PROGRAM.md`, the guide and project PDFs, `docs/images/`, `docs/video/`),
and ignores `docs/superpowers/`. **`docs/` is not part of this harness** and an agent does not maintain it.

---

## 5. Which file answers which question

| Question | File |
|---|---|
| What is this project for? | `genesis/GENESIS.md` |
| What may I never do? | `specs/MANIFESTO.md` |
| What is a module, and what does `status: draft` actually change? | `specs/ARCHITECTURE.md` §2, §3 |
| What will the build refuse? | `specs/ARCHITECTURE.md` §4 |
| Where does a reader's progress live? | `specs/ARCHITECTURE.md` §5 |
| Why is that word so strange? | `specs/ARCHITECTURE.md` §9 — and note it has TWO columns now: what the code says, and what a reader sees |
| What colour is a level, exactly? | `specs/DESIGN.md`, Colors — the language names a five-hue **categorical series**; which level takes which hue is the product's binding, not the language's |
| Why is the tick a disc and not a check mark? | `specs/DESIGN.md`, Colors |
| Why is code dark in the light theme? | `specs/DESIGN.md`, Colors, and `logs/BRAINSTORM_1.md` **D21** |
| Why does a wide diagram scroll instead of spilling over the rails? | `logs/BRAINSTORM_1.md` **D10**, and `specs/DESIGN.md`'s Layout |
| A browser test passes alone and fails under load. Where do I start? | `logs/BRAINSTORM_1.md` **D20** |
| Which ground did we pick, and what did it break? | `logs/BRAINSTORM_2.md` **O4** |
| Which border token do I use? | `specs/DESIGN.md`, Colors — it depends on whether the border groups or identifies |
| Why does the catalog have three views, and how is one of them chosen? | `logs/BRAINSTORM_1.md` **D13**, and `logs/PROGRESS_1.md` M12 |
| Where did XP and Rank go? | `logs/BRAINSTORM_1.md` **D22**, and `specs/ARCHITECTURE.md` §9 |
| Why is completion control C a meter and not the ring the mock drew? | `logs/BRAINSTORM_1.md` **D23** |
| An old bookmark to `/dashboard/`. What happens? | A 404: it forwarded to `/profile/` (`logs/BRAINSTORM_1.md` **D24**) until M40 removed the forwards (`specs/ARCHITECTURE.md`, the paragraph on forwards) |
| Why was the interface rebuilt rather than re-themed? | `logs/BRAINSTORM_2.md` **D26**, and `logs/PROGRESS_2.md`'s opening |
| Which mockup specifies this surface, and which part of it? | `logs/PROGRESS_2.md`'s stage table — **geometry from the component mockup, colour from the shell** (**D31**), enforced by `tests/e2e/fidelity.ts` (**D39**) across five reference documents |
| A mockup does not draw the thing I need. What now? | `logs/BRAINSTORM_2.md` **D30**, and `WITHOUT_REFERENCE` in `tests/e2e/fidelity.ts`, which makes every derivation state what it was derived from |
| Why does a diagram sit on a dark frame that never re-themes? | `logs/BRAINSTORM_2.md` **D42**, and `specs/DESIGN.md`'s account of what a figure rebinds |
| A test and another test seem to contradict each other. | `logs/BRAINSTORM_2.md` **D42** — usually the thing belongs at a different layer than either test assumed |
| Should I write a sentence explaining this part of the UI? | **No** — `specs/MANIFESTO.md` rule 16, and `logs/BRAINSTORM_2.md` **D61** for the eleven it removed and the way a fact survives when its sentence does not |
| Where does the course get listed? | **One place: `/sheets/`.** `/courses/` and `/courses/<level>/` are forwards (**M17**); a level is `/sheets/<level>/` and a MODULE is still `/courses/<level>/<module>/` |
| Should this control be a link or a button? | **`logs/BRAINSTORM_2.md` D62** — a fact about the CORPUS can be an address, so it is a link that works with no script; a fact about the READER cannot, so it stays a button |
| Where can a number in a SENTENCE come from? | The corpus, counted at build time — **D65**, after `five to ten minutes a module` sat in SIX documents and one page, wrong by a factor of three, for the life of the project — two are corrected and the four in `mini-courses/` are the author's. A number from outside the repository is **D64** |
| Is the second language done? | **The content, yes**: every ready module has a Turkish page under `/tr/` (**M19**) and a Persian one under `/fa/` (**M28**, **D80**), and the home page, About and the module page's own words are translated too (**D113**, **D133**). **The menus, the bar, the catalog and the progress page stay English by decision** (**D113**); **M23**, the interface's own strings, stays written and not started |
| Where does a module's one-line description come from? | Its own `summary` frontmatter, which every READY module is required to carry — **D66**. Never write one into `src/` |
| A reader chose a view; a route wants a different one. Which wins? | The reader — a route's default is for somebody who has not chosen (**D67**), which is also why the nav menu closes on pointer-out only where hover exists |
| The suite is green and the page still looks wrong. | `logs/BRAINSTORM_2.md` **D59** — a fact about one element cannot see a relationship between two, and `tests/e2e/layout.spec.ts` is what checks the relationships |
| Every test is green. Does that mean the design is right? | `logs/PROGRESS_2.md`'s review pass, and `logs/BRAINSTORM_2.md` **D54** — a floor checked on one ground is not checked, and the suite measures what somebody thought to measure |
| The retired design document says one thing and the language says another. | `logs/BRAINSTORM_2.md` **D45** — the language wins, and a measured floor outranks even the mockup exactly once (**D34**) |
| What am I building next? | `logs/PROGRESS.md` — the active part of the log |
| Did the rebuild lose a capability? | `logs/PROGRESS_2.md`'s **capability ledger** — one row per capability, where it lives now, and the behavioural test that proves it |
| Why is there a number in the cascade before first paint? | `logs/BRAINSTORM_2.md` **D46** — CSS cannot count, the pre-paint script can, and that is what lets a dial exist at all |
| Why is this text not in capitals any more? | `logs/BRAINSTORM_2.md` **D48** — an enumerated record state keeps its spelling; a label, a caption, a sentence or a count does not |
| When does a class move out of a surface stylesheet into the language? | `logs/BRAINSTORM_2.md` **D51** — when a second surface needs it |
| Where did the `hl-` prefix go, and what still uses it? | M16's closing conditions in `logs/PROGRESS_2.md`, guarded by `tests/unit/design/styling-references.test.ts` — 0 classes; the `data-hl-*` attributes, the three `<html>` stamps and the storage keys stay, and a guard checks all three |
| Which primitives did M16 add that no mockup transcribes directly? | `specs/DESIGN.md`'s Components — the rail, the dial, the panel, the field, the table and the destructive button, each with what it was derived from |
| Was my idea already rejected? | `logs/BRAINSTORM.md` first — the active part — then `logs/BRAINSTORM_2.md`, the rebuild, then `logs/BRAINSTORM_1.md` |
| How is a module written? | **`mini-courses/CLAUDE.md`**, outside this harness. It governs the corpus. |
| Where does a Caravan trend go, and who writes it? | `mini-courses/caravan/trends.yaml`, the author's (`mini-courses/CLAUDE.md`, Writing a Caravan trend); its shape and validation are `specs/ARCHITECTURE.md` §14; finding and measuring trends is `.claude/skills/caravan-trends/`; why it is this way is **D116** |
| Why must a test not pin a word count? | `specs/ARCHITECTURE.md` §11 and `tests/README.md` |
| What does the navigation do on a phone, and where is it held? | The mechanism is `specs/ARCHITECTURE.md` §15, the geometry and tokens are `specs/DESIGN.md`'s Layout (The phone), and the test is `tests/e2e/mobile.spec.ts` |
| Why was a commit not deployed? | `specs/ARCHITECTURE.md` §12: the deploy workflow's `gate` job deploys only a commit whose own CI push run succeeded and that is still `main`'s head |
| Where do the footer's facts, the feedback form and the privacy note come from? | `src/lib/site.ts` (`SITE_OWNER`, `AFFILIATION`, `FEEDBACK_URL`); `specs/ARCHITECTURE.md` §12; **D143** |
| Which stores does the site write besides the record? | `specs/ARCHITECTURE.md` §5: `hl-theme` in `localStorage` and `hl-track` in `sessionStorage`, both outside the record |

**Two authorities sit outside this harness and outrank it in their own areas:**
`mini-courses/MANIFEST.md` is the public contract for the course content, and
`mini-courses/CLAUDE.md` is the working agreement for writing it.

---

## 6. The numbering, and why it never restarts

`M1…M15` are milestones in `logs/PROGRESS_1.md`, `M16…M49` are in `logs/PROGRESS_2.md` (M41, held for PR #57, is in `logs/PROGRESS.md`), and `M50` onward is in `logs/PROGRESS.md`; the highest in the files on 2026-11-19 is M135 (M130 and M131 are claimed by open PRs #145 and #146) (`grep -ohE '^## 🏁 Milestone M[0-9]+' logs/PROGRESS*.md | sort -V | tail -1`). `D1…D25` are decisions in `logs/BRAINSTORM_1.md` and `D26…D96` are in `logs/BRAINSTORM_2.md` (D89, held for PR #57, is in `logs/BRAINSTORM.md`), where `O1…O5` are the open questions,
all five closed; `D97` onward is in `logs/BRAINSTORM.md`, and the highest on 2026-11-19 is D148 (D144 and D145 are claimed by open PRs #145 and #146) (`grep -ohE '^### D[0-9]+' logs/BRAINSTORM*.md | sort -V | tail -1`). Rules `1…19` are in
`specs/MANIFESTO.md`.

**M8 did not become M9.** It stayed open as the umbrella for the whole interface revision and M9 to
M14 are its stages, because its acceptance criteria are about the site as a whole rather than about
any one screen.

**Numbers are permanent.** They are cited across files and from code comments. Append; strike through
rather than delete; never renumber.

Note that code comments in `src/` also carry `§n.n` citations — `§12.2`, `§4.4`, `§13.1.1` — which
refer to a **design specification that is not in this repository.** They are not kiacontext numbers
and cannot be followed. `specs/ARCHITECTURE.md` §9 says so.

---

## 7. What references what

Measured on 2026-09-08, after M9–M14 were written, again on 2026-11-06 after the log
parts were renamed to the bare-name layout, and again on 2026-11-19, by counting each filename's mentions in
every other file (`grep -o 'DESIGN\.md' logs/BRAINSTORM_2.md | wc -l` for one cell).

```
                       ┌──────────────────┐
                       │     INDEX.md     │  points at all twelve
                       └────────┬─────────┘
        ┌───────────────────────┼───────────────────────┐
        ▼                       ▼                       ▼
   genesis/               specs/                    logs/
   SEED ──► GENESIS       MANIFESTO ──┐        PROGRESS_1 ─► PROGRESS_2 ─► PROGRESS
              │               │       │             │          │
              └──────────────►│       └─────────────►│          │
                              ▼                     ▼          ▼
                        ARCHITECTURE ◄────── BRAINSTORM_1 ─► BRAINSTORM_2 ─► BRAINSTORM
                              ▲                     ▲          │
                        DESIGN┘                     └──────────┘
```

**Each log is three files now, and the arrows between them run forward.** Parts 1
and 2 are `closed` (`PROGRESS_1.md`, `PROGRESS_2.md`, `BRAINSTORM_1.md`, `BRAINSTORM_2.md`) and point
forward; part 3 is where the next entry goes, and it keeps the bare name (`PROGRESS.md`,
`BRAINSTORM.md`). The
numbering runs straight through — `M1…M135`, `D1…D148` on 2026-11-19 — so a citation never has
to say which part it means, only the number.

The heaviest edges, measured with `grep` rather than estimated (first on 2026-11-06, and all fourteen rows re-measured on 2026-11-19 with the command above: every cell came out the same, because each row's file is a closed part or a spec this refresh did not add a reference to):

| From | To | Times |
|---|---|---|
| `logs/BRAINSTORM_2.md` | `specs/DESIGN.md` | 29 |
| `logs/PROGRESS_2.md` | `specs/DESIGN.md` | 22 |
| `logs/PROGRESS_1.md` | `specs/ARCHITECTURE.md` | 17 |
| `logs/BRAINSTORM_1.md` | `specs/ARCHITECTURE.md` | 17 |
| `logs/PROGRESS_1.md` | `specs/DESIGN.md` | 14 |
| `logs/PROGRESS_2.md` | `specs/MANIFESTO.md` | 9 |
| `logs/PROGRESS_2.md` | `logs/PROGRESS_1.md` | 6 |
| `logs/PROGRESS_1.md` | `logs/PROGRESS_2.md` | 7 |
| `logs/BRAINSTORM_2.md` | `specs/ARCHITECTURE.md` | 7 |
| `logs/BRAINSTORM_2.md` | `specs/MANIFESTO.md` | 7 |
| `specs/ARCHITECTURE.md` | `logs/BRAINSTORM_1.md` | 6 |
| `logs/PROGRESS_2.md` | `logs/PROGRESS.md` | 9 |
| `logs/PROGRESS_1.md` | `logs/BRAINSTORM_1.md` | 6 |
| `logs/BRAINSTORM_2.md` | `logs/BRAINSTORM.md` | 8 |

**Measuring this is what confirmed D26 was the right place to cut the decision
log**, and the number is more convincing than the argument was. Part 1 cites
`ARCHITECTURE.md` 17 times and `DESIGN.md` 3; part 2 cites `DESIGN.md` 29 times
and `ARCHITECTURE.md` 7. The two halves are about different subjects — how the
system is built, and how it looks — and the split fell on that seam rather than
merely on a line count.

**`PROGRESS_2.md` is the longest file, and still light on reasoning, deliberately.** M16's reasoning went
into `BRAINSTORM_2.md` as D26 to D53 and its rules into `DESIGN.md`; what part 2
of the progress log holds is the work and what the work found, which is what a
log is for. A stage report that had to explain a decision would be a decision in
two files.

The sketch above no longer draws an edge it used to: **`specs/DESIGN.md`'s body names no
`kia-context/` path** — its one mention of `BRAINSTORM.md` is in its frontmatter, saying what does
not belong in the file. It does cite ten decisions by number (D34, D45, D65, D71, D79, D80, D105, D107, D115, D127; `grep -o '\bD[0-9]\+\b' specs/DESIGN.md | sort -u`), and since
D79 the home page's own reference file and art folder, because those deviations are the author's and
say so. That is the
point of it rather than an omission: as of **D26** the design document is a portable *language*, and
a language that cites this project's decision log cannot be adopted by another project. It points
outward instead, at the mockup named in its `source:` field, which outranks it.

**`ARCHITECTURE.md` is the hub**, which is the shape you want: the logs explain why the blueprint says
what it says, and the blueprint never explains itself.

`specs/MANIFESTO.md` and `genesis/GENESIS.md` both point at `mini-courses/MANIFEST.md` — three times
and twice — because the author's own public document is the source of the founding rules and neither file
copies them without saying where they came from.
