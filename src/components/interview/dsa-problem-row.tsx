import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useInterviewStore } from '@/store/interview/interview-store-with-persist';
import { useInterviewT, type InterviewStringKey } from '@/lib/interview-ui-strings';
import type { DsaDifficulty, DsaProblem } from '@/types/interview-content-types';
import { DsaStatusSelect } from './dsa-status-select';
import { DsaProblemDetailPanel } from './dsa-problem-detail-panel';

const DIFFICULTY: Record<DsaDifficulty, { label: InterviewStringKey; cls: string }> = {
  Easy: { label: 'diffEasy', cls: 'text-success' },
  Medium: { label: 'diffMedium', cls: 'text-warn' },
  Hard: { label: 'diffHard', cls: 'text-danger' },
};

// One problem: status, title (tap to expand notes/attempts), difficulty, attempt count.
export function DsaProblemRow({ problem }: { problem: DsaProblem }) {
  const [open, setOpen] = useState(false);
  const progress = useInterviewStore((s) => s.dsa[problem.slug]);
  const setStatus = useInterviewStore((s) => s.setDsaStatus);
  const { t } = useInterviewT();
  const diff = DIFFICULTY[problem.difficulty];
  const panelId = `dsa-detail-${problem.slug}`;

  return (
    <li className="border-b border-border-subtle py-2.5">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={panelId}
          className="group flex min-w-0 basis-full items-center gap-2 text-left sm:basis-0 sm:flex-1"
        >
          <ChevronDown size={14} className={`shrink-0 text-text-muted transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
          <span className="min-w-0 flex-1 font-sans text-[14.5px] leading-snug text-text-primary group-hover:text-accent">{problem.title}</span>
        </button>
        <div className="flex items-center gap-3 pl-6 sm:pl-0">
          <DsaStatusSelect value={progress?.status ?? 'todo'} onChange={(s) => setStatus(problem.slug, s)} />
          <span className={`w-16 font-sans text-[12.5px] font-medium ${diff.cls}`}>{t(diff.label)}</span>
          <span className="w-20 font-sans text-[12px] tabular-nums text-text-muted">
            {progress?.attempts ? t('attemptsCount', { n: progress.attempts }) : ''}
          </span>
        </div>
      </div>
      {open && (
        <div id={panelId}>
          <DsaProblemDetailPanel problem={problem} />
        </div>
      )}
    </li>
  );
}
