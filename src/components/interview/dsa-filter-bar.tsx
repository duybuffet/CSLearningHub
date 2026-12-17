import { useSearchParams } from 'react-router-dom';
import { useInterviewT, type InterviewStringKey } from '@/lib/interview-ui-strings';
import { DEFAULT_DSA_FILTERS, type DsaFilters } from '@/lib/interview/dsa-problem-filters';

const LISTS: { value: DsaFilters['list']; label: InterviewStringKey }[] = [
  { value: 'neetcode150', label: 'listNeetcode150' },
  { value: 'blind75', label: 'listBlind75' },
  { value: 'all', label: 'listAll' },
];
const DIFFS: { value: DsaFilters['difficulty']; label: InterviewStringKey }[] = [
  { value: 'all', label: 'all' },
  { value: 'Easy', label: 'diffEasy' },
  { value: 'Medium', label: 'diffMedium' },
  { value: 'Hard', label: 'diffHard' },
];
const STATUSES: { value: DsaFilters['status']; label: InterviewStringKey }[] = [
  { value: 'all', label: 'all' },
  { value: 'todo', label: 'statusTodo' },
  { value: 'attempted', label: 'statusAttempted' },
  { value: 'solved', label: 'statusSolved' },
  { value: 'review', label: 'statusReview' },
];

const pick = <T extends string>(v: string | null, options: { value: T }[], fallback: T): T =>
  options.find((o) => o.value === v)?.value ?? fallback;

/** Filters live in the URL (?list=&difficulty=&status=) so they survive navigation between overview and pattern pages. */
export function useDsaFilters(): [DsaFilters, (patch: Partial<DsaFilters>) => void, string] {
  const [params, setParams] = useSearchParams();
  const filters: DsaFilters = {
    list: pick(params.get('list'), LISTS, DEFAULT_DSA_FILTERS.list),
    difficulty: pick(params.get('difficulty'), DIFFS, 'all'),
    status: pick(params.get('status'), STATUSES, 'all'),
  };
  const update = (patch: Partial<DsaFilters>) => {
    const next = { ...filters, ...patch };
    setParams(
      {
        ...(next.list !== DEFAULT_DSA_FILTERS.list && { list: next.list }),
        ...(next.difficulty !== 'all' && { difficulty: next.difficulty }),
        ...(next.status !== 'all' && { status: next.status }),
      },
      { replace: true },
    );
  };
  return [filters, update, params.toString() ? `?${params.toString()}` : ''];
}

function Field<T extends string>({ label, value, options, onChange }: {
  label: string; value: T; options: { value: T; label: InterviewStringKey }[]; onChange: (v: T) => void;
}) {
  const { t } = useInterviewT();
  return (
    <label className="flex flex-col gap-1 font-sans text-[12px] text-text-muted">
      {label}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
        className="rounded-btn border border-edge bg-bg-card px-2 py-1.5 text-[13.5px] text-text-primary"
      >
        {options.map((o) => <option key={o.value} value={o.value}>{t(o.label)}</option>)}
      </select>
    </label>
  );
}

export function DsaFilterBar({ filters, onChange, hideDetailFilters = false }: {
  filters: DsaFilters; onChange: (p: Partial<DsaFilters>) => void; hideDetailFilters?: boolean;
}) {
  const { t } = useInterviewT();
  return (
    <div className="mb-6 flex flex-wrap gap-3">
      <Field label={t('filterList')} value={filters.list} options={LISTS} onChange={(list) => onChange({ list })} />
      {!hideDetailFilters && (
        <>
          <Field label={t('filterDifficulty')} value={filters.difficulty} options={DIFFS} onChange={(difficulty) => onChange({ difficulty })} />
          <Field label={t('filterStatus')} value={filters.status} options={STATUSES} onChange={(status) => onChange({ status })} />
        </>
      )}
    </div>
  );
}
