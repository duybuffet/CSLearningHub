import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { InterviewPersistedState, MarketFilter } from '@/types/interview-store-types';
import { createDsaTrackerSlice, type DsaTrackerSlice } from './dsa-tracker-slice';
import { createSrsReviewSlice, type SrsReviewSlice } from './srs-review-slice';
import { createStoryBankSlice, type StoryBankSlice } from './story-bank-slice';
import { createAiPracticeSlice, type AiPracticeSlice } from './ai-practice-slice';
import { createSystemDesignPracticeSlice, type SystemDesignPracticeSlice } from './system-design-practice-slice';
import { createAptitudeRunsSlice, type AptitudeRunsSlice } from './aptitude-runs-slice';
import { defaultInterviewState, INTERVIEW_STORE_VERSION, migrateInterviewState } from './interview-state-migrations';

// Interview prep state, persisted under its own key. The Learn store (`cs-hub-progress`) is never touched.
export type InterviewStore = InterviewPersistedState &
  DsaTrackerSlice &
  SrsReviewSlice &
  StoryBankSlice &
  AiPracticeSlice &
  SystemDesignPracticeSlice &
  AptitudeRunsSlice & {
    setMarketFilter: (f: MarketFilter) => void;
    /** Replace all persisted data (backup import). */
    replaceAll: (data: InterviewPersistedState) => void;
  };

export const useInterviewStore = create<InterviewStore>()(
  persist(
    (set, get, api) => ({
      ...defaultInterviewState(),
      ...createDsaTrackerSlice(set, get, api),
      ...createSrsReviewSlice(set, get, api),
      ...createStoryBankSlice(set, get, api),
      ...createAiPracticeSlice(set, get, api),
      ...createSystemDesignPracticeSlice(set, get, api),
      ...createAptitudeRunsSlice(set, get, api),
      setMarketFilter: (marketFilter) => set({ marketFilter }),
      replaceAll: (data) => {
        const { marketFilter, dsa, srs, stories, aiSessions, aiGrades, sdAttempts, sdDrafts, aptitudeRuns } = get();
        try {
          set(data);
        } catch (e) {
          // Persisting failed (e.g. storage quota): put the previous data back so memory matches storage
          try {
            set({ marketFilter, dsa, srs, stories, aiSessions, aiGrades, sdAttempts, sdDrafts, aptitudeRuns });
          } catch {
            /* storage still holds the previous data */
          }
          throw e;
        }
      },
    }),
    {
      name: 'cs-hub-interview',
      version: INTERVIEW_STORE_VERSION,
      migrate: (persisted, fromVersion) => migrateInterviewState(persisted, fromVersion) as unknown as InterviewStore,
      // migrate only runs on a version change, so same-version data is validated here too
      merge: (persisted, current) => ({ ...current, ...migrateInterviewState(persisted, INTERVIEW_STORE_VERSION) }),
      // Persist data only, not action functions
      partialize: ({ marketFilter, dsa, srs, stories, aiSessions, aiGrades, sdAttempts, sdDrafts, aptitudeRuns }) => ({ marketFilter, dsa, srs, stories, aiSessions, aiGrades, sdAttempts, sdDrafts, aptitudeRuns }) as InterviewStore,
    },
  ),
);
