// Shared schema for everything under src/interview-content/ (validated by scripts/validate-interview-content.mjs).
export type Market = 'vn' | 'global' | 'both';
export type ContentLang = 'vi' | 'en';

export interface InterviewItemBase {
  id: string;
  market: Market;
  lang: ContentLang;
  /** id in the Sources registry */
  sourceId: string;
  tags?: string[];
}

export type InterviewLicense = 'MIT' | 'Apache-2.0' | 'CC-BY-4.0' | 'CC-BY-NC-4.0' | 'original';

export interface InterviewSource {
  id: string;
  name: string;
  url: string;
  license: InterviewLicense;
  /** LICENSE file at the pinned commit (MIT requires the permission notice to travel with the copy) */
  licenseUrl?: string;
  /** upstream commit SHA the data was imported from (not needed for `original`) */
  commit?: string;
  importedAt?: string;
  usedFor: string;
  attribution: string;
}

export type DsaDifficulty = 'Easy' | 'Medium' | 'Hard';
export type DsaListId = 'neetcode150' | 'blind75';

export interface DsaProblem extends InterviewItemBase {
  slug: string;
  title: string;
  /** DsaPattern.slug */
  pattern: string;
  difficulty: DsaDifficulty;
  url: string;
  lists: DsaListId[];
}

export interface DsaPattern {
  slug: string;
  title: string;
  /** exact `pattern` string in the upstream NeetCode data (importer maps through this) */
  neetcodeName: string;
  order: number;
  /** in-app Learn chapter links: /phase/<phaseId>/<slug> */
  learnHrefs: string[];
  summary?: string;
}

// ---- Behavioral questions, screening & offer guides (Phase 2) ----
export type { Competency } from '../lib/interview/behavioral-competencies';
import type { Competency } from '../lib/interview/behavioral-competencies';

export type BehavioralKind = 'behavioral' | 'situational' | 'eq' | 'hr';

export interface BehavioralQuestion extends InterviewItemBase {
  text: string;
  kind: BehavioralKind;
  competencies: Competency[];
  /** what the interviewer checks (markdown) */
  assessesMd?: string;
  /** STAR skeleton, example phrasing, common mistakes (markdown) */
  strongAnswerMd?: string;
  /** in-app Learn chapter links: /phase/<phaseId>/<slug> */
  learnHrefs?: string[];
  /** used by the Phase 3 grader */
  rubricId?: string;
}

export type GuideGroup = 'recruiter-screen' | 'self-intro' | 'motivation' | 'salary-offer' | 'remote';

export interface InterviewGuide extends InterviewItemBase {
  slug: string;
  title: string;
  group: GuideGroup;
  summary: string;
  bodyMd: string;
  /** ISO date the facts were last checked (laws, rates, tools) */
  asOf: string;
  /** what to re-check, and how often (required for Vietnam salary-offer guides) */
  verifyNote?: string;
  /** copy-paste blocks (self-intro scripts) */
  templates?: { label: string; textMd: string }[];
  learnHrefs?: string[];
}

// ---- AI grading rubrics (Phase 3). Used server-side by the grader and client-side for criterion labels. ----
export type RubricInterviewType = 'system-design' | 'behavioral' | 'technical' | 'hr-screen';

export interface GradingRubric extends InterviewItemBase {
  interviewType: RubricInterviewType;
  title: string;
  criteria: { id: string; label: { en: string; vi: string }; description: string; weight: number }[];
}

// ---- Technical Q&A, system design practice, flashcards (Phase 4) ----
export type TechTopic = 'javascript' | 'css' | 'html' | 'frontend' | 'nodejs' | 'ruby' | 'rails' | 'database' | 'caching' | 'messaging'
  | 'os' | 'networking' | 'security' | 'testing' | 'dsa-cheatsheet';

export interface TechQuestion extends InterviewItemBase {
  topic: TechTopic;
  question: string;
  answerMd: string;
  /** what a senior adds on top of the short answer (markdown) */
  seniorAddsMd?: string;
  level?: 'junior' | 'mid' | 'senior';
  /** in-app Learn chapter links: /phase/<phaseId>/<slug> */
  learnHrefs?: string[];
  /** DsaPattern.slug (dsa-cheatsheet cards) */
  dsaPattern?: string;
}

export interface TechBank {
  slug: TechTopic;
  title: { en: string; vi: string };
  order: number;
}

export interface SystemDesignPrompt extends InterviewItemBase {
  title: string;
  briefMd: string;
  difficulty: 'core' | 'advanced';
  functionalHints: string[];
  nonFunctionalHints: string[];
  deepDiveHints: string[];
  learnHrefs: string[];
}

export interface FrameworkStep {
  id: string;
  label: { en: string; vi: string };
  minutes: number;
  promptsMd: { en: string; vi: string };
}

export type FlashcardDeck = 'sdp-system-design' | 'sdp-exercises' | 'sdp-oo-design';

export interface Flashcard extends InterviewItemBase {
  deck: FlashcardDeck;
  front: string;
  back: string;
}

// ---- IQ / aptitude practice (Phase 5). Items are generated from a seed: figures and numbers only, no language. ----
export type AptitudeSection = 'matrix' | 'figure-series' | 'odd-one-out' | 'number-series' | 'number-matrix';
export type ShapeKind = 'circle' | 'square' | 'triangle' | 'diamond' | 'star';
export type ShapeFill = 'none' | 'striped' | 'solid';

/** One group of identical shapes (count 1-4, laid out by the renderer). Only triangles carry a rotation. */
export interface FigureShape {
  kind: ShapeKind;
  count: number;
  rotation: number;
  fill: ShapeFill;
  size: number;
}
export interface FigureCell {
  shapes: FigureShape[];
}

export type ChoiceContent = { type: 'figure'; cell: FigureCell } | { type: 'number'; value: number };

export interface GeneratedQuestion {
  id: string;
  section: AptitudeSection;
  difficulty: 1 | 2 | 3;
  stem:
    | { type: 'prompt-only' }
    | { type: 'figure-grid'; cells: (FigureCell | null)[]; cols: number }
    | { type: 'number-list'; values: (number | null)[] }
    | { type: 'number-grid'; values: (number | null)[]; cols: number };
  choices: ChoiceContent[];
  answerIndex: number;
  /** explanation template id + params; the text comes from UI strings (EN/VI) so items stay language-free */
  ruleKey: string;
  ruleParams: Record<string, number | string>;
}

/** What a test is made of. Stored with each run so the run can be rebuilt from its seed. */
export interface AptitudeConfig {
  sections: AptitudeSection[];
  count: number;
  difficulty: 1 | 2 | 3;
}

export interface AptitudePreset extends InterviewItemBase, AptitudeConfig {
  label: { en: string; vi: string };
  minutes: number;
}
