import { Link } from 'react-router-dom';
import type { CurriculumPhase, TopicProgress } from '@/types/content-schema-types';
import { topicIdFor, topicsInPhase } from '@/lib/content-loader';
import { localizedPhaseTitle, localizedTopicTitle } from '@/lib/translation-overlay';
import { useT } from '@/lib/ui-strings';
import { FurtherReadingLinkList } from '@/components/ui/further-reading-link-list';
import { partColor } from '@/lib/part-colors';
import { ChevronDown, CircleCheck, Folder } from 'lucide-react';

interface TableOfContentsPartProps {
  phase: CurriculumPhase;
  partNumber: number;
  progress: Record<string, TopicProgress>;
  open: boolean;
  onToggle: () => void;
}

// One "part" of the book: numbered heading with read count, chapters listed beneath.
// Chapters you've read get a highlighter stroke, like a marked-up textbook.
export function TableOfContentsPart({ phase, partNumber, progress, open, onToggle }: TableOfContentsPartProps) {
  const chapters = topicsInPhase(phase.id);
  const readCount = chapters.filter((c) => progress[topicIdFor(c.phaseId, c.slug)]?.read).length;
  const listId = `part-${phase.id}`;
  const { lang, t } = useT();

  return (
    <section className="border-t border-border-subtle">
      <button
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={listId}
        className="group flex w-full items-center gap-3 py-4 text-left"
      >
        <Folder size={20} fill={partColor(partNumber - 1)} stroke={partColor(partNumber - 1)} className="shrink-0" aria-hidden="true" />
        <span className="w-7 shrink-0 font-serif text-[16px] leading-none text-text-muted sm:text-[17px]">{String(partNumber).padStart(2, '0')}</span>
        <span className="min-w-0 flex-1 font-serif text-[17px] font-bold leading-tight text-text-primary sm:text-[18px] group-hover:text-accent">
          {localizedPhaseTitle(phase.id, phase.title, lang)}
        </span>
        <span className="shrink-0 font-sans text-sm tabular-nums text-text-muted">
          {readCount > 0 ? t('partRead', { read: readCount, n: chapters.length }) : t('partChapters', { n: chapters.length })}
        </span>
        <ChevronDown size={15} className={`shrink-0 text-text-muted transition-transform duration-200 ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>

      <ol id={listId} hidden={!open} className="pb-4">
          {chapters.map((c) => {
            const p = progress[topicIdFor(c.phaseId, c.slug)];
            return (
              <li key={c.slug}>
                <Link to={c.href} className="group flex items-baseline gap-3 py-2 pl-[70px] pr-1">
                  <span className="w-9 shrink-0 font-sans text-sm tabular-nums text-text-muted">{c.number}</span>
                  <span className="min-w-0 flex-1 font-sans text-[14.5px] leading-snug text-text-primary group-hover:text-accent">
                    <span
                      className={
                        p?.read
                          ? 'bg-[linear-gradient(transparent_58%,rgb(var(--marker)/0.55)_58%)] [box-decoration-break:clone]'
                          : undefined
                      }
                    >
                      {localizedTopicTitle(c.file, c.title, lang)}
                    </span>
                  </span>
                  {p?.read && <CircleCheck size={14} className="shrink-0 self-center text-success" aria-label="Read" />}
                  {p?.quizScore !== undefined && (
                    <span className="shrink-0 font-sans text-xs tabular-nums text-text-muted" title={t('bestQuizScore')}>
                      {p.quizScore}%
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
      </ol>

      {/* Like a textbook's "further reading" at the end of a part */}
      {open && phase.references?.length ? (
        <FurtherReadingLinkList references={phase.references} className="pb-5 pl-[70px] pr-1" />
      ) : null}
    </section>
  );
}
