import { AI_PASSCODE_HEADER, type GradeResult, type InterviewAiRequest } from '@/types/interview-ai-contract-types';
import { getAiPasscode } from './ai-passcode-storage';

// Plain fetch client for POST /api/interview-ai (no AI SDK in the browser bundle).
const ENDPOINT = '/api/interview-ai';

export type AiErrorKind = 'no_passcode' | 'unavailable' | 'unauthorized' | 'not_configured' | 'upstream' | 'rate_limited' | 'bad_request' | 'network' | 'aborted';

export class AiClientError extends Error {
  constructor(readonly kind: AiErrorKind) {
    super(kind);
    this.name = 'AiClientError';
  }
}

const kindForStatus = (status: number): AiErrorKind =>
  status === 401 ? 'unauthorized' : status === 429 ? 'rate_limited' : status === 503 ? 'not_configured' : status === 400 ? 'bad_request' : status === 502 ? 'upstream' : 'unavailable'; // 404/405/other: no function here (plain `yarn dev`)

async function post(body: InterviewAiRequest, signal?: AbortSignal): Promise<Response> {
  const passcode = getAiPasscode();
  if (!passcode) throw new AiClientError('no_passcode');
  let res: Response;
  try {
    res = await fetch(ENDPOINT, { method: 'POST', headers: { 'content-type': 'application/json', [AI_PASSCODE_HEADER]: passcode }, body: JSON.stringify(body), signal });
  } catch (e) {
    throw new AiClientError(signal?.aborted || (e instanceof DOMException && e.name === 'AbortError') ? 'aborted' : 'network');
  }
  if (!res.ok) throw new AiClientError(kindForStatus(res.status));
  return res;
}

/** A 200 that is not what the endpoint returns (e.g. an SPA fallback page) means "no function here". */
const expectType = (res: Response, type: string) => {
  if (!(res.headers.get('content-type') ?? '').includes(type)) throw new AiClientError('unavailable');
};

export async function pingAi(): Promise<void> {
  const res = await post({ mode: 'ping' });
  expectType(res, 'application/json');
}

export async function gradeAnswer(req: Extract<InterviewAiRequest, { mode: 'grade' }>, signal?: AbortSignal): Promise<GradeResult> {
  const res = await post(req, signal);
  expectType(res, 'application/json');
  try {
    return ((await res.json()) as { result: GradeResult }).result;
  } catch {
    throw new AiClientError(signal?.aborted ? 'aborted' : 'upstream');
  }
}

/** Streams the reply, calling onChunk with each text piece; resolves with the full text. */
export async function streamMockReply(req: Extract<InterviewAiRequest, { mode: 'chat' }>, onChunk: (text: string) => void, signal?: AbortSignal): Promise<string> {
  const res = await post(req, signal);
  expectType(res, 'text/plain');
  if (!res.body) throw new AiClientError('unavailable');
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let full = '';
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      const piece = decoder.decode(value, { stream: true });
      full += piece;
      onChunk(piece);
    }
    const rest = decoder.decode(); // flush a multi-byte char split at the very end
    if (rest) {
      full += rest;
      onChunk(rest);
    }
  } catch {
    // Stop pressed (abort) keeps what arrived; any other read failure is reported
    if (!signal?.aborted) throw new AiClientError('network');
  }
  return full;
}
