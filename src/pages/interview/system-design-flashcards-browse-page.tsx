import { useParams } from 'react-router-dom';
import { useInterviewT } from '@/lib/interview-ui-strings';
import { useInterviewContent } from '@/hooks/use-interview-content';
import { loadFlashcards } from '@/lib/interview/interview-content-loader';
import { InterviewPageHeader } from '@/components/interview/interview-page-header';
import { InterviewContentStatus } from '@/components/interview/interview-content-status';
import { DECK_TITLE, isDeck } from '@/components/interview/flashcard-deck-card';
import { ProseMarkdownRenderer } from '@/components/topic/prose-markdown-renderer';

// Browse one deck: concept list, each expands to the primer's text (untrusted markdown, no images).
export function SystemDesignFlashcardsBrowsePage() {
  const { deck } = useParams<{ deck: string }>();
  const { t } = useInterviewT();
  const content = useInterviewContent(loadFlashcards);
  const back = { to: '/interview/system-design', label: t('backToFc') };
  if (!isDeck(deck)) return <div className="mx-auto max-w-3xl"><InterviewPageHeader title={t('fcDeckNotFound')} back={back} /></div>;
  return (
    <div className="mx-auto max-w-3xl pb-16">
      <InterviewPageHeader title={t(DECK_TITLE[deck])} back={back} />
      <InterviewContentStatus state={content}>
        {(cards) => (
          <>
            <ul className="border-t border-border-subtle">
              {cards.filter((c) => c.deck === deck).map((c) => (
                <li key={c.id} className="border-b border-border-subtle py-3">
                  <details className="font-sans">
                    <summary className="cursor-pointer text-[15px] text-text-primary">{c.front}</summary>
                    <ProseMarkdownRenderer text={c.back} className="mt-3 text-[14.5px]" untrusted />
                  </details>
                </li>
              ))}
            </ul>
            <p className="mt-4 font-sans text-[12.5px] text-text-muted"><ProseMarkdownRenderer text={t('fcAttribution')} inline /></p>
          </>
        )}
      </InterviewContentStatus>
    </div>
  );
}
