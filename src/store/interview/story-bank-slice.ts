import type { StateCreator } from 'zustand';
import type { StarStory } from '@/types/interview-store-types';
import type { ContentLang } from '@/types/interview-content-types';
import type { InterviewStore } from './interview-store-with-persist';
import { newStoryId } from '@/lib/interview/new-story-id';
import { MAX_STORIES, MAX_STORY_FIELD, MAX_STORY_QUESTIONS, MAX_STORY_TITLE } from './interview-state-migrations';

export type StoryPatch = Partial<Pick<StarStory, 'title' | 'lang' | 'situation' | 'task' | 'action' | 'result' | 'reflection' | 'competencies'>>;

export interface StoryBankSlice {
  /** Create an empty story and return its id (null when the 500-story cap is reached). */
  createStory: (lang: ContentLang) => string | null;
  updateStory: (id: string, patch: StoryPatch) => void;
  deleteStory: (id: string) => void;
  linkStory: (storyId: string, questionId: string) => void;
  unlinkStory: (storyId: string, questionId: string) => void;
}

const clip = (v: string, max: number) => (v.length > max ? v.slice(0, max) : v);

export const createStoryBankSlice: StateCreator<InterviewStore, [], [], StoryBankSlice> = (set, get) => {
  const touch = (id: string, change: (s: StarStory) => Partial<StarStory>) =>
    set((st) => (st.stories[id] ? { stories: { ...st.stories, [id]: { ...st.stories[id], ...change(st.stories[id]), updatedAt: new Date().toISOString() } } } : st));

  return {
    createStory: (lang) => {
      if (Object.keys(get().stories).length >= MAX_STORIES) return null;
      const id = newStoryId();
      const now = new Date().toISOString();
      const story: StarStory = { id, title: '', lang, situation: '', task: '', action: '', result: '', competencies: [], questionIds: [], createdAt: now, updatedAt: now };
      set((st) => ({ stories: { ...st.stories, [id]: story } }));
      return id;
    },
    // Called on every keystroke (inputs save on change, not blur), so fields are clipped to the persisted caps here.
    updateStory: (id, patch) =>
      touch(id, () => ({
        ...patch,
        ...(patch.title !== undefined && { title: clip(patch.title, MAX_STORY_TITLE) }),
        ...(patch.situation !== undefined && { situation: clip(patch.situation, MAX_STORY_FIELD) }),
        ...(patch.task !== undefined && { task: clip(patch.task, MAX_STORY_FIELD) }),
        ...(patch.action !== undefined && { action: clip(patch.action, MAX_STORY_FIELD) }),
        ...(patch.result !== undefined && { result: clip(patch.result, MAX_STORY_FIELD) }),
        ...(patch.reflection !== undefined && { reflection: clip(patch.reflection, MAX_STORY_FIELD) || undefined }),
      })),
    deleteStory: (id) =>
      set((st) => {
        const { [id]: _gone, ...rest } = st.stories;
        return { stories: rest };
      }),
    linkStory: (storyId, questionId) =>
      touch(storyId, (s) =>
        s.questionIds.includes(questionId) || s.questionIds.length >= MAX_STORY_QUESTIONS ? {} : { questionIds: [...s.questionIds, questionId] },
      ),
    unlinkStory: (storyId, questionId) => touch(storyId, (s) => ({ questionIds: s.questionIds.filter((q) => q !== questionId) })),
  };
};
