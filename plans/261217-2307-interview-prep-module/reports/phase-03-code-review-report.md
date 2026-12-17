# Phase 03 Code Review: AI mock interviewer + grader

Score: **8.5 / 10**. Verdict: approve, no Critical/High. Fix M1-M3 before real traffic if cheap.

## Scope
api/** (8 files, 455 LOC), vercel.json, tsconfig.api.json, .env.example, package.json deps, store v3 (slice, validation, migrations), client AI client/pages/components, passcode storage, tests (interview-ai-api.test.mjs). No code modified.

## Commands run
- `yarn build`: pass (tsc -b incl. api + vite + PWA)
- `yarn validate:content`: 14 interview files, 0 errors/0 warnings
- `yarn test:interview`: 30/30 pass
- dist grep `GOOGLE_GENERATIVE|@ai-sdk|ANTHROPIC_API|streamText|generateObject`: 0 hits

## Critical / High
None.

## Medium
**M1. Mid-stream provider failure is saved as a complete reply.** `api/interview-ai.ts:41-55`. `streamError` is only checked when the first chunk is `done`. `textStream` swallows later errors and ends normally, so the stream closes cleanly. Client (`mock-interview-chat-page.tsx:57`) persists the truncated text as the interviewer turn, with no error or Retry. Fix: after the loop, `if (streamError) { controller.error(new Error('stream_failed')); return; }` before `close()`. The client already maps a read failure to `network` and keeps the partial text; consider not persisting on non-abort error.

**M2. Topic breaks out of its tag inside the system prompt.** `api/_lib/mock-interviewer-personas.ts:29`. `topic` (<=1000 chars server, 300 client) goes raw into the system prompt in `<topic>..</topic>`. A `</topic>` plus instructions escapes the delimiter, and it sits at system-prompt privilege. Impact is low: only the passcode holder can send it, and there are no tools or secrets. Still, it contradicts "client never supplies system text". Fix: strip `<`/`>` from topic server-side (`topic.replace(/[<>]/g, '')`) or JSON.stringify it, and lower the server cap to 300 to match the client.

**M3. No brute-force or rate limit on the passcode and no cost ceiling besides provider spend cap.** `api/_lib/passcode-guard.ts`, `vercel.json`. Plan defers this explicitly and the compare is constant-time. Residual risk: unlimited guesses and unlimited authed calls (each grade can make up to 4 upstream calls: 2 attempts x maxRetries 1). Fix (config only): Vercel Firewall rate-limit rule on `POST /api/interview-ai` (e.g. 30/min/IP, stricter on 401s). Keep the provider monthly cap (owner step 1).

## Low
- L1. `passcode-guard.ts:31-32`: 503 (`not_configured`) is returned before the origin/passcode check, so any anonymous caller learns whether the endpoint is configured. Harmless; reorder only if you want uniform 401.
- L2. `answer-grader.ts:34`: `</candidate_answer>`/`</question>` in user text can close the delimiters. Output shape is still safe (zod + `matchesRubric` + retry + 502), worst case self-inflated score. For mock grading the transcript includes model output, so injection via the interviewer text is theoretically possible, but self-affecting only. Optional: escape `<` in question/answer.
- L3. `interview-ai-client.ts:~58`: no final `decoder.decode()` flush; a split multi-byte char at the very end of a stream is dropped. Trivial.
- L4. `answer-grade-panel.tsx:25-29`: `AbortController` is created but never aborted on unmount, so the request completes and saves a grade after navigation (arguably desirable; abort ref is dead code otherwise). Either abort in a cleanup effect or drop the controller.
- L5. `kindForStatus` maps 429/413/other to `unavailable` ("AI unavailable here"), misleading if the platform rate-limits. Add a `rate_limited` kind if you adopt M3.
- L6. `engines.node >=22.18` vs `@types/node ^22` while Vercel picks latest Node (report Q2). Pin `engines.node` to a major to avoid surprise runtime drift.
- L7. Default model ids (`gemini-3.8-flash`, `claude-haiku-5-5`) are unverifiable here; `AI_MODEL` override exists and a bad id surfaces as generic 502. Confirm in preview deploy.

## Security checklist results
- Passcode: sha256 of both sides then `timingSafeEqual` (length-independent, constant-time). Unset/empty env => 503 fail-closed (tested). Header absent => `''` => 401. Never logged: catch logs `mode` + `e.name` only; responses are generic codes. Ok.
- Order: method -> passcode -> body read. Unauthed callers cannot make the server buffer or parse bodies; no model path without passcode (`ping` makes no model call).
- Body limits: Content-Length precheck plus streamed byte count with `reader.cancel()`, so chunked/lying-header abuse is capped at 32 KB before parse. Zod `.strict()`, messages <=24 x 4000, last = user, answer 6000, question 1000. `maxOutputTokens` 800 / 1500 sent (tested).
- Prompt injection: prompts/rubrics server-side, client sends enums/ids only, user text only in user turns (chat) or tagged user prompt (grade); system prompts say input is untrusted. Grader schema integer 1-5, criteria ids must equal rubric ids, 1 retry then 502. See M2/L2 for delimiter breakout.
- CORS: no CORS headers anywhere (same-origin only). Origin header, if present, must equal Host/X-Forwarded-Host (non-browser clients still need passcode). Ok.
- Key exposure: dist clean. Only the env var name `INTERVIEW_AI_PASSCODE` appears in UI copy.
- Errors: no provider text leaks (tested 500 upstream -> `{"error":"upstream_failed"}`).
- vercel.json: `/((?!api/).*)` -> `/` keeps `/api/*` out of the SPA; SW `navigateFallbackDenylist: [/^\/api\//]` present (vite.config.ts:45); `maxDuration` 60 on the function. `/api` exactly (no slash) rewrites to SPA: harmless.
- Client rendering of model output: `ProseMarkdownRenderer untrusted` (images disallowed); user text plain. No `dangerouslySetInnerHTML` in interview components.
- Passcode storage: separate key `cs-hub-interview-ai-passcode`, not in persisted store `partialize`, not in backup (tests + smoke confirm). Stored in plaintext localStorage: acceptable for a shared-secret personal app (XSS exposure same as any local data).

## Correctness
- AI SDK 7: `streamText` with `onError` + `abortSignal: request.signal`, first-chunk probe for clean 502, `cancel` forwards `it.return()`; `generateText` + `Output.object` correct. Headers `text/plain`, `no-store`, `nosniff` ok.
- Provider factory: unknown provider or missing key => ConfigError => 503; model env defaults as specified.
- Store v2->v3: missing fields => `{}`, stories kept; lenient clip/drop on rehydrate, strict throw on import; `__proto__` keys rejected; id==key; cap 50 newest. `merge` re-validates same-version data. Message parity vs 24 cap verified (sessions start odd length, assistant reply lands at even <=24), so `appendMessage` cap never drops a reply.
- Client streaming: abort on unmount, StrictMode run-id guard, partial reply persisted on Stop/unmount, stalled/Retry path. Sound.

## Quality
- All files <200 lines (max 153 src, 82 api). Tests 191/240 lines (acceptable).
- Tests are real: handler called with `Request`, faked upstream HTTP (not mocked SDK), assertions on status/body/headers/tokens/system prompt. Gaps: no test for mid-stream error (M1), client disconnect abort, topic delimiter, client streaming reader (no client test harness in repo).
- DRY/YAGNI fine; plan deviations documented in implementation report. `rubricIds()` in rubric-registry used only in tests?  (verify; drop if unused).

## Task completeness
Plan phase-03 header still says "Review status: not reviewed": update to "reviewed 2026-12-18, 8.5/10, no blockers". Pending owner items (not code): real LLM smoke via `vercel dev`/preview, set env vars + spend cap, confirm Vercel Node runtime handles JSON import attributes.

## Recommended actions
1. M1 stream error propagation (3 lines) + test.
2. M2 sanitize/cap topic.
3. M3 Vercel Firewall rate limit rule (no code).
4. L4/L5/L6 as convenient.

## Unresolved questions
1. Does Vercel Node runtime populate `request.signal` abort on client disconnect for `export default { fetch }` handlers? Unverified locally; affects only wasted tokens.
2. Is `rubricIds()` used outside tests?
