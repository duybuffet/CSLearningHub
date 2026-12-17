import { useInterviewStore } from '@/store/interview/interview-store-with-persist';
import { useInterviewT } from '@/lib/interview-ui-strings';
import { ProseMarkdownRenderer } from '@/components/topic/prose-markdown-renderer';
import type { FrameworkStep } from '@/types/interview-content-types';

interface Props {
  promptId: string;
  steps: FrameworkStep[];
  /** elapsed session time, used to mark the step the clock is in */
  elapsedMs: number;
}

// The 45-minute framework as a checklist: tick steps off (saved on change), each shows its minute budget and window.
export function SystemDesignFrameworkChecklist({ promptId, steps, elapsedMs }: Props) {
  const { lang, t } = useInterviewT();
  const checked = useInterviewStore((s) => s.sdDrafts[promptId]?.checkedSteps ?? []);
  let from = 0;
  const elapsedMin = elapsedMs / 60_000;
  return (
    <ol className="space-y-2 font-sans">
      {steps.map((step) => {
        const start = from;
        from += step.minutes;
        const isNow = elapsedMs > 0 && elapsedMin >= start && elapsedMin < from;
        const done = checked.includes(step.id);
        return (
          <li key={step.id} className={`rounded-card border p-3 ${isNow ? 'border-accent bg-bg-card' : 'border-border-subtle'}`}>
            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                checked={done}
                className="mt-1 h-4 w-4 shrink-0 accent-[var(--accent,theme(colors.accent))]"
                onChange={() => useInterviewStore.getState().updateSdDraft(promptId, { checkedSteps: done ? checked.filter((c) => c !== step.id) : [...checked, step.id] })}
              />
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-baseline gap-x-2 text-[15px] font-semibold text-text-primary">
                  {step.label[lang]}
                  <span className="text-[12.5px] font-normal tabular-nums text-text-muted">{t('sdMinutes', { n: step.minutes })} · {start}–{from}′</span>
                  {isNow && <span className="chip bg-chip-orange !py-0 text-[11px]">{t('sdStepNow')}</span>}
                </span>
              </span>
            </label>
            <ProseMarkdownRenderer text={step.promptsMd[lang]} className="mt-1.5 pl-7 text-[14px] text-text-secondary" />
          </li>
        );
      })}
    </ol>
  );
}
