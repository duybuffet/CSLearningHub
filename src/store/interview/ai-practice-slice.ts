import type { StateCreator } from 'zustand';
import type { AiChatMessage, GradeResult } from '@/types/interview-ai-contract-types';
import { AI_LIMITS } from '@/types/interview-ai-contract-types';
import type { GradeRecord, MockSession } from '@/types/interview-store-types';
import { newStoryId } from '@/lib/interview/new-story-id';
import type { InterviewStore } from './interview-store-with-persist';
import { pruneOldest } from './ai-practice-state-validation';

export type NewSessionInput = Pick<MockSession, 'interviewType' | 'market' | 'replyLang' | 'topic'> & { firstMessage: string };
export type NewGradeInput = Pick<GradeRecord, 'itemId' | 'rubricId' | 'question' | 'answer'> & { result: GradeResult };

export interface AiPracticeSlice {
  /** Start a mock interview with the candidate's opening line; returns the session id. */
  createSession: (input: NewSessionInput) => string;
  /** Appends one finished turn. No-op past the 24-message cap (the server limit) or on an ended session. */
  appendMessage: (sessionId: string, message: AiChatMessage) => void;
  endSession: (sessionId: string, gradeId?: string) => void;
  deleteSession: (sessionId: string) => void;
  saveGrade: (input: NewGradeInput) => string;
  deleteGrade: (gradeId: string) => void;
}

const now = () => new Date().toISOString();

// Called at the end of a streamed turn (not per chunk), so storage is written once per message.
export const createAiPracticeSlice: StateCreator<InterviewStore, [], [], AiPracticeSlice> = (set) => ({
  createSession: ({ firstMessage, topic, ...rest }) => {
    const id = newStoryId();
    const session: MockSession = { id, ...rest, ...(topic && { topic: topic.slice(0, AI_LIMITS.topicChars) }), messages: [{ role: 'user', content: firstMessage }], startedAt: now() };
    set((st) => ({ aiSessions: pruneOldest({ ...st.aiSessions, [id]: session }, (s) => s.startedAt) }));
    return id;
  },
  appendMessage: (sessionId, message) =>
    set((st) => {
      const s = st.aiSessions[sessionId];
      if (!s || s.endedAt || s.messages.length >= AI_LIMITS.messages) return st;
      const messages = [...s.messages, { role: message.role, content: message.content.slice(0, AI_LIMITS.messageChars) }];
      return { aiSessions: { ...st.aiSessions, [sessionId]: { ...s, messages } } };
    }),
  endSession: (sessionId, gradeId) =>
    set((st) => (st.aiSessions[sessionId] ? { aiSessions: { ...st.aiSessions, [sessionId]: { ...st.aiSessions[sessionId], endedAt: now(), ...(gradeId && { gradeId }) } } } : st)),
  deleteSession: (sessionId) =>
    set((st) => {
      const { [sessionId]: _gone, ...rest } = st.aiSessions;
      return { aiSessions: rest };
    }),
  saveGrade: (input) => {
    const id = newStoryId();
    const record: GradeRecord = { id, ...input, question: input.question.slice(0, AI_LIMITS.questionChars), answer: input.answer.slice(0, AI_LIMITS.answerChars), createdAt: now() };
    set((st) => ({ aiGrades: pruneOldest({ ...st.aiGrades, [id]: record }, (g) => g.createdAt) }));
    return id;
  },
  deleteGrade: (gradeId) =>
    set((st) => {
      const { [gradeId]: _gone, ...rest } = st.aiGrades;
      return { aiGrades: rest };
    }),
});
