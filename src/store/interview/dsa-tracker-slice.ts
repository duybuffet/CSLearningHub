import type { StateCreator } from 'zustand';
import type { DsaProblemProgress, DsaStatus } from '@/types/interview-store-types';
import type { InterviewStore } from './interview-store-with-persist';

export interface DsaTrackerSlice {
  setDsaStatus: (slug: string, status: DsaStatus) => void;
  bumpDsaAttempt: (slug: string) => void;
  setDsaTime: (slug: string, minutes: number | undefined) => void;
  setDsaNotes: (slug: string, notes: string) => void;
}

const empty = (): DsaProblemProgress => ({ status: 'todo', attempts: 0 });

export const createDsaTrackerSlice: StateCreator<InterviewStore, [], [], DsaTrackerSlice> = (set, get) => {
  const patch = (slug: string, change: Partial<DsaProblemProgress>) =>
    set((s) => ({ dsa: { ...s.dsa, [slug]: { ...(s.dsa[slug] ?? empty()), ...change } } }));

  return {
    setDsaStatus: (slug, status) => {
      patch(slug, { status });
      // Solved → enter the review queue (no-op if already enrolled; later reschedules are FSRS's job)
      if (status === 'solved') get().enrollCard(`dsa:${slug}`);
    },
    bumpDsaAttempt: (slug) => {
      const prev = get().dsa[slug] ?? empty();
      patch(slug, {
        attempts: prev.attempts + 1,
        lastAttemptAt: new Date().toISOString(),
        status: prev.status === 'todo' ? 'attempted' : prev.status,
      });
    },
    setDsaTime: (slug, minutes) => patch(slug, { lastTimeMin: minutes }),
    setDsaNotes: (slug, notes) => patch(slug, { notes: notes || undefined }),
  };
};
