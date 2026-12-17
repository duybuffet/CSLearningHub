# Phase 01 QA report: Interview Prep (headless Chrome for Testing, puppeteer-core)

Date: 2026-12-18. Source not modified. Nothing committed. Preview on :4173, now stopped.
Scripts/screenshots: `/private/tmp/claude-501/-Users-duytang-Workspace-duy/2647b218-2a10-4733-b67f-132b6bc6494a/scratchpad/qa/` (inv.mjs, cap.mjs, cap2.mjs, io.mjs, vis.mjs, deep.mjs, offline.mjs), shots in `.../qa/shots/`.

## Pass/fail

| # | Check | Result | Note |
|---|---|---|---|
| 1 | `yarn build` | PASS | tsc -b + vite, PWA precache 444 entries |
| 1 | `node --test scripts/tests/*.test.mjs` | PASS | 8/8 (report said 7) |
| 1 | `yarn validate:content` | PASS | 178 topics, 899 diagrams, vi 178/178, interview 3 files 0 err |
| 3 | Learn key byte-identical through all interview actions | PASS | see D4 caveat |
| 3 | Learn UI shows seeded data | PASS | "2 of 178 chapters read", "Continue 3.3 Hash Tables" |
| 4 | Cap: Today shows 50 of 60, "10 more waiting" | PASS | |
| 4 | Reload after 5 Good → "Card 1 of 45" | PASS | 50 − reviewed today |
| 4 | Again repeat shown first, no extra fresh slot | PASS | simulated elapsed time by editing `due` (see D3) |
| 4 | Cap hit → "Today's 50 cards are done. 10 more will wait for tomorrow." | PASS | |
| 5 | Export downloads `cs-hub-interview-YYYYMMDD.json` | PASS | |
| 5 | Clear → import → deep-equal state restored; Learn key unchanged | PASS | |
| 5 | 8 malformed/foreign files rejected, message shown, state unchanged, no confirm shown | PASS | not-JSON, foreign app, wrong kind, newer schema, dsa non-object, srs array, null data, no app, array root |
| 5 | Confirm dismissed → state unchanged | PASS | stale message remains (D2) |
| 5 | Confirm native dialog | PASS | window.confirm, text shows problem/card counts |
| 6 | 1280 light + dark: no horizontal scroll, all pages | PASS | 6 pages |
| 6 | 375 dark: no horizontal scroll | FAIL | header 383px on 375 (D1); all pages |
| 6 | 375 light: no horizontal scroll | FAIL | same D1 |
| 6 | Rating buttons 375/1280 no text overflow (65px / 148px) | PASS | |
| 6 | Problem rows wrap at 375 | PASS | viewed pattern-375-dark.png |
| 6 | Learn|Interview switch on desktop and mobile | PASS (layout) | but squeezes brand title at 375 (D1) |
| 6 | Drawer on /interview shows area switch + sections | PASS | |
| 7 | 21 unique Learn deep links from pattern pages resolve | PASS | all render title, none 404 |
| 7 | In-app click "Stacks & Queues" from pattern page | PASS | |
| 8 | Offline reload: /interview, today, dsa, pattern, sources, settings, / | PASS | shell only asserted; DSA data content not explicitly asserted |
| 9 | Console errors/warnings on every script run | PASS | none captured |
| - | Lint | NOT RUN | no eslint installed (pre-existing) |
| - | Vietnamese UI pass | NOT RUN | only seen incidentally in one screenshot |

## Defects

**D1 — Medium — 375px header overflows, brand title collapses (regression from Phase 1 switch)**
- Repro: viewport 375x800, open `/` (Learn). `document.documentElement.scrollWidth` = 383. Header children: `LearnInterviewAreaSwitch compact` (shrink-0, 145px) + EN + theme buttons squeeze the `CS Learning Hub` link to width 0 (L=56 R=56). Last button right edge = 383. Same on every /interview page.
- Source: `src/components/layout/app-layout-shell.tsx` mobile `<header>` (switch added at line ~49).
- Screenshot: `.../qa/shots/learn-home-375-light.png` (brand missing, switch visible), `.../qa/shots/today-375-light.png`.
- Suggest: hide or shrink the brand text below ~400px, or move the switch into the drawer on mobile.

**D2 — Low — stale import error survives a dismissed confirm**
- Repro: import a malformed file (error shown), then import a valid file and press Cancel in confirm. The red error text from the earlier attempt stays; no state change (correct).
- Suggest: clear `message` at the start of `onFile`.

**D3 — Low (spec ambiguity) — Again-rated cards not re-shown in the same visit**
- Repro: Today, rate a card Again. It is not re-queued in this session because the batch is fixed at mount. It only reappears on the next visit once due (~5–10 min).
- Also: the cap counts an Again-rated card as one of the day's cards (reviewedToday includes it). Repeats are not charged again. Spec text says "don't consume cap". Confirm intended semantics.

**D4 — Low — opening the mobile drawer on interview routes writes the Learn key**
- Repro: 375px, `/interview/dsa`, tap "Open contents". `cs-hub-progress` now has `sidebarOpen: true`. Navigating or closing restores the identical string. Pre-existing shared store behaviour, not new, but it breaks the strict "Learn key untouched" wording while the drawer is open. Reload with drawer open not tested.

## Metrics
- Tests: 8 run, 8 pass, 0 fail. Build warnings: chunk > 500 kB (mermaid, cytoscape, search index: pre-existing, not from phase 1).
- Coverage: not measured (no coverage tooling in repo).

## Unresolved questions
1. Does the cap count Again-repeat cards toward the 50/day? Code: yes (distinct cards reviewed today). Spec: "don't consume cap".
2. Should Again cards re-appear in the same session? Current: next visit only.
3. Should the mobile drawer toggle write to the Learn store on interview routes (D4)?
4. Is the 375px header regression (D1) acceptable for release, or must the brand be kept?
