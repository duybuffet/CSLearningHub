import type { ReactNode } from 'react';
import { useInterviewT } from '@/lib/interview-ui-strings';
import type { InterviewContentState } from '@/hooks/use-interview-content';

// Loading / error (with retry) / ready wrapper for lazily loaded interview content.
export function InterviewContentStatus<T>({ state, children }: { state: InterviewContentState<T>; children: (data: T) => ReactNode }) {
  const { t } = useInterviewT();
  if (state.status === 'loading') return <p className="font-sans text-sm text-text-muted">{t('loading')}</p>;
  if (state.status === 'error') {
    return (
      <div className="font-sans text-sm text-text-secondary">
        <p>{t('loadFailed')}</p>
        <button type="button" onClick={state.retry} className="btn mt-3 px-3 py-1.5">{t('tryAgain')}</button>
      </div>
    );
  }
  return <>{children(state.data)}</>;
}
