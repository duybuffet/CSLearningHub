import { createHash, timingSafeEqual } from 'node:crypto';
import { AI_PASSCODE_HEADER } from '../../src/types/interview-ai-contract-types.js';

export type GuardResult = 'ok' | 'unauthorized' | 'not_configured';

const sha256 = (s: string) => createHash('sha256').update(s, 'utf8').digest();

/** Constant-time string compare: hash both sides so lengths are equal, then timingSafeEqual. */
export function safeEqual(a: string, b: string): boolean {
  return timingSafeEqual(sha256(a), sha256(b));
}

/** Browsers always send Origin on cross-origin POSTs; if present it must be our own host. */
export function originAllowed(request: Request): boolean {
  const origin = request.headers.get('origin');
  if (!origin) return true; // non-browser client (curl) — still needs the passcode
  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host');
  try {
    return host !== null && new URL(origin).host === host;
  } catch {
    return false;
  }
}

/**
 * Fails closed: an unset/empty INTERVIEW_AI_PASSCODE means the endpoint is not configured (503),
 * never "open". The passcode is never logged or echoed.
 */
export function checkPasscode(request: Request, env: Record<string, string | undefined> = process.env): GuardResult {
  const expected = env.INTERVIEW_AI_PASSCODE;
  if (!expected) return 'not_configured';
  if (!originAllowed(request)) return 'unauthorized';
  const given = request.headers.get(AI_PASSCODE_HEADER) ?? '';
  return safeEqual(given, expected) ? 'ok' : 'unauthorized';
}
