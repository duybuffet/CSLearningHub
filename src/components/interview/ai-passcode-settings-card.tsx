import { useState } from 'react';
import { useInterviewT } from '@/lib/interview-ui-strings';
import { getAiPasscode, setAiPasscode } from '@/lib/interview/ai-passcode-storage';
import { AiClientError, pingAi, type AiErrorKind } from '@/lib/interview/interview-ai-client';
import { AiErrorNotice } from './ai-error-notice';

// Passcode saves on change (separate localStorage key, never exported). Test connection = ping.
export function AiPasscodeSettingsCard() {
  const { t } = useInterviewT();
  const [value, setValue] = useState(getAiPasscode);
  const [storageFailed, setStorageFailed] = useState(false);
  const [state, setState] = useState<'idle' | 'testing' | 'ok' | AiErrorKind>('idle');

  const onChange = (next: string) => {
    setValue(next);
    setState('idle');
    setStorageFailed(!setAiPasscode(next));
  };

  const test = async () => {
    setState('testing');
    try {
      await pingAi();
      setState('ok');
    } catch (e) {
      setState(e instanceof AiClientError ? e.kind : 'network');
    }
  };

  return (
    <section className="mt-10 rounded-card border border-edge bg-bg-card p-4 font-sans">
      <h2 className="text-[16px] font-semibold text-text-primary">{t('aiPasscodeTitle')}</h2>
      <p className="mt-1 text-[13.5px] leading-relaxed text-text-secondary">{t('aiPasscodeLede')}</p>
      <p className="mt-1 text-[13px] text-text-muted">{t('aiPrivacyNote')}</p>
      <label className="mt-4 block text-[13px] text-text-muted">
        {t('aiPasscodeLabel')}
        <input type="password" autoComplete="off" value={value} maxLength={200} placeholder={t('aiPasscodePlaceholder')} onChange={(e) => onChange(e.target.value)}
          className="mt-1 w-full rounded-btn border border-edge bg-bg-primary p-2 text-[14.5px] text-text-primary placeholder:text-text-muted sm:w-72" />
      </label>
      <div className="mt-3 flex flex-wrap gap-3">
        <button type="button" className="btn px-3 py-1.5 text-[14px]" disabled={state === 'testing'} onClick={test}>{state === 'testing' ? t('aiTesting') : t('testConnection')}</button>
        {value && <button type="button" className="btn px-3 py-1.5 text-[14px]" onClick={() => onChange('')}>{t('aiClearPasscode')}</button>}
      </div>
      {storageFailed && <p role="alert" className="mt-3 text-[13.5px] text-danger">{t('aiPasscodeStorageFailed')}</p>}
      <div className="mt-3" aria-live="polite">
        {state === 'ok' && <p className="text-[14px] text-success">{t('aiConnectionOk')}</p>}
        {state !== 'idle' && state !== 'testing' && state !== 'ok' && <AiErrorNotice kind={state} />}
      </div>
    </section>
  );
}
