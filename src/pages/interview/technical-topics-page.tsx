import { Link } from 'react-router-dom';
import { useInterviewStore } from '@/store/interview/interview-store-with-persist';
import { useInterviewT } from '@/lib/interview-ui-strings';
import { useInterviewContent } from '@/hooks/use-interview-content';
import { loadTechBanks, loadTechQuestions } from '@/lib/interview/interview-content-loader';
import { byMarket } from '@/lib/interview/dsa-problem-filters';
import { countByTopic } from '@/lib/interview/tech-question-filters';
import { InterviewPageHeader } from '@/components/interview/interview-page-header';
import { InterviewContentStatus } from '@/components/interview/interview-content-status';
import { MarketFilterSelect } from '@/components/interview/market-filter-select';

const load = () => Promise.all([loadTechBanks(), loadTechQuestions()]);

// Topic cards: question count (after the market filter), how many are in your review queue and how many are due.
export function TechnicalTopicsPage() {
  const { lang, t } = useInterviewT();
  const market = useInterviewStore((s) => s.marketFilter);
  const srs = useInterviewStore((s) => s.srs);
  const content = useInterviewContent(load);
  return (
    <div className="mx-auto max-w-3xl pb-16">
      <InterviewPageHeader title={t('techTitle')} lede={t('techLede')} back={{ to: '/interview', label: t('interviewTitle') }} />
      <div className="mb-6 font-sans"><MarketFilterSelect /></div>
      <InterviewContentStatus state={content}>
        {([banks, questions]) => {
          const byTopic = countByTopic(byMarket(questions, market));
          const now = Date.now();
          return (
            <ul className="grid gap-3 sm:grid-cols-2">
              {banks.filter((b) => byTopic.has(b.slug)).map((b) => {
                const qs = byTopic.get(b.slug) ?? [];
                const enrolled = qs.filter((q) => srs[`qa:${q.id}`]);
                const due = enrolled.filter((q) => Date.parse(srs[`qa:${q.id}`].due) <= now).length;
                return (
                  <li key={b.slug}>
                    <Link to={`/interview/technical/${b.slug}`} className="btn group !block p-4 text-left font-sans">
                      <span className="block text-[15px] font-semibold text-text-primary group-hover:text-accent">{b.title[lang]}</span>
                      <span className="mt-1 block text-[13px] text-text-secondary">{t('techQuestionsCount', { n: qs.length })}</span>
                      <span className="mt-1 block text-[12.5px] text-text-muted">
                        {t('techInReview', { n: enrolled.length })}{due > 0 && <span className="ml-2 text-accent">{t('techDueCount', { n: due })}</span>}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          );
        }}
      </InterviewContentStatus>
    </div>
  );
}
