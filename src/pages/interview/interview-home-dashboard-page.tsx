import { Link } from 'react-router-dom';
import { Bot, Brain, Briefcase, CalendarCheck, Code2, MessagesSquare, Network, NotebookPen, Scale, Settings, Wrench } from 'lucide-react';
import { useInterviewStore } from '@/store/interview/interview-store-with-persist';
import { todaysReviewBatch } from '@/lib/interview/fsrs-scheduler-adapter';
import { useInterviewT, type InterviewStringKey } from '@/lib/interview-ui-strings';
import { InterviewPageHeader } from '@/components/interview/interview-page-header';
import { MarketFilterSelect } from '@/components/interview/market-filter-select';

const SECTIONS: { to: string; title: InterviewStringKey; hint: InterviewStringKey; icon: typeof Code2 }[] = [
  { to: '/interview/dsa', title: 'navDsa', hint: 'sectionDsaHint', icon: Code2 },
  { to: '/interview/behavioral', title: 'navBehavioral', hint: 'sectionBehavioralHint', icon: MessagesSquare },
  { to: '/interview/technical', title: 'navTechnical', hint: 'sectionTechnicalHint', icon: Wrench },
  { to: '/interview/system-design', title: 'navSystemDesign', hint: 'sectionSystemDesignHint', icon: Network },
  { to: '/interview/aptitude', title: 'navAptitude', hint: 'sectionAptitudeHint', icon: Brain },
  { to: '/interview/stories', title: 'navStories', hint: 'sectionStoriesHint', icon: NotebookPen },
  { to: '/interview/screening', title: 'navScreening', hint: 'sectionScreeningHint', icon: Briefcase },
  { to: '/interview/mock', title: 'navMock', hint: 'sectionMockHint', icon: Bot },
  { to: '/interview/today', title: 'navToday', hint: 'sectionTodayHint', icon: CalendarCheck },
  { to: '/interview/sources', title: 'navSources', hint: 'sectionSourcesHint', icon: Scale },
  { to: '/interview/settings', title: 'navSettings', hint: 'sectionSettingsHint', icon: Settings },
];

export function InterviewHomeDashboardPage() {
  const srs = useInterviewStore((s) => s.srs);
  const { t } = useInterviewT();
  const due = todaysReviewBatch(srs).queue.length; // what Today will show, after the daily cap

  return (
    <div className="mx-auto max-w-3xl pb-16">
      <InterviewPageHeader title={t('interviewTitle')} lede={t('interviewLede')} />

      <div className="mb-8 flex flex-wrap items-center gap-4 rounded-card border border-edge bg-bg-card p-4 font-sans shadow-pop">
        <p className="min-w-0 flex-1 text-[15px] text-text-primary">{due > 0 ? t('dueToday', { n: due }) : t('nothingDue')}</p>
        {due > 0 && <Link to="/interview/today" className="btn-primary px-4 py-2 text-[14px]">{t('startReview')}</Link>}
      </div>

      <div className="mb-6 flex flex-wrap items-center gap-3 font-sans text-sm text-text-muted">
        {t('marketFilter')}
        <MarketFilterSelect />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {SECTIONS.map(({ to, title, hint, icon: Icon }) => (
          <Link key={to} to={to} className="btn group !items-start !justify-start gap-3 p-4 text-left font-sans">
            <Icon size={20} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
            <span className="min-w-0">
              <span className="block text-[15px] font-semibold text-text-primary group-hover:text-accent">{t(title)}</span>
              <span className="mt-1 block text-[13px] leading-snug text-text-secondary">{t(hint)}</span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
