import { useMemo, useState } from 'react';
import { useInterviewT, type InterviewStringKey } from '@/lib/interview-ui-strings';
import { APTITUDE_SECTIONS, generatePracticeQuestion } from '@/lib/interview/aptitude/aptitude-test-composer';
import { newSeed } from '@/lib/interview/new-aptitude-seed';
import { explainQuestion } from '@/lib/interview/aptitude-rule-explanation';
import type { AptitudeSection } from '@/types/interview-content-types';
import { AptitudeQuestionView } from './aptitude-question-view';

export const SECTION_LABEL: Record<AptitudeSection, InterviewStringKey> = {
  matrix: 'secMatrix', 'figure-series': 'secFigureSeries', 'odd-one-out': 'secOddOneOut', 'number-series': 'secNumberSeries', 'number-matrix': 'secNumberMatrix',
};
const field = 'mt-1 rounded-btn border border-edge bg-bg-primary p-2 text-[14.5px] text-text-primary';

// Untimed practice: one generated puzzle at a time, instant right/wrong plus the rule. Nothing is stored.
export function AptitudePracticePanel() {
  const { t } = useInterviewT();
  const [section, setSection] = useState<AptitudeSection | 'all'>('all');
  const [difficulty, setDifficulty] = useState<1 | 2 | 3>(1);
  const [seed, setSeed] = useState(newSeed);
  const [selected, setSelected] = useState<number | null>(null);
  const q = useMemo(() => generatePracticeQuestion(seed, section === 'all' ? APTITUDE_SECTIONS : [section], difficulty), [seed, section, difficulty]);
  const next = () => { setSeed(newSeed()); setSelected(null); };
  const answered = selected !== null;

  return (
    <div className="space-y-4 font-sans">
      <div className="flex flex-wrap gap-4">
        <label className="block text-[13px] text-text-muted">
          {t('aptSectionLabel')}
          <select value={section} onChange={(e) => { setSection(e.target.value as AptitudeSection | 'all'); next(); }} className={`${field} block w-48`}>
            <option value="all">{t('aptAllSections')}</option>
            {APTITUDE_SECTIONS.map((s) => <option key={s} value={s}>{t(SECTION_LABEL[s])}</option>)}
          </select>
        </label>
        <label className="block text-[13px] text-text-muted">
          {t('aptLevelLabel')}
          <select value={difficulty} onChange={(e) => { setDifficulty(Number(e.target.value) as 1 | 2 | 3); next(); }} className={`${field} block w-56`}>
            {[1, 2, 3].map((n) => <option key={n} value={n}>{t('aptLevelOption', { n })}</option>)}
          </select>
        </label>
      </div>
      <AptitudeQuestionView q={q} selected={selected} reveal={answered} onSelect={answered ? undefined : setSelected} />
      {answered && (
        <div className="max-w-md space-y-2 rounded-card border border-edge bg-bg-card p-3 text-[14px]" role="status">
          <p className={`font-semibold ${selected === q.answerIndex ? 'text-success' : 'text-danger'}`}>{selected === q.answerIndex ? `✓ ${t('aptCorrect')}` : `✗ ${t('aptWrong')}`}{selected !== q.answerIndex && <span className="ml-2 font-normal text-text-secondary">{t('aptRightAnswer')}: {q.answerIndex + 1}</span>}</p>
          <p className="text-[13px] font-semibold text-text-muted">{t('aptRuleHeading')}</p>
          <ul className="list-disc space-y-1 pl-5 text-text-secondary">{explainQuestion(q, t).map((l) => <li key={l}>{l}</li>)}</ul>
        </div>
      )}
      <button type="button" className={answered ? 'btn-primary px-4 py-2 text-[14px]' : 'btn px-4 py-2 text-[14px]'} onClick={next}>{t(answered ? 'aptNextPuzzle' : 'aptNewPuzzle')}</button>
    </div>
  );
}
