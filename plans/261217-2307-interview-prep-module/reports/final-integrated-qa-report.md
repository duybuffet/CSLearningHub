# Final integrated QA: Interview Prep module (phases 1-5)

Date: 2026-12-18. Build: `yarn build` (tsc -b + vite + PWA) on current tree. Preview :4173, killed after run. No source changed, no commit.
Browser: headless Chrome for Testing via puppeteer-core. Scripts + raw results: `/private/tmp/claude-501/-Users-duytang-Workspace-duy/2647b218-2a10-4733-b67f-132b6bc6494a/scratchpad/qa/` (`final-*.mjs`, `final-*-results.json`, `final-matrix.log`). Screenshots: `.../scratchpad/qa/shots/` (`journey-*`, `matrix-*`, `final-*`).

## Verdict
**PASS with 2 Medium/Low defects open.** Build, content validation, unit tests, route matrix (92/92), full E2E journey (375 + 1280, 13/13 each), backups, AI-unavailable states, offline, Learn regression: all green. Learn `cs-hub-progress` byte-identical through every interview step. Open defects: D1 (drawer writes Learn key, breaks stated invariant), D2 (375 header brand clipped). Lint still not runnable (pre-existing).

## Pass/fail table

| # | Check | Result | Note |
|---|---|---|---|
| 1 | `yarn build` | PASS | tsc -b + vite, PWA precache 497 entries (18.55 MiB) |
| 1 | `yarn validate:content` | PASS | 178 topics, 830 diagrams, vi 178/178, interview 24 files, 0 err / 0 warn |
| 1 | `yarn test:interview` | PASS | 71/71 (0 fail, 0 skip) |
| 1 | dist grep `GOOGLE_GENERATIVE\|@ai-sdk\|ANTHROPIC_API` | PASS | 0 hits |
| 1 | `yarn lint` | FAIL (pre-existing) | `eslint: command not found`; not in devDependencies (P2 D2 still open) |
| 2 | Route matrix: 22 routes x 375/1280 x light/dark | PASS 88/88 | no h-scroll, 0 console errors (except expected `/api/interview-ai` 404, none triggered on load), body bg flips light/dark, unknown route redirects to `/interview`. Ids: story/session/run from seeded state |
| 2 | Learn key unchanged during matrix | PASS | 4/4 |
| 3 | E2E journey 375 dark (J0-J13) | PASS 13/13 | DSA solve+notes → Today cap 50/60 → reload 47 → behavioral Add to review + STAR story linked → screening → tech Q&A Good → SD timed attempt + Save attempt → deck enroll 42 → aptitude 4Q/3min submit → export v5 → clear → import (deepEqual) → restored; Learn byte-identical at every step |
| 3 | E2E journey 1280 light (J0-J13) | PASS 13/13 | same flow |
| 4 | v1-shaped backup import | PASS | dsa/srs/marketFilter restored, v5 keys filled, persisted version 5 |
| 4 | v3-shaped backup import | PASS | schemaVersion 3 + AI keys, migrates to v5 |
| 4 | schemaVersion 99 backup | PASS | "Backup was made by a newer version of the app", state unchanged |
| 5 | Settings Test connection, passcode set | PASS | "AI unavailable here..." copy, no crash |
| 5 | Settings Test connection, no passcode | PASS | asks for passcode |
| 5 | Mock start | PASS | "AI unavailable here" + "Retry reply" |
| 5 | Behavioral Grade with AI (text) | PASS | "AI unavailable here", no crash |
| 5 | System design Grade with AI (summary) | PASS | "AI unavailable here" |
| 6 | PWA warm then offline hard reload, 20 routes incl. aptitude, aptitude test, system design, flashcards, Learn topic + home | PASS 20/20 | SW controls page after warm visit; shell renders, no h-scroll |
| 6 | Offline mock start | PASS (note) | shows "Network error. Check your connection and try again." (D4 below) not "AI unavailable here" |
| 7 | Learn home, topic page, quiz ("Check your understanding" → Start quiz → option → feedback) | PASS | |
| 7 | Learn search palette Ctrl+K, "hash" | PASS | |
| 7 | Learn lang toggle EN→VI→EN (header Language menu) | PASS | text changes, restores |
| 7 | Learn entry chunk | PASS | see check 8 |
| 8 | Learn entry has no interview store / ts-fsrs code | PASS | entry has only lazy-route preload map names; `cs-hub-interview`, `ts-fsrs` strings: 0 |
| 8 | PWA precache sane | PASS (note) | 497 entries, 18.55 MiB total; interview-related files 2.36 MiB; rest is Learn/mermaid/search index (pre-existing bulk) |
| Known | P1-D2 stale import error after cancelled confirm | FIXED | re-tested, no stale message |
| Known | P2-D1 picker empty-state copy | FIXED | now "No stories left to link..." (string check) |
| Known | P1-D1 375 header overflow (horizontal scroll) | PARTIAL | h-scroll gone (sw=375), but brand still clipped, see D2 |
| Known | P1-D4 drawer writes Learn key | OPEN | see D1 |

## Defects

**D1. Medium. Opening mobile drawer on interview routes writes Learn key (breaks plan invariant).**
- Repro: 375 px, open `/interview/dsa` (or any `/interview/*`), tap "Open contents". `cs-hub-progress` gains `sidebarOpen: true`. Byte-identity with the seeded string fails until the drawer closes.
- Invariant: plan.md says `cs-hub-progress` never modified by interview work. Pre-existing shared store behavior, carried over from P1 (phase-01 QA D4). Not data loss.
- Fix: on interview routes keep drawer open state in component state, or do not persist `sidebarOpen` from the interview shell. Also: decide if the strict wording needs a waiver.
- Evidence: `final-known-items.mjs` (P1-D4 check).

**D2. Low. 375 px header: brand title clipped.**
- Repro: 375 x 812, `/interview` (also Learn `/`). Header: menu, "CS Learning" then a squeezed fragment with the Learn|Interview switch on a second row. Document has no h-scroll now.
- Screenshot: `.../scratchpad/qa/shots/journey-375-dark-today-cap.png`, `.../shots/matrix-375-light-interview.png`, `.../shots/final-header-375-dark-interview.png`.
- Fix: shorten or hide brand text below ~400 px (phase-01 D1 suggestion still applies).

**D3. Low. Mock composer locked while AI unavailable.**
- Repro: 375, `/interview/mock` → Start interview → chat. Textarea is `disabled`; typed text cannot be drafted offline. Retry reply is shown.
- Observation, not necessarily wrong. Confirm intent.

**D4. Low. Offline mock shows generic network copy, not AI-unavailable copy.**
- Repro: warm visit, go offline, `/interview/mock` → Start interview → "Network error. Check your connection and try again."
- Expected per brief: "AI unavailable". Copy differs from online "AI unavailable here". Acceptable if intended; confirm.

**D5. Info. No in-app "clear" control in Settings.**
- Only export and import exist. Clear was done by removing `cs-hub-interview` (devtools-equivalent). Plan item 12 reads as devtools step, so probably fine.

## Metrics

- Tests: 71 run, 71 pass (node --test). Validate: 0 err / 0 warn.
- Route matrix: 92 rows, 0 fail (incl. 4 Learn-invariant rows).
- Journey: 2 runs x 13 checks, 0 fail (after harness fixes; harness fixes listed below, none were app defects).
- Backups: 3/3. AI-unavailable: 5/5. Learn regression: 6/6. Offline: 20/20 + 1 note. Known items: 3 checks.
- Performance (Learn entry): `index-*.js` 298.7 KB raw / 85.8 KB gz. Largest interview chunks: `system-design-primer-flashcards` 225 KB raw / 48.6 KB gz (lazy, `/interview/system-design` only), `neetcode-dsa-problems` 122 KB / 14.3 KB gz, `behavioral-questions-vn-vi` 71 KB, `interview-store-with-persist` 52 KB, `interview-ui-strings` 40 KB.
- Not measured: Lighthouse / Core Web Vitals, memory profile.

## Harness notes (not app defects)

- First journey runs failed on my harness: DSA row selector, cap seed overwrote one card, download dir not cleared, import message regex. Fixed and rerun; app behavior matched spec each time.
- Mock composer assertion changed to observe disabled state (D3).

## Not covered

- Real LLM calls (no `vercel dev`, no provider key). Only unavailable paths tested. Owner steps in phase-03 report still open.
- Vietnamese UI full pass (only Learn lang toggle and VN content seen).
- Visual review of every screenshot (spot-checked 2: today cap, home light 375).
- Vercel preview deploy and Firewall rule.
- Again-rated card repeat semantics (phase-01 D3) not re-decided.

## Recommendations (priority)

1. D1: stop drawer toggle from writing `cs-hub-progress` on interview routes, or document the exception.
2. D2: fix 375 brand clipping (Learn and interview headers).
3. Fix lint: add eslint devDependency or remove `lint` script (P2 D2).
4. Decide D3/D4 copy and composer behavior.
5. Before release: real-LLM smoke on both providers, phone test on Vercel preview.

## Unresolved questions

1. D1: keep `sidebarOpen` in Learn store (shared-state invariant) or move it? Waiver needed?
2. D4: is "Network error" acceptable offline, or must it say "AI unavailable" for consistency?
3. D3: should the composer stay editable while AI is unavailable so drafts survive?
4. Again-rated cards: re-show same session or only next visit (phase-01 D3)? Cap counts repeats or not?
5. Is the `yarn lint` gap accepted for release?
