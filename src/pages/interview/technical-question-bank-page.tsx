import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useInterviewStore } from '@/store/interview/interview-store-with-persist';
import { useInterviewT } from '@/lib/interview-ui-strings';
import { useInterviewContent } from '@/hooks/use-interview-content';
import { loadTechBanks, loadTechQuestions } from '@/lib/interview/interview-content-loader';
import { byMarket } from '@/lib/interview/dsa-problem-filters';
import { matchesText } from '@/lib/interview/tech-question-filters';
import { InterviewPageHeader } from '@/components/interview/interview-page-header';
import { InterviewContentStatus } from '@/components/interview/interview-content-status';
import { MarketFilterSelect } from '@/components/interview/market-filter-select';
import { TechQuestionRevealCard } from '@/components/interview/tech-question-reveal-card';

const load = () => Promise.all([loadTechBanks(), loadTechQuestions()]);

// One topic: market + text filter, a list of questions; one question open at a time.
export function TechnicalQuestionBankPage() {
  const { bankSlug } = useParams<{ bankSlug: string }>();
  const { lang, t } = useInterviewT();
  const market = useInterviewStore((s) => s.marketFilter);
  const [text, setText] = useState('');
  const [openId, setOpenId] = useState<string | null>(null);
  const content = useInterviewContent(load);
  const back = { to: '/interview/technical', label: t('backToTech') };
  return (
    <div className="mx-auto max-w-3xl pb-16">
      <InterviewContentStatus state={content}>
        {([banks, questions]) => {
          const bank = banks.find((b) => b.slug === bankSlug);
          if (!bank) return <InterviewPageHeader title={t('bankNotFound')} back={back} />;
          const list = byMarket(questions.filter((q) => q.topic === bank.slug), market).filter((q) => matchesText(q, text));
          return (
            <>
              <InterviewPageHeader title={bank.title[lang]} back={back} />
              <div className="mb-5 flex flex-wrap items-end gap-3 font-sans">
                <MarketFilterSelect />
                <label className="flex min-w-[12rem] flex-1 flex-col gap-1 text-[12px] text-text-muted">
                  {t('filterText')}
                  <input type="search" value={text} onChange={(e) => setText(e.target.value)} placeholder={t('filterTextPlaceholder')} maxLength={100}
                    className="rounded-btn border border-edge bg-bg-card px-2 py-1.5 text-[14px] text-text-primary placeholder:text-text-muted" />
                </label>
              </div>
              <p className="mb-2 font-sans text-sm text-text-muted">{t('techQuestionsCount', { n: list.length })}</p>
              {list.length === 0 ? <p className="font-sans text-sm text-text-muted">{t('noTechMatch')}</p> : (
                <ul className="border-t border-border-subtle">
                  {list.map((q) => <TechQuestionRevealCard key={q.id} q={q} open={openId === q.id} onToggle={() => setOpenId(openId === q.id ? null : q.id)} />)}
                </ul>
              )}
            </>
          );
        }}
      </InterviewContentStatus>
    </div>
  );
}
