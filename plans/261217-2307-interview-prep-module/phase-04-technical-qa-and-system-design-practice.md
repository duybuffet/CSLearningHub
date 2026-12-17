# Phase 04 — Technical Q&A banks + system design practice + flashcards

## Context links
- [plan.md](plan.md) · [phase-01 registry](phase-01-foundation-dsa-tracker-and-review-queue.md) · [phase-03 AI](phase-03-ai-mock-interviewer-and-grader.md) · [writer-brief.md](writer-brief.md) · [research §2, §3](../reports/researcher-interview-prep-open-source-report.md)
- Upstream: https://github.com/yangshun/tech-interview-handbook (MIT), https://github.com/yangshun/front-end-interview-handbook (MIT), https://github.com/duyet/vietnamese-frontend-interview-questions (MIT, VN FE), https://github.com/donnemartin/system-design-primer `resources/flash_cards` (CC BY 4.0 — per-file license to confirm)
- Link-out only (never bundle): ByteByteGo system-design-101, karanpratapsingh/system-design (CC BY-NC-ND), arialdomartini (GPL-2)
- Learn: phase8 (`system-design-case-studies`, `payment-and-ledger-system-design`, `ticket-booking-system-design`, `notification-system-design`, `proximity-service-geospatial-design`, `rate-limiting`, `caching-and-cdn`, `message-queues-and-streaming`, `consistent-hashing`), phase21 (`system-design-interview-framework`, `back-of-the-envelope-estimation`), phase22/23 for Node/Rails Qs

## Overview
- Date: 2026-12-17 · Priority: P2 · Effort: 14h (code 7h, importers 3h, content 4h)
- Implementation status: implemented 2026-12-18 (see reports/phase-04-implementation-report.md) · Review status: reviewed 8.5/10, fixes applied (reports/phase-04-code-review-report.md) · Final QA: passed 2026-12-18 (reports/final-integrated-qa-report.md)
- Technical Q&A banks by topic (imported EN MIT + VN FE MIT + self-authored VN backend in Vietnamese) with reveal → self-grade → FSRS (`qa`). System design practice: prompt list (incl. VN-flavoured ride-hailing, e-wallet, flash sale), framework checklist, 45-min timer, notes, phase8 links, AI mock/grade hooks. system-design-primer Anki decks → FSRS (`fc`).

## Key Insights
- FSRS self-grade = the 4 rating buttons already built in P1 (`review-rating-buttons`) — reuse on Q&A detail; first rating enrolls the card.
- Upstream handbooks change layout often → importer works from a pinned SHA tree; lead inspects tree first and lists exact file paths in the script constant (no globbing guesses).
- tech-interview-handbook is mostly guides/cheatsheets, not Q&A; usable parts: algorithm cheatsheets' "corner cases"/"techniques" (→ `dsa-cheatsheet` cards linked to DSA patterns) and "questions to ask the interviewer" (→ screening guide snippet). Bulk Q&A comes from front-end-interview-handbook + VN authored backend bank.
- `.apkg` = zip with SQLite `collection.anki2` (or `.anki21`; `.anki21b` is zstd → unsupported, fail loud). macOS ships `unzip` + `sqlite3` CLIs → importer shells out, zero new deps. Fields split by `\x1f`; strip HTML to text/markdown (`<br>`→newline, `<b>`→`**`, drop images).
- Timer must survive tab backgrounding/phone lock → compute from `startedAt` timestamp, not interval counting.
- AI hooks from P3 need only rubric ids `system-design-interview-rubric` / `technical-answer-rubric` + mock `interviewType` preset with `topic` = prompt title.

## Requirements
Functional
- `/interview/technical`: topic cards (count, due count), market/lang filter. `/interview/technical/:bankSlug` (= topic): question list → expand: question → "Show answer" → answer + senior-adds + Learn links → rate (Again/Hard/Good/Easy) → FSRS enroll/update. "Grade my answer" (P3 panel, technical rubric). Inline text filter.
- `/interview/system-design`: prompt list (difficulty, market tag, practiced count). `/interview/system-design/:promptId`: brief, requirement hints (collapsed by default), framework checklist with per-step minute budget, 45-min timer (start/pause/reset, overtime shown), notes textarea (markdown), "Save attempt" (duration, checked steps, notes), past attempts (last 10), Learn links, "Mock this with AI" (→ `/interview/mock?type=system-design&topic=<promptId>`), "Grade my design" (paste summary → system-design rubric).
- Flashcards: "System design flashcards" deck card on `/interview/system-design` → "Add whole deck to review" (enroll all, staggered due over 14 days to avoid day-1 flood) and browse.
Content (minimum)
- Imported: FE handbook JS/CSS/HTML Qs (EN, global); duyet VN FE Qs (vi, vn); TIH cheatsheet cards; primer flashcards (System Design + Exercises + OO Design decks).
- Authored VN backend (vi, vn): ≥60 Qs across nodejs, rails/ruby, database, caching, messaging, security, testing (writer `vn-backend-qa`).
- System design prompts (one item each, `lang:'en'` (interviews are run in English even in VN), VN-flavoured ones `market:'vn'`, others `global`): URL shortener, chat, news feed, notification, rate limiter, payments & ledger, ride-hailing (VN-style, motorbike, cash+wallet), e-wallet (bank linking, top-up, reconciliation), e-commerce flash sale (12.12-style spike, inventory oversell), concert ticketing, food delivery, OTP/SMS gateway (writer `sd-prompts`).
- Framework checklist: clarify 5' → estimate 5' → API 5' → data model 5' → high-level 10' → deep dive 10' → wrap-up/trade-offs 5' (=45').

## Architecture
Types (append to `interview-content-types.ts`):
```ts
export type TechTopic = 'javascript'|'css'|'html'|'frontend'|'nodejs'|'ruby'|'rails'|'database'|'caching'|'messaging'
  |'os'|'networking'|'security'|'testing'|'dsa-cheatsheet';
export interface TechQuestion extends InterviewItemBase { topic: TechTopic; question: string; answerMd: string;
  seniorAddsMd?: string; level?: 'junior'|'mid'|'senior'; learnHrefs?: string[]; dsaPattern?: string }
export interface TechBank { slug: TechTopic; title: { en: string; vi: string }; order: number }
export interface SystemDesignPrompt extends InterviewItemBase { title: string; briefMd: string; difficulty: 'core'|'advanced';
  functionalHints: string[]; nonFunctionalHints: string[]; deepDiveHints: string[]; learnHrefs: string[] }
export interface FrameworkStep { id: string; label: { en: string; vi: string }; minutes: number; promptsMd: { en: string; vi: string } }
export interface Flashcard extends InterviewItemBase { deck: 'sdp-system-design'|'sdp-exercises'|'sdp-oo-design'; front: string; back: string }
```
Content files:
- `technical/tech-question-banks-index.json` (`TechBank[]`), `technical/frontend-questions-global-en.json`, `technical/frontend-questions-vn-vi.json`, `technical/dsa-cheatsheet-cards-global-en.json`, `technical/backend-questions-vn-vi.json` (split per topic if >150 KB)
- `system-design/system-design-practice-prompts.json`, `system-design/system-design-framework-checklist.json`, `system-design/system-design-primer-flashcards.json`

Store (version 4; migrate adds `sdAttempts: {}`):
```ts
export interface SdAttempt { startedAt: string; durationSec: number; checkedSteps: string[]; notesMd?: string }
sdAttempts: Record<string, SdAttempt[]>   // key promptId, keep last 10
```
Review sources: `qa-review-card-source.ts` (front question, back answer+senior), `fc-review-card-source.ts` (front/back). Register in `review-card-sources-index.ts`. Card ids `qa:<id>`, `fc:<id>`. Bulk enroll util `enrollMany(ids, spreadDays)` in srs slice.

Importers (pinned SHAs, update registry commit):
- `scripts/import-frontend-interview-questions.mjs --feh-sha <sha> --duyet-sha <sha>`: parse Markdown question headings + answer bodies → `TechQuestion` (topic by file), merge-by-id preserving hand edits.
- `scripts/import-tech-interview-handbook-cheatsheets.mjs --sha <sha>`: per algorithm cheatsheet extract "Corner cases" + "Techniques" → `dsa-cheatsheet` cards with `dsaPattern` mapped to P1 pattern slugs.
- `scripts/import-system-design-primer-flashcards.mjs --sha <sha>`: download `.apkg` files at SHA → scratch temp dir → `unzip` → `sqlite3 -json collection.anki2 "select id, flds from notes"` → split/strip → `Flashcard`. Ids `fc-sdp-<anki note id>`. Shared parse helpers in `scripts/interview-import-helpers.mjs` (fetch-at-sha, slugify, merge-by-id, update-registry-commit) — also refactor P1/P2 importers to use it (DRY).

Validator rules: tech Qs (topic enum, answerMd non-empty, dsaPattern exists), prompts (hints non-empty, learnHrefs valid), checklist minutes sum 45, flashcards front/back non-empty, deck enum.

## Related code files
Modify: `src/interview-route-table.tsx` (4 routes), `interview-sidebar-navigation.tsx` (Technical, System design), `interview-content-types.ts`, store + migrations (v4), `srs-review-slice.ts` (`enrollMany`), `interview-content-loader.ts`, `review-card-sources-index.ts`, `interview-ui-strings.ts`, `scripts/interview-content-validation-rules.mjs`, sources registry (4 new sources), `scripts/import-neetcode-dsa-problems.mjs` + `import-behavioral-question-banks.mjs` (use shared helpers), `dsa-pattern-problems-page.tsx` (show cheatsheet cards for pattern).
Create: `src/store/interview/system-design-practice-slice.ts`, `src/lib/interview/{qa-review-card-source,fc-review-card-source,tech-question-filters}.ts`, `src/hooks/use-countdown-timer-from-timestamp.ts`, `src/components/interview/{tech-question-reveal-card,system-design-framework-checklist,practice-countdown-timer,system-design-attempt-history,flashcard-deck-card}.tsx`, `src/pages/interview/{technical-topics-page,technical-question-bank-page,system-design-prompts-page,system-design-practice-page}.tsx`, content JSON above, the 3 importers + `scripts/interview-import-helpers.mjs`.
Delete: none.

## Implementation Steps
1. Confirm primer `flash_cards` license + apkg format at pinned SHA (stop if not CC BY → link out instead, note in plan).
2. Shared import helpers; refactor existing importers; run them unchanged-output check (git diff empty).
3. Types, store v4, practice slice, `enrollMany`, migrate test.
4. 3 importers; run; registry commits; validator rules → 0 errors.
5. Q&A pages + reveal card + rating reuse + `qa` source.
6. System design list + practice page (checklist, timer hook, notes, attempts, AI links) + `fc` source + deck enroll.
7. Writers in parallel: `vn-backend-qa`, `sd-prompts`; lead review; owner spot-check VN backend answers.
8. Build, validators, chunk sizes (each bank its own chunk), Learn byte check, offline check of Q&A pages.

## Todo list
- [x] primer flashcards license + format check
- [x] shared import helpers + refactor P1/P2 importers
- [x] types + store v4 + slice + enrollMany
- [x] FE/VN-FE, TIH cheatsheet, primer flashcard importers (SHAs recorded)
- [x] technical topic + bank pages, qa source
- [x] system design list/practice page, timer, attempts, AI hooks
- [x] fc source + deck enroll (staggered)
- [x] writers: vn-backend-qa, sd-prompts
- [x] validators, build, Learn byte check, offline check

## Success Criteria
- Q&A rated card appears in Today on due date alongside DSA/bq cards (mixed queue works).
- Deck enroll adds ≈N cards with due spread over 14 days, not all today.
- 45-min session: timer correct after phone lock 5 min; attempt saved with checked steps.
- Sources page lists all 4 new sources with commit + license; no ND/GPL text in bundle (grep upstream names of link-out repos only in links).

## Risk Assessment
- Upstream Markdown layout differs from assumptions → inspect tree first; parsers fail loud on 0 items; hand-fix allowed post-import.
- `.apkg` in `.anki21b` (zstd) → fail loud; fallback: skip flashcards, keep primer as link-out (YAGNI).
- Today queue flood → staggered enroll + daily cap (P1).
- VN backend answers incorrect → writer must run Node snippets; owner spot-check; `level` tags.

## Security Considerations
- Imported HTML stripped to text before storage; react-markdown without raw HTML.
- Importer downloads to scratch temp dir, never executes upstream content; `sqlite3` read-only query.

## Next steps
- P5 aptitude reuses timer hook. Search index for interview items: revisit after P4 (Q&A is the first content worth searching).
