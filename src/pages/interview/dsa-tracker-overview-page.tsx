import { Link } from 'react-router-dom';
import { useInterviewStore } from '@/store/interview/interview-store-with-persist';
import { useInterviewT } from '@/lib/interview-ui-strings';
import { useInterviewContent } from '@/hooks/use-interview-content';
import { loadDsaPatterns, loadDsaProblems } from '@/lib/interview/interview-content-loader';
import { byMarket, groupByPattern } from '@/lib/interview/dsa-problem-filters';
import { InterviewPageHeader } from '@/components/interview/interview-page-header';
import { DsaFilterBar, useDsaFilters } from '@/components/interview/dsa-filter-bar';
import { InterviewContentStatus } from '@/components/interview/interview-content-status';

const load = () => Promise.all([loadDsaProblems(), loadDsaPatterns()]);

// Patterns as cards with solved/total for the chosen list; each opens its problem list.
export function DsaTrackerOverviewPage() {
  const { t } = useInterviewT();
  const [filters, update, search] = useDsaFilters();
  const progress = useInterviewStore((s) => s.dsa);
  const market = useInterviewStore((s) => s.marketFilter);
  const content = useInterviewContent(load);

  return (
    <div className="mx-auto max-w-3xl pb-16">
      <InterviewPageHeader title={t('dsaTitle')} lede={t('dsaLede')} back={{ to: '/interview', label: t('interviewTitle') }} />
      <DsaFilterBar filters={filters} onChange={update} hideDetailFilters />
      <InterviewContentStatus state={content}>
        {([problems, patterns]) => (
          <ul className="grid gap-3 sm:grid-cols-2">
            {groupByPattern(byMarket(problems, market), patterns, progress, filters).map(({ pattern, solved, total }) => (
              <li key={pattern.slug}>
                <Link to={`/interview/dsa/${pattern.slug}${search}`} className="btn group !flex-col !items-stretch gap-2 p-4 text-left font-sans">
                  <span className="flex items-baseline justify-between gap-2">
                    <span className="text-[15px] font-semibold text-text-primary group-hover:text-accent">{pattern.title}</span>
                    <span className="shrink-0 text-[12.5px] tabular-nums text-text-muted">{t('solvedOf', { solved, total })}</span>
                  </span>
                  <span className="h-1.5 w-full overflow-hidden rounded-full border border-edge/70 bg-bg-panel" aria-hidden="true">
                    <span className="block h-full bg-marker" style={{ width: `${(solved / total) * 100}%` }} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </InterviewContentStatus>
    </div>
  );
}
