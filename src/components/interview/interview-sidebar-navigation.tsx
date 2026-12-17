import { NavLink } from 'react-router-dom';
import { useInterviewStore } from '@/store/interview/interview-store-with-persist';
import { todaysReviewBatch } from '@/lib/interview/fsrs-scheduler-adapter';
import { useInterviewT, type InterviewStringKey } from '@/lib/interview-ui-strings';
import { Bot, Brain, Briefcase, CalendarCheck, Code2, Home, MessagesSquare, Network, NotebookPen, Scale, Settings, Wrench } from 'lucide-react';

const SECTIONS: { to: string; label: InterviewStringKey; icon: typeof Home; end?: boolean }[] = [
  { to: '/interview', label: 'interviewTitle', icon: Home, end: true },
  { to: '/interview/today', label: 'navToday', icon: CalendarCheck },
  { to: '/interview/dsa', label: 'navDsa', icon: Code2 },
  { to: '/interview/behavioral', label: 'navBehavioral', icon: MessagesSquare },
  { to: '/interview/technical', label: 'navTechnical', icon: Wrench },
  { to: '/interview/system-design', label: 'navSystemDesign', icon: Network },
  { to: '/interview/aptitude', label: 'navAptitude', icon: Brain },
  { to: '/interview/stories', label: 'navStories', icon: NotebookPen },
  { to: '/interview/screening', label: 'navScreening', icon: Briefcase },
  { to: '/interview/mock', label: 'navMock', icon: Bot },
  { to: '/interview/sources', label: 'navSources', icon: Scale },
  { to: '/interview/settings', label: 'navSettings', icon: Settings },
];

// Sidebar body shown under /interview/*. Later phases append sections to SECTIONS.
export default function InterviewSidebarNavigation() {
  const srs = useInterviewStore((s) => s.srs);
  const { t } = useInterviewT();
  const due = todaysReviewBatch(srs).queue.length; // what Today will show, after the daily cap

  return (
    <div className="flex-1 overflow-y-auto overscroll-contain px-3 pb-4">
      <ul>
        {SECTIONS.map(({ to, label, icon: Icon, end }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={end}
              className={({ isActive }) =>
                [
                  'my-0.5 flex items-center gap-2 rounded-btn border px-2 py-1.5 text-[13.5px]',
                  isActive
                    ? 'border-edge bg-active font-medium text-text-primary shadow-pop'
                    : 'border-transparent text-text-secondary hover:text-text-primary',
                ].join(' ')
              }
            >
              <Icon size={16} className="shrink-0" aria-hidden="true" />
              <span className="flex-1 truncate">{t(label)}</span>
              {to === '/interview/today' && due > 0 && (
                <span className="chip bg-chip-orange !px-2 !py-0 text-[11px] tabular-nums">{t('dueBadge', { n: due })}</span>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
