import type { AptitudeRun } from '../../types/interview-store-types.ts';
import type { AptitudeSection } from '../../types/interview-content-types.ts';

// Pure (node --test friendly). Validation of aptitude runs read from storage or a backup.
// Lenient (rehydrate): drop malformed runs, keep the newest 30. Strict (backup import): throw.
export const MAX_APTITUDE_RUNS = 30;
export const MAX_APTITUDE_QUESTIONS = 60;
export const MIN_LIMIT_SEC = 30;
export const MAX_LIMIT_SEC = 4 * 3600;
export const SECTION_IDS: readonly AptitudeSection[] = ['matrix', 'figure-series', 'odd-one-out', 'number-series', 'number-matrix'];
const ID_RE = /^[\w.:-]{1,100}$/;
const UNSAFE_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const isIso = (v: unknown): v is string => typeof v === 'string' && !Number.isNaN(Date.parse(v));
const isInt = (v: unknown, min: number, max: number): v is number => typeof v === 'number' && Number.isInteger(v) && v >= min && v <= max;
const isSection = (v: unknown): v is AptitudeSection => SECTION_IDS.includes(v as AptitudeSection);

function cleanResult(v: unknown, total: number): AptitudeRun['result'] | null {
  if (!isRecord(v) || !isInt(v.correct, 0, total) || v.total !== total || !isRecord(v.perSection)) return null;
  const perSection: NonNullable<AptitudeRun['result']>['perSection'] = {};
  let sumTotal = 0;
  let sumCorrect = 0;
  for (const [k, s] of Object.entries(v.perSection)) {
    if (!isSection(k) || !isRecord(s) || !isInt(s.total, 0, total) || !isInt(s.correct, 0, s.total)) return null;
    perSection[k] = { correct: s.correct, total: s.total };
    sumTotal += s.total;
    sumCorrect += s.correct;
  }
  if (sumTotal !== total || sumCorrect !== v.correct) return null;
  return { correct: v.correct, total, perSection };
}

/** One run, or null when it cannot be trusted (a run is only useful whole: seed + config rebuild the questions). */
export function cleanRun(key: string, v: unknown): AptitudeRun | null {
  if (!isRecord(v) || v.id !== key || !ID_RE.test(key) || typeof v.preset !== 'string' || !ID_RE.test(v.preset)) return null;
  const c = v.config;
  if (!isRecord(c) || !isInt(c.count, 1, MAX_APTITUDE_QUESTIONS) || !isInt(c.difficulty, 1, 3)) return null;
  const count = c.count;
  if (!Array.isArray(c.sections) || c.sections.length < 1 || c.sections.length > SECTION_IDS.length || !c.sections.every(isSection)) return null;
  if (!isInt(v.seed, 0, 0xffffffff) || !isIso(v.startedAt) || !isInt(v.limitSec, MIN_LIMIT_SEC, MAX_LIMIT_SEC)) return null;
  if (!Array.isArray(v.answers) || v.answers.length !== c.count || !v.answers.every((a) => a === null || isInt(a, 0, 5))) return null;
  if (!Array.isArray(v.flags) || !v.flags.every((f) => isInt(f, 0, count - 1))) return null;
  const done = v.finishedAt !== undefined;
  if (done && (!isIso(v.finishedAt) || !isInt(v.usedSec, 0, MAX_LIMIT_SEC))) return null;
  const result = done ? cleanResult(v.result, c.count) : null;
  if (done && !result) return null;
  return {
    id: key, preset: v.preset, seed: v.seed,
    config: { sections: [...new Set(c.sections as AptitudeSection[])], count: c.count, difficulty: c.difficulty as 1 | 2 | 3 },
    startedAt: v.startedAt, limitSec: v.limitSec, answers: v.answers as (number | null)[], flags: [...new Set(v.flags as number[])],
    ...(done && { finishedAt: v.finishedAt as string, usedSec: v.usedSec as number, result: result! }),
  };
}

/** Keep the newest `max` runs. */
export function pruneRuns(runs: Record<string, AptitudeRun>, max = MAX_APTITUDE_RUNS): Record<string, AptitudeRun> {
  const entries = Object.entries(runs);
  if (entries.length <= max) return runs;
  entries.sort(([, a], [, b]) => b.startedAt.localeCompare(a.startedAt));
  return Object.fromEntries(entries.slice(0, max));
}

export function pickAptitudeRuns(raw: unknown, strict: boolean): Record<string, AptitudeRun> {
  if (raw === undefined) return {};
  if (!isRecord(raw)) {
    if (strict) throw new Error('"aptitudeRuns" must be an object');
    return {};
  }
  const all = Object.entries(raw);
  if (strict && all.length > MAX_APTITUDE_RUNS) throw new Error('"aptitudeRuns" has too many entries');
  const out: Record<string, AptitudeRun> = {};
  for (const [k, v] of all) {
    if (UNSAFE_KEYS.has(k)) {
      if (strict) throw new Error('"aptitudeRuns" has a forbidden key');
      continue;
    }
    const run = cleanRun(k, v);
    if (run) out[k] = run;
    else if (strict) throw new Error(`"aptitudeRuns.${k}" is malformed`);
  }
  return pruneRuns(out);
}
