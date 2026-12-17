import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useInterviewStore } from '@/store/interview/interview-store-with-persist';
import { useInterviewT } from '@/lib/interview-ui-strings';
import { storiesForQuestion, suggestedStories } from '@/lib/interview/behavioral-question-filters';
import type { BehavioralQuestion } from '@/types/interview-content-types';
import { StarStoryPickerDialog } from './star-story-picker-dialog';

// "Your stories for this question": linked stories (open / unlink), link picker, and "write a new one".
export function LinkedStoriesPanel({ question }: { question: BehavioralQuestion }) {
  const stories = useInterviewStore((s) => s.stories);
  const { t } = useInterviewT();
  const navigate = useNavigate();
  const [picking, setPicking] = useState(false);
  const linked = storiesForQuestion(stories, question.id);
  const suggested = new Set(suggestedStories(stories, question).map((s) => s.id));

  const writeNew = () => {
    const { createStory, updateStory, linkStory } = useInterviewStore.getState();
    const id = createStory(question.lang);
    if (!id) return window.alert(t('storyLimit'));
    updateStory(id, { competencies: question.competencies });
    linkStory(id, question.id);
    navigate(`/interview/stories/${id}`);
  };

  return (
    <section className="font-sans">
      <h2 className="mb-2 text-[15px] font-semibold text-text-primary">{t('yourStories')}</h2>
      {linked.length === 0 ? <p className="text-[14px] text-text-muted">{t('noLinkedStories')}</p> : (
        <ul className="space-y-2">
          {linked.map((s) => (
            <li key={s.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-card border border-border-subtle bg-bg-card px-3 py-2">
              <span className="min-w-0 flex-1 break-words text-[14px] text-text-primary">{s.title || t('storyUntitled')}</span>
              <Link to={`/interview/stories/${s.id}`} className="text-[13px] text-accent underline underline-offset-[3px]">{t('openStory')}</Link>
              <button type="button" className="text-[13px] text-text-muted hover:text-danger" onClick={() => useInterviewStore.getState().unlinkStory(s.id, question.id)}>{t('unlinkStory')}</button>
            </li>
          ))}
        </ul>
      )}
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" className="btn px-3 py-1.5 text-[14px]" onClick={() => setPicking(true)}>{t('linkStory')}</button>
        <button type="button" className="btn px-3 py-1.5 text-[14px]" onClick={writeNew}>{t('writeNewStory')}</button>
      </div>
      {picking && (
        <StarStoryPickerDialog
          stories={Object.values(stories).filter((s) => !s.questionIds.includes(question.id))}
          suggestedIds={suggested}
          onPick={(id) => { useInterviewStore.getState().linkStory(id, question.id); setPicking(false); }}
          onClose={() => setPicking(false)}
        />
      )}
    </section>
  );
}
