import type { DsaProblemProgress, InterviewPersistedState, SrsCardRecord, StarStory } from '../../types/interview-store-types.ts';
import { isCompetency } from '../../lib/interview/behavioral-competencies.ts';
import { pickAiGrades, pickAiSessions } from './ai-practice-state-validation.ts';
import { pickAptitudeRuns } from './aptitude-runs-state-validation.ts';
import { pickSdAttempts, pickSdDrafts } from './system-design-practice-state-validation.ts';

// Pure (React/zustand-free) so `node --test` can import it. Bump the version only when an
// existing field changes shape — new top-level fields just get defaults via persist's shallow merge.
export const INTERVIEW_STORE_VERSION = 5;
export const MAX_NOTES_LENGTH = 20_000;
// STAR story caps (also used as maxLength on the editor inputs)
export const MAX_STORY_TITLE = 200;
export const MAX_STORY_FIELD = 5_000;
export const MAX_STORIES = 500;
export const MAX_STORY_QUESTIONS = 100;

export function defaultInterviewState(): InterviewPersistedState {
  return { marketFilter: 'all', dsa: {}, srs: {}, stories: {}, aiSessions: {}, aiGrades: {}, sdAttempts: {}, sdDrafts: {}, aptitudeRuns: {} };
}

const STATUSES = new Set(['todo', 'attempted', 'solved', 'review']);
const FILTERS = new Set(['all', 'vn', 'global']);
const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const isIso = (v: unknown): v is string => typeof v === 'string' && !Number.isNaN(Date.parse(v));
const isNum = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v);
// JSON.parse makes "__proto__" an own key; assigning it would swap the target object's prototype
const UNSAFE_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

function validDsa(v: unknown): v is DsaProblemProgress {
  return isRecord(v) && STATUSES.has(v.status as string) && isNum(v.attempts) &&
    (v.notes === undefined || (typeof v.notes === 'string' && v.notes.length <= MAX_NOTES_LENGTH)) &&
    (v.lastTimeMin === undefined || isNum(v.lastTimeMin)) &&
    (v.lastAttemptAt === undefined || isIso(v.lastAttemptAt));
}

function validSrs(v: unknown): v is SrsCardRecord {
  return isRecord(v) && isIso(v.due) && [v.stability, v.difficulty, v.elapsed_days, v.scheduled_days, v.learning_steps, v.reps, v.lapses].every(isNum) &&
    [0, 1, 2, 3].includes(v.state as number) && (v.last_review === undefined || isIso(v.last_review));
}

const ID_RE = /^[\w.:-]{1,100}$/;
const text = (v: unknown, max: number): v is string => typeof v === 'string' && v.length <= max;

function validStory(v: unknown): v is StarStory {
  return isRecord(v) && typeof v.id === 'string' && ID_RE.test(v.id) && text(v.title, MAX_STORY_TITLE) &&
    (v.lang === 'vi' || v.lang === 'en') &&
    [v.situation, v.task, v.action, v.result].every((f) => text(f, MAX_STORY_FIELD)) &&
    (v.reflection === undefined || text(v.reflection, MAX_STORY_FIELD)) &&
    Array.isArray(v.competencies) && v.competencies.length <= 14 && v.competencies.every(isCompetency) &&
    Array.isArray(v.questionIds) && v.questionIds.length <= MAX_STORY_QUESTIONS && v.questionIds.every((q) => typeof q === 'string' && ID_RE.test(q)) &&
    isIso(v.createdAt) && isIso(v.updatedAt);
}

const clipText = (v: unknown, max: number) => (typeof v === 'string' ? v.slice(0, max) : '');
const nowIso = () => new Date().toISOString();

/**
 * Lenient-only repair of one stored story: keeps the user's text, drops what no longer validates
 * (unknown competencies after a taxonomy change, bad linked ids), clips over-cap fields, defaults bad dates.
 * Returns null only when the entry has no usable id.
 */
function sanitizeStory(v: unknown): StarStory | null {
  if (!isRecord(v) || typeof v.id !== 'string' || !ID_RE.test(v.id)) return null;
  const created = isIso(v.createdAt) ? v.createdAt : nowIso();
  const reflection = clipText(v.reflection, MAX_STORY_FIELD);
  return {
    id: v.id,
    title: clipText(v.title, MAX_STORY_TITLE),
    lang: v.lang === 'vi' ? 'vi' : 'en',
    situation: clipText(v.situation, MAX_STORY_FIELD),
    task: clipText(v.task, MAX_STORY_FIELD),
    action: clipText(v.action, MAX_STORY_FIELD),
    result: clipText(v.result, MAX_STORY_FIELD),
    ...(reflection && { reflection }),
    competencies: [...new Set(Array.isArray(v.competencies) ? v.competencies.filter(isCompetency) : [])].slice(0, 14),
    questionIds: [...new Set(Array.isArray(v.questionIds) ? v.questionIds.filter((q): q is string => typeof q === 'string' && ID_RE.test(q)) : [])].slice(0, MAX_STORY_QUESTIONS),
    createdAt: created,
    updatedAt: isIso(v.updatedAt) ? v.updatedAt : created,
  };
}

function pickValid<T>(raw: unknown, ok: (v: unknown) => v is T, field: string, strict: boolean, maxEntries = Infinity, repair?: (v: unknown) => T | null): Record<string, T> {
  if (raw === undefined) return {};
  if (!isRecord(raw)) {
    if (strict) throw new Error(`"${field}" must be an object`);
    return {};
  }
  const out: Record<string, T> = {};
  const entries = Object.entries(raw);
  if (entries.length > maxEntries) {
    if (strict) throw new Error(`"${field}" has too many entries`);
    entries.length = maxEntries;
  }
  for (const [k, v] of entries) {
    if (UNSAFE_KEYS.has(k)) {
      if (strict) throw new Error(`"${field}" has a forbidden key`);
      continue;
    }
    if (ok(v)) out[k] = v;
    else if (!strict && repair) {
      const fixed = repair(v);
      if (fixed) out[k] = fixed;
    } else if (strict) throw new Error(`"${field}.${k}" is malformed`);
  }
  return out;
}

/** Stories must be stored under their own id (the editor route and links rely on it). */
function pickStories(raw: unknown, strict: boolean): Record<string, StarStory> {
  const picked = pickValid(raw, validStory, 'stories', strict, MAX_STORIES, sanitizeStory);
  const out: Record<string, StarStory> = {};
  for (const [k, v] of Object.entries(picked)) {
    if (v.id === k) out[k] = v;
    else if (strict) throw new Error(`"stories.${k}" id does not match its key`);
  }
  return out;
}

/**
 * Bring any older/untrusted snapshot to the current shape. `strict` (backup import) throws on
 * malformed data; lenient (localStorage rehydrate) drops bad entries instead of losing everything.
 */
export function migrateInterviewState(data: unknown, _fromVersion: number, strict = false): InterviewPersistedState {
  if (!isRecord(data)) {
    if (strict) throw new Error('Backup data must be an object');
    return defaultInterviewState();
  }
  // v0 → v1 identity; v1 → v2 adds `stories`, v2 → v3 adds `aiSessions`/`aiGrades`, v3 → v4 adds `sdAttempts`/`sdDrafts`, v4 → v5 adds `aptitudeRuns` (missing → {}). All are covered by the per-field defaults below.
  const mf = data.marketFilter;
  if (strict && mf !== undefined && !FILTERS.has(mf as string)) throw new Error('"marketFilter" is invalid');
  return {
    marketFilter: FILTERS.has(mf as string) ? (mf as InterviewPersistedState['marketFilter']) : 'all',
    dsa: pickValid(data.dsa, validDsa, 'dsa', strict),
    srs: pickValid(data.srs, validSrs, 'srs', strict),
    stories: pickStories(data.stories, strict),
    aiSessions: pickAiSessions(data.aiSessions, strict),
    aiGrades: pickAiGrades(data.aiGrades, strict),
    sdAttempts: pickSdAttempts(data.sdAttempts, strict),
    sdDrafts: pickSdDrafts(data.sdDrafts, strict),
    aptitudeRuns: pickAptitudeRuns(data.aptitudeRuns, strict),
  };
}
