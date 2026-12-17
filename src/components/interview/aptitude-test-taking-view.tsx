import { useEffect, useMemo, useState } from 'react';
import { useInterviewStore } from '@/store/interview/interview-store-with-persist';
import { useInterviewT } from '@/lib/interview-ui-strings';
import { composeTest } from '@/lib/interview/aptitude/aptitude-test-composer';
import { useCountdownTimerFromTimestamp } from '@/hooks/use-countdown-timer-from-timestamp';
import { clock } from '@/lib/interview/practice-timer-math';
import type { AptitudeRun } from '@/types/interview-store-types';
import { AptitudeQuestionView } from './aptitude-question-view';

// One question at a time with a countdown. The deadline is startedAt + limit (timestamps), so a reload keeps the time;
// at zero (or when reopened after the deadline) the run submits itself.
export function AptitudeTestTakingView({ run }: { run: AptitudeRun }) {
  const { t } = useInterviewT();
  const questions = useMemo(() => composeTest({ seed: run.seed, config: run.config }), [run.seed, run.config]);
  const draft = useMemo(() => ({ accumulatedMs: 0, runningSince: run.startedAt }), [run.startedAt]);
  const { remaining } = useCountdownTimerFromTimestamp(draft, run.limitSec * 1000);
  const [index, setIndex] = useState(() => Math.max(0, run.answers.findIndex((a) => a === null)));
  const [confirming, setConfirming] = useState(false);
  const { answerAptitude, toggleAptitudeFlag, finishAptitudeRun } = useInterviewStore.getState();
  const expired = remaining <= 0;

  useEffect(() => {
    if (expired) finishAptitudeRun(run.id);
  }, [expired, run.id, finishAptitudeRun]);

  const unanswered = run.answers.filter((a) => a === null).length;
  const flagged = run.flags.includes(index);
  const low = remaining < 60_000;

  return (
    <div className="space-y-5 font-sans">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p role="timer" aria-live="off" className={`text-[30px] font-semibold tabular-nums leading-none ${low ? 'text-danger' : 'text-text-primary'}`}>
          {clock(Math.max(0, remaining))}<span className="ml-2 text-[13px] font-normal text-text-muted">{t('aptTimeLeft')}</span>
        </p>
        <p className="text-[14px] text-text-secondary">{t('aptQuestionOf', { i: index + 1, n: questions.length })}</p>
      </div>

      <AptitudeQuestionView key={questions[index].id} q={questions[index]} selected={run.answers[index]} onSelect={(c) => answerAptitude(run.id, index, c)} />

      <div className="flex flex-wrap gap-2">
        <button type="button" className="btn px-3 py-1.5 text-[13.5px]" disabled={index === 0} onClick={() => setIndex(index - 1)}>{t('aptPrev')}</button>
        <button type="button" className="btn px-3 py-1.5 text-[13.5px]" disabled={index === questions.length - 1} onClick={() => setIndex(index + 1)}>{t('aptNextQuestion')}</button>
        <button type="button" className="btn px-3 py-1.5 text-[13.5px]" disabled={run.answers[index] === null} onClick={() => answerAptitude(run.id, index, null)}>{t('aptClearAnswer')}</button>
        <button type="button" className="btn px-3 py-1.5 text-[13.5px]" aria-pressed={flagged} onClick={() => toggleAptitudeFlag(run.id, index)}>{t(flagged ? 'aptUnflag' : 'aptFlag')}</button>
      </div>

      <section>
        <h2 className="mb-2 text-[13px] font-semibold text-text-muted">{t('aptNavigator')}</h2>
        <ol className="flex flex-wrap gap-1.5">
          {questions.map((q, i) => (
            <li key={q.id}>
              <button type="button" onClick={() => setIndex(i)} aria-label={t('aptQuestionOf', { i: i + 1, n: questions.length })} aria-current={i === index}
                className={`relative h-9 w-9 rounded-btn border text-[13px] tabular-nums ${i === index ? 'border-accent ring-2 ring-accent' : 'border-edge'} ${run.answers[i] !== null ? 'bg-active' : 'bg-bg-card'}`}>
                {i + 1}
                {run.flags.includes(i) && <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-accent-orange" title={t('aptFlagged')} />}
              </button>
            </li>
          ))}
        </ol>
      </section>

      <div className="flex flex-wrap items-center gap-3">
        {confirming ? (
          <>
            <span className="text-[14px] text-text-secondary">{t('aptSubmitConfirm', { n: unanswered })}</span>
            <button type="button" className="btn-primary px-4 py-2 text-[14px]" onClick={() => finishAptitudeRun(run.id)}>{t('aptSubmit')}</button>
            <button type="button" className="text-[13px] text-text-muted hover:text-text-primary" onClick={() => setConfirming(false)}>{t('aptPrev')}</button>
          </>
        ) : (
          <button type="button" className="btn-primary px-4 py-2 text-[14px]" onClick={() => (unanswered > 0 ? setConfirming(true) : finishAptitudeRun(run.id))}>{t('aptSubmit')}</button>
        )}
      </div>
      <p className="text-[12.5px] text-text-muted">{t('aptTimerNote')}</p>
    </div>
  );
}
