import type { StateCreator } from 'zustand';
import type { SdAttempt, SdDraft } from '@/types/interview-store-types';
import { elapsedMs, emptyDraft } from '@/lib/interview/practice-timer-math';
import { MAX_SD_ATTEMPTS_PER_PROMPT, MAX_SD_DURATION_SEC, MAX_SD_NOTES } from './system-design-practice-state-validation';
import type { InterviewStore } from './interview-store-with-persist';

export interface SystemDesignPracticeSlice {
  /** Edit text / checked steps. Saved on every change (the page has no Save button for these). */
  updateSdDraft: (promptId: string, patch: Partial<Pick<SdDraft, 'checkedSteps' | 'notesMd' | 'summaryMd'>>) => void;
  startSdTimer: (promptId: string) => void;
  pauseSdTimer: (promptId: string) => void;
  /** Reset the timer only; notes and checked steps stay. */
  resetSdTimer: (promptId: string) => void;
  /** Store the current run as an attempt (cap 10 per prompt) and clear the draft. */
  saveSdAttempt: (promptId: string) => void;
  deleteSdAttempt: (promptId: string, index: number) => void;
}

const nowIso = () => new Date().toISOString();

export const createSystemDesignPracticeSlice: StateCreator<InterviewStore, [], [], SystemDesignPracticeSlice> = (set) => {
  const setDraft = (promptId: string, fn: (d: SdDraft) => SdDraft) =>
    set((s) => ({ sdDrafts: { ...s.sdDrafts, [promptId]: fn(s.sdDrafts[promptId] ?? emptyDraft()) } }));
  return {
    updateSdDraft: (promptId, patch) =>
      setDraft(promptId, (d) => ({
        ...d,
        ...(patch.checkedSteps && { checkedSteps: patch.checkedSteps.slice(0, 20) }),
        ...(patch.notesMd !== undefined && { notesMd: patch.notesMd.slice(0, MAX_SD_NOTES) }),
        ...(patch.summaryMd !== undefined && { summaryMd: patch.summaryMd.slice(0, MAX_SD_NOTES) }),
      })),
    startSdTimer: (promptId) => setDraft(promptId, (d) => (d.runningSince ? d : { ...d, runningSince: nowIso() })),
    pauseSdTimer: (promptId) =>
      setDraft(promptId, (d) => {
        if (!d.runningSince) return d;
        const { runningSince: _r, ...rest } = d;
        return { ...rest, accumulatedMs: Math.min(elapsedMs(d), MAX_SD_DURATION_SEC * 1000) };
      }),
    resetSdTimer: (promptId) =>
      setDraft(promptId, (d) => {
        const { runningSince: _r, ...rest } = d;
        return { ...rest, accumulatedMs: 0 };
      }),
    saveSdAttempt: (promptId) =>
      set((s) => {
        const d = s.sdDrafts[promptId];
        if (!d) return s;
        const ms = elapsedMs(d);
        const attempt: SdAttempt = {
          startedAt: new Date(Date.now() - ms).toISOString(),
          durationSec: Math.min(Math.round(ms / 1000), MAX_SD_DURATION_SEC),
          checkedSteps: d.checkedSteps,
          ...(d.notesMd.trim() && { notesMd: d.notesMd }),
          ...(d.summaryMd?.trim() && { summaryMd: d.summaryMd }),
        };
        const { [promptId]: _gone, ...drafts } = s.sdDrafts;
        return { sdAttempts: { ...s.sdAttempts, [promptId]: [attempt, ...(s.sdAttempts[promptId] ?? [])].slice(0, MAX_SD_ATTEMPTS_PER_PROMPT) }, sdDrafts: drafts };
      }),
    deleteSdAttempt: (promptId, index) =>
      set((s) => {
        const list = (s.sdAttempts[promptId] ?? []).filter((_, i) => i !== index);
        const { [promptId]: _gone, ...rest } = s.sdAttempts;
        return { sdAttempts: list.length ? { ...rest, [promptId]: list } : rest };
      }),
  };
};
