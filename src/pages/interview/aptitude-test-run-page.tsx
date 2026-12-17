import { useParams } from 'react-router-dom';
import { useInterviewStore } from '@/store/interview/interview-store-with-persist';
import { useInterviewT } from '@/lib/interview-ui-strings';
import { InterviewPageHeader } from '@/components/interview/interview-page-header';
import { AptitudeTestReviewView } from '@/components/interview/aptitude-test-review-view';
import { AptitudeTestTakingView } from '@/components/interview/aptitude-test-taking-view';

// /interview/aptitude/test/:runId. Open run: taking view. Finished run: result + review with the rules.
export function AptitudeTestRunPage() {
  const { runId = '' } = useParams();
  const { t } = useInterviewT();
  const run = useInterviewStore((s) => s.aptitudeRuns[runId]);
  const back = { to: '/interview/aptitude', label: t('aptBack') };
  if (!run) return <div className="mx-auto max-w-3xl pb-16"><InterviewPageHeader title={t('aptTitle')} lede={t('aptTestNotFound')} back={back} /></div>;
  return (
    <div className="mx-auto max-w-3xl pb-16">
      <InterviewPageHeader title={t('aptTitle')} back={back} />
      {run.finishedAt ? <AptitudeTestReviewView run={run} /> : <AptitudeTestTakingView run={run} />}
    </div>
  );
}
