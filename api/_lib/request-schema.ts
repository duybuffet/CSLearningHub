import { z } from 'zod';
import { AI_LIMITS, type InterviewAiRequest } from '../../src/types/interview-ai-contract-types.js';

const text = (max: number) => z.string().trim().min(1).max(max);
const replyLang = z.enum(['vi', 'en']);

const message = z.object({ role: z.enum(['user', 'assistant']), content: text(AI_LIMITS.messageChars) }).strict();

export const requestSchema = z.discriminatedUnion('mode', [
  z.object({ mode: z.literal('ping') }).strict(),
  z.object({
    mode: z.literal('chat'),
    interviewType: z.enum(['system-design', 'behavioral', 'technical', 'hr-screen']),
    market: z.enum(['vn', 'global']),
    replyLang,
    topic: text(AI_LIMITS.topicChars).optional(),
    // The last turn must be the candidate's: the model answers it
    messages: z.array(message).min(1).max(AI_LIMITS.messages).refine((m) => m.at(-1)?.role === 'user', 'last message must be from the user'),
  }).strict(),
  z.object({
    mode: z.literal('grade'),
    rubricId: z.string().regex(/^[a-z0-9-]{1,60}$/),
    replyLang,
    question: text(AI_LIMITS.questionChars),
    answer: text(AI_LIMITS.answerChars),
  }).strict(),
]);

export type ParseResult = { ok: true; value: InterviewAiRequest } | { ok: false };

/** Body must already be size-checked (see readLimitedBody). Never throws. */
export function parseRequestBody(raw: string): ParseResult {
  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return { ok: false };
  }
  const parsed = requestSchema.safeParse(json);
  return parsed.success ? { ok: true, value: parsed.data as InterviewAiRequest } : { ok: false };
}

/** Reads the body as text, rejecting (null) anything over the byte cap — by header first, then by actual size. */
export async function readLimitedBody(request: Request, maxBytes = AI_LIMITS.bodyBytes): Promise<string | null> {
  const declared = Number(request.headers.get('content-length'));
  if (Number.isFinite(declared) && declared > maxBytes) return null;
  if (!request.body) return null;
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > maxBytes) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  const buf = new Uint8Array(total);
  let off = 0;
  for (const c of chunks) {
    buf.set(c, off);
    off += c.byteLength;
  }
  return new TextDecoder().decode(buf);
}
