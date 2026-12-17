import { useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { useInterviewStore } from '@/store/interview/interview-store-with-persist';
import { useInterviewT } from '@/lib/interview-ui-strings';
import { useInterviewContent } from '@/hooks/use-interview-content';
import { loadBehavioralQuestions } from '@/lib/interview/interview-content-loader';
import { getCurriculum } from '@/lib/content-loader';
import { InterviewPageHeader } from '@/components/interview/interview-page-header';
import { InterviewContentStatus } from '@/components/interview/interview-content-status';
import { CompetencyChipList } from '@/components/interview/competency-chip-list';
import { LinkedStoriesPanel } from '@/components/interview/linked-stories-panel';
import { KIND_LABEL } from '@/components/interview/behavioral-question-card';
import { AnswerGradePanel } from '@/components/interview/answer-grade-panel';
import { ProseMarkdownRenderer } from '@/components/topic/prose-markdown-renderer';
import type { BehavioralQuestion } from '@/types/interview-content-types';

function chapterTitle(href: string): string {
  const [, , phaseId, slug] = href.split('/');
  return getCurriculum().phases.find((p) => p.id === phaseId)?.weeks.flatMap((w) => w.topics).find((tp) => tp.slug === slug)?.title ?? slug;
}

function PracticeBox({ q }: { q: BehavioralQuestion }) {
  const { t } = useInterviewT();
  const [draft, setDraft] = useState(''); // session only, on purpose
  const words = draft.split(/\s+/).filter(Boolean).length;
  return (
    <section className="font-sans">
      <h2 className="mb-2 text-[15px] font-semibold text-text-primary">{t('practiceAnswer')}</h2>
      <textarea value={draft} onChange={(e) => setDraft(e.target.value)} rows={6} maxLength={10_000} placeholder={t('practicePlaceholder')}
        className="w-full rounded-btn border border-edge bg-bg-primary p-2 text-[14.5px] text-text-primary placeholder:text-text-muted" />
      <p className="mt-1 text-[12.5px] text-text-muted">{t('wordCount', { n: words })} · {t('practiceNote')}</p>
      <h3 className="mb-2 mt-5 text-[14.5px] font-semibold text-text-primary">{t('gradeMyAnswer')}</h3>
      <AnswerGradePanel itemId={q.id} question={q.text} answer={draft} rubricId={q.rubricId ?? 'behavioral-star'} replyLang={q.lang} />
    </section>
  );
}

function ReviewToggle({ id }: { id: string }) {
  const { lang, t } = useInterviewT();
  const card = useInterviewStore((s) => s.srs[`bq:${id}`]);
  const { enrollCard, removeCard } = useInterviewStore.getState();
  return card ? (
    <p className="flex flex-wrap items-center gap-x-4 gap-y-1 font-sans text-[13px] text-text-muted">
      {t('inReviewQueue', { when: new Date(card.due).toLocaleDateString(lang) })}
      <button type="button" className="hover:text-danger" onClick={() => removeCard(`bq:${id}`)}>{t('removeFromReview')}</button>
    </p>
  ) : (
    <button type="button" className="btn px-3 py-1.5 font-sans text-[14px]" onClick={() => enrollCard(`bq:${id}`)}>{t('addToReview')}</button>
  );
}

function Detail({ q }: { q: BehavioralQuestion }) {
  const { t } = useInterviewT();
  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-center gap-1.5 font-sans">
        <span className="chip bg-chip-orange">{t(KIND_LABEL[q.kind])}</span>
        <span className="chip border border-border-subtle uppercase">{q.lang}</span>
        <CompetencyChipList value={q.competencies} />
      </div>
      {q.assessesMd && (
        <section>
          <h2 className="mb-2 font-sans text-[15px] font-semibold text-text-primary">{t('whatTheyAssess')}</h2>
          <ProseMarkdownRenderer text={q.assessesMd} className="text-[14.5px]" />
        </section>
      )}
      {q.strongAnswerMd && (
        <details className="group">
          <summary className="cursor-pointer font-sans text-[15px] font-semibold text-text-primary">{t('strongAnswer')}</summary>
          <ProseMarkdownRenderer text={q.strongAnswerMd} className="mt-3 text-[14.5px]" />
        </details>
      )}
      <LinkedStoriesPanel question={q} />
      <PracticeBox q={q} />
      <p className="font-sans text-[14px]">
        <Link to={`/interview/mock?${new URLSearchParams({ type: 'behavioral', market: q.market === 'vn' ? 'vn' : 'global', lang: q.lang, topic: q.text.slice(0, 300) })}`} className="text-accent underline underline-offset-[3px]">{t('mockThisQuestion')}</Link>
      </p>
      <ReviewToggle id={q.id} />
      {q.learnHrefs && q.learnHrefs.length > 0 && (
        <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1 font-sans text-[13.5px]">
          <span className="text-text-muted">{t('learnMore')}</span>
          {q.learnHrefs.map((h) => <Link key={h} to={h} className="text-accent underline underline-offset-[3px]">{chapterTitle(h)}</Link>)}
        </p>
      )}
    </div>
  );
}

export function BehavioralQuestionDetailPage() {
  const { questionId } = useParams<{ questionId: string }>();
  const { search } = useLocation();
  const { t } = useInterviewT();
  const content = useInterviewContent(loadBehavioralQuestions);
  const back = { to: `/interview/behavioral${search}`, label: t('backToBq') };
  return (
    <div className="mx-auto max-w-3xl pb-16">
      <InterviewContentStatus state={content}>
        {(all) => {
          const q = all.find((x) => x.id === questionId);
          return q ? (
            <>
              <InterviewPageHeader title={q.text} back={back} />
              <Detail q={q} />
            </>
          ) : <InterviewPageHeader title={t('questionNotFound')} back={back} />;
        }}
      </InterviewContentStatus>
    </div>
  );
}
