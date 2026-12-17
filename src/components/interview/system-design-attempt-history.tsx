import { useInterviewStore } from '@/store/interview/interview-store-with-persist';
import { useInterviewT } from '@/lib/interview-ui-strings';
import { ProseMarkdownRenderer } from '@/components/topic/prose-markdown-renderer';

// Last 10 saved attempts for one prompt (newest first); notes are user text, rendered as untrusted markdown.
export function SystemDesignAttemptHistory({ promptId, totalSteps }: { promptId: string; totalSteps: number }) {
  const { lang, t } = useInterviewT();
  const attempts = useInterviewStore((s) => s.sdAttempts[promptId]) ?? [];
  if (attempts.length === 0) return <p className="font-sans text-[14px] text-text-muted">{t('sdNoAttempts')}</p>;
  return (
    <div className="space-y-2 font-sans">
      {attempts.map((a, i) => (
        <details key={`${a.startedAt}-${i}`} className="rounded-card border border-edge bg-bg-card p-3">
          <summary className="cursor-pointer text-[14px] text-text-primary">
            {t('sdAttemptLine', { when: new Date(a.startedAt).toLocaleString(lang), min: Math.max(1, Math.round(a.durationSec / 60)), steps: a.checkedSteps.length, total: totalSteps })}
          </summary>
          <div className="mt-3 space-y-3">
            {a.notesMd && <ProseMarkdownRenderer text={a.notesMd} className="text-[14px]" untrusted />}
            {a.summaryMd && (
              <div className="space-y-2">
                <ProseMarkdownRenderer text={a.summaryMd} className="text-[14px]" untrusted />
                <button type="button" className="btn px-3 py-1.5 text-[13px]" onClick={() => useInterviewStore.getState().updateSdDraft(promptId, { summaryMd: a.summaryMd })}>{t('sdUseSummary')}</button>
              </div>
            )}
            <button type="button" className="text-[13px] text-text-muted hover:text-danger" onClick={() => useInterviewStore.getState().deleteSdAttempt(promptId, i)}>{t('sdDeleteAttempt')}</button>
          </div>
        </details>
      ))}
    </div>
  );
}
