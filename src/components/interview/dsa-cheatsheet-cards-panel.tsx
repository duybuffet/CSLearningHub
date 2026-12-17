import { useState } from 'react';
import { useInterviewT } from '@/lib/interview-ui-strings';
import { useInterviewContent } from '@/hooks/use-interview-content';
import { loadDsaCheatsheetCards } from '@/lib/interview/interview-content-loader';
import { TechQuestionRevealCard } from './tech-question-reveal-card';

// Collapsed list of cheatsheet cards (corner cases, techniques) for one DSA pattern; each can be rated into review.
export function DsaCheatsheetCardsPanel({ pattern }: { pattern: string }) {
  const { t } = useInterviewT();
  const [openId, setOpenId] = useState<string | null>(null);
  const content = useInterviewContent(loadDsaCheatsheetCards);
  if (content.status !== 'ready') return null; // optional extra: stay quiet while loading or offline
  const cards = content.data.filter((c) => c.dsaPattern === pattern);
  if (cards.length === 0) return null;
  return (
    <details className="mb-6 font-sans">
      <summary className="cursor-pointer text-[14.5px] font-semibold text-text-primary">{t('cheatsheetCards')} ({cards.length})</summary>
      <p className="mt-1 text-[12.5px] text-text-muted">{t('cheatsheetNote')}</p>
      <ul className="mt-2 border-t border-border-subtle">
        {cards.map((c) => <TechQuestionRevealCard key={c.id} q={c} open={openId === c.id} onToggle={() => setOpenId(openId === c.id ? null : c.id)} />)}
      </ul>
    </details>
  );
}
