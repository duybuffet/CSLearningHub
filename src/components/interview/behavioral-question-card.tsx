import { Link } from 'react-router-dom';
import { useInterviewT, type InterviewStringKey } from '@/lib/interview-ui-strings';
import type { BehavioralKind, BehavioralQuestion } from '@/types/interview-content-types';
import { CompetencyChipList } from './competency-chip-list';

export const KIND_LABEL: Record<BehavioralKind, InterviewStringKey> = {
  behavioral: 'kindBehavioral', situational: 'kindSituational', eq: 'kindEq', hr: 'kindHr',
};

// One row of the question bank: question text, type + language chips, competencies, linked-story count.
export function BehavioralQuestionCard({ question, linked, search }: { question: BehavioralQuestion; linked: number; search: string }) {
  const { t } = useInterviewT();
  return (
    <li className="border-b border-border-subtle py-3">
      <Link to={`/interview/behavioral/${question.id}${search}`} className="group block font-sans">
        <p className="text-[15px] leading-snug text-text-primary group-hover:text-accent">{question.text}</p>
        <span className="mt-2 flex flex-wrap items-center gap-1.5">
          <span className="chip bg-chip-orange">{t(KIND_LABEL[question.kind])}</span>
          <span className="chip border border-border-subtle uppercase">{question.lang}</span>
          <CompetencyChipList value={question.competencies} />
          {linked > 0 && <span className="text-[12px] text-success">{t('storiesLinked', { n: linked })}</span>}
        </span>
      </Link>
    </li>
  );
}
