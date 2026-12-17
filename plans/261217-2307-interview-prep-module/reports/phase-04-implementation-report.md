# Phase 04 implementation report (2026-12-18)

Status: implemented, not committed. QA + code review pending.

## Upstream SHAs and license verdicts (LICENSE read at the pinned SHA)
| Source | SHA | License verdict | Imported |
|---|---|---|---|
| yangshun/front-end-interview-handbook | c3aa908b83f544c9c237cacc2adef445d75dcbd3 | MIT (c) 2017-Present Yangshun Tay | 98 Q&As (`website/contents/{javascript,css,html}-questions.md`; `questions/*.md` are "moved" stubs) |
| duyet/vietnamese-frontend-interview-questions | 48ee71c4f61599b3a6ac4e28900da05460ae17ec | MIT (c) 2015 Contributors to duyetdev/phong-van-frontend-toan-tap | 27 Q&As (only those with an upstream answer; 6 sections; code riddles and "fun" questions skipped) |
| yangshun/tech-interview-handbook | 96e46e72bb6af487da43018e01f051b39bdf0a7e | MIT (c) 2017-Present Yangshun Tay | 51 cheatsheet cards (corner cases, watch-outs, techniques from 16 algorithm pages) |
| donnemartin/system-design-primer | ae9bbd7b02d90b9866215de185217d33f39ab733 | CC BY 4.0, repo-wide (`LICENSE.txt`, "Copyright 2017 Donne Martin"). No per-file licence next to `resources/flash_cards`. GitHub API says NOASSERTION (non-SPDX file), text is CC BY 4.0 | 56 cards: 42 System Design, 8 Exercises, 6 OO Design |
Format: all 3 `.apkg` unzip to `collection.anki2` (SQLite, 2 fields, `media` = `{}`), readable with system `unzip` + `sqlite3 -readonly`. No `.anki21b`. Resolves plan unresolved Q3. Registry has `licenseUrl` at each pinned SHA (validator passes). Link-out repos (ByteByteGo, karanpratapsingh, arialdomartini): grep of content/code finds no mention and no text copied.

## Files
Created: `scripts/{interview-import-helpers,anki-note-html-to-markdown,import-frontend-interview-questions,import-tech-interview-handbook-cheatsheets,import-system-design-primer-flashcards,interview-technical-practice-validation-rules}.mjs`, `scripts/tests/interview-system-design-and-import-helpers.test.mjs`; `src/store/interview/{system-design-practice-slice,system-design-practice-state-validation}.ts`; `src/lib/interview/{qa-review-card-source,fc-review-card-source,tech-question-filters,review-enroll-spread,practice-timer-math}.ts`; `src/lib/interview-ui-strings-technical.ts`; `src/hooks/use-countdown-timer-from-timestamp.ts`; components `{tech-question-reveal-card,system-design-framework-checklist,practice-countdown-timer,system-design-attempt-history,flashcard-deck-card,learn-chapter-links,dsa-cheatsheet-cards-panel}.tsx`; pages `{technical-topics,technical-question-bank,system-design-prompts,system-design-practice,system-design-flashcards-browse}-page.tsx`; content in `src/interview-content/{technical,system-design}/` (11 JSON).
Modified: `interview-content-types.ts`, `interview-store-types.ts`, `interview-state-migrations.ts` (v4), `interview-store-with-persist.ts`, `srs-review-slice.ts` (`enrollMany`), `interview-content-loader.ts`, `review-card-sources-index.ts`, `interview-ui-strings.ts`, `interview-route-table.tsx`, sidebar + home dashboard, `dsa-pattern-problems-page.tsx` (cheatsheet panel), `interview-settings-page.tsx` (backup fields), `validate-interview-content.mjs`, sources registry (4 new), the NeetCode + behavioral importers (use shared helpers), the existing migrate test (v4), docs, changelog, plan, phase file. All code files < 200 lines.

## Content authored (writer agents, original wording)
83 VN backend Q&As (40 app: Node 13, Ruby 7, Rails 12, testing 8; 43 infra: DB 14, cache 7, queue 6, network 6, OS 4, security 6), levels mixed; 12 system design prompts; 7-step checklist (EN + VI, 5/5/5/5/10/10/5). Writer reports: `writer-vn-backend-qa-a-report.md`, `-b-report.md`, `writer-sd-prompts-report.md`.

## Deviations
1. Backend Q&A split into 2 files (`backend-app-...`, `backend-infra-...`) for parallel writers; loader reads both.
2. VN-flavoured prompts use `market:'both'` + `lang:'en'` (validator forbids vn + en; interviews run in English). Prompt list shows a "Vietnam" chip for non-global.
3. Extra store field `sdDrafts` (timer/steps/notes/summary) beside `sdAttempts`: needed so the timer, notes and design summary survive reload and "save on change" holds. Same v4 bump.
4. Extra route `interview/system-design/flashcards/:deck` for "browse".
5. "Mock this with AI" passes the prompt title as `topic` (not the id; the model needs text).
6. Importer for FE reads `website/contents/*.md` (upstream moved the Q&A; the phase file assumed `questions/`).
7. Per-file chunks, not per-bank (JS bank shares the FE file with CSS/HTML). Flashcard chunk is 225 KB raw (large exercise cards) and loads on `/interview/system-design`.
8. Q&A "practice + AI grade" textarea is session-only (same as P2 behavioral box); system design notes/summary persist.
9. P1/P2 importer refactor verified by re-running both: outputs byte-identical (no git here, diffed against copies). NeetCode importer now also re-pins `licenseUrl` with the commit (it did not before).
10. Not done (YAGNI/scope): no search-index entries; qa review card title shows raw backticks.

## Verification
- `yarn build` green (precache 492). `yarn validate:content` 0 errors, 0 warnings (23 interview files). `yarn test:interview` 40/40 (10 new: v3 to v4, sd validation, backup, 14-day spread, timer math, importer helpers, Anki HTML).
- Headless smoke (`scratchpad/qa/p4.mjs`, preview 4173, killed after) at 375 and 1280: 22 checks each all pass: topics (15), bank reveal + rate enrolls `qa:`, VN text filter, JS code block, 12 prompts + 3 decks, deck enroll 42 cards over 14 distinct days with 3 due now, flashcard browse, timer persists across reload, 10-minute shift (phone lock) reads 34:59 with "Now" step, overtime `+05:00`, checked steps + notes persist, save attempt (cap path via slice, history 2 of 7 steps), grade/AI unavailable, mock deep link, Today shows qa/fc cards, DSA cheatsheet panel, P3 mock chat AI-unavailable + Retry, unknown ids, no horizontal scroll, `cs-hub-progress` byte-identical, only console errors are the expected `/api/interview-ai` 404s.
- Learn entry chunk has no `cs-hub-interview` or `ts-fsrs`.

## Items for QA / owner
- Owner spot-check of VN backend answers (not executable: Rails/ActiveRecord/Sidekiq snippets, pg/Kafka/Redis specifics; Sidekiq 25 retries, K8s 30 s grace, Node 22 `require(esm)`, Express 5 / Rails 8 specifics are hedged). Ruby snippets ran on 2.7.4, not 3.3.
- Sd prompts: State Bank logging rules, telco SMS rules, interbank rails are deliberately generic/hedged.
- Manual: real phone-lock timer test, dark theme pass, offline check of Q&A pages (chunks precached), real-LLM grade for `technical-qa` and `system-design` rubrics.
- Imported FE answers are upstream first-person prose; some are long (max 5.3 KB).

## Unresolved
1. Keep the 225 KB flashcard JSON eager on the system-design list, or split deck counts into a small index?
2. Should Q&A practice text persist like system design notes?

## Post-review fixes (2026-12-18, review 8.5/10)
- M1: `SdAttempt.summaryMd` (optional; `cleanAttempt` clips to 20,000; older attempts stay valid). Save attempt keeps the AI summary; attempt history shows it with "Use this summary to grade again" (copies it into the draft). Test added.
- M2-M4 + L1-L4 content corrections applied as written in the review (highWaterMark 16 KiB / 64 KiB from Node 22; `server.close()` idle connections since Node 19; Postgres NOT NULL via CHECK NOT VALID, also in `qa-vn-rails-zero-downtime-migrations`; deadlock logging; base64url; `polynomially_longer` Rails 7.1+ note; `subarray`/`slice` wording). Food-delivery peak now "~30 orders/s (up to ~50 on a bad day)".
- L5: `spreadDueDates` puts day 1+ cards at the start of that local day (day 0 stays due now); test uses a 23:30 enroll time.
- L10: qa review card titles drop backticks (plain text). `fcAttribution` renders a link to the CC BY 4.0 license text.
- L9: `interview-state-migrate-and-backup.test.mjs` split into it + `interview-stories-and-ai-state.test.mjs` + `interview-test-fixtures.mjs` (all assertions kept; each < 200 lines; `interview-ai-api.test.mjs` at 240 lines is P3, untouched).
- Skipped: card ids derived from question slugs (follow-up: orphan-card cleanup or stable id map), clock-moved-backwards timer edge.
- Verification: `yarn build`, `yarn validate:content` (0/0), `yarn test:interview` 41/41 green; smoke at 375 + 1280 re-passed; new smoke: save attempt keeps summary, reuse button restores it, Grade shows AI unavailable; license link present.
