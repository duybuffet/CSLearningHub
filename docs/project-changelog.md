# Project Changelog

All notable changes. Newest first.

## [Unreleased]

### Interview Prep module: docs and state sync (2026-12-18)

Docs: [interview-prep-module.md](./interview-prep-module.md#owner-steps)

#### Changed
- Phases 1-5 marked done in the module doc and plan roadmap. Owner steps consolidated into one section (env vars, provider spend cap, Vercel Firewall rate limit, real-LLM smoke on Gemini then Claude, VN legal and VN backend reviews).
- Mobile drawer open/close moved to `src/store/mobile-drawer-store.ts` (in-memory, not persisted). Opening the drawer no longer writes `cs-hub-progress`. Learn's `cs-hub-progress` is now shared with Interview only for `lang`.
- Test count: 80 (`yarn test:interview`).

#### Fixed
- Open items from the Phase 1 known-issues list resolved: drawer writes to the Learn key, importer fetch timeout (`AbortSignal.timeout`), importer path decoding (`fileURLToPath`).

### Interview Prep module, Phase 5: IQ and aptitude practice (2026-12-18)

Docs: [interview-prep-module.md](./interview-prep-module.md#iq-and-aptitude-practice-phase-5)

#### Added
- `/interview/aptitude`: untimed practice (5 types, 3 levels, instant right/wrong plus the rule in EN/VI), timed test presets (Figures 20/20, Numeric 20/15, Mixed 30/30) and a custom test, results history (score, per-type accuracy, average seconds per question).
- `/interview/aptitude/test/:runId`: one question at a time, countdown from the stored start time (survives reload), flag, clear, question navigator, inline submit confirm, auto-submit at 0 (also when reopened after the deadline), review screen with the rule for every question.
- Seeded generators (pure, language-independent): Raven-style matrices, figure series, odd-one-out, number series, number grids. Every puzzle is checked so only the answer satisfies all active rules; at most 4 shapes per cell; triangles carry rotation.
- Store v5: `aptitudeRuns` (newest 30; questions rebuilt from seed + config) with migration, strict/lenient validation, backup support.
- Validator rules for aptitude presets; 30 new tests (71 total).

#### Fixed (post-review, 7.0/10)
- Rule explanations showed wrong numbers for number-series arithmetic/squares/cubes (step multiplied by itself); params are now the real signed step and tests assert exact numbers in EN and VI.
- No repeated puzzle inside a test (deterministic re-draw); wider geometric series.
- Difficulty: odd-one-out gets harder with more varying attributes; number series level 3 uses harder families and wider parameters; level 1 grids never go negative.
- A grid ambiguity (`x - y` vs `9 - y`) found by an independent brute-force solver is now rejected by the generator.
- Accessibility: radiogroup/radio markup, spoken figure descriptions (EN/VI), right/wrong shown with icon and text.
- `newSeed` moved out of the pure RNG module; result validation checks per-section sums; run transitions are pure and tested. 80 tests total.

### Interview Prep module, Phase 4: Technical Q&A, system design practice, flashcards (2026-12-18)

Docs: [interview-prep-module.md](./interview-prep-module.md#technical-qa-system-design-practice-flashcards-phase-4)

#### Added
- `/interview/technical` (15 topic banks) and `/interview/technical/:bankSlug`: question list, text filter, reveal, senior adds, Learn links, Again/Hard/Good/Easy into FSRS (`qa:<id>`), "Practice and grade with AI" (technical rubric).
- `/interview/system-design` (12 prompts, 3 flashcard decks), `/interview/system-design/:promptId` (45-minute timer from stored timestamps, 7-step checklist with minute budget, notes, last 10 attempts, "Mock this with AI", "Grade my design"), `/interview/system-design/flashcards/:deck` (browse).
- "Add whole deck to review": `enrollMany` spreads new `fc:<id>` cards evenly over 14 days. Daily cap logic unchanged.
- Content: 83 original Vietnamese backend Q&As (Node, Ruby, Rails, testing, database, caching, messaging, networking, OS, security), 12 system design prompts (VN-flavoured: ride-hailing, e-wallet, flash sale, OTP/SMS, food delivery), framework checklist. Imported: 98 JS/CSS/HTML Q&As (front-end-interview-handbook, MIT), 27 Vietnamese front-end Q&As (duyet, MIT), 51 DSA cheatsheet cards (tech-interview-handbook, MIT; shown on DSA pattern pages), 56 flashcards (system-design-primer, CC BY 4.0).
- Store v4: `sdAttempts`, `sdDrafts` (timer, checked steps, notes saved on change) with migration, strict/lenient validation, backup support.
- Importers: `import-frontend-interview-questions.mjs`, `import-tech-interview-handbook-cheatsheets.mjs`, `import-system-design-primer-flashcards.mjs` (shells out to `unzip` + `sqlite3 -readonly`), shared `interview-import-helpers.mjs`; the NeetCode and behavioral importers now use the helpers (output unchanged). Importing re-pins `licenseUrl` with the commit.
- Validator rules for technical/system-design content (`interview-technical-practice-validation-rules.mjs`), wired into `validate:content`. 10 new tests (40 total).

#### Fixed (post-review, 8.5/10)
- Saving a system design attempt no longer discards the AI-grading summary: it is stored on the attempt (`summaryMd`) and can be reused to grade again.
- Content: Node `highWaterMark` default (64 KiB from Node 22), `server.close()` idle connections (Node 19+), Postgres NOT NULL migration via CHECK NOT VALID, deadlock logging, JWT base64url wording, `polynomially_longer` Rails 7.1+, Buffer `subarray` wording, food-delivery peak number.
- Flashcard enroll: day 1+ cards become due at the start of their local day. Q&A review card titles show plain text. CC BY 4.0 license link next to the flashcard attribution.
- Tests split into files under 200 lines; 41 tests.

### Interview Prep module, Phase 3: AI mock interviewer and grader (2026-12-18)

Docs: [interview-prep-module.md](./interview-prep-module.md#ai-mock-interviewer-and-grader-phase-3)

#### Added
- Serverless endpoint `api/interview-ai.ts` (`ping`, streaming `chat`, structured `grade`) on Vercel AI SDK 7. Provider by env (`AI_PROVIDER` google | anthropic, `AI_MODEL`, default `gemini-3.8-flash`).
- Passcode guard (constant-time, fails closed), request size / message / token limits, zod-validated input and grade output, prompt-injection-aware server-side prompts, 4 grading rubrics (content JSON, validated).
- `/interview/mock` (setup, past sessions) and streaming chat page with End and grade; "Grade my answer" on behavioral questions with grade history; AI passcode card in Settings; links from behavioral questions and recruiter-screen guides.
- Store v3: `aiSessions`, `aiGrades` (cap 50 each) with migration and tests. Passcode lives in its own key and is never exported.
- `tsconfig.api.json` (type-checks `api/` in `yarn build`), `.env.example`, `vercel.json` rewrite that excludes `/api/` and sets `maxDuration` 60.
- Deps (server only): `ai`, `@ai-sdk/google`, `@ai-sdk/anthropic`, `zod`. No SDK or key in `dist/`.
- Tests: 11 for the endpoint, 3 for AI records in the store (30 total).

#### Fixed (post-review, 8.5/10)
- A provider failure mid-stream now errors the response; the chat shows the partial text as incomplete with Retry instead of saving a truncated turn.
- Angle brackets in the topic and in question/answer text can no longer close prompt delimiters (`</topic>`, `</candidate_answer>`); topic cap is 300 on the server too.
- Client: final UTF-8 flush on streamed replies, in-flight grade request aborted on leaving the page, HTTP 429 shows its own "too many requests" message (EN + VI). Removed unused `rubricIds()`.
- Tests: 13 endpoint tests (32 total).

### Interview Prep module, Phase 1 (2026-12-18)

Plan: [261217-2307-interview-prep-module](../plans/261217-2307-interview-prep-module/plan.md) · Docs: [interview-prep-module.md](./interview-prep-module.md)

#### Added
- `/interview` area with lazy routes, Learn | Interview switch, and interview sidebar.
- Own store `cs-hub-interview` (versioned, with migrate and merge validation). Learn's `cs-hub-progress` is not modified.
- DSA tracker: NeetCode 150, Blind 75 and all 450 problems, grouped by pattern. Status, attempts, time, notes, and LeetCode links. Pattern pages link into Learn chapters.
- Review queue (Today): FSRS scheduling via `ts-fsrs` v5.4.2. Fixed cap of 50 cards per calendar day. Generic card-source registry (`dsa` registered).
- Backup: JSON export and import in Settings, with validation and confirm dialog.
- Sources and licenses page.
- Content validator `yarn validate:interview`, wired into `yarn validate:content`.
- NeetCode import script `scripts/import-neetcode-dsa-problems.mjs`, pinned to commit `458175e3`.
- Tests `yarn test:interview` (8 tests: migrate, backup, FSRS adapter).
- Interview chunks are lazy; the Learn entry chunk grew by about 1 KB gzip.

#### Fixed (post-review hardening)
- Notes and time are saved on change, not only on blur, so drafts are not lost when preview is toggled or the row collapses.
- Same-version stored data is validated on load (`merge` hook), so corrupt data cannot crash a page.
- Backup import checks file size before reading it, rejects oversized notes (20,000-character cap), and restores the previous state if persisting fails.
- Notes markdown in imported data does not load remote images (`img` disallowed when untrusted).
- `__proto__`, `constructor` and `prototype` keys are skipped during state migration.
- Cards whose content no longer exists are excluded before the daily cap, so they cannot take slots.
- Stale import error message is cleared at the start of a new import.
- 375px mobile header no longer overflows: the Learn | Interview switch sits on its own header row.

#### Known issues (open)
- Mobile drawer and interview-sidebar language toggle write to `cs-hub-progress` (shared UI flags).
- Again-rated cards reappear next visit, not in the same session.
- Import script: `import.meta.url` path decoding and no fetch timeout.
- Route `lazy` failure has no `errorElement`.
- ESLint is not installed, so `yarn lint` cannot run (pre-existing).

#### Changed
- Dependencies: added `ts-fsrs` ^5.3.1 (installed 5.4.2). v6 requires Node 24.
- `package.json` scripts: `validate:interview`, `test:interview`; `validate:content` extended.
- `ui-strings.ts`: exported `makeTranslator` (behavior unchanged).
- Router, app shell, and sidebar wired to the interview area.
- PRD: added section 12 pointing to the Interview module and noting the planned Phase 3 serverless function.
