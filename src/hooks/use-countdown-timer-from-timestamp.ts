import { useEffect, useState } from 'react';
import type { SdDraft } from '@/types/interview-store-types';
import { elapsedMs } from '@/lib/interview/practice-timer-math';

/**
 * Countdown from stored timestamps. The interval only triggers re-renders; the value is recomputed from
 * `runningSince`, so background throttling or a locked phone cannot make it drift.
 */
export function useCountdownTimerFromTimestamp(draft: Pick<SdDraft, 'accumulatedMs' | 'runningSince'> | undefined, totalMs: number) {
  const [now, setNow] = useState(() => Date.now());
  const running = !!draft?.runningSince;
  useEffect(() => {
    if (!running) return;
    const tick = () => setNow(Date.now());
    tick();
    const id = window.setInterval(tick, 1000);
    document.addEventListener('visibilitychange', tick);
    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', tick);
    };
  }, [running]);
  const elapsed = draft ? elapsedMs(draft, running ? Date.now() : now) : 0;
  return { elapsed, remaining: totalMs - elapsed, running, overtime: elapsed > totalMs };
}
