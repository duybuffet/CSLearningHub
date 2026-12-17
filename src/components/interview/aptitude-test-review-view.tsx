import { useMemo } from 'react';
import { useInterviewT } from '@/lib/interview-ui-strings';
import { composeTest } from '@/lib/interview/aptitude/aptitude-test-composer';
import { explainQuestion } from '@/lib/interview/aptitude-rule-explanation';
import type { AptitudeRun } from '@/types/interview-store-types';
import { AptitudeQuestionView } from './aptitude-question-view';
import { AptitudeRunResultSummary } from './aptitude-run-result-summary';

// Finished test: score, accuracy per type, then every question with the right answer and the rule (EN/VI).
export function AptitudeTestReviewView({ run }: { run: AptitudeRun }) {
  const { t } = useInterviewT();
  const questions = useMemo(() => composeTest({ seed: run.seed, config: run.config }), [run.seed, run.config]);
  const timeUp = (run.usedSec ?? 0) >= run.limitSec;
  return (
    <div className="space-y-8">
      {timeUp && <p className="rounded-card border border-edge bg-bg-card p-3 font-sans text-[14px] text-text-secondary" role="status">{t('aptAutoSubmitted')}</p>}
      <section>
        <h2 className="mb-3 font-sans text-[16px] font-semibold text-text-primary">{t('aptResultHeading')}</h2>
        <AptitudeRunResultSummary run={run} />
      </section>
      <section>
        <h2 className="mb-3 font-sans text-[16px] font-semibold text-text-primary">{t('aptReviewHeading')}</h2>
        <ol className="space-y-6">
          {questions.map((q, i) => {
            const chosen = run.answers[i];
            const right = chosen === q.answerIndex;
            return (
              <li key={q.id} className="rounded-card border border-edge bg-bg-card p-4 font-sans">
                <p className="mb-3 flex flex-wrap items-center gap-2 text-[14px] font-semibold text-text-primary">
                  {t('aptQuestionOf', { i: i + 1, n: questions.length })}
                  <span className={`chip ${right ? 'text-success' : chosen === null ? 'text-text-muted' : 'text-danger'}`}>
                    {right ? t('aptCorrect') : chosen === null ? t('aptNotAnswered') : t('aptWrong')}
                  </span>
                </p>
                <AptitudeQuestionView q={q} selected={chosen} reveal />
                <p className="mt-3 text-[13px] text-text-muted">
                  {t('aptYourAnswer')}: {chosen === null ? t('aptNotAnswered') : chosen + 1} · {t('aptRightAnswer')}: {q.answerIndex + 1}
                </p>
                <p className="mt-2 text-[13px] font-semibold text-text-muted">{t('aptRuleHeading')}</p>
                <ul className="list-disc space-y-1 pl-5 text-[13.5px] text-text-secondary">{explainQuestion(q, t).map((l) => <li key={l}>{l}</li>)}</ul>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}
