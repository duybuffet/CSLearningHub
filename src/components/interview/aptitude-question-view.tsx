import type { ReactNode } from 'react';
import { Check, X } from 'lucide-react';
import { useInterviewT, type InterviewStringKey } from '@/lib/interview-ui-strings';
import { describeFigure } from '@/lib/interview/aptitude-figure-description';
import type { ChoiceContent, GeneratedQuestion } from '@/types/interview-content-types';
import { FigureCellSvg } from './figure-cell-svg';

const ASK: Record<GeneratedQuestion['section'], InterviewStringKey> = {
  matrix: 'aptAskMatrix', 'figure-series': 'aptAskFigureSeries', 'odd-one-out': 'aptAskOddOneOut', 'number-series': 'aptAskNumberSeries', 'number-matrix': 'aptAskNumberMatrix',
};
const box = 'flex items-center justify-center rounded-btn border border-border-subtle bg-bg-card';
const Unknown = () => <div className={`${box} aspect-square text-[28px] font-semibold text-text-muted`}>?</div>;
const NumberBox = ({ value }: { value: number | null }) => (
  <div className={`${box} min-h-[44px] px-1 py-2 text-[18px] font-semibold tabular-nums ${value === null ? 'text-text-muted' : 'text-text-primary'}`}>{value ?? '?'}</div>
);

function Stem({ q }: { q: GeneratedQuestion }) {
  const { t } = useInterviewT();
  const s = q.stem;
  if (s.type === 'figure-grid') {
    return (
      <div className="grid w-full max-w-xs grid-cols-3 gap-1.5">
        {s.cells.map((c, i) => (c
          ? <div key={i} className={`${box} p-0.5`}><FigureCellSvg cell={c} label={t('figureCellN', { n: i + 1, desc: describeFigure(c, t) })} /></div>
          : <div key={i} role="img" aria-label={t('figureCellMissing', { n: i + 1 })}><Unknown /></div>))}
      </div>
    );
  }
  if (s.type === 'number-list') return <div className="flex flex-wrap gap-2">{s.values.map((v, i) => <div key={i} className="min-w-[2.75rem]"><NumberBox value={v} /></div>)}</div>;
  if (s.type === 'number-grid') return <div className="grid w-full max-w-[16rem] grid-cols-3 gap-1.5">{s.values.map((v, i) => <NumberBox key={i} value={v} />)}</div>;
  return null;
}

function ChoiceFace({ c }: { c: ChoiceContent }): ReactNode {
  return c.type === 'figure' ? <FigureCellSvg cell={c.cell} /> : <span className="py-3 text-[20px] font-semibold tabular-nums text-text-primary">{c.value}</span>;
}

interface Props {
  q: GeneratedQuestion;
  selected: number | null;
  onSelect?: (index: number) => void;
  /** show right/wrong colors (practice feedback, review) */
  reveal?: boolean;
}

// One generated puzzle: the question stem and tappable choices. Figures are drawn from data, so nothing here is language-specific.
export function AptitudeQuestionView({ q, selected, onSelect, reveal }: Props) {
  const { t } = useInterviewT();
  return (
    <div className="space-y-4 font-sans">
      <p className="text-[15px] font-medium text-text-primary">{t(ASK[q.section])}</p>
      <Stem q={q} />
      <ul className="grid max-w-md grid-cols-3 gap-2" role="radiogroup" aria-label={t(ASK[q.section])}>
        {q.choices.map((c, i) => {
          const isRight = reveal && i === q.answerIndex;
          const isWrong = reveal && i === selected && i !== q.answerIndex;
          const state = isRight ? 'border-success bg-active' : isWrong ? 'border-danger' : i === selected ? 'border-accent bg-active' : 'border-edge';
          const desc = c.type === 'figure' ? describeFigure(c.cell, t) : String(c.value);
          const label = `${t('aptChoiceLabel', { n: i + 1 })}: ${desc}${isRight ? `, ${t('aptCorrect')}` : isWrong ? `, ${t('aptWrong')}` : ''}`;
          return (
            <li key={i} role="presentation">
              <button type="button" role="radio" aria-checked={i === selected} aria-label={label} disabled={!onSelect}
                onClick={() => onSelect?.(i)}
                className={`relative flex min-h-[44px] w-full items-center justify-center rounded-btn border-2 bg-bg-card p-1 transition-colors ${state} ${onSelect ? 'hover:border-accent' : ''}`}>
                <span className="absolute left-1 top-0.5 text-[11px] text-text-muted" aria-hidden="true">{i + 1}</span>
                {isRight && <Check size={16} className="absolute right-1 top-1 text-success" aria-hidden="true" />}
                {isWrong && <X size={16} className="absolute right-1 top-1 text-danger" aria-hidden="true" />}
                <ChoiceFace c={c} />
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
