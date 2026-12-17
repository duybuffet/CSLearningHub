import { useCallback, useEffect, useState } from 'react';

export type InterviewContentState<T> = { status: 'loading' } | { status: 'error'; retry: () => void } | { status: 'ready'; data: T };

/** Run a lazy content loader once (and on retry). `load` must be a stable (module-level) function. */
export function useInterviewContent<T>(load: () => Promise<T>): InterviewContentState<T> {
  const [state, setState] = useState<{ status: 'loading' } | { status: 'error' } | { status: 'ready'; data: T }>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setState({ status: 'loading' });
    load().then(
      (data) => !cancelled && setState({ status: 'ready', data }),
      () => !cancelled && setState({ status: 'error' }),
    );
    return () => {
      cancelled = true;
    };
  }, [load, attempt]);

  const retry = useCallback(() => setAttempt((a) => a + 1), []);
  return state.status === 'error' ? { status: 'error', retry } : state;
}
