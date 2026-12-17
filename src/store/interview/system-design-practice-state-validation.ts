import type { SdAttempt, SdDraft } from '../../types/interview-store-types.ts';

// Pure (node --test friendly). Validation of system design practice data read from storage or a backup.
// Lenient (rehydrate): clip over-cap text, drop malformed entries. Strict (backup import): throw.
export const MAX_SD_ATTEMPTS_PER_PROMPT = 10;
export const MAX_SD_PROMPTS = 100;
export const MAX_SD_NOTES = 20_000;
export const MAX_SD_STEPS = 20;
export const MAX_SD_DURATION_SEC = 24 * 3600;
const ID_RE = /^[\w.:-]{1,100}$/;
const UNSAFE_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const isIso = (v: unknown): v is string => typeof v === 'string' && !Number.isNaN(Date.parse(v));
const clip = (v: unknown, max: number) => (typeof v === 'string' ? v.slice(0, max) : '');
const steps = (v: unknown): string[] => [...new Set(Array.isArray(v) ? v.filter((s): s is string => typeof s === 'string' && ID_RE.test(s)) : [])].slice(0, MAX_SD_STEPS);

function cleanAttempt(v: unknown): SdAttempt | null {
  if (!isRecord(v) || !isIso(v.startedAt) || typeof v.durationSec !== 'number' || !Number.isFinite(v.durationSec) || v.durationSec < 0) return null;
  const notesMd = clip(v.notesMd, MAX_SD_NOTES);
  const summaryMd = clip(v.summaryMd, MAX_SD_NOTES);
  return { startedAt: v.startedAt, durationSec: Math.min(Math.round(v.durationSec), MAX_SD_DURATION_SEC), checkedSteps: steps(v.checkedSteps), ...(notesMd && { notesMd }), ...(summaryMd && { summaryMd }) };
}

function cleanDraft(v: unknown): SdDraft | null {
  if (!isRecord(v) || typeof v.accumulatedMs !== 'number' || !Number.isFinite(v.accumulatedMs) || v.accumulatedMs < 0) return null;
  const summaryMd = clip(v.summaryMd, MAX_SD_NOTES);
  return {
    ...(isIso(v.runningSince) && { runningSince: v.runningSince }),
    accumulatedMs: Math.min(Math.round(v.accumulatedMs), MAX_SD_DURATION_SEC * 1000),
    checkedSteps: steps(v.checkedSteps),
    notesMd: clip(v.notesMd, MAX_SD_NOTES),
    ...(summaryMd && { summaryMd }),
  };
}

function entries(raw: unknown, field: string, strict: boolean): [string, unknown][] {
  if (raw === undefined) return [];
  if (!isRecord(raw)) {
    if (strict) throw new Error(`"${field}" must be an object`);
    return [];
  }
  const all = Object.entries(raw);
  if (all.length > MAX_SD_PROMPTS) {
    if (strict) throw new Error(`"${field}" has too many entries`);
    all.length = MAX_SD_PROMPTS;
  }
  return all.filter(([k]) => {
    if (UNSAFE_KEYS.has(k) || !ID_RE.test(k)) {
      if (strict) throw new Error(`"${field}" has a forbidden or malformed key`);
      return false;
    }
    return true;
  });
}

export function pickSdAttempts(raw: unknown, strict: boolean): Record<string, SdAttempt[]> {
  const out: Record<string, SdAttempt[]> = {};
  for (const [k, list] of entries(raw, 'sdAttempts', strict)) {
    if (!Array.isArray(list)) {
      if (strict) throw new Error(`"sdAttempts.${k}" must be an array`);
      continue;
    }
    if (strict && list.length > MAX_SD_ATTEMPTS_PER_PROMPT) throw new Error(`"sdAttempts.${k}" has too many attempts`);
    const cleaned = list.map(cleanAttempt);
    if (strict && cleaned.some((a) => !a)) throw new Error(`"sdAttempts.${k}" is malformed`);
    const ok = cleaned.filter((a): a is SdAttempt => !!a).slice(0, MAX_SD_ATTEMPTS_PER_PROMPT);
    if (ok.length) out[k] = ok;
  }
  return out;
}

export function pickSdDrafts(raw: unknown, strict: boolean): Record<string, SdDraft> {
  const out: Record<string, SdDraft> = {};
  for (const [k, v] of entries(raw, 'sdDrafts', strict)) {
    const d = cleanDraft(v);
    if (d) out[k] = d;
    else if (strict) throw new Error(`"sdDrafts.${k}" is malformed`);
  }
  return out;
}
