import { Link, useParams } from 'react-router-dom';
import { useInterviewStore } from '@/store/interview/interview-store-with-persist';
import { useInterviewT } from '@/lib/interview-ui-strings';
import { useInterviewContent } from '@/hooks/use-interview-content';
import { loadDsaPatterns, loadDsaProblems } from '@/lib/interview/interview-content-loader';
import { byMarket, groupByPattern } from '@/lib/interview/dsa-problem-filters';
import { getCurriculum } from '@/lib/content-loader';
import { InterviewPageHeader } from '@/components/interview/interview-page-header';
import { DsaFilterBar, useDsaFilters } from '@/components/interview/dsa-filter-bar';
import { InterviewContentStatus } from '@/components/interview/interview-content-status';
import { DsaProblemRow } from '@/components/interview/dsa-problem-row';
import { DsaCheatsheetCardsPanel } from '@/components/interview/dsa-cheatsheet-cards-panel';

const load = () => Promise.all([loadDsaProblems(), loadDsaPatterns()]);

/** Chapter title for an in-app Learn link ("/phase/phase3/hash-tables"), from the curriculum. */
function learnLinkTitle(href: string): string {
  const [, , phaseId, slug] = href.split('/');
  const phase = getCurriculum().phases.find((p) => p.id === phaseId);
  return phase?.weeks.flatMap((w) => w.topics).find((tp) => tp.slug === slug)?.title ?? slug;
}

// One pattern: filters, its problems (expandable rows), and links to the Learn chapters behind it.
export function DsaPatternProblemsPage() {
  const { patternSlug } = useParams<{ patternSlug: string }>();
  const { t } = useInterviewT();
  const [filters, update, search] = useDsaFilters();
  const progress = useInterviewStore((s) => s.dsa);
  const market = useInterviewStore((s) => s.marketFilter);
  const content = useInterviewContent(load);
  const back = { to: `/interview/dsa${search}`, label: t('backToDsa') };

  return (
    <div className="mx-auto max-w-3xl pb-16">
      <InterviewContentStatus state={content}>
        {([problems, patterns]) => {
          const group = groupByPattern(byMarket(problems, market), patterns, progress, filters).find((g) => g.pattern.slug === patternSlug);
          const pattern = group?.pattern ?? patterns.find((p) => p.slug === patternSlug);
          if (!pattern) return <InterviewPageHeader title={t('patternNotFound')} back={back} />;
          return (
            <>
              <InterviewPageHeader title={pattern.title} lede={pattern.summary} back={back} />
              <p className="-mt-3 mb-6 font-sans text-sm text-text-muted">
                {t('solvedOf', { solved: group?.solved ?? 0, total: group?.total ?? 0 })}
              </p>
              {pattern.learnHrefs.length > 0 && (
                <p className="mb-6 flex flex-wrap items-baseline gap-x-3 gap-y-1 font-sans text-[13.5px]">
                  <span className="text-text-muted">{t('learnLinks')}</span>
                  {pattern.learnHrefs.map((href) => (
                    <Link key={href} to={href} className="text-accent underline decoration-accent/40 underline-offset-[3px] hover:decoration-accent">
                      {learnLinkTitle(href)}
                    </Link>
                  ))}
                </p>
              )}
              <DsaCheatsheetCardsPanel pattern={pattern.slug} />
              <DsaFilterBar filters={filters} onChange={update} />
              {group && group.problems.length > 0 ? (
                <ul className="border-t border-border-subtle">
                  {group.problems.map((p) => <DsaProblemRow key={p.slug} problem={p} />)}
                </ul>
              ) : (
                <p className="font-sans text-sm text-text-muted">{t('noProblemsMatch')}</p>
              )}
            </>
          );
        }}
      </InterviewContentStatus>
    </div>
  );
}
