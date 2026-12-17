import { Link, useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { useInterviewStore } from '@/store/interview/interview-store-with-persist';
import { useInterviewT } from '@/lib/interview-ui-strings';
import { storyWords } from '@/lib/interview/behavioral-question-filters';
import { InterviewPageHeader } from '@/components/interview/interview-page-header';
import { CompetencyChipList } from '@/components/interview/competency-chip-list';

// List of the user's STAR stories + "New story".
export function StarStoryBankPage() {
  const { lang, t } = useInterviewT();
  const stories = useInterviewStore((s) => s.stories);
  const navigate = useNavigate();
  const list = Object.values(stories).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  const create = () => {
    const id = useInterviewStore.getState().createStory(lang);
    if (id) navigate(`/interview/stories/${id}`);
    else window.alert(t('storyLimit'));
  };
  return (
    <div className="mx-auto max-w-3xl pb-16">
      <InterviewPageHeader title={t('storiesTitle')} lede={t('storiesLede')} back={{ to: '/interview', label: t('interviewTitle') }} />
      <button type="button" className="btn-primary mb-6 px-4 py-2 font-sans text-[14px]" onClick={create}>
        <Plus size={16} aria-hidden="true" /> {t('newStory')}
      </button>
      {list.length === 0 ? <p className="font-sans text-sm text-text-muted">{t('noStoriesYet')}</p> : (
        <ul className="border-t border-border-subtle">
          {list.map((s) => (
            <li key={s.id} className="border-b border-border-subtle py-3">
              <Link to={`/interview/stories/${s.id}`} className="group block font-sans">
                <p className="break-words text-[15px] font-medium text-text-primary group-hover:text-accent">{s.title || t('storyUntitled')}</p>
                <span className="mt-2 flex flex-wrap items-center gap-1.5">
                  <span className="chip border border-border-subtle uppercase">{s.lang}</span>
                  <CompetencyChipList value={s.competencies} />
                  <span className="text-[12px] text-text-muted">{t('wordCount', { n: storyWords(s) })} · {t('storiesLinked', { n: s.questionIds.length })}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
