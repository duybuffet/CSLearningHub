# Phase 03 — AI mock interviewer + answer grader (Vercel function)

## Context links
- [plan.md](plan.md) · [phase-02](phase-02-behavioral-story-bank-and-screening.md) · [brainstorm §AI](../reports/brainstorm-261217-interview-prep-module.md)
- Code: `vercel.json`, `vite.config.ts` (workbox), `tsconfig.json`, `tsconfig.node.json`, `.gitignore` (`.env.*` ignored, `!.env.example`)
- Docs to check at implementation (docs-seeker / `vercel:ai-sdk`, `vercel:vercel-functions` skills): AI SDK `streamText`, `generateObject`/`Output.object`, `@ai-sdk/google`, `@ai-sdk/anthropic`; Vercel Node functions Web-signature handlers in non-Next projects.

## Overview
- Date: 2026-12-17 · Priority: P2 · Effort: 13h
- Implementation status: implemented 2026-12-18 (reports/phase-03-implementation-report.md; real LLM call + vercel dev smoke pending owner) · Review status: reviewed 8.5/10, fixes applied (reports/phase-03-code-review-report.md)
- One serverless endpoint `api/interview-ai.ts` (Vercel AI SDK, provider by env) with two modes: streaming mock-interviewer chat (persona by type/market/reply lang) and structured grader (zod JSON). Passcode-guarded, size-limited, no key in client. Client: passcode in Settings, mock pages, "Grade my answer" panels, transcripts + scores in interview store.

## Key Insights
- Vercel builds a Vite project as static (`yarn build` → `dist`) AND auto-compiles `api/*.ts` as Node functions (own TS transpile, ignores our `tsc -b`). Files/dirs prefixed `_` in `api/` are not exposed as routes → helpers in `api/_lib/`.
- Our `tsc -b` only checks `src` + node config → add `tsconfig.api.json` (composite, referenced) so `yarn build` type-checks `api/` too.
- `package.json` `"type":"module"` → functions are ESM; JSON imports need `with { type: 'json' }`. Verify with `vercel build` locally; fallback `readFileSync` + `functions["api/interview-ai.ts"].includeFiles`.
- Current `vercel.json` rewrite `/(.*)` → `/` can swallow `/api/*` → change to `/((?!api/).*)`. SW `navigateFallback` only affects navigations; POST fetches bypass SW cache, denylist `/^\/api\//` added in P1 for safety.
- Server owns system prompts + rubric selection (client sends ids/enums, not prompts) → bounds prompt injection and cost; user content goes only in user turns.
- `useChat`/UI-message protocol is overkill: `toTextStreamResponse()` + `fetch` reader is ~30 lines (KISS, no `@ai-sdk/react` in client bundle).
- Local dev: `vercel dev` (runs Vite dev + functions together, env from `vercel env pull`). Plain `yarn dev` → AI calls 404 → UI shows "AI unavailable". No custom proxy/middleware (YAGNI).

## Requirements
Functional
- Settings: passcode input (masked) + "Test connection" (POST `mode:'ping'` → 200/401/503). Stored in separate key `cs-hub-interview-ai-passcode`, excluded from export.
- `/interview/mock`: setup — type (`system-design|behavioral|technical|hr-screen`), market (vn|global), reply lang (vi|en), optional topic (pick question/prompt from banks or free text ≤300 chars). Start → session page.
- `/interview/mock/:sessionId`: streaming chat, Stop (AbortController), End & grade (grade transcript with type's rubric), transcript + score saved; past sessions list on `/interview/mock`.
- "Grade my answer" panel on behavioral question detail (P2) and later Q&A/system design (P4): textarea → score per criterion, missing points, improved answer; saved to `aiGrades`, shown as history.
- Offline / no passcode / 401 / 429 / 503 → clear inline message, no crash.
Non-functional
- Limits (server): body ≤32 KB; ≤24 messages; each message ≤4,000 chars; answer ≤6,000; question/topic ≤1,000; chat `maxOutputTokens` 800; grade 1,500; `maxDuration` 60s.
- Provider switch = env change only (`AI_PROVIDER`, `AI_MODEL`). No AI SDK code in `dist/assets` (grep check).

## Architecture
Request/response contract (`src/types/interview-ai-contract-types.ts`, type-only, imported by client and `api/`):
```ts
export type MockInterviewType = 'system-design' | 'behavioral' | 'technical' | 'hr-screen';
export interface AiChatMessage { role: 'user' | 'assistant'; content: string }
export type InterviewAiRequest =
  | { mode: 'ping' }
  | { mode: 'chat'; interviewType: MockInterviewType; market: 'vn' | 'global'; replyLang: 'vi' | 'en'; topic?: string; messages: AiChatMessage[] }
  | { mode: 'grade'; rubricId: string; replyLang: 'vi' | 'en'; question: string; answer: string };
export interface GradeResult { overall: number; criteria: { id: string; score: number; comment: string }[];
  missingPoints: string[]; improvedAnswer: string }   // scores 1–5
```
Rubric content (`src/interview-content/rubrics/*.json`, written by `rubrics` writer group; validated):
```ts
export interface GradingRubric extends InterviewItemBase { interviewType: MockInterviewType; title: string;
  criteria: { id: string; label: { en: string; vi: string }; description: string; weight: number }[] }
```
Files: `star-behavioral-answer-rubric.json`, `system-design-interview-rubric.json`, `technical-answer-rubric.json`, `hr-screen-rubric.json`.

Server (`api/`):
- `api/interview-ai.ts` — `export async function POST(request: Request): Promise<Response>`: guard → parse/validate (zod) → dispatch. (If Web-signature unsupported for non-Next at impl time, use `export default { fetch }` — check docs.)
- `api/_lib/passcode-guard.ts` — `INTERVIEW_AI_PASSCODE` unset → 503; compare `sha256(header)` vs `sha256(env)` with `crypto.timingSafeEqual` (equal length by hashing); mismatch → 401. Optional `Origin` check: if present must match `Host`.
- `api/_lib/request-schema.ts` — zod discriminated union mirroring contract + limits; `await request.text()` length check before `JSON.parse`.
- `api/_lib/ai-model-from-env.ts` — `AI_PROVIDER` `google` → `google(AI_MODEL)`; `anthropic` → `anthropic(AI_MODEL)`; missing → throw config error → 503. Keys read by provider packages from `GOOGLE_GENERATIVE_AI_API_KEY` / `ANTHROPIC_API_KEY`.
- `api/_lib/mock-interviewer-personas.ts` — `buildInterviewerSystemPrompt({ interviewType, market, replyLang, topic })`: role, one question at a time, probe follow-ups, no solutions unless asked, VN market tone (polite, "anh/em" register) vs global (direct), reply language enforcement, ~45 min arc for system design (requirements → estimates → API → data → deep dive → trade-offs).
- `api/_lib/answer-grader.ts` — loads rubric by id (static map of imported JSON), `generateObject({ model, schema: gradeResultSchema, system, prompt, maxOutputTokens: 1500 })`; criteria ids must match rubric (post-check, else 502).
- `api/_lib/grade-result-schema.ts` — zod for `GradeResult` (overall/score int 1–5, missingPoints max 8).
- Chat: `streamText({ model, system, messages, maxOutputTokens: 800, temperature: 0.7, abortSignal: request.signal })` → `result.toTextStreamResponse()`.
- Errors: JSON `{ error: code }` (`bad_request|unauthorized|not_configured|upstream_failed`), never echo keys/stack; `console.error(mode, err.name)` only.

Client:
- `src/lib/interview/interview-ai-client.ts` — `pingAi()`, `streamMockReply(req, onChunk, signal)` (fetch + `getReader()` + `TextDecoder`), `gradeAnswer(req)`; header `x-interview-passcode`; maps status → typed error.
- `src/lib/interview/ai-passcode-storage.ts` — get/set/clear in try/catch.
- Store (version 3, migrate adds `aiSessions:{}`, `aiGrades:{}`):
```ts
export interface MockSession { id: string; interviewType: MockInterviewType; market: 'vn'|'global'; replyLang: ContentLang; topic?: string;
  messages: AiChatMessage[]; startedAt: string; endedAt?: string; gradeId?: string }
export interface GradeRecord { id: string; itemId?: string; rubricId: string; question: string; answer: string; result: GradeResult; createdAt: string }
aiSessions: Record<string, MockSession>; aiGrades: Record<string, GradeRecord>   // cap 50 each, drop oldest
```
- Slice `ai-practice-slice.ts`: createSession, appendMessage, updateLastAssistant (streaming), endSession, saveGrade, prune.

Config:
- `vercel.json`: `{ "rewrites": [{ "source": "/((?!api/).*)", "destination": "/" }], "functions": { "api/interview-ai.ts": { "maxDuration": 60 } } }`
- `tsconfig.api.json` (composite, emitDeclarationOnly, outDir `node_modules/.tmp/tsconfig-api`, lib ES2022, types node, module ESNext, moduleResolution bundler, resolveJsonModule, strict; include `api`, `src/types/interview-ai-contract-types.ts`, `src/types/interview-content-types.ts`, `src/interview-content/rubrics/*.json`); add to root `references`.
- `.env.example`: the 5 vars with placeholder values + comments. README-style note in `docs/` not required; dev steps in this file.

Local dev story: `npm i -g vercel` → `vercel link` → `vercel env pull .env.local` (gitignored by `*.local`/`.env.*`) → `vercel dev` (http://localhost:3000, Vite + `/api`). Production: set env in Vercel dashboard (Production + Preview), set spend cap in Google AI Studio / Anthropic console.

## Related code files
Modify: `vercel.json`, `tsconfig.json` (references), `package.json` (deps `ai`, `@ai-sdk/google`, `@ai-sdk/anthropic`, `zod`), `src/interview-route-table.tsx`, `interview-sidebar-navigation.tsx` (Mock), `src/pages/interview/interview-settings-page.tsx`, `behavioral-question-detail-page.tsx` (grade panel), `screening-guide-detail-page.tsx` ("Practice HR screen" link), store files + migrations, `interview-ui-strings.ts`, `scripts/interview-content-validation-rules.mjs` (rubrics: weights sum 1±0.01, unique criterion ids, `rubricId` refs on questions exist), sources registry unchanged (rubrics `original`).
Create: `api/interview-ai.ts`, `api/_lib/{passcode-guard,request-schema,ai-model-from-env,mock-interviewer-personas,answer-grader,grade-result-schema}.ts`, `tsconfig.api.json`, `.env.example`, `src/types/interview-ai-contract-types.ts`, `src/lib/interview/{interview-ai-client,ai-passcode-storage}.ts`, `src/store/interview/ai-practice-slice.ts`, `src/components/interview/{ai-passcode-settings-card,mock-session-setup-form,mock-chat-message-list,mock-chat-composer,answer-grade-panel,grade-result-view}.tsx`, `src/pages/interview/{mock-interview-sessions-page,mock-interview-chat-page}.tsx`, `src/interview-content/rubrics/*.json` (4).
Delete: none.

## Implementation Steps
1. Read AI SDK + Vercel functions docs (current majors); pin versions; decide `generateObject` vs `generateText({ output: Output.object })`.
2. Contract types; `tsconfig.api.json` + reference; deps.
3. `api/_lib` modules + handler; `.env.example`; `vercel.json`.
4. `vercel dev` smoke: ping 401 without passcode, 200 with; chat streams; grade returns schema-valid JSON for both providers (switch env, restart).
5. `vercel build` locally → confirm function bundles rubric JSON; else switch to includeFiles.
6. Rubrics content (writer group `rubrics`) + validator rules.
7. Client lib, passcode storage, store v3 + slice + migrate test.
8. UI: settings card, mock setup/list, chat page, grade panel on behavioral detail, HR-screen link from screening.
9. `yarn build`; `grep -rE "ai-sdk|generateObject|GOOGLE_GENERATIVE" dist/` → no hits. Deploy preview; test on phone.
10. Learn byte check; export excludes passcode; validators.

## Todo list
- [x] docs check + version pin
- [x] contract types + tsconfig.api.json
- [x] api handler + _lib (guard, schema, model, personas, grader)
- [x] vercel.json rewrite + maxDuration; .env.example
- [ ] vercel dev smoke (google + anthropic): owner (needs login + key)
- [x] vercel build JSON bundling check
- [x] rubrics content + validator rules
- [x] client lib + passcode storage + store v3
- [x] mock pages + grade panel + settings card
- [x] dist grep + Learn byte check; [ ] preview deploy: owner

## Success Criteria
- Mock session end-to-end on Gemini (VI and EN replies); switch `AI_PROVIDER=anthropic` + `AI_MODEL` → works with no code change.
- Wrong/missing passcode → 401; env unset → 503; oversized body → 400; never 500 with stack.
- Grade JSON always matches rubric criteria; saved and visible in history after reload.
- Deep links `/interview/...` still served by SPA on Vercel; `/api/interview-ai` reachable; offline app still loads.

## Risk Assessment
- AI SDK API churn (v5→v6) → isolate in `answer-grader.ts`/handler; pin major.
- Structured output failures on some models → zod schema small/flat; one retry; 502 `upstream_failed` with friendly UI.
- Passcode leak = spend risk → provider spend cap + rotate env; passcode never in URL/logs.
- Prompt injection via answers → system prompt server-side, rubric fixed, output only JSON fields displayed as text.
- localStorage growth from transcripts → cap 50 sessions/grades, prune oldest.
- `vercel dev` friction (login/link) → documented; UI degrades gracefully without it.

## Security Considerations
- Keys only in Vercel env; `.env.local` gitignored; `.env.example` placeholders only. Git pre-commit check for secrets.
- Constant-time compare via hashed digests; fail closed when passcode env missing.
- Input caps + `maxOutputTokens` + `maxDuration` bound cost per call; provider console spend cap bounds total.
- No CORS headers added (same-origin only). Responses `Cache-Control: no-store`.
- Transcripts/stories sent to third-party LLM only on explicit user action; Settings notes this.

## Next steps
- P4 wires system-design + technical mock/grade using same endpoint (no server change beyond rubric ids).
- Deferred: voice (Web Speech API), per-IP rate limiting (add only if abuse seen).
