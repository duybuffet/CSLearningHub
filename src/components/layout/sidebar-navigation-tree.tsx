import { lazy, Suspense, useState } from 'react';
import { Link, NavLink, useMatch, useParams } from 'react-router-dom';
import { getCurriculum, topicIdFor, topicsInPhase } from '@/lib/content-loader';
import { overallCompletion } from '@/lib/completion-progress-helpers';
import { useProgressStore } from '@/store/progress-store-with-persist';
import type { CurriculumPhase } from '@/types/content-schema-types';
import { useT } from '@/lib/ui-strings';
import { localizedPhaseTitle, localizedTopicTitle } from '@/lib/translation-overlay';
import { LanguageSwitch } from '@/components/ui/language-switch';
import { ThemeToggleButton } from '@/components/ui/theme-toggle-button';
import { SearchTriggerButton } from '@/components/search/search-trigger-button';
import { partColor } from '@/lib/part-colors';
import { LearnInterviewAreaSwitch } from './learn-interview-area-switch';
import { useDesktopSidebar } from '@/store/desktop-sidebar-store';
import { ChevronRight, CircleCheck, FileText, Folder, PanelLeftClose } from 'lucide-react';

// Interview sidebar body is its own chunk so Learn readers never download it.
const InterviewSidebarNavigation = lazy(() => import('@/components/interview/interview-sidebar-navigation'));

function PartSection({ phase, partNumber, defaultOpen }: { phase: CurriculumPhase; partNumber: number; defaultOpen: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const progress = useProgressStore((s) => s.progress);
  const { lang } = useT();
  const partTitle = localizedPhaseTitle(phase.id, phase.title, lang);
  const chapters = topicsInPhase(phase.id);
  const readCount = chapters.filter((c) => progress[topicIdFor(c.phaseId, c.slug)]?.read).length;
  const color = partColor(partNumber - 1);

  return (
    <div>
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center gap-2 rounded-btn px-2 py-1.5 text-left text-[13.5px] text-text-primary hover:bg-bg-panel"
        aria-expanded={open}
      >
        <ChevronRight size={14} strokeWidth={2} className={`shrink-0 text-text-muted transition-transform ${open ? 'rotate-90' : ''}`} aria-hidden="true" />
        <Folder size={17} fill={color} stroke={color} className="shrink-0" aria-hidden="true" />
        <span className="flex-1 truncate font-medium" title={partTitle}>
          {String(partNumber).padStart(2, '0')}. {partTitle}
        </span>
        <span className="shrink-0 text-[11px] tabular-nums text-text-muted">
          {readCount}/{chapters.length}
        </span>
      </button>

      {open && (
        <ol className="mb-2 ml-[15px] mt-0.5 border-l border-border-subtle pl-2">
          {chapters.map((c) => {
            const title = localizedTopicTitle(c.file, c.title, lang);
            const isRead = progress[topicIdFor(c.phaseId, c.slug)]?.read ?? false;
            return (
              <li key={c.slug}>
                <NavLink
                  to={c.href}
                  className={({ isActive }) =>
                    [
                      'my-0.5 flex items-center gap-2 rounded-btn border px-2 py-1 text-[13px] leading-snug',
                      isActive
                        ? 'border-edge bg-active font-medium text-text-primary shadow-pop'
                        : 'border-transparent text-text-secondary hover:text-text-primary',
                    ].join(' ')
                  }
                >
                  {isRead ? (
                    <CircleCheck size={14} className="shrink-0 text-success" aria-label="Read" />
                  ) : (
                    <FileText size={14} className="shrink-0 text-text-muted" aria-hidden="true" />
                  )}
                  <span className="flex-1 truncate" title={title}>
                    {title}
                  </span>
                </NavLink>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}

export function SidebarNavigationTree() {
  const curriculum = getCurriculum();
  const progress = useProgressStore((s) => s.progress);
  const { pct, read, total } = overallCompletion(curriculum, progress);
  const { t } = useT();
  // Expand the part being read (fallback: first part on the home page)
  const { phaseId } = useParams<{ phaseId?: string }>();
  const inInterview = useMatch('/interview/*') !== null;
  const toggleCollapsed = useDesktopSidebar((s) => s.toggleCollapsed);

  return (
    <nav className="flex h-full flex-col font-sans" aria-label={t('contents')}>
      <div className="flex items-center gap-2 px-4 pb-4 pr-12 pt-4 md:pr-4">
        <Link to="/" className="min-w-0 flex-1 truncate font-serif text-[15.5px] font-bold text-text-primary hover:text-accent">
          CS Learning <span className="marker-underline">Hub</span>
        </Link>
        {/* Desktop only — phones have the switch in the top bar */}
        <div className="hidden items-center gap-2 md:flex">
          <LanguageSwitch />
          <ThemeToggleButton />
          <button onClick={toggleCollapsed} className="ctl px-2" aria-label={t('hideSidebar')} title={t('hideSidebar')}>
            <PanelLeftClose size={17} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="px-4 pb-3">
        <LearnInterviewAreaSwitch />
      </div>

      {inInterview ? (
        <Suspense fallback={<div className="flex-1" />}>
          <InterviewSidebarNavigation />
        </Suspense>
      ) : (
        <>
      <div className="px-4 pb-3">
        <SearchTriggerButton />
      </div>

      <div className="flex-1 overflow-y-auto overscroll-contain px-3 pb-4">
        {curriculum.phases.map((phase, i) => (
          <PartSection
            key={phase.id}
            phase={phase}
            partNumber={i + 1}
            defaultOpen={phaseId ? phase.id === phaseId : i === 0}
          />
        ))}
      </div>

      <div className="border-t border-border-subtle px-4 py-3">
        <div className="rounded-card border border-border-subtle bg-bg-card px-3 py-2.5">
          <p className="flex justify-between text-[11px] font-semibold uppercase tracking-wide text-text-primary">
            <span>{t('progress')}</span>
            <span className="tabular-nums">{read} / {total}</span>
          </p>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full border border-edge/70 bg-bg-panel" aria-hidden="true">
            <div className="h-full bg-marker" style={{ width: `${pct}%` }} />
          </div>
        </div>
      </div>
        </>
      )}
    </nav>
  );
}
