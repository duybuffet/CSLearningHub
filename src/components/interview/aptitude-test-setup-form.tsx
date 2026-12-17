import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useInterviewStore } from '@/store/interview/interview-store-with-persist';
import { useInterviewT } from '@/lib/interview-ui-strings';
import { APTITUDE_SECTIONS } from '@/lib/interview/aptitude/aptitude-test-composer';
import { MAX_APTITUDE_QUESTIONS } from '@/store/interview/aptitude-runs-state-validation';
import type { AptitudeConfig, AptitudePreset, AptitudeSection } from '@/types/interview-content-types';
import { SECTION_LABEL } from './aptitude-practice-panel';

const field = 'mt-1 w-24 rounded-btn border border-edge bg-bg-primary p-2 text-[14.5px] text-text-primary';

// Preset cards (each starts a test) plus a custom form. Starting stores seed + config; questions are rebuilt from those.
export function AptitudeTestSetupForm({ presets }: { presets: AptitudePreset[] }) {
  const { lang, t } = useInterviewT();
  const navigate = useNavigate();
  const [sections, setSections] = useState<AptitudeSection[]>([...APTITUDE_SECTIONS]);
  const [count, setCount] = useState(10);
  const [minutes, setMinutes] = useState(10);
  const [difficulty, setDifficulty] = useState<1 | 2 | 3>(2);

  const start = (preset: string, config: AptitudeConfig, mins: number) => {
    const id = useInterviewStore.getState().startAptitudeRun({ preset, config, limitSec: Math.round(mins * 60) });
    navigate(`/interview/aptitude/test/${id}`);
  };
  const toggle = (s: AptitudeSection) => setSections((cur) => (cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s]));
  const clamp = (n: number, max: number) => Math.min(max, Math.max(1, Math.round(n) || 1));

  return (
    <div className="space-y-4 font-sans">
      <ul className="grid gap-3 sm:grid-cols-3">
        {presets.map((p) => (
          <li key={p.id} className="flex flex-col gap-2 rounded-card border border-edge bg-bg-card p-3 shadow-pop">
            <p className="text-[15px] font-semibold text-text-primary">{p.label[lang]}</p>
            <p className="flex-1 text-[13px] text-text-secondary">{p.sections.map((s) => t(SECTION_LABEL[s])).join(', ')}</p>
            <p className="text-[12.5px] text-text-muted">{t('aptPresetMeta', { n: p.count, min: p.minutes, d: p.difficulty })}</p>
            <button type="button" className="btn-primary px-3 py-1.5 text-[14px]" onClick={() => start(p.id, { sections: p.sections, count: p.count, difficulty: p.difficulty }, p.minutes)}>{t('aptStartTest')}</button>
          </li>
        ))}
      </ul>
      <form className="space-y-3 rounded-card border border-edge bg-bg-card p-3" onSubmit={(e) => { e.preventDefault(); if (sections.length) start('custom', { sections, count, difficulty }, minutes); }}>
        <p className="text-[15px] font-semibold text-text-primary">{t('aptCustom')}</p>
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          {APTITUDE_SECTIONS.map((s) => (
            <label key={s} className="flex items-center gap-1.5 text-[13.5px] text-text-secondary">
              <input type="checkbox" checked={sections.includes(s)} onChange={() => toggle(s)} />
              {t(SECTION_LABEL[s])}
            </label>
          ))}
        </div>
        <div className="flex flex-wrap gap-4">
          <label className="block text-[13px] text-text-muted">{t('aptCustomCount')}
            <input type="number" min={1} max={MAX_APTITUDE_QUESTIONS} value={count} onChange={(e) => setCount(clamp(e.target.valueAsNumber, MAX_APTITUDE_QUESTIONS))} className={`${field} block`} />
          </label>
          <label className="block text-[13px] text-text-muted">{t('aptCustomMinutes')}
            <input type="number" min={1} max={240} value={minutes} onChange={(e) => setMinutes(clamp(e.target.valueAsNumber, 240))} className={`${field} block`} />
          </label>
          <label className="block text-[13px] text-text-muted">{t('aptLevelLabel')}
            <select value={difficulty} onChange={(e) => setDifficulty(Number(e.target.value) as 1 | 2 | 3)} className={`${field} block w-56`}>
              {[1, 2, 3].map((n) => <option key={n} value={n}>{t('aptLevelOption', { n })}</option>)}
            </select>
          </label>
        </div>
        <button type="submit" className="btn px-4 py-2 text-[14px]" disabled={sections.length === 0}>{t('aptStartTest')}</button>
      </form>
    </div>
  );
}
