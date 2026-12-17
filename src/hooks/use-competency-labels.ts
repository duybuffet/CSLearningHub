import { useEffect, useState } from 'react';
import { useProgressStore } from '@/store/progress-store-with-persist';
import { loadCompetencyLabels } from '@/lib/interview/interview-content-loader';
import type { Competency } from '@/lib/interview/behavioral-competencies';

/** Label for a competency in the current language; falls back to the id until (or if) the labels load. */
export function useCompetencyLabel(): (c: Competency) => string {
  const lang = useProgressStore((s) => s.lang);
  const [labels, setLabels] = useState<Awaited<ReturnType<typeof loadCompetencyLabels>> | null>(null);
  useEffect(() => {
    let cancelled = false;
    loadCompetencyLabels().then((l) => !cancelled && setLabels(l), () => undefined);
    return () => {
      cancelled = true;
    };
  }, []);
  return (c) => labels?.[c]?.[lang] ?? c;
}
