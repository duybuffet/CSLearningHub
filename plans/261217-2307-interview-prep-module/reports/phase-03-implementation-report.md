# Phase 3 Implementation Report: AI mock interviewer + grader

Status: implemented 2026-12-18. QA + code review pending. Real LLM call and `vercel dev` smoke not done (owner steps below). Not committed.

## Prep
Plan row for Phase 2 set to done 100%; phase-02 overview status updated (QA passed, review 7.5 fixes applied).

## Versions and doc sources
| Item | Choice | Source |
|---|---|---|
| `ai` | 7.1.13 (npm `latest`) | bundled docs `node_modules/ai/docs` (7.0 migration guide, `Output`, `streamText` refs) |
| `@ai-sdk/google` | 4.0.144 | npm latest; bundled provider docs |
| `@ai-sdk/anthropic` | 4.0.124 | npm latest |
| `zod` | 4.6.7 (peer `^3.25.76 \|\| ^4.1.8`) | npm |
| Structured output | `generateText({ output: Output.object({ schema }) })`, read `.output` | AI SDK 7 docs (resolves plan Q5) |
| Stream | `result.textStream` wrapped in a `Response` (`toTextStreamResponse` deprecated in v7) | 7.0 migration guide |
| Gemini Flash id | `gemini-3.8-flash` (newest "Flash"-named stable; the Gemini 4 family is Carbon/Neon/Hydrogen, no Flash name; 3.8 is labelled "previous-generation" but stable) | ai.google.dev/gemini-api/docs/models, fetched 2026-12-18 |
| Anthropic default | `claude-haiku-5-5` (cheap tier, listed in `@ai-sdk/anthropic` model ids) | provider d.ts |
| Vercel functions in non-Next Vite | `export default { fetch(request) }` (Web standard) or per-method exports; `functions` + `maxDuration` in vercel.json | vercel.com/docs/functions/runtimes/node-js, configuring-functions/duration |

All pinned exactly (no `^`). Server-only: nothing under `src/` imports them.

## Files
Created
- `api/interview-ai.ts` (82 lines), `api/_lib/{passcode-guard,request-schema,ai-model-from-env,mock-interviewer-personas,answer-grader,grade-result-schema,rubric-registry}.ts`
- `tsconfig.api.json`, `.env.example`
- `src/types/interview-ai-contract-types.ts`
- `src/interview-content/rubrics/{star-behavioral-answer,system-design-interview,technical-answer,hr-screen}-rubric.json`
- `scripts/interview-rubric-validation-rules.mjs`
- `scripts/tests/interview-ai-api.test.mjs`, `scripts/tests/register-js-to-ts-resolver.mjs`
- `src/store/interview/{ai-practice-slice,ai-practice-state-validation}.ts`
- `src/lib/interview/{interview-ai-client,ai-passcode-storage,mock-interview-config}.ts`, `src/lib/interview-ui-strings-ai.ts` (134 lines)
- `src/components/interview/{ai-error-notice,ai-passcode-settings-card,answer-grade-panel,grade-result-view,mock-session-setup-form,mock-chat-message-list,mock-chat-composer}.tsx`
- `src/pages/interview/{mock-interview-sessions-page,mock-interview-chat-page}.tsx`

Modified
- `package.json`/`yarn.lock` (4 deps), `tsconfig.json` (reference), `vercel.json` (rewrite `/((?!api/).*)`, maxDuration 60)
- `src/types/interview-store-types.ts`, `interview-content-types.ts` (GradingRubric)
- `src/store/interview/{interview-state-migrations,interview-store-with-persist}.ts` (v3; migrations 137 lines)
- `src/lib/interview/interview-content-loader.ts` (loadRubrics), `src/lib/interview-ui-strings.ts`
- `src/interview-route-table.tsx`, sidebar nav, home dashboard, settings page (card + export includes AI data), behavioral detail page (grade panel + mock link), screening detail page (HR screen link)
- `scripts/validate-interview-content.mjs`, `scripts/interview-behavioral-screening-validation-rules.mjs` (`rubricId` ref check)
- `scripts/tests/interview-state-migrate-and-backup.test.mjs` (v3 + AI record tests)
- docs: `docs/interview-prep-module.md`, `docs/project-changelog.md`; plan.md, phase-02, phase-03 files

All new code files < 200 lines. `.gitignore` already covered `.env*` with `!.env.example` (checked with `git check-ignore`).

## Behavior notes
- Passcode: SHA-256 both sides + `timingSafeEqual`; env unset/empty gives 503; Origin, if present, must equal Host.
- Errors are code-only JSON; `console.error(mode, err.name)` only. Chat reads the first chunk before replying, so a provider failure is a clean 502, not an empty 200.
- Grade: criteria ids must equal the rubric's; one retry then 502. Prompts wrap question/answer in tags and say they are untrusted. Same for chat persona and `<topic>`.
- Client: streaming via fetch reader, Stop = AbortController (keeps partial), transcript committed once per turn (avoids per-chunk localStorage writes, review lesson L5), Retry when a reply is empty/stopped/reopened mid-turn, run-id guard for React StrictMode double effects. Model output via `ProseMarkdownRenderer untrusted`. Passcode saves on change.
- Store v3 `aiSessions`/`aiGrades`: lenient rehydrate clips/drops bad entries and keeps newest 50; strict (backup) throws; `__proto__` keys rejected; slice prunes oldest at 50.

## Deviations
1. Handler is `export default { fetch }` (not `export async function POST`), 405 for other methods. Both documented as supported.
2. `api/` imports use `./x.js` specifiers, not `.ts`. Found by running the `vercel build` output: Vercel compiles `.ts` to `.js` without rewriting `.ts` specifiers, so `.ts` imports fail at runtime. Tests register a tiny resolver hook (`register-js-to-ts-resolver.mjs`).
3. `tsconfig.api.json` also includes `behavioral-competencies.ts` (pulled in by the content types).
4. Mock "pick a question from banks" is done as deep links (`/interview/mock?type&market&lang&topic`) from the behavioral question page and recruiter-screen guides, plus free-text topic (<=300 chars), not an in-form bank picker (YAGNI).
5. Mock transcript grading sends a labelled transcript (tail kept if > 6,000 chars) to the grade mode with the type's rubric; no new server mode.
6. No `updateLastAssistant` slice action (streaming text is held in component state).
7. System-design rubric id is `system-design`, technical `technical-qa`, behavioral `behavioral-star`, hr `hr-screen` (item ids; filenames follow the plan).
8. UI copy names the env var `INTERVIEW_AI_PASSCODE`, so that string appears in `dist` (a name, not a secret).

## Verification
- `yarn build` (tsc -b incl. api + vite): pass. `yarn validate:content`: 0 errors/0 warnings (14 interview files). `yarn test:interview`: 30/30 (11 endpoint, 19 store/backup/FSRS).
- Endpoint tests call the handler directly with `Request`: 405, 503 (env unset), 401 (missing/wrong, bad Origin), 400 (bad mode, 40 KB body, unknown rubric, limits), ping 200 `{ok:true}` with `no-store`; chat and grade against a faked Gemini HTTP upstream (SSE stream text, structured JSON, 500 leads to `{"error":"upstream_failed"}` without provider text, rubric mismatch retried once then 502, system prompt marks input untrusted and excludes injected text, `maxOutputTokens` 800 sent). No real model called.
- `vercel build` (CLI 69.4.0, throwaway `.vercel/project.json`, since removed; CLI is logged out so `vercel dev` could not run): produced `.vercel/output/functions/api/interview-ai.func` with `maxDuration: 60`, all 4 rubric JSONs bundled, route `^(?:/((?!api/).*))$` to `/`. Importing the built `api/interview-ai.js` in node and calling `default.fetch`: ping 200 / no passcode 401.
- `dist` grep for `GOOGLE_GENERATIVE_AI_API_KEY|@ai-sdk|anthropic|ANTHROPIC_API_KEY|generateObject|streamText`: no hits. Only `INTERVIEW_AI_PASSCODE` as a name in UI copy.
- Headless smoke (preview :4173, killed after; `scratchpad/qa/p3.mjs`, `p3b.mjs`), 375px no horizontal scroll on settings, mock setup, chat, behavioral detail: passcode card saves to `cs-hub-interview-ai-passcode`; Test connection shows "enter passcode", then "AI unavailable here" on plain preview (404); mock start shows unavailable + Retry; grade empty-answer message; with a request-intercepted fake endpoint: grade result shown, persisted, survives reload (store version 3), mock chat reply rendered with model image stripped, send, End and grade, "Graded 4/5" in past sessions, passcode absent from `cs-hub-interview`. Learn `cs-hub-progress` byte-identical after visiting interview and mock pages and starting a session. 0 console errors.

## Owner manual steps
1. In Vercel (Production + Preview) set `INTERVIEW_AI_PASSCODE` (long random), `AI_PROVIDER`, `AI_MODEL` (optional), and `GOOGLE_GENERATIVE_AI_API_KEY` (or `ANTHROPIC_API_KEY`). Set a monthly spend cap in the provider console.
2. `vercel login`, `vercel link`, `vercel env pull .env.local`, `vercel dev`: run Settings > Test connection, one VI and one EN mock reply, one grade. Then flip `AI_PROVIDER=anthropic` + key and repeat (not exercised against real providers).
3. Preview deploy: check deep link `/interview/mock`, `POST /api/interview-ai` reachable, phone test.
4. Confirm `gemini-3.8-flash` is the model you want (Gemini 4 Hydrogen is the newer cheap tier if you prefer; set `AI_MODEL`).

## Unresolved questions
1. Is `gemini-3.8-flash` (marked previous-generation) acceptable as the "Gemini Flash" default, or switch to a Gemini 4 id via `AI_MODEL`?
2. `tsc -b` type-checks `api/` against `@types/node` ^22 while Vercel runs Node 26 (engines `>=22.18` lets Vercel pick latest). Pin `engines.node` to a major?
3. Vercel's runtime Node version vs `.json` import attributes: worked on local build output under Node 23; unverified on the Vercel runtime until a preview deploy.
4. No per-IP rate limiting (deferred per plan); passcode brute force is bounded only by the long passcode.

## Post-review fixes (review 8.5/10, no Critical/High)
- M1: after the stream loop, `streamError` throws so `controller.error` fires; client treats it as a failed read, keeps the partial text visible as "incomplete" (not saved) and offers Retry. Test: faked Gemini upstream sends a provider error event after the first chunk; reading the response body rejects (verified the test fails without the fix) and no provider text leaks.
- M2 + L2: `api/_lib/prompt-text.ts`: topic loses `<`/`>`; question/answer get `<` escaped to `&lt;`. Server topic cap 300 (`AI_LIMITS.topicChars`, shared with client). Tests: `</topic>` and `</candidate_answer>`/`</question>` payloads leave exactly one open and one close tag.
- L3: final `decoder.decode()` flush. L4: grade request aborted in an unmount cleanup. L5: 429 maps to `rate_limited` with EN/VI copy.
- YAGNI: removed `rubricIds()`; test checks `getRubric` for the four ids.
- No change: `engines.node` (L1; owner runs Node 23), L7. M3 rate limiting not built: owner adds a Vercel Firewall rate-limit rule on `POST /api/interview-ai` plus the provider spend cap (documented).
- Owner steps still open: real-LLM smoke (`vercel dev`, both providers), preview deploy, firewall rule.
- Verification: `yarn build`, `yarn validate:content`, `yarn test:interview` (32/32) green; dist grep clean.
