import { useInterviewStore } from '@/store/interview/interview-store-with-persist';
import { useInterviewT, type InterviewStringKey } from '@/lib/interview-ui-strings';
import type { MarketFilter } from '@/types/interview-store-types';

const OPTIONS: { value: MarketFilter; label: InterviewStringKey }[] = [
  { value: 'all', label: 'marketAll' },
  { value: 'vn', label: 'marketVn' },
  { value: 'global', label: 'marketGlobal' },
];

// All / Vietnam / Global segmented control. Persisted in the interview store.
export function MarketFilterSelect() {
  const value = useInterviewStore((s) => s.marketFilter);
  const setMarketFilter = useInterviewStore((s) => s.setMarketFilter);
  const { t } = useInterviewT();
  return (
    <div role="group" aria-label={t('marketFilter')} className="inline-flex rounded-btn bg-bg-panel p-0.5 font-sans">
      {OPTIONS.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={value === o.value}
          onClick={() => setMarketFilter(o.value)}
          className={
            'rounded-[6px] border border-transparent px-3 py-1.5 text-sm transition-colors duration-150 ' +
            (value === o.value ? 'seg-active' : 'text-text-muted hover:text-text-primary')
          }
        >
          {t(o.label)}
        </button>
      ))}
    </div>
  );
}
