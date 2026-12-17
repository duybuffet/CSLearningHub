import type { BehavioralKind, BehavioralQuestion } from '@/types/interview-content-types';
import type { StarStory } from '@/types/interview-store-types';
import { isCompetency, type Competency } from './behavioral-competencies';

export interface BehavioralFilters {
  competency: Competency | 'all';
  kind: BehavioralKind | 'all';
}

export const KINDS: BehavioralKind[] = ['behavioral', 'situational', 'eq', 'hr'];
export const isKind = (v: string | null): v is BehavioralKind => !!v && (KINDS as string[]).includes(v);
export const parseCompetency = (v: string | null): Competency | 'all' => (isCompetency(v) ? v : 'all');

export const filterQuestions = (qs: BehavioralQuestion[], f: BehavioralFilters) =>
  qs.filter((q) => (f.competency === 'all' || q.competencies.includes(f.competency)) && (f.kind === 'all' || q.kind === f.kind));

/** Stories linked to a question (single source of truth is `story.questionIds`). */
export const storiesForQuestion = (stories: Record<string, StarStory>, questionId: string) =>
  Object.values(stories).filter((s) => s.questionIds.includes(questionId)).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));

/** Unlinked stories sharing a competency with the question. */
export const suggestedStories = (stories: Record<string, StarStory>, q: BehavioralQuestion) =>
  Object.values(stories).filter((s) => !s.questionIds.includes(q.id) && s.competencies.some((c) => q.competencies.includes(c)));

export const storyWords = (s: Pick<StarStory, 'situation' | 'task' | 'action' | 'result'>) =>
  [s.situation, s.task, s.action, s.result].join(' ').split(/\s+/).filter(Boolean).length;
