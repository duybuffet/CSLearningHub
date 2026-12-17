import { useInterviewT } from '@/lib/interview-ui-strings';
import { useInterviewContent } from '@/hooks/use-interview-content';
import { loadAptitudePresets } from '@/lib/interview/interview-content-loader';
import { InterviewPageHeader } from '@/components/interview/interview-page-header';
import { InterviewContentStatus } from '@/components/interview/interview-content-status';
import { AptitudePracticePanel } from '@/components/interview/aptitude-practice-panel';
import { AptitudeTestSetupForm } from '@/components/interview/aptitude-test-setup-form';
import { AptitudeRunHistoryList } from '@/components/interview/aptitude-run-history-list';

export function AptitudeHomePage() {
  const { t } = useInterviewT();
  const content = useInterviewContent(loadAptitudePresets);
  return (
    <div className="mx-auto max-w-3xl pb-16">
      <InterviewPageHeader title={t('aptTitle')} lede={t('aptLede')} back={{ to: '/interview', label: t('interviewTitle') }} />
      <p className="mb-8 font-sans text-[13px] text-text-muted">{t('aptNote')} {t('aptFiguresNote')}</p>
      <section className="mb-10">
        <h2 className="font-sans text-[16px] font-semibold text-text-primary">{t('aptPracticeHeading')}</h2>
        <p className="mb-4 mt-1 font-sans text-[13.5px] text-text-secondary">{t('aptPracticeLede')}</p>
        <AptitudePracticePanel />
      </section>
      <InterviewContentStatus state={content}>
        {(presets) => (
          <>
            <section className="mb-10">
              <h2 className="font-sans text-[16px] font-semibold text-text-primary">{t('aptTimedHeading')}</h2>
              <p className="mb-4 mt-1 font-sans text-[13.5px] text-text-secondary">{t('aptTimedLede')}</p>
              <AptitudeTestSetupForm presets={presets} />
            </section>
            <section>
              <h2 className="mb-2 font-sans text-[16px] font-semibold text-text-primary">{t('aptHistoryHeading')}</h2>
              <AptitudeRunHistoryList presets={presets} />
            </section>
          </>
        )}
      </InterviewContentStatus>
    </div>
  );
}
