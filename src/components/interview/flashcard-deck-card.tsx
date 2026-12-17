import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useInterviewStore } from '@/store/interview/interview-store-with-persist';
import { useInterviewT, type InterviewStringKey } from '@/lib/interview-ui-strings';
import type { Flashcard, FlashcardDeck } from '@/types/interview-content-types';

export const DECK_ORDER: FlashcardDeck[] = ['sdp-system-design', 'sdp-exercises', 'sdp-oo-design'];
export const DECK_TITLE: Record<FlashcardDeck, InterviewStringKey> = { 'sdp-system-design': 'deckSdpSystemDesign', 'sdp-exercises': 'deckSdpExercises', 'sdp-oo-design': 'deckSdpOoDesign' };
export const FLASHCARD_SPREAD_DAYS = 14;
export const isDeck = (v: string | undefined): v is FlashcardDeck => DECK_ORDER.includes(v as FlashcardDeck);

// One deck: count, how many are already in review, "Add whole deck" (due dates spread over 14 days) and browse.
export function FlashcardDeckCard({ deck, cards }: { deck: FlashcardDeck; cards: Flashcard[] }) {
  const { t } = useInterviewT();
  const srs = useInterviewStore((s) => s.srs);
  const [added, setAdded] = useState<number | null>(null);
  const inReview = cards.filter((c) => srs[`fc:${c.id}`]).length;
  const add = () => setAdded(useInterviewStore.getState().enrollMany(cards.map((c) => `fc:${c.id}`), FLASHCARD_SPREAD_DAYS));
  return (
    <li className="rounded-card border border-edge bg-bg-card p-4 font-sans">
      <h3 className="text-[15px] font-semibold text-text-primary">{t(DECK_TITLE[deck])}</h3>
      <p className="mt-1 text-[13px] text-text-muted">{t('fcCards', { n: cards.length })} · {t('techInReview', { n: inReview })}</p>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        {inReview < cards.length ? (
          <button type="button" className="btn-primary px-3 py-1.5 text-[14px]" onClick={add}>{t('fcAddDeck')}</button>
        ) : (
          <span className="text-[13px] text-success">{t('fcAllInReview')}</span>
        )}
        <Link to={`/interview/system-design/flashcards/${deck}`} className="text-[14px] text-accent underline underline-offset-[3px]">{t('fcBrowse')}</Link>
      </div>
      {added !== null && added > 0 && <p role="status" className="mt-2 text-[13px] text-success">{t('fcAdded', { n: added, days: FLASHCARD_SPREAD_DAYS })}</p>}
    </li>
  );
}
