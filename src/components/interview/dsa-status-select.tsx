import { useInterviewT, type InterviewStringKey } from '@/lib/interview-ui-strings';
import type { DsaStatus } from '@/types/interview-store-types';

export const STATUS_LABELS: Record<DsaStatus, InterviewStringKey> = {
  todo: 'statusTodo',
  attempted: 'statusAttempted',
  solved: 'statusSolved',
  review: 'statusReview',
};

// Native select (best on phones) for a problem's status.
export function DsaStatusSelect({ value, onChange }: { value: DsaStatus; onChange: (s: DsaStatus) => void }) {
  const { t } = useInterviewT();
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value as DsaStatus)}
      aria-label={t('statusLabel')}
      className="rounded-btn border border-edge bg-bg-card px-2 py-1.5 font-sans text-[13px] text-text-primary"
    >
      {(Object.keys(STATUS_LABELS) as DsaStatus[]).map((s) => (
        <option key={s} value={s}>{t(STATUS_LABELS[s])}</option>
      ))}
    </select>
  );
}
