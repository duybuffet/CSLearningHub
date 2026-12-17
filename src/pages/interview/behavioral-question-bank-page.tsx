import { useSearchParams } from 'react-router-dom';
import { useInterviewStore } from '@/store/interview/interview-store-with-persist';
import { useInterviewT } from '@/lib/interview-ui-strings';
import { useInterviewContent } from '@/hooks/use-interview-content';
import { useCompetencyLabel } from '@/hooks/use-competency-labels';
import { loadBehavioralQuestions } from '@/lib/interview/interview-content-loader';
import { byMarket } from '@/lib/interview/dsa-problem-filters';
import { COMPETENCIES } from '@/lib/interview/behavioral-competencies';
import { filterQuestions, isKind, KINDS, parseCompetency, storiesForQuestion } from '@/lib/interview/behavioral-question-filters';
import { InterviewPageHeader } from '@/components/interview/interview-page-header';
import { InterviewContentStatus } from '@/components/interview/interview-content-status';
import { MarketFilterSelect } from '@/components/interview/market-filter-select';
import { BehavioralQuestionCard, KIND_LABEL } from '@/components/interview/behavioral-question-card';

const selectCls = 'rounded-btn border border-edge bg-bg-card px-2 py-1.5 text-[13.5px] text-text-primary';

// Behavioral / situational / EQ / HR questions: filter by competency + type (URL params) and the global market filter.
export function BehavioralQuestionBankPage() {
  const { t } = useInterviewT();
  const label = useCompetencyLabel();
  const [params, setParams] = useSearchParams();
  const market = useInterviewStore((s) => s.marketFilter);
  const stories = useInterviewStore((s) => s.stories);
  const content = useInterviewContent(loadBehavioralQuestions);
  const kindParam = params.get('kind');
  const filters = { competency: parseCompetency(params.get('c')), kind: isKind(kindParam) ? kindParam : ('all' as const) };
  const set = (k: string, v: string) => {
    const next = new URLSearchParams(params);
    if (v === 'all') next.delete(k);
    else next.set(k, v);
    setParams(next, { replace: true });
  };
  const search = params.toString() ? `?${params.toString()}` : '';

  return (
    <div className="mx-auto max-w-3xl pb-16">
      <InterviewPageHeader title={t('bqTitle')} lede={t('bqLede')} back={{ to: '/interview', label: t('interviewTitle') }} />
      <div className="mb-6 flex flex-wrap items-end gap-3 font-sans">
        <MarketFilterSelect />
        <label className="flex flex-col gap-1 text-[12px] text-text-muted">
          {t('filterCompetency')}
          <select value={filters.competency} onChange={(e) => set('c', e.target.value)} className={selectCls}>
            <option value="all">{t('all')}</option>
            {COMPETENCIES.map((c) => <option key={c} value={c}>{label(c)}</option>)}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-[12px] text-text-muted">
          {t('filterKind')}
          <select value={filters.kind} onChange={(e) => set('kind', e.target.value)} className={selectCls}>
            <option value="all">{t('all')}</option>
            {KINDS.map((k) => <option key={k} value={k}>{t(KIND_LABEL[k])}</option>)}
          </select>
        </label>
      </div>
      <InterviewContentStatus state={content}>
        {(all) => {
          const list = filterQuestions(byMarket(all, market), filters);
          return (
            <>
              <p className="mb-2 font-sans text-sm text-text-muted">{t('questionsCount', { n: list.length })}</p>
              {list.length === 0 ? <p className="font-sans text-sm text-text-muted">{t('noQuestionsMatch')}</p> : (
                <ul className="border-t border-border-subtle">
                  {list.map((q) => <BehavioralQuestionCard key={q.id} question={q} linked={storiesForQuestion(stories, q.id).length} search={search} />)}
                </ul>
              )}
            </>
          );
        }}
      </InterviewContentStatus>
    </div>
  );
}
