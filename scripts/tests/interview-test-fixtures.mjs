// Shared fixtures for the interview store tests (not a test file: the glob is *.test.mjs).
import { newReviewRecord } from '../../src/lib/interview/fsrs-scheduler-adapter.ts';

export const story = (id, now = new Date('2026-12-17T10:00:00Z'), extra = {}) => ({
  id, title: 'Cut p95 latency', lang: 'en', situation: 's', task: 't', action: 'a', result: 'r', reflection: 'learned',
  competencies: ['ownership', 'learning'], questionIds: ['bq-en-hr-7'], createdAt: now.toISOString(), updatedAt: now.toISOString(), ...extra,
});

export const session = (id, now = new Date('2026-12-18T10:00:00Z'), extra = {}) => ({
  id, interviewType: 'behavioral', market: 'vn', replyLang: 'vi', topic: 'Xung đột', startedAt: now.toISOString(),
  messages: [{ role: 'user', content: 'sẵn sàng' }, { role: 'assistant', content: 'Chào bạn' }], ...extra,
});
export const grade = (id, now = new Date('2026-12-18T10:00:00Z'), extra = {}) => ({
  id, itemId: 'bq-en-hr-7', rubricId: 'behavioral-star', question: 'q', answer: 'a', createdAt: now.toISOString(),
  result: { overall: 4, criteria: [{ id: 'reflection', score: 3, comment: 'ok' }], missingPoints: ['metric'], improvedAnswer: 'better' }, ...extra,
});

export const sample = () => {
  const now = new Date('2026-12-17T10:00:00Z');
  return {
    marketFilter: 'vn',
    dsa: { 'two-sum': { status: 'solved', attempts: 2, lastAttemptAt: now.toISOString(), lastTimeMin: 15, notes: 'hash map' } },
    srs: { 'dsa:two-sum': newReviewRecord(now) },
    stories: { 's-1': story('s-1', now) },
    aiSessions: { 'm-1': session('m-1', now) },
    aiGrades: { 'g-1': grade('g-1', now) },
    sdAttempts: {},
    sdDrafts: {},
    aptitudeRuns: {},
  };
};
