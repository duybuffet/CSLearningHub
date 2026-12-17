import { useNavigate, useParams } from 'react-router-dom';
import { useInterviewStore } from '@/store/interview/interview-store-with-persist';
import { useInterviewT } from '@/lib/interview-ui-strings';
import { useInterviewContent } from '@/hooks/use-interview-content';
import { loadBehavioralQuestions } from '@/lib/interview/interview-content-loader';
import { InterviewPageHeader } from '@/components/interview/interview-page-header';
import { StarStoryEditorForm } from '@/components/interview/star-story-editor-form';

// Edit one story; fields autosave. Question titles for the linked list load lazily.
export function StarStoryEditPage() {
  const { storyId } = useParams<{ storyId: string }>();
  const { t } = useInterviewT();
  const story = useInterviewStore((s) => (storyId ? s.stories[storyId] : undefined));
  const content = useInterviewContent(loadBehavioralQuestions);
  const navigate = useNavigate();
  const back = { to: '/interview/stories', label: t('backToStories') };
  if (!story) return <div className="mx-auto max-w-3xl pb-16"><InterviewPageHeader title={t('storyNotFound')} back={back} /></div>;
  const remove = () => {
    if (!window.confirm(t('deleteStoryConfirm'))) return;
    navigate('/interview/stories', { replace: true });
    useInterviewStore.getState().deleteStory(story.id);
  };
  return (
    <div className="mx-auto max-w-3xl pb-16">
      <InterviewPageHeader title={story.title || t('storyUntitled')} back={back} />
      <StarStoryEditorForm story={story} questions={content.status === 'ready' ? content.data : []} />
      <button type="button" className="mt-8 font-sans text-sm text-text-muted hover:text-danger" onClick={remove}>{t('deleteStory')}</button>
    </div>
  );
}
