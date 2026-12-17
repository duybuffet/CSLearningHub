import type { SdDraft } from '../../types/interview-store-types.ts';

// Pure timer math (node --test friendly). Elapsed time comes from timestamps, never from counting ticks.
export const SESSION_MINUTES = 45;
export const SESSION_MS = SESSION_MINUTES * 60_000;

export const emptyDraft = (): SdDraft => ({ accumulatedMs: 0, checkedSteps: [], notesMd: '' });

export function elapsedMs(d: Pick<SdDraft, 'accumulatedMs' | 'runningSince'>, now = Date.now()): number {
  const since = d.runningSince ? Date.parse(d.runningSince) : NaN;
  return d.accumulatedMs + (Number.isNaN(since) ? 0 : Math.max(0, now - since));
}

export const clock = (ms: number): string => {
  const s = Math.floor(Math.abs(ms) / 1000);
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
};
