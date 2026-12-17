import { Link, useLocation, useParams } from 'react-router-dom';
import { useInterviewT } from '@/lib/interview-ui-strings';
import { useInterviewContent } from '@/hooks/use-interview-content';
import { loadScreeningGuides } from '@/lib/interview/interview-content-loader';
import { InterviewPageHeader } from '@/components/interview/interview-page-header';
import { InterviewContentStatus } from '@/components/interview/interview-content-status';
import { InterviewGuideRenderer } from '@/components/interview/interview-guide-renderer';

export function ScreeningGuideDetailPage() {
  const { guideSlug } = useParams<{ guideSlug: string }>();
  const { search } = useLocation();
  const { t } = useInterviewT();
  const content = useInterviewContent(loadScreeningGuides);
  const back = { to: `/interview/screening${search}`, label: t('backToScreening') };
  return (
    <div className="mx-auto max-w-3xl pb-16">
      <InterviewContentStatus state={content}>
        {(all) => {
          const g = all.find((x) => x.slug === guideSlug);
          return g ? (
            <>
              <InterviewPageHeader title={g.title} lede={g.summary} back={back} />
              <InterviewGuideRenderer guide={g} />
              {g.group === 'recruiter-screen' && (
                <p className="mt-8 font-sans text-[14px]">
                  <Link to={`/interview/mock?${new URLSearchParams({ type: 'hr-screen', market: g.market === 'vn' ? 'vn' : 'global', lang: g.lang })}`} className="btn-primary inline-block px-4 py-2">{t('practiceHrScreen')}</Link>
                </p>
              )}
            </>
          ) : <InterviewPageHeader title={t('guideNotFound')} back={back} />;
        }}
      </InterviewContentStatus>
    </div>
  );
}
