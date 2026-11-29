// ── Content schema (PRD §6.5) ────────────────────────────────
// Shared contract consumed by content loader, topic page, quiz, home cards.

export type SectionType =
  | 'intro'
  | 'analogy'
  | 'explanation'
  | 'diagram'
  | 'code_example'
  | 'code_concept'
  | 'callout'
  | 'key_takeaways'
  | 'walkthrough';

export type CalloutVariant = 'tip' | 'warning' | 'info';

export interface ContentSection {
  type: SectionType;
  /** heading for analogy/explanation blocks */
  title?: string;
  /** prose body (markdown-lite: paragraphs separated by \n\n) */
  content?: string;
  /** code_example / code_concept */
  language?: string;
  code?: string;
  /** tab label for code blocks, e.g. "Runtime" | "Concept" */
  label?: string;
  /** explanation shown beneath a code block */
  explanation?: string;
  /** callout styling */
  variant?: CalloutVariant;
  /** key_takeaways bullet list */
  items?: string[];
  /** diagram: Mermaid source (flowchart, sequenceDiagram, classDiagram, stateDiagram, etc.) */
  mermaid?: string;
  /** diagram caption shown beneath the rendered figure */
  caption?: string;
  /** walkthrough: every box that appears in any step, at a fixed position */
  nodes?: WalkthroughNode[];
  /** walkthrough: one full scene per step, read with Prev / Next */
  steps?: WalkthroughStep[];
}

// ── Walkthrough figure: a small system diagram you step through ──
export type WalkthroughNodeKind = 'box' | 'db';
export type WalkthroughNodeState = 'hot' | 'down' | 'dim';

export interface WalkthroughNode {
  id: string;
  label: string;
  /** small second line, e.g. "10.0.0.2" */
  sub?: string;
  kind?: WalkthroughNodeKind;
  /** centre, in the 400×240 figure grid */
  x: number;
  y: number;
}

export interface WalkthroughEdge {
  from: string;
  to: string;
  label?: string;
  /** moving dots: forward = from→to, back = to→from */
  flow?: 'forward' | 'back' | 'both';
  dashed?: boolean;
}

export interface WalkthroughStep {
  title: string;
  /** prose shown under the figure for this step */
  content: string;
  /** node ids drawn in this step (others fade out) */
  show: string[];
  edges?: WalkthroughEdge[];
  state?: Record<string, WalkthroughNodeState>;
  /** short note above a node, e.g. "CPU 95%" */
  tags?: Record<string, string>;
}

export type QuizQuestionType = 'mcq';

export interface QuizQuestion {
  id: string;
  question: string;
  type: QuizQuestionType;
  options: string[];
  /** index into options */
  correct: number;
  explanation: string;
}

export type VisualizerType = 'embed' | 'custom' | 'none';

export interface VisualizerConfig {
  type: VisualizerType;
  /** embed: VisuAlgo (or other) iframe url */
  url?: string;
  /** custom: key into the visualizer registry */
  component?: string;
  caption?: string;
}

export interface TopicContent {
  id: string; // e.g. "phase1_week1_binary-and-bits"
  title: string;
  phase: number;
  week: number;
  icon: string; // key into topic-card-icon SVG map
  tagline: string;
  readTime: string; // e.g. "15 min"
  sections: ContentSection[];
  visualizer: VisualizerConfig;
  quiz: QuizQuestion[];
}

// ── Curriculum tree (PRD §7.4) ────────────────────────────────
export interface CurriculumTopic {
  slug: string;
  title: string;
  /** path relative to src/content, e.g. "phase1/week1-...json"; omitted if not yet generated */
  file?: string;
  /** outside lessons on the same idea, listed at the end of the chapter */
  references?: PhaseReference[];
}

export interface CurriculumWeek {
  id: string;
  title: string;
  topics: CurriculumTopic[];
}

/** External course/book/lesson to go deeper; listed at the end of a part (contents) or a chapter */
export interface PhaseReference {
  title: string;
  url: string;
  /** one short line, English only: what to watch and why */
  note?: string;
}

export interface CurriculumPhase {
  id: string; // "phase1"
  title: string;
  icon: string;
  weeks: CurriculumWeek[];
  references?: PhaseReference[];
}

export interface Curriculum {
  phases: CurriculumPhase[];
}

// ── Progress (PRD §6.1) ───────────────────────────────────────
export interface TopicProgress {
  read: boolean;
  readAt?: string; // ISO date
  quizScore?: number; // best 0-100
  quizAttempts: number;
  lastVisited?: string; // ISO date
}

// ── Translation overlays (src/content/<lang>/…) ───────────────
// Only reader-facing text; code, diagrams and quiz answers come from English.
export type Lang = 'en' | 'vi';

export interface OverlaySection {
  type: SectionType;
  title?: string;
  content?: string;
  explanation?: string;
  caption?: string;
  label?: string;
  items?: string[];
  /** walkthrough step text, same order as the English steps */
  steps?: { title: string; content: string }[];
}

export interface TopicOverlay {
  sourceHash: string;
  title: string;
  tagline: string;
  sections: OverlaySection[];
  quiz: { id: string; question: string; options: string[]; explanation: string }[];
  visualizerCaption?: string;
}

export interface CurriculumTitleOverlay {
  phases: Record<string, { title: string }>;
  /** keyed by curriculum `file` path */
  topics: Record<string, string>;
}
