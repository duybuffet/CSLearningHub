---
title: "Interview Prep module (separate from Learn)"
description: "New /interview area: DSA tracker, unified FSRS review, behavioral + STAR stories, screening/offer, AI mock+grader, tech Q&A, system design, aptitude."
status: done
priority: P2
effort: 71h
branch: main
tags: [interview, dsa, fsrs, ai, vercel-functions, content, pwa]
created: 2026-12-17
---

# Interview Prep module

Design + decisions: [brainstorm](../reports/brainstorm-261217-interview-prep-module.md) ·
licenses/data formats: [research](../reports/researcher-interview-prep-open-source-report.md) ·
content writers: [writer-brief.md](writer-brief.md) · final QA: [final-integrated-qa-report.md](reports/final-integrated-qa-report.md)

## Invariants (every phase)
- `cs-hub-progress` key + `progress-store-with-persist.ts` never modified. Interview state only in `cs-hub-interview`.
- Interview code/content lazy: `/interview/*` route `lazy`, content in `src/interview-content/` (outside Learn globs/search index).
- Every content item has `market: vn|global|both`, `lang: vi|en`, `sourceId` → Sources registry. VN = original Vietnamese, not overlay.
- Bundle only MIT / Apache-2.0 / CC BY 4.0 / CC BY-NC 4.0 (attributed). Never GPL / ND / SA / unlicensed. Imports via `scripts/import-*.mjs` pinned to upstream commit SHA.
- No AI keys/SDKs in client bundle. Files <200 lines, kebab-case. UI chrome strings via `src/lib/interview-ui-strings.ts` (same `translate` mechanism).

## Phases
| # | Phase | Effort | Status | Progress |
|---|---|---|---|---|
| 1 | [Foundation + DSA tracker + review queue](phase-01-foundation-dsa-tracker-and-review-queue.md) | 18h | done (QA + review passed) | 100% |
| 2 | [Behavioral, STAR story bank, screening & offer](phase-02-behavioral-story-bank-and-screening.md) | 16h | done (QA + review passed) | 100% |
| 3 | [AI mock interviewer + grader (Vercel function)](phase-03-ai-mock-interviewer-and-grader.md) | 13h | done (QA + review 8.5 passed; final QA passed offline/unavailable paths; real-LLM smoke = owner step) | 100% |
| 4 | [Technical Q&A + system design practice](phase-04-technical-qa-and-system-design-practice.md) | 14h | done (review 8.5 + fixes; final QA passed) | 100% |
| 5 | [IQ / aptitude practice (language-independent generators)](phase-05-iq-aptitude-practice.md) | 10h | done (review 7.0 + fixes, re-verified; final QA passed) | 100% |

Effort = code + import scripts + content review. VN content volume is the biggest variable; drafted by writer agents per [writer-brief.md](writer-brief.md), owner-reviewed in small batches.

## Final QA (2026-12-18)
PASS. `yarn build` OK; `yarn validate:content` 0 err (24 interview files); `yarn test:interview` 80/80; route matrix 88/88; journey 13/13 ×2 (375 + 1280); backups 3/3; offline 20/20; Learn `cs-hub-progress` byte-identical throughout.
Defects: D1 (drawer wrote Learn key) FIXED via non-persisted `src/store/mobile-drawer-store.ts`, re-verified. D2 (375px brand clipped) accepted. D3, D4, D5 accepted as-is. `yarn lint` not runnable (pre-existing, no eslint devDependency).

## Key dependencies
- P1 is base for all (routes, store, loader, validator, Sources page, review-source registry).
- P3 needs P2 rubrics/questions (behavioral, screening); P4 system design reuses P3 mock hook (degrades to "AI unavailable" if P3 not deployed).
- P4/P5 plug card sources into P1 registry; no queue changes.
- New deps: `ts-fsrs` (P1, client); `ai`, `@ai-sdk/google`, `@ai-sdk/anthropic`, `zod` (P3, server only, `api/`).
- Env (Vercel, P3): `AI_PROVIDER`, `AI_MODEL`, `GOOGLE_GENERATIVE_AI_API_KEY` / `ANTHROPIC_API_KEY`, `INTERVIEW_AI_PASSCODE`. Provider spend cap set in console.

## Done when (each phase)
- `yarn build` + `yarn validate:content` (includes `validate-interview-content.mjs`) → 0 errors.
- Learn check: snapshot `localStorage['cs-hub-progress']` → use every new interview screen → string identical.
- Phase manual QA list passes on phone width (375px) + desktop, light + dark.

## Decisions taken in this plan
- Interview validator **wired into** `validate:content` (one gate) + standalone `validate:interview`.
- Search palette: **deferred** (no interview items in search index); in-page filters instead.
- Local AI dev: **`vercel dev`** (runs Vite + `api/`); plain `yarn dev` shows "AI unavailable". No custom proxy.
- No test framework exists; pure logic verified by `node --test` scripts in `scripts/tests/`.

## Unresolved questions
Resolved:
- ~~LLM model~~ default `AI_MODEL` = Gemini Flash (owner).
- ~~donnemartin `flash_cards` license~~ repo-wide CC BY 4.0 (P4).
- ~~AQuA~~ dropped; P5 uses seeded generators only.
- ~~AI SDK major~~ ai 7.1.13 (P3).
- ~~Daily review cap~~ fixed 50/day (owner).
- ~~Shared `lang`~~ shared with Learn (owner).
- ~~Final QA D1 drawer writes Learn key~~ fixed, re-verified.

Remaining (non-blocking):
1. Include seanprashad leetcode-patterns (CC BY-NC) company tags? Plan: skip (YAGNI).
2. Again-rated cards: re-show same session or next visit only; does cap count repeats? (phase-01 D3)
3. D3: keep mock composer disabled while AI unavailable, or allow drafts? D4: offline "Network error" copy vs "AI unavailable" accepted.
4. `yarn lint` gap: add eslint devDependency or drop `lint` script (P2 D2).
5. Vietnamese UI full pass not done (only Learn lang toggle + VN content checked).

## Owner steps (not code)
1. Real LLM smoke via `vercel dev` / Vercel preview: Gemini, then Claude.
2. Set Vercel env vars (`AI_PROVIDER`, `AI_MODEL`, provider key, `INTERVIEW_AI_PASSCODE`); set provider monthly spend cap; add Firewall rate-limit rule.
3. Confirm VN legal facts in verifyNotes (night-OT 20% basis, NĐ145 Đ61 sector list) and VN backend answers.
4. Phone test on Vercel preview (375px, light + dark).
5. Decide on remaining unresolved items above before release.
