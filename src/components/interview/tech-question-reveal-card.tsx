import { useState } from 'react';
import { useInterviewStore } from '@/store/interview/interview-store-with-persist';
import { useInterviewT, type InterviewStringKey } from '@/lib/interview-ui-strings';
import { newReviewRecord, previewIntervals, type Grade } from '@/lib/interview/fsrs-scheduler-adapter';
import { ProseMarkdownRenderer } from '@/components/topic/prose-markdown-renderer';
import { LearnChapterLinks } from './learn-chapter-links';
import { ReviewRatingButtons } from './review-rating-buttons';
import { AnswerGradePanel } from './answer-grade-panel';
import type { TechQuestion } from '@/types/interview-content-types';

const LEVEL: Record<NonNullable<TechQuestion['level']>, InterviewStringKey> = { junior: 'levelJunior', mid: 'levelMid', senior: 'levelSenior' };

function PracticeAndGrade({ q }: { q: TechQuestion }) {
  const { t } = useInterviewT();
  const [draft, setDraft] = useState(''); // session only, like the behavioral practice box
  return (
    <details className="font-sans">
      <summary className="cursor-pointer text-[14px] font-semibold text-text-primary">{t('gradeMyTechAnswer')}</summary>
      <div className="mt-3 space-y-3">
        <textarea value={draft} onChange={(e) => setDraft(e.target.value)} rows={5} maxLength={10_000} placeholder={t('practicePlaceholder')}
          className="w-full rounded-btn border border-edge bg-bg-primary p-2 text-[14.5px] text-text-primary placeholder:text-text-muted" />
        <p className="text-[12.5px] text-text-muted">{t('practiceNote')}</p>
        <AnswerGradePanel itemId={`qa:${q.id}`} question={q.question} answer={draft} rubricId="technical-qa" replyLang={q.lang} />
      </div>
    </details>
  );
}

// One question of a bank: tap to open, say your answer, "Show answer", then rate (Again/Hard/Good/Easy).
// The first rating enrolls the card in the FSRS queue (`qa:<id>`); later ratings reschedule it.
export function TechQuestionRevealCard({ q, open, onToggle }: { q: TechQuestion; open: boolean; onToggle: () => void }) {
  const { lang, t } = useInterviewT();
  const record = useInterviewStore((s) => s.srs[`qa:${q.id}`]);
  const [revealed, setRevealed] = useState(false);
  const rate = (g: Grade) => {
    const st = useInterviewStore.getState();
    st.enrollCard(`qa:${q.id}`);
    st.rateCard(`qa:${q.id}`, g);
  };
  return (
    <li className="border-b border-border-subtle py-3">
      <button type="button" aria-expanded={open} onClick={onToggle} className="block w-full text-left font-sans">
        <span className="block text-[15px] leading-snug text-text-primary"><ProseMarkdownRenderer text={q.question} inline untrusted /></span>
        <span className="mt-2 flex flex-wrap items-center gap-1.5">
          <span className="chip border border-border-subtle uppercase">{q.lang}</span>
          {q.level && <span className="chip bg-chip-orange">{t(LEVEL[q.level])}</span>}
          {record && <span className="text-[12px] text-success">{t('inReviewQueue', { when: new Date(record.due).toLocaleDateString(lang) })}</span>}
        </span>
      </button>
      {open && (
        <div className="mt-4 space-y-5">
          {!revealed ? (
            <>
              <p className="font-sans text-[13.5px] text-text-muted">{t('tryFirst')}</p>
              <button type="button" className="btn-primary px-4 py-2 font-sans text-[14px]" onClick={() => setRevealed(true)}>{t('reveal')}</button>
            </>
          ) : (
            <>
              <ProseMarkdownRenderer text={q.answerMd} className="text-[14.5px]" untrusted />
              {q.seniorAddsMd && (
                <section>
                  <h3 className="mb-1.5 font-sans text-[14px] font-semibold text-text-primary">{t('seniorAdds')}</h3>
                  <ProseMarkdownRenderer text={q.seniorAddsMd} className="text-[14.5px]" untrusted />
                </section>
              )}
              <LearnChapterLinks hrefs={q.learnHrefs} />
              <div className="space-y-2">
                <p className="font-sans text-[13px] text-text-muted">{t('rateRecall')}</p>
                <ReviewRatingButtons intervals={previewIntervals(record ?? newReviewRecord())} onRate={rate} />
                {record && <p className="font-sans text-[13px] text-text-muted">{t('ratedNext', { when: new Date(record.due).toLocaleDateString(lang) })}</p>}
              </div>
            </>
          )}
          <PracticeAndGrade q={q} />
        </div>
      )}
    </li>
  );
}
