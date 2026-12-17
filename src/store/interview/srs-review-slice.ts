import type { StateCreator } from 'zustand';
import { newReviewRecord, nextReview, type Grade } from '@/lib/interview/fsrs-scheduler-adapter';
import { spreadDueDates } from '@/lib/interview/review-enroll-spread';
import type { InterviewStore } from './interview-store-with-persist';

export interface SrsReviewSlice {
  /** Add a card due now; no-op if it already exists. */
  enrollCard: (cardId: string) => void;
  /** Add many cards at once, due dates spread evenly over `spreadDays` (existing cards are untouched). Returns how many were added. */
  enrollMany: (cardIds: string[], spreadDays: number) => number;
  rateCard: (cardId: string, rating: Grade) => void;
  removeCard: (cardId: string) => void;
}

export const createSrsReviewSlice: StateCreator<InterviewStore, [], [], SrsReviewSlice> = (set, get) => ({
  enrollCard: (cardId) =>
    set((s) => (s.srs[cardId] ? s : { srs: { ...s.srs, [cardId]: newReviewRecord() } })),
  enrollMany: (cardIds, spreadDays) => {
    const fresh = [...new Set(cardIds)].filter((id) => !get().srs[id]);
    const dates = spreadDueDates(fresh.length, spreadDays);
    set((s) => ({ srs: { ...s.srs, ...Object.fromEntries(fresh.filter((id) => !s.srs[id]).map((id, i) => [id, newReviewRecord(dates[i])])) } }));
    return fresh.length;
  },
  rateCard: (cardId, rating) =>
    set((s) => (s.srs[cardId] ? { srs: { ...s.srs, [cardId]: nextReview(s.srs[cardId], rating) } } : s)),
  removeCard: (cardId) =>
    set((s) => {
      const { [cardId]: _gone, ...rest } = s.srs;
      return { srs: rest };
    }),
});
