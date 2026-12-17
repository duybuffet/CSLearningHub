import { Link, useSearchParams } from 'react-router-dom';
import { useInterviewStore } from '@/store/interview/interview-store-with-persist';
import { useInterviewT, type InterviewStringKey } from '@/lib/interview-ui-strings';
import { useInterviewContent } from '@/hooks/use-interview-content';
import { loadScreeningGuides } from '@/lib/interview/interview-content-loader';
import { InterviewPageHeader } from '@/components/interview/interview-page-header';
import { InterviewContentStatus } from '@/components/interview/interview-content-status';
import type { GuideGroup } from '@/types/interview-content-types';

const GROUPS: { group: GuideGroup; label: InterviewStringKey }[] = [
  { group: 'recruiter-screen', label: 'groupRecruiterScreen' },
  { group: 'self-intro', label: 'groupSelfIntro' },
  { group: 'motivation', label: 'groupMotivation' },
  { group: 'salary-offer', label: 'groupSalaryOffer' },
  { group: 'remote', label: 'groupRemote' },
];
type Tab = 'vn' | 'global';

// Guides grouped by stage, with VN | Global tabs (URL ?m=; default follows the global market filter).
export function ScreeningGuidesPage() {
  const { t } = useInterviewT();
  const [params, setParams] = useSearchParams();
  const filter = useInterviewStore((s) => s.marketFilter);
  const m = params.get('m');
  const tab: Tab = m === 'vn' || m === 'global' ? m : filter === 'global' ? 'global' : 'vn';
  const content = useInterviewContent(loadScreeningGuides);
  const search = `?m=${tab}`;
  return (
    <div className="mx-auto max-w-3xl pb-16">
      <InterviewPageHeader title={t('screeningTitle')} lede={t('screeningLede')} back={{ to: '/interview', label: t('interviewTitle') }} />
      <div role="group" className="mb-6 inline-flex rounded-btn bg-bg-panel p-0.5 font-sans">
        {(['vn', 'global'] as Tab[]).map((x) => (
          <button key={x} type="button" aria-pressed={tab === x} onClick={() => setParams({ m: x }, { replace: true })}
            className={'rounded-[6px] border border-transparent px-4 py-1.5 text-sm ' + (tab === x ? 'seg-active' : 'text-text-muted hover:text-text-primary')}>
            {t(x === 'vn' ? 'tabVn' : 'tabGlobal')}
          </button>
        ))}
      </div>
      <InterviewContentStatus state={content}>
        {(all) => {
          const guides = all.filter((g) => g.market === 'both' || g.market === tab);
          if (guides.length === 0) return <p className="font-sans text-sm text-text-muted">{t('noGuides')}</p>;
          return (
            <div className="space-y-8">
              {GROUPS.map(({ group, label }) => {
                const inGroup = guides.filter((g) => g.group === group);
                if (inGroup.length === 0) return null;
                return (
                  <section key={group}>
                    <h2 className="mb-2 font-sans text-[13px] font-semibold uppercase tracking-wide text-text-muted">{t(label)}</h2>
                    <ul className="border-t border-border-subtle">
                      {inGroup.map((g) => (
                        <li key={g.id} className="border-b border-border-subtle py-3">
                          <Link to={`/interview/screening/${g.slug}${search}`} className="group block font-sans">
                            <p className="text-[15px] font-medium text-text-primary group-hover:text-accent">{g.title}</p>
                            <p className="mt-1 text-[13.5px] leading-snug text-text-secondary">{g.summary}</p>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </section>
                );
              })}
            </div>
          );
        }}
      </InterviewContentStatus>
    </div>
  );
}
