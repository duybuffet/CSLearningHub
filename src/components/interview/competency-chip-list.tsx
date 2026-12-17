import { useCompetencyLabel } from '@/hooks/use-competency-labels';
import { COMPETENCIES, type Competency } from '@/lib/interview/behavioral-competencies';

// Read-only chips, or (with `onToggle`) a multi-select of the whole taxonomy.
export function CompetencyChipList({ value, onToggle }: { value: Competency[]; onToggle?: (c: Competency) => void }) {
  const label = useCompetencyLabel();
  if (!onToggle) {
    return (
      <ul className="flex flex-wrap gap-1.5">
        {value.map((c) => <li key={c} className="chip bg-chip-violet">{label(c)}</li>)}
      </ul>
    );
  }
  return (
    <div className="flex flex-wrap gap-1.5">
      {COMPETENCIES.map((c) => (
        <button
          key={c}
          type="button"
          aria-pressed={value.includes(c)}
          onClick={() => onToggle(c)}
          className={`chip border ${value.includes(c) ? 'border-edge bg-chip-violet text-text-primary' : 'border-border-subtle bg-bg-card text-text-muted'}`}
        >
          {label(c)}
        </button>
      ))}
    </div>
  );
}
