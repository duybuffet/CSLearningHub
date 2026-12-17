import { useEffect, useRef, useState } from 'react';
import { useInterviewStore } from '@/store/interview/interview-store-with-persist';
import { useInterviewT } from '@/lib/interview-ui-strings';
import { AiClientError, gradeAnswer, type AiErrorKind } from '@/lib/interview/interview-ai-client';
import { AI_LIMITS, type AiReplyLang } from '@/types/interview-ai-contract-types';
import { AiErrorNotice } from './ai-error-notice';
import { GradeResultView } from './grade-result-view';

interface Props {
  /** behavioral question id (or later a Q&A item id): grades are filed under it */
  itemId: string;
  question: string;
  answer: string;
  rubricId: string;
  replyLang: AiReplyLang;
}

// "Grade with AI" for the answer typed above it, plus this item's saved grades (history survives reload).
export function AnswerGradePanel({ itemId, question, answer, rubricId, replyLang }: Props) {
  const { lang, t } = useInterviewT();
  const grades = useInterviewStore((s) => s.aiGrades);
  const history = Object.values(grades).filter((g) => g.itemId === itemId).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<AiErrorKind | 'empty' | null>(null);
  const abort = useRef<AbortController | null>(null);
  useEffect(() => () => abort.current?.abort(), []); // leaving the page cancels an in-flight grade

  const grade = async () => {
    if (!answer.trim()) return setError('empty');
    setError(null);
    setBusy(true);
    abort.current = new AbortController();
    try {
      const result = await gradeAnswer({ mode: 'grade', rubricId, replyLang, question: question.slice(0, AI_LIMITS.questionChars), answer: answer.slice(0, AI_LIMITS.answerChars) }, abort.current.signal);
      useInterviewStore.getState().saveGrade({ itemId, rubricId, question, answer, result });
    } catch (e) {
      setError(e instanceof AiClientError ? e.kind : 'network');
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="space-y-3 font-sans">
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" className="btn-primary px-4 py-2 text-[14px]" disabled={busy} onClick={grade}>{busy ? t('gradingTranscript') : t('gradeButton')}</button>
        <span className="text-[12.5px] text-text-muted">{t('gradeSentNote')}</span>
      </div>
      {error === 'empty' && <p role="alert" className="text-[14px] text-danger">{t('gradeNeedsAnswer')}</p>}
      {error && error !== 'empty' && <AiErrorNotice kind={error} />}
      {history.length > 0 && <h3 className="pt-1 text-[14px] font-semibold text-text-primary">{t('gradeHistory', { n: history.length })}</h3>}
      {history.map((g, i) => (
        <details key={g.id} open={i === 0} className="rounded-card border border-edge bg-bg-card p-3">
          <summary className="cursor-pointer text-[14px] text-text-primary">
            {new Date(g.createdAt).toLocaleString(lang)} · {t('gradeOverall', { n: g.result.overall })}
          </summary>
          <div className="mt-3 space-y-4">
            <GradeResultView result={g.result} rubricId={g.rubricId} />
            <button type="button" className="text-[13px] text-text-muted hover:text-danger" onClick={() => useInterviewStore.getState().deleteGrade(g.id)}>{t('deleteGrade')}</button>
          </div>
        </details>
      ))}
    </section>
  );
}
