import { Link } from 'react-router-dom';
import { useInterviewT, type InterviewStringKey } from '@/lib/interview-ui-strings';
import type { AiErrorKind } from '@/lib/interview/interview-ai-client';

const MESSAGE: Record<AiErrorKind, InterviewStringKey> = {
  no_passcode: 'aiErrNoPasscode',
  unavailable: 'aiErrUnavailable',
  unauthorized: 'aiErrUnauthorized',
  not_configured: 'aiErrNotConfigured',
  upstream: 'aiErrUpstream',
  rate_limited: 'aiErrRateLimited',
  bad_request: 'aiErrBadRequest',
  network: 'aiErrNetwork',
  aborted: 'aiErrNetwork',
};

/** Inline, non-crashing message for any AI failure. Passcode problems link to Settings. */
export function AiErrorNotice({ kind }: { kind: AiErrorKind }) {
  const { t } = useInterviewT();
  const toSettings = kind === 'no_passcode' || kind === 'unauthorized';
  return (
    <p role="alert" className="font-sans text-[14px] text-danger">
      {t(MESSAGE[kind])}
      {toSettings && <> <Link to="/interview/settings" className="underline underline-offset-[3px]">{t('openSettings')}</Link></>}
    </p>
  );
}
