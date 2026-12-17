import { AI_LIMITS } from '../../types/interview-ai-contract-types.ts';
import type { GradeRecord, MockSession } from '../../types/interview-store-types.ts';

// Pure (node --test friendly). Validation of AI transcripts and grades read from storage or a backup.
// Lenient (rehydrate): clip over-cap text, drop malformed entries. Strict (backup import): throw.
export const MAX_AI_RECORDS = 50;
const ID_RE = /^[\w.:-]{1,100}$/;
const TYPES = new Set(['system-design', 'behavioral', 'technical', 'hr-screen']);
const UNSAFE_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const isIso = (v: unknown): v is string => typeof v === 'string' && !Number.isNaN(Date.parse(v));
const clip = (v: unknown, max: number) => (typeof v === 'string' ? v.slice(0, max) : '');
const isScore = (v: unknown): v is number => typeof v === 'number' && Number.isInteger(v) && v >= 1 && v <= 5;

function cleanSession(v: unknown): MockSession | null {
  if (!isRecord(v) || typeof v.id !== 'string' || !ID_RE.test(v.id) || !TYPES.has(v.interviewType as string) || !isIso(v.startedAt)) return null;
  if (!Array.isArray(v.messages)) return null;
  const messages = v.messages
    .filter((m): m is { role: 'user' | 'assistant'; content: string } => isRecord(m) && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
    .slice(0, AI_LIMITS.messages)
    .map((m) => ({ role: m.role, content: m.content.slice(0, AI_LIMITS.messageChars) }));
  const topic = clip(v.topic, AI_LIMITS.topicChars);
  return {
    id: v.id,
    interviewType: v.interviewType as MockSession['interviewType'],
    market: v.market === 'vn' ? 'vn' : 'global',
    replyLang: v.replyLang === 'vi' ? 'vi' : 'en',
    ...(topic && { topic }),
    messages,
    startedAt: v.startedAt,
    ...(isIso(v.endedAt) && { endedAt: v.endedAt }),
    ...(typeof v.gradeId === 'string' && ID_RE.test(v.gradeId) && { gradeId: v.gradeId }),
  };
}

function cleanGrade(v: unknown): GradeRecord | null {
  if (!isRecord(v) || typeof v.id !== 'string' || !ID_RE.test(v.id) || typeof v.rubricId !== 'string' || !ID_RE.test(v.rubricId) || !isIso(v.createdAt)) return null;
  const r = v.result;
  if (!isRecord(r) || !isScore(r.overall) || !Array.isArray(r.criteria) || !Array.isArray(r.missingPoints) || typeof r.improvedAnswer !== 'string') return null;
  const criteria = r.criteria.filter((c): c is { id: string; score: number; comment: string } => isRecord(c) && typeof c.id === 'string' && isScore(c.score) && typeof c.comment === 'string')
    .slice(0, 12).map((c) => ({ id: c.id.slice(0, 60), score: c.score, comment: c.comment.slice(0, 600) }));
  if (criteria.length === 0) return null;
  return {
    id: v.id,
    ...(typeof v.itemId === 'string' && ID_RE.test(v.itemId) && { itemId: v.itemId }),
    rubricId: v.rubricId,
    question: clip(v.question, AI_LIMITS.questionChars),
    answer: clip(v.answer, AI_LIMITS.answerChars),
    result: {
      overall: r.overall,
      criteria,
      missingPoints: r.missingPoints.filter((m): m is string => typeof m === 'string').slice(0, 8).map((m) => m.slice(0, 300)),
      improvedAnswer: r.improvedAnswer.slice(0, 4_000),
    },
    createdAt: v.createdAt,
  };
}

function pick<T extends { id: string }>(raw: unknown, clean: (v: unknown) => T | null, field: string, strict: boolean, stamp: (t: T) => string): Record<string, T> {
  if (raw === undefined) return {};
  if (!isRecord(raw)) {
    if (strict) throw new Error(`"${field}" must be an object`);
    return {};
  }
  const entries = Object.entries(raw);
  if (strict && entries.length > MAX_AI_RECORDS) throw new Error(`"${field}" has too many entries`);
  const out: T[] = [];
  for (const [k, v] of entries) {
    if (UNSAFE_KEYS.has(k)) {
      if (strict) throw new Error(`"${field}" has a forbidden key`);
      continue;
    }
    const c = clean(v);
    if (!c || c.id !== k) {
      if (strict) throw new Error(`"${field}.${k}" is malformed`);
      continue;
    }
    out.push(c);
  }
  // Lenient load keeps the newest MAX_AI_RECORDS
  out.sort((a, b) => stamp(b).localeCompare(stamp(a)));
  return Object.fromEntries(out.slice(0, MAX_AI_RECORDS).map((t) => [t.id, t]));
}

export const pickAiSessions = (raw: unknown, strict: boolean) => pick(raw, cleanSession, 'aiSessions', strict, (s) => new Date(s.startedAt).toISOString());
export const pickAiGrades = (raw: unknown, strict: boolean) => pick(raw, cleanGrade, 'aiGrades', strict, (g) => new Date(g.createdAt).toISOString());

/** Keep only the newest MAX_AI_RECORDS entries (used by the slice after adding one). */
export function pruneOldest<T>(rec: Record<string, T>, stamp: (t: T) => string, max = MAX_AI_RECORDS): Record<string, T> {
  const entries = Object.entries(rec);
  if (entries.length <= max) return rec;
  entries.sort(([, a], [, b]) => stamp(b).localeCompare(stamp(a)));
  return Object.fromEntries(entries.slice(0, max));
}
