import type { AptitudeConfig } from '../../types/interview-content-types.ts';
import type { AptitudeRun } from '../../types/interview-store-types.ts';
import { composeTest } from '../../lib/interview/aptitude/aptitude-test-composer.ts';
import { scoreRun } from '../../lib/interview/aptitude/aptitude-run-scoring.ts';

// Pure run transitions (node --test friendly). A finished run never changes again.
export const newRun = (id: string, seed: number, input: { preset: string; config: AptitudeConfig; limitSec: number }, now = new Date()): AptitudeRun => ({
  id, preset: input.preset, seed, config: input.config, startedAt: now.toISOString(), limitSec: input.limitSec, answers: Array(input.config.count).fill(null), flags: [],
});

export const answerRun = (r: AptitudeRun, index: number, choice: number | null): AptitudeRun =>
  r.finishedAt || index < 0 || index >= r.answers.length ? r : { ...r, answers: r.answers.map((a, i) => (i === index ? choice : a)) };

export const toggleFlagRun = (r: AptitudeRun, index: number): AptitudeRun =>
  r.finishedAt || index < 0 || index >= r.answers.length
    ? r
    : { ...r, flags: r.flags.includes(index) ? r.flags.filter((f) => f !== index) : [...r.flags, index].sort((a, b) => a - b) };

/** Submit: scores from the seed. A second call returns the run untouched (the first score wins). */
export function finishRun(r: AptitudeRun, nowMs = Date.now()): AptitudeRun {
  if (r.finishedAt) return r;
  const usedSec = Math.max(0, Math.min(r.limitSec, Math.round((nowMs - Date.parse(r.startedAt)) / 1000)));
  return { ...r, finishedAt: new Date(nowMs).toISOString(), usedSec, result: scoreRun(composeTest({ seed: r.seed, config: r.config }), r.answers) };
}
