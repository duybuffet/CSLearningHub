import { Link } from 'react-router-dom';
import { useInterviewStore } from '@/store/interview/interview-store-with-persist';
import { useInterviewT } from '@/lib/interview-ui-strings';
import type { AptitudePreset } from '@/types/interview-content-types';
import { pct } from './aptitude-run-result-summary';

// Newest first; at most 30 runs are kept. A run that is still open shows Resume (opening an expired one submits it).
export function AptitudeRunHistoryList({ presets }: { presets: AptitudePreset[] }) {
  const { lang, t } = useInterviewT();
  const runs = Object.values(useInterviewStore((s) => s.aptitudeRuns)).sort((a, b) => b.startedAt.localeCompare(a.startedAt));
  if (runs.length === 0) return <p className="font-sans text-[14px] text-text-muted">{t('aptNoHistory')}</p>;
  return (
    <ul className="border-t border-border-subtle font-sans">
      {runs.map((r) => {
        const label = presets.find((p) => p.id === r.preset)?.label[lang] ?? t('aptCustom');
        return (
          <li key={r.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-border-subtle py-2.5 text-[14px]">
            <span className="min-w-0 flex-1 text-text-primary">
              {t('aptRunLine', { when: new Date(r.startedAt).toLocaleString(lang), preset: label })}
              <span className="ml-2 text-[13px] text-text-secondary">
                {r.result ? t('aptRunScore', { pct: pct(r.result.correct, r.result.total), correct: r.result.correct, total: r.result.total }) : <span className="chip bg-chip-orange">{t('aptInProgress')}</span>}
              </span>
            </span>
            <Link to={`/interview/aptitude/test/${r.id}`} className="btn px-3 py-1 text-[13px]">{t(r.result ? 'aptOpenResult' : 'aptResume')}</Link>
            <button type="button" className="text-[13px] text-text-muted hover:text-danger" onClick={() => useInterviewStore.getState().deleteAptitudeRun(r.id)}>{t('aptDelete')}</button>
          </li>
        );
      })}
    </ul>
  );
}
