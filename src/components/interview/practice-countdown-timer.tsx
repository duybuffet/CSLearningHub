import { useInterviewStore } from '@/store/interview/interview-store-with-persist';
import { useInterviewT } from '@/lib/interview-ui-strings';
import { clock } from '@/lib/interview/practice-timer-math';

// 45-minute countdown for one prompt. State lives in the store as timestamps (see SdDraft), so it survives reloads.
export function PracticeCountdownTimer({ promptId, timer }: { promptId: string; timer: { elapsed: number; remaining: number; running: boolean; overtime: boolean } }) {
  const { t } = useInterviewT();
  const { elapsed, remaining, running, overtime } = timer;
  const { startSdTimer, pauseSdTimer, resetSdTimer } = useInterviewStore.getState();
  const started = elapsed > 0 || running;

  return (
    <div className="flex flex-wrap items-center gap-3 font-sans">
      <p role="timer" aria-live="off" className={`text-[34px] font-semibold tabular-nums leading-none ${overtime ? 'text-danger' : 'text-text-primary'}`}>
        {overtime ? '+' : ''}{clock(remaining)}
        <span className="ml-2 text-[13px] font-normal text-text-muted">{overtime ? t('sdOvertime') : t('sdTimerLeft')}</span>
      </p>
      {running ? (
        <button type="button" className="btn px-3 py-1.5 text-[14px]" onClick={() => pauseSdTimer(promptId)}>{t('sdTimerPause')}</button>
      ) : (
        <button type="button" className="btn-primary px-3 py-1.5 text-[14px]" onClick={() => startSdTimer(promptId)}>{started ? t('sdTimerResume') : t('sdTimerStart')}</button>
      )}
      {started && <button type="button" className="text-[13px] text-text-muted hover:text-danger" onClick={() => resetSdTimer(promptId)}>{t('sdTimerReset')}</button>}
    </div>
  );
}
