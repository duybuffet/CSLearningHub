import { Link, useParams } from 'react-router-dom';
import { useInterviewStore } from '@/store/interview/interview-store-with-persist';
import { useInterviewT } from '@/lib/interview-ui-strings';
import { useInterviewContent } from '@/hooks/use-interview-content';
import { loadFrameworkSteps, loadSdPrompts } from '@/lib/interview/interview-content-loader';
import { useCountdownTimerFromTimestamp } from '@/hooks/use-countdown-timer-from-timestamp';
import { SESSION_MS } from '@/lib/interview/practice-timer-math';
import { MAX_SD_NOTES } from '@/store/interview/system-design-practice-state-validation';
import { InterviewPageHeader } from '@/components/interview/interview-page-header';
import { InterviewContentStatus } from '@/components/interview/interview-content-status';
import { LearnChapterLinks } from '@/components/interview/learn-chapter-links';
import { PracticeCountdownTimer } from '@/components/interview/practice-countdown-timer';
import { SystemDesignFrameworkChecklist } from '@/components/interview/system-design-framework-checklist';
import { SystemDesignAttemptHistory } from '@/components/interview/system-design-attempt-history';
import { AnswerGradePanel } from '@/components/interview/answer-grade-panel';
import { ProseMarkdownRenderer } from '@/components/topic/prose-markdown-renderer';
import type { FrameworkStep, SystemDesignPrompt } from '@/types/interview-content-types';

const load = () => Promise.all([loadSdPrompts(), loadFrameworkSteps()]);
const area = 'w-full rounded-btn border border-edge bg-bg-primary p-2 text-[14.5px] text-text-primary placeholder:text-text-muted';

function HintList({ title, items }: { title: string; items: string[] }) {
  return (
    <section>
      <h3 className="mb-1 text-[14px] font-semibold text-text-primary">{title}</h3>
      <ul className="list-disc space-y-1 pl-5 text-[14px] text-text-secondary">{items.map((h) => <li key={h}>{h}</li>)}</ul>
    </section>
  );
}

function Practice({ p, steps }: { p: SystemDesignPrompt; steps: FrameworkStep[] }) {
  const { t } = useInterviewT();
  const draft = useInterviewStore((s) => s.sdDrafts[p.id]);
  const timer = useCountdownTimerFromTimestamp(draft, SESSION_MS);
  const { updateSdDraft, saveSdAttempt } = useInterviewStore.getState();
  const canSave = !!draft && (timer.elapsed > 0 || draft.checkedSteps.length > 0 || draft.notesMd.trim().length > 0);
  const mock = new URLSearchParams({ type: 'system-design', market: p.market === 'global' ? 'global' : 'vn', lang: 'en', topic: p.title });

  return (
    <div className="space-y-8">
      <section>
        <h2 className="mb-2 font-sans text-[15px] font-semibold text-text-primary">{t('sdBrief')}</h2>
        <ProseMarkdownRenderer text={p.briefMd} className="text-[15px]" untrusted />
      </section>
      <details className="font-sans">
        <summary className="cursor-pointer text-[15px] font-semibold text-text-primary">{t('sdHints')}</summary>
        <p className="mt-2 text-[12.5px] text-text-muted">{t('sdHintsNote')}</p>
        <div className="mt-3 space-y-4">
          <HintList title={t('sdFunctional')} items={p.functionalHints} />
          <HintList title={t('sdNonFunctional')} items={p.nonFunctionalHints} />
          <HintList title={t('sdDeepDive')} items={p.deepDiveHints} />
        </div>
      </details>
      <section className="space-y-3 font-sans">
        <PracticeCountdownTimer promptId={p.id} timer={timer} />
        <p className="text-[12.5px] text-text-muted">{t('sdTimerNote')}</p>
        <h2 className="pt-2 text-[15px] font-semibold text-text-primary">{t('sdChecklist')}</h2>
        <SystemDesignFrameworkChecklist promptId={p.id} steps={steps} elapsedMs={timer.elapsed} />
      </section>
      <section className="font-sans">
        <label className="block text-[15px] font-semibold text-text-primary">
          {t('sdNotesLabel')}
          <textarea value={draft?.notesMd ?? ''} rows={10} maxLength={MAX_SD_NOTES} placeholder={t('sdNotesPlaceholder')} className={`${area} mt-2 font-mono text-[13.5px] font-normal`}
            onChange={(e) => updateSdDraft(p.id, { notesMd: e.target.value })} />
        </label>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <button type="button" className="btn-primary px-4 py-2 text-[14px]" disabled={!canSave} onClick={() => saveSdAttempt(p.id)}>{t('sdSaveAttempt')}</button>
          <span className="text-[12.5px] text-text-muted">{t('sdSavedNote')}</span>
        </div>
      </section>
      <section>
        <h2 className="mb-2 font-sans text-[15px] font-semibold text-text-primary">{t('sdAttempts')}</h2>
        <SystemDesignAttemptHistory promptId={p.id} totalSteps={steps.length} />
      </section>
      <section className="space-y-3 font-sans">
        <h2 className="text-[15px] font-semibold text-text-primary">{t('sdGradeTitle')}</h2>
        <label className="block text-[13px] text-text-muted">
          {t('sdSummaryLabel')}
          <textarea value={draft?.summaryMd ?? ''} rows={6} maxLength={6_000} placeholder={t('sdSummaryPlaceholder')} className={`${area} mt-1`}
            onChange={(e) => updateSdDraft(p.id, { summaryMd: e.target.value })} />
        </label>
        <AnswerGradePanel itemId={`sd:${p.id}`} question={`${p.title}\n\n${p.briefMd}`} answer={draft?.summaryMd ?? ''} rubricId="system-design" replyLang="en" />
        <p><Link to={`/interview/mock?${mock}`} className="text-[14px] text-accent underline underline-offset-[3px]">{t('sdMockThis')}</Link></p>
      </section>
      <LearnChapterLinks hrefs={p.learnHrefs} />
    </div>
  );
}

export function SystemDesignPracticePage() {
  const { promptId } = useParams<{ promptId: string }>();
  const { t } = useInterviewT();
  const content = useInterviewContent(load);
  const back = { to: '/interview/system-design', label: t('backToSd') };
  return (
    <div className="mx-auto max-w-3xl pb-16">
      <InterviewContentStatus state={content}>
        {([prompts, steps]) => {
          const p = prompts.find((x) => x.id === promptId);
          return p ? (
            <>
              <InterviewPageHeader title={p.title} back={back} />
              <Practice key={p.id} p={p} steps={steps} />
            </>
          ) : <InterviewPageHeader title={t('sdNotFound')} back={back} />;
        }}
      </InterviewContentStatus>
    </div>
  );
}
