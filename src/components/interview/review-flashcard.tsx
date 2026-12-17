import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { useInterviewT } from '@/lib/interview-ui-strings';
import { previewIntervals, type Grade } from '@/lib/interview/fsrs-scheduler-adapter';
import type { ReviewCardView } from '@/lib/interview/review-card-source-registry';
import type { SrsCardRecord } from '@/types/interview-store-types';
import { ProseMarkdownRenderer } from '@/components/topic/prose-markdown-renderer';
import { ReviewRatingButtons } from './review-rating-buttons';

interface ReviewFlashcardProps {
  view: ReviewCardView;
  record: SrsCardRecord;
  /** label of the source, e.g. "DSA problem" */
  sourceLabel: string;
  onRate: (g: Grade) => void;
}

// Front (title + prompt) → "Show answer" → answer + links + rating buttons.
export function ReviewFlashcard({ view, record, sourceLabel, onRate }: ReviewFlashcardProps) {
  const [revealed, setRevealed] = useState(false);
  const { t } = useInterviewT();
  const intervals = useMemo(() => previewIntervals(record), [record]);

  return (
    <div className="rounded-card border border-edge bg-bg-card p-5 shadow-pop sm:p-7">
      <p className="font-sans text-[12px] font-semibold uppercase tracking-wide text-text-muted">{sourceLabel}</p>
      <h2 className="mt-2 font-serif text-[22px] font-bold leading-tight text-text-primary sm:text-[26px]">{view.title}</h2>
      {view.promptMd && <ProseMarkdownRenderer text={view.promptMd} className="mt-3 text-[14.5px] text-text-secondary" />}

      {revealed ? (
        <div className="mt-6 space-y-4 border-t border-border-subtle pt-5">
          <ProseMarkdownRenderer text={view.answerMd || t('noNotesYet')} className="text-[14.5px]" untrusted />
          <div className="flex flex-wrap gap-x-4 gap-y-2 font-sans text-[13.5px]">
            {view.externalUrl && (
              <a href={view.externalUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-accent underline underline-offset-[3px]">
                {t('openOnLeetcode')} <ExternalLink size={13} aria-hidden="true" />
              </a>
            )}
            {view.learnHrefs?.slice(0, 1).map((href) => (
              <Link key={href} to={href} className="text-accent underline underline-offset-[3px]">{t(view.learnLabelKey ?? 'learnLinks')}</Link>
            ))}
          </div>
          <ReviewRatingButtons intervals={intervals} onRate={onRate} />
        </div>
      ) : (
        <button type="button" onClick={() => setRevealed(true)} className="btn-primary mt-6 w-full px-4 py-3 font-sans text-[15px]">
          {t('reveal')}
        </button>
      )}
    </div>
  );
}
