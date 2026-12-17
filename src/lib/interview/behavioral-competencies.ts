// Fixed competency taxonomy for behavioral questions and STAR stories.
// Pure module (no React): imported by the store migration, the node tests and the UI.
export const COMPETENCIES = [
  'ownership',
  'conflict',
  'failure',
  'leadership',
  'collaboration',
  'ambiguity',
  'prioritization',
  'customer-focus',
  'learning',
  'communication',
  'pressure-deadline',
  'ethics',
  'mentoring',
  'disagreement-with-manager',
] as const;

export type Competency = (typeof COMPETENCIES)[number];

const SET: ReadonlySet<string> = new Set(COMPETENCIES);
export const isCompetency = (v: unknown): v is Competency => typeof v === 'string' && SET.has(v);
