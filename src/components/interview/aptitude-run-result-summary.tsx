import { useInterviewT } from '@/lib/interview-ui-strings';
import type { AptitudeRun } from '@/types/interview-store-types';
import type { AptitudeSection } from '@/types/interview-content-types';
import { SECTION_LABEL } from './aptitude-practice-panel';

export const pct = (correct: number, total: number) => (total ? Math.round((correct / total) * 100) : 0);

// Score, time and per-section accuracy of a finished run.
export function AptitudeRunResultSummary({ run }: { run: AptitudeRun }) {
  const { t } = useInterviewT();
  const r = run.result;
  if (!r) return null;
  const used = run.usedSec ?? 0;
  const mins = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  const sections = Object.entries(r.perSection) as [AptitudeSection, { correct: number; total: number }][];
  return (
    <div className="space-y-4 font-sans">
      <div className="flex flex-wrap items-end gap-x-8 gap-y-2">
        <div>
          <p className="text-[13px] text-text-muted">{t('aptScore')}</p>
          <p className="text-[34px] font-semibold leading-none tabular-nums text-text-primary">{pct(r.correct, r.total)}%</p>
          <p className="mt-1 text-[13px] text-text-secondary">{t('aptRunScore', { pct: pct(r.correct, r.total), correct: r.correct, total: r.total })}</p>
        </div>
        <div>
          <p className="text-[13px] text-text-muted">{t('aptTimeUsed')}</p>
          <p className="text-[20px] font-semibold tabular-nums text-text-primary">{mins(used)} / {mins(run.limitSec)}</p>
        </div>
        <div>
          <p className="text-[13px] text-text-muted">{t('aptAvgTime')}</p>
          <p className="text-[20px] font-semibold tabular-nums text-text-primary">{t('aptSeconds', { n: Math.round(used / Math.max(1, r.total)) })}</p>
        </div>
      </div>
      <div>
        <h3 className="mb-2 text-[14px] font-semibold text-text-primary">{t('aptBySection')}</h3>
        <ul className="max-w-md space-y-2">
          {sections.map(([s, v]) => (
            <li key={s} className="text-[13.5px] text-text-secondary">
              <div className="flex justify-between"><span>{t(SECTION_LABEL[s])}</span><span className="tabular-nums">{v.correct}/{v.total} · {pct(v.correct, v.total)}%</span></div>
              <div className="mt-1 h-2 rounded-full bg-bg-panel"><div className="h-2 rounded-full bg-accent" style={{ width: `${pct(v.correct, v.total)}%` }} /></div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
