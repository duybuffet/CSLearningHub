// Persisted shape of the interview store (localStorage key `cs-hub-interview`).
import type { Competency } from '../lib/interview/behavioral-competencies.ts';
import type { AptitudeConfig, AptitudeSection } from './interview-content-types.ts';
import type { AiChatMessage, GradeResult, MockInterviewType } from './interview-ai-contract-types.ts';

export type DsaStatus = 'todo' | 'attempted' | 'solved' | 'review';

export interface DsaProblemProgress {
  status: DsaStatus;
  attempts: number;
  lastAttemptAt?: string;
  lastTimeMin?: number;
  notes?: string;
}

/** ts-fsrs Card with Date fields stored as ISO strings. */
export interface SrsCardRecord {
  due: string;
  stability: number;
  difficulty: number;
  elapsed_days: number;
  scheduled_days: number;
  learning_steps: number;
  reps: number;
  lapses: number;
  state: 0 | 1 | 2 | 3;
  last_review?: string;
}

export type MarketFilter = 'all' | 'vn' | 'global';

/** A STAR story the user wrote once and maps to many questions. Links live here only (question page derives them). */
export interface StarStory {
  id: string;
  title: string;
  lang: 'vi' | 'en';
  situation: string;
  task: string;
  action: string;
  result: string;
  reflection?: string;
  competencies: Competency[];
  /** BehavioralQuestion ids */
  questionIds: string[];
  createdAt: string;
  updatedAt: string;
}

/** A mock-interview transcript (AI practice). Kept on this device only; sent to the LLM only while chatting/grading. */
export interface MockSession {
  id: string;
  interviewType: MockInterviewType;
  market: 'vn' | 'global';
  replyLang: 'vi' | 'en';
  topic?: string;
  messages: AiChatMessage[];
  startedAt: string;
  endedAt?: string;
  /** GradeRecord id once the transcript was graded */
  gradeId?: string;
}

/** One AI grade. `itemId` = behavioral question id or mock session id. */
export interface GradeRecord {
  id: string;
  itemId?: string;
  rubricId: string;
  question: string;
  answer: string;
  result: GradeResult;
  createdAt: string;
}

/** One saved system design practice run (newest first, last 10 per prompt). */
export interface SdAttempt {
  startedAt: string;
  durationSec: number;
  /** FrameworkStep ids */
  checkedSteps: string[];
  notesMd?: string;
  /** design summary pasted for AI grading (older attempts have none) */
  summaryMd?: string;
}

/**
 * The practice page's work in progress for one prompt. The timer is stored as timestamps, not a counter,
 * so it keeps correct across reloads and a locked phone: elapsed = accumulatedMs + (now - runningSince).
 */
export interface SdDraft {
  /** ISO time the timer last started; absent while paused or never started */
  runningSince?: string;
  accumulatedMs: number;
  checkedSteps: string[];
  notesMd: string;
  /** design summary pasted for "Grade my design" */
  summaryMd?: string;
}

/**
 * One aptitude test. The questions are never stored: they are rebuilt from `seed` + `config`, so a reload shows the same test.
 * The deadline is `startedAt + limitSec` (a timestamp, like the system design timer), so it survives reloads and a locked phone.
 */
export interface AptitudeRun {
  id: string;
  /** preset id, or 'custom' */
  preset: string;
  seed: number;
  config: AptitudeConfig;
  startedAt: string;
  limitSec: number;
  /** chosen choice index per question, null = not answered */
  answers: (number | null)[];
  /** question indexes marked for a second look */
  flags: number[];
  /** set once submitted (by the user or automatically at the deadline) */
  finishedAt?: string;
  usedSec?: number;
  result?: { correct: number; total: number; perSection: Partial<Record<AptitudeSection, { correct: number; total: number }>> };
}

export interface InterviewPersistedState {
  marketFilter: MarketFilter;
  /** key = problem slug */
  dsa: Record<string, DsaProblemProgress>;
  /** key = `${source}:${itemId}`, e.g. 'dsa:two-sum' */
  srs: Record<string, SrsCardRecord>;
  /** key = story id */
  stories: Record<string, StarStory>;
  /** key = session id (cap 50, oldest dropped) */
  aiSessions: Record<string, MockSession>;
  /** key = grade id (cap 50, oldest dropped) */
  aiGrades: Record<string, GradeRecord>;
  /** key = system design prompt id; last 10 attempts, newest first */
  sdAttempts: Record<string, SdAttempt[]>;
  /** key = system design prompt id; work in progress (timer, checked steps, notes) */
  sdDrafts: Record<string, SdDraft>;
  /** key = run id; newest 30 kept */
  aptitudeRuns: Record<string, AptitudeRun>;
}
