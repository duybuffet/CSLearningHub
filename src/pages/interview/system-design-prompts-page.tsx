import { Link } from 'react-router-dom';
import { useInterviewStore } from '@/store/interview/interview-store-with-persist';
import { useInterviewT } from '@/lib/interview-ui-strings';
import { useInterviewContent } from '@/hooks/use-interview-content';
import { loadFlashcards, loadSdPrompts } from '@/lib/interview/interview-content-loader';
import { byMarket } from '@/lib/interview/dsa-problem-filters';
import { InterviewPageHeader } from '@/components/interview/interview-page-header';
import { InterviewContentStatus } from '@/components/interview/interview-content-status';
import { MarketFilterSelect } from '@/components/interview/market-filter-select';
import { DECK_ORDER, FlashcardDeckCard } from '@/components/interview/flashcard-deck-card';
import { ProseMarkdownRenderer } from '@/components/topic/prose-markdown-renderer';

const load = () => Promise.all([loadSdPrompts(), loadFlashcards()]);

export function SystemDesignPromptsPage() {
  const { t } = useInterviewT();
  const market = useInterviewStore((s) => s.marketFilter);
  const attempts = useInterviewStore((s) => s.sdAttempts);
  const content = useInterviewContent(load);
  return (
    <div className="mx-auto max-w-3xl pb-16">
      <InterviewPageHeader title={t('sdTitle')} lede={t('sdLede')} back={{ to: '/interview', label: t('interviewTitle') }} />
      <div className="mb-6 font-sans"><MarketFilterSelect /></div>
      <InterviewContentStatus state={content}>
        {([prompts, cards]) => (
          <>
            <h2 className="mb-2 font-sans text-[15px] font-semibold text-text-primary">{t('sdPromptsHeading')}</h2>
            <ul className="mb-10 border-t border-border-subtle">
              {byMarket(prompts, market).map((p) => (
                <li key={p.id} className="border-b border-border-subtle py-3">
                  <Link to={`/interview/system-design/${p.id}`} className="group block font-sans">
                    <span className="block text-[15px] leading-snug text-text-primary group-hover:text-accent">{p.title}</span>
                    <span className="mt-2 flex flex-wrap items-center gap-1.5">
                      <span className="chip bg-chip-orange">{t(p.difficulty === 'core' ? 'diffCore' : 'diffAdvanced')}</span>
                      {p.market !== 'global' && <span className="chip border border-border-subtle">{t('marketVn')}</span>}
                      {(attempts[p.id]?.length ?? 0) > 0 && <span className="text-[12px] text-success">{t('sdPracticed', { n: attempts[p.id].length })}</span>}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <h2 className="font-sans text-[15px] font-semibold text-text-primary">{t('fcTitle')}</h2>
            <p className="mb-3 mt-1 font-sans text-[13.5px] text-text-secondary">{t('fcLede')}</p>
            <ul className="grid gap-3 sm:grid-cols-2">
              {DECK_ORDER.map((d) => <FlashcardDeckCard key={d} deck={d} cards={cards.filter((c) => c.deck === d)} />)}
            </ul>
            <p className="mt-3 font-sans text-[12.5px] text-text-muted"><ProseMarkdownRenderer text={t('fcAttribution')} inline /></p>
          </>
        )}
      </InterviewContentStatus>
    </div>
  );
}
