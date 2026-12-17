import { streamText } from 'ai';
import { AI_LIMITS, type AiErrorCode, type InterviewAiRequest } from '../src/types/interview-ai-contract-types.js';
import { ConfigError, modelFromEnv } from './_lib/ai-model-from-env.js';
import { gradeAnswer } from './_lib/answer-grader.js';
import { buildInterviewerSystemPrompt } from './_lib/mock-interviewer-personas.js';
import { checkPasscode } from './_lib/passcode-guard.js';
import { parseRequestBody, readLimitedBody } from './_lib/request-schema.js';
import { getRubric } from './_lib/rubric-registry.js';

// POST /api/interview-ai  {mode: ping|chat|grade}. Passcode-guarded; prompts + rubrics are server-side.
// Errors are generic codes only: never keys, passcode, provider messages or stack traces.
const STATUS: Record<AiErrorCode, number> = { bad_request: 400, unauthorized: 401, not_configured: 503, upstream_failed: 502, method_not_allowed: 405 };
const HEADERS = { 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' };

const json = (body: unknown, status = 200) => Response.json(body, { status, headers: HEADERS });
const fail = (code: AiErrorCode) => json({ error: code }, STATUS[code]);

async function chat(request: Request, v: Extract<InterviewAiRequest, { mode: 'chat' }>): Promise<Response> {
  const model = modelFromEnv();
  let streamError = false;
  const result = streamText({
    model,
    system: buildInterviewerSystemPrompt(v),
    messages: v.messages,
    maxOutputTokens: AI_LIMITS.chatMaxOutputTokens,
    temperature: 0.7,
    maxRetries: 1,
    abortSignal: request.signal,
    onError: () => {
      streamError = true;
    },
  });
  // Read the first chunk before answering so a provider failure becomes a clean 502, not a 200 with an empty body.
  const it = result.textStream[Symbol.asyncIterator]();
  let first: IteratorResult<string>;
  try {
    first = await it.next();
  } catch {
    return fail('upstream_failed');
  }
  if (streamError && first.done) return fail('upstream_failed');
  const enc = new TextEncoder();
  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        let cur = first;
        while (!cur.done) {
          controller.enqueue(enc.encode(cur.value));
          cur = await it.next();
        }
        // textStream ends normally after a provider failure; fail the HTTP stream so the client knows the reply is incomplete
        if (streamError) throw new Error('stream_failed');
        controller.close();
      } catch {
        controller.error(new Error('stream_failed'));
      }
    },
    cancel: () => void it.return?.(),
  });
  return new Response(body, { headers: { ...HEADERS, 'content-type': 'text/plain; charset=utf-8' } });
}

async function handle(request: Request): Promise<Response> {
  if (request.method !== 'POST') return fail('method_not_allowed');
  const guard = checkPasscode(request);
  if (guard !== 'ok') return fail(guard);
  const raw = await readLimitedBody(request);
  if (raw === null) return fail('bad_request');
  const parsed = parseRequestBody(raw);
  if (!parsed.ok) return fail('bad_request');
  const v = parsed.value;
  try {
    if (v.mode === 'ping') return json({ ok: true });
    if (v.mode === 'chat') return await chat(request, v);
    const rubric = getRubric(v.rubricId);
    if (!rubric) return fail('bad_request');
    return json({ result: await gradeAnswer(modelFromEnv(), rubric, v, request.signal) });
  } catch (e) {
    console.error('interview-ai', v.mode, e instanceof Error ? e.name : 'error'); // name only
    return fail(e instanceof ConfigError ? 'not_configured' : 'upstream_failed');
  }
}

export default { fetch: handle };
