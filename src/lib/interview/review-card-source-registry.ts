import type { InterviewStringKey } from '@/lib/interview-ui-strings';

// Each content area that can feed the Today queue registers a source here (see review-card-sources-index.ts).
export type ReviewSourceKind = 'dsa' | 'qa' | 'fc' | 'bq';

export interface ReviewCardView {
  title: string;
  promptMd?: string;
  answerMd?: string;
  externalUrl?: string;
  learnHrefs?: string[];
  /** label of the first Learn link (default: "Learn this pattern") */
  learnLabelKey?: InterviewStringKey;
}

export interface ReviewCardSource {
  kind: ReviewSourceKind;
  labelKey: InterviewStringKey;
  /** Resolve item ids (the part after "kind:") to what the card shows; unknown ids are omitted. */
  load(ids: string[]): Promise<Record<string, ReviewCardView>>;
}

const sources = new Map<ReviewSourceKind, ReviewCardSource>();

export function registerReviewSource(s: ReviewCardSource): void {
  sources.set(s.kind, s);
}

export function getReviewSource(k: ReviewSourceKind): ReviewCardSource | undefined {
  return sources.get(k);
}
