import type { StateCreator } from 'zustand';
import type { AptitudeConfig } from '@/types/interview-content-types';
import type { AptitudeRun } from '@/types/interview-store-types';
import { newSeed } from '@/lib/interview/new-aptitude-seed';
import { newStoryId } from '@/lib/interview/new-story-id';
import { answerRun, finishRun, newRun, toggleFlagRun } from './aptitude-run-reducers';
import { pruneRuns } from './aptitude-runs-state-validation';
import type { InterviewStore } from './interview-store-with-persist';

export interface AptitudeRunsSlice {
  /** Start a timed test (the deadline is startedAt + limitSec); returns the run id. */
  startAptitudeRun: (input: { preset: string; config: AptitudeConfig; limitSec: number }) => string;
  /** `choice` null clears the answer (skip). No-op once the run is finished. */
  answerAptitude: (runId: string, index: number, choice: number | null) => void;
  toggleAptitudeFlag: (runId: string, index: number) => void;
  /** Submit: scores the run from its seed. Safe to call twice (the first score wins). */
  finishAptitudeRun: (runId: string) => void;
  deleteAptitudeRun: (runId: string) => void;
}

const patchRun = (set: Parameters<StateCreator<InterviewStore>>[0], runId: string, fn: (r: AptitudeRun) => AptitudeRun) =>
  set((s) => {
    const r = s.aptitudeRuns[runId];
    const next = r && fn(r);
    return next && next !== r ? { aptitudeRuns: { ...s.aptitudeRuns, [runId]: next } } : s;
  });

export const createAptitudeRunsSlice: StateCreator<InterviewStore, [], [], AptitudeRunsSlice> = (set) => ({
  startAptitudeRun: (input) => {
    const id = newStoryId();
    const run = newRun(id, newSeed(), input);
    set((s) => ({ aptitudeRuns: pruneRuns({ ...s.aptitudeRuns, [id]: run }) }));
    return id;
  },
  answerAptitude: (runId, index, choice) => patchRun(set, runId, (r) => answerRun(r, index, choice)),
  toggleAptitudeFlag: (runId, index) => patchRun(set, runId, (r) => toggleFlagRun(r, index)),
  finishAptitudeRun: (runId) => patchRun(set, runId, (r) => finishRun(r)),
  deleteAptitudeRun: (runId) =>
    set((s) => {
      const { [runId]: _gone, ...rest } = s.aptitudeRuns;
      return { aptitudeRuns: rest };
    }),
});
