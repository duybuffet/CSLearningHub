import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useInterviewStore } from '@/store/interview/interview-store-with-persist';
import { useInterviewT, type InterviewStringKey } from '@/lib/interview-ui-strings';
import { storyWords } from '@/lib/interview/behavioral-question-filters';
import { MAX_STORY_FIELD, MAX_STORY_TITLE } from '@/store/interview/interview-state-migrations';
import type { BehavioralQuestion } from '@/types/interview-content-types';
import type { StarStory } from '@/types/interview-store-types';
import type { StoryPatch } from '@/store/interview/story-bank-slice';
import { CompetencyChipList } from './competency-chip-list';

const FIELDS: { key: 'situation' | 'task' | 'action' | 'result' | 'reflection'; label: InterviewStringKey; ph: InterviewStringKey }[] = [
  { key: 'situation', label: 'fieldSituation', ph: 'phSituation' },
  { key: 'task', label: 'fieldTask', ph: 'phTask' },
  { key: 'action', label: 'fieldAction', ph: 'phAction' },
  { key: 'result', label: 'fieldResult', ph: 'phResult' },
  { key: 'reflection', label: 'fieldReflection', ph: 'phReflection' },
];
const input = 'w-full rounded-btn border border-edge bg-bg-primary p-2 text-[14.5px] text-text-primary placeholder:text-text-muted';

// Every field saves on change (store-controlled inputs), never on blur, so nothing is lost on navigation.
export function StarStoryEditorForm({ story, questions }: { story: StarStory; questions: BehavioralQuestion[] }) {
  const { t } = useInterviewT();
  const { updateStory: save, unlinkStory } = useInterviewStore.getState();
  // Saving serialises the whole store on every keystroke; a full/blocked localStorage throws out of the handler.
  // Keep the text in memory (it is already set) and show a small non-blocking warning instead of failing silently.
  const [saveFailed, setSaveFailed] = useState(false);
  const updateStory = (id: string, patch: StoryPatch) => {
    try {
      save(id, patch);
      setSaveFailed(false);
    } catch {
      setSaveFailed(true);
    }
  };
  const words = storyWords(story);
  const linked = story.questionIds.map((id) => questions.find((q) => q.id === id)).filter((q): q is BehavioralQuestion => !!q);
  const toggle = (c: StarStory['competencies'][number]) =>
    updateStory(story.id, { competencies: story.competencies.includes(c) ? story.competencies.filter((x) => x !== c) : [...story.competencies, c] });

  return (
    <form className="space-y-5 font-sans" onSubmit={(e) => e.preventDefault()}>
      <label className="block text-[13px] text-text-muted">
        {t('fieldTitle')}
        <input value={story.title} maxLength={MAX_STORY_TITLE} placeholder={t('phTitle')} onChange={(e) => updateStory(story.id, { title: e.target.value })} className={`${input} mt-1`} />
      </label>
      <label className="block text-[13px] text-text-muted">
        {t('fieldLang')}
        <select value={story.lang} onChange={(e) => updateStory(story.id, { lang: e.target.value === 'vi' ? 'vi' : 'en' })} className={`${input} mt-1 sm:w-48`}>
          <option value="en">{t('langEnglish')}</option>
          <option value="vi">{t('langVietnamese')}</option>
        </select>
      </label>
      {FIELDS.map(({ key, label, ph }) => (
        <label key={key} className="block text-[13px] text-text-muted">
          {t(label)}
          <textarea value={story[key] ?? ''} maxLength={MAX_STORY_FIELD} rows={key === 'action' ? 6 : 4} placeholder={t(ph)}
            onChange={(e) => updateStory(story.id, { [key]: e.target.value })} className={`${input} mt-1`} />
        </label>
      ))}
      <p className="text-[12.5px] text-text-muted" role="status">{t('storyWordHint', { n: words })} · {t('storyAutosave')}</p>
      {saveFailed && <p className="text-[12.5px] text-danger" role="alert">{t('storyNotSaved')}</p>}
      <div>
        <p className="mb-2 text-[13px] text-text-muted">{t('storyCompetencies')}</p>
        <CompetencyChipList value={story.competencies} onToggle={toggle} />
      </div>
      <div>
        <p className="mb-2 text-[13px] text-text-muted">{t('storyQuestions')}</p>
        {linked.length === 0 ? <p className="text-[13.5px] text-text-muted">{t('storyNoQuestions')}</p> : (
          <ul className="space-y-1.5">
            {linked.map((q) => (
              <li key={q.id} className="flex items-baseline gap-3 text-[14px]">
                <Link to={`/interview/behavioral/${q.id}`} className="min-w-0 flex-1 break-words text-accent underline underline-offset-[3px]">{q.text}</Link>
                <button type="button" className="shrink-0 text-[13px] text-text-muted hover:text-danger" onClick={() => unlinkStory(story.id, q.id)}>{t('unlinkStory')}</button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </form>
  );
}
