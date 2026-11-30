import { useEffect, useRef, useState } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import {
  adjacentTopics,
  findTopicEntry,
  getCurriculum,
  loadTopicByFile,
  numberedTopic,
  topicIdFor,
  type LoadedTopic,
  type NumberedTopic,
} from '@/lib/content-loader';
import { localizedPhaseTitle, localizedTopicTitle } from '@/lib/translation-overlay';
import { useT } from '@/lib/ui-strings';
import { useTopicProgress } from '@/hooks/use-topic-progress';
import { TopicPageHeader } from '@/components/topic/topic-page-header';
import { VisualizerPanel } from '@/components/topic/visualizer-panel';
import { DeepDiveContentRenderer } from '@/components/topic/deep-dive-content-renderer';
import { QuizSection } from '@/components/topic/quiz-section';
import { ViewModeToggle } from '@/components/topic/view-mode-toggle';
import { useProgressStore } from '@/store/progress-store-with-persist';
import { FurtherReadingLinkList } from '@/components/ui/further-reading-link-list';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export function TopicPage() {
  const { phaseId, topicSlug } = useParams<{ phaseId: string; topicSlug: string }>();
  const viewMode = useProgressStore((s) => s.viewMode);
  const { lang, t } = useT();

  // Resolve topic content from curriculum + content loader
  const entry = phaseId && topicSlug ? findTopicEntry(phaseId, topicSlug) : null;
  const file = entry?.topic?.file;
  // result: undefined = loading, null = not found; failed = chunk couldn't load (offline / stale deploy).
  // Keyed by file only, so switching language keeps the current text until the other one arrives.
  const [loaded, setLoaded] = useState<{ file: string; result: LoadedTopic | null; failed?: boolean } | null>(null);
  const [attempt, setAttempt] = useState(0);
  const current = loaded && loaded.file === file ? loaded : null;
  const result = current && !current.failed ? current.result : undefined;
  const topic = result?.topic;

  useEffect(() => {
    if (!file) return;
    let cancelled = false;
    loadTopicByFile(file, lang)
      .then((r) => !cancelled && setLoaded({ file, result: r }))
      .catch(() => !cancelled && setLoaded({ file, result: null, failed: true }));
    return () => { cancelled = true; };
  }, [file, lang, attempt]);

  // Search results link to #s-<section>: scroll there once the chapter has rendered
  // (switching to the full chapter if quick review hides that section)
  const { hash } = useLocation();
  const setViewMode = useProgressStore((s) => s.setViewMode);
  useEffect(() => {
    if (!topic || !hash.startsWith('#s-')) return;
    const el = document.getElementById(hash.slice(1));
    if (el) el.scrollIntoView({ block: 'start' });
    else if (viewMode === 'compact') setViewMode('deep');
  }, [topic, hash, viewMode, setViewMode]);

  const topicId = phaseId && topicSlug ? topicIdFor(phaseId, topicSlug) : '';
  const { markRead, setLastVisited } = useTopicProgress(topicId);

  // Track last visited on mount
  useEffect(() => {
    if (topicId) setLastVisited();
  }, [topicId, setLastVisited]);

  // Mark read when the sentinel at the bottom of the deep-dive scrolls into view
  const sentinelRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = sentinelRef.current;
    if (!el || !topicId) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          markRead();
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [topicId, markRead, topic]);

  if (!file || result === null) {
    return <ContentComingSoon />;
  }

  if (current?.failed) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-prose flex-col justify-center gap-4 font-sans" role="alert">
        <p className="text-text-secondary">{t('loadFailed')}</p>
        <button
          onClick={() => { setLoaded(null); setAttempt((a) => a + 1); }}
          className="btn self-start px-4 py-2 text-sm"
        >
          {t('tryAgain')}
        </button>
      </div>
    );
  }

  if (!topic) {
    return (
      <div className="mx-auto min-h-[60vh] max-w-3xl pt-8 font-sans text-sm text-text-muted" role="status">
        {t('loadingChapter')}
      </div>
    );
  }

  const chapter = numberedTopic(phaseId!, topicSlug!);
  const { prev, next } = adjacentTopics(phaseId!, topicSlug!);
  const phase = getCurriculum().phases[entry!.phaseIndex];
  // Untranslated chapters render in English: mark them so screen readers/fonts use the right language
  const contentLang = result?.translated ? lang : 'en';

  return (
    <div className="mx-auto max-w-3xl" lang={contentLang}>
      <TopicPageHeader
        number={chapter?.number}
        partTitle={localizedPhaseTitle(phase.id, phase.title, lang)}
        title={topic.title}
        tagline={topic.tagline}
        readTime={topic.readTime}
        sectionCount={topic.sections.length}
        quizCount={topic.quiz.length}
      />

      {/* Full chapter vs quick-review toggle */}
      <div className="mb-8 border-b border-border-subtle pb-6">
        <ViewModeToggle />
        {lang !== 'en' && !result?.translated && (
          <p className="mt-4 font-sans text-sm text-text-muted" lang={lang}>
            {t('notTranslated')}
          </p>
        )}
      </div>

      {/* Interactive visualizer (if any) sits above the text */}
      {topic.visualizer.type !== 'none' && (
        <div className="mb-8 max-w-prose">
          <VisualizerPanel visualizer={topic.visualizer} />
        </div>
      )}

      <DeepDiveContentRenderer sections={topic.sections} mode={viewMode} />

      {entry!.topic.references?.length ? (
        <FurtherReadingLinkList references={entry!.topic.references} className="mb-8 max-w-prose border-t border-border-subtle pt-5" />
      ) : null}

      {/* Scroll sentinel — triggers markRead when visible */}
      <div ref={sentinelRef} aria-hidden="true" className="h-1" />

      {topic.quiz.length > 0 && (
        <div className="mt-6">
          <QuizSection key={topicId} topicId={topicId} quiz={topic.quiz} next={next} />
        </div>
      )}

      <ChapterPager prev={prev} next={next} />
    </div>
  );
}

function ChapterPager({ prev, next }: { prev?: NumberedTopic; next?: NumberedTopic }) {
  const { lang, t } = useT();
  if (!prev && !next) return null;
  const link = 'btn min-w-0 flex-1 !justify-start gap-3 px-4 py-3 font-sans';
  return (
    <nav aria-label={t('chapters')} className="mt-12 flex max-w-prose flex-col gap-3 border-t border-border-subtle pt-6 sm:flex-row">
      {prev ? (
        <Link to={prev.href} className={link}>
          <ArrowLeft size={16} className="shrink-0" aria-hidden="true" />
          <span className="flex min-w-0 flex-col">
            <span className="text-xs text-text-muted">{t('previous')}</span>
            <span className="truncate text-[14px]">
              {prev.number} {localizedTopicTitle(prev.file, prev.title, lang)}
            </span>
          </span>
        </Link>
      ) : (
        <span className="hidden flex-1 sm:block" />
      )}
      {next && (
        <Link to={next.href} className={`${link} bg-active sm:flex-row-reverse sm:text-right`}>
          <ArrowRight size={16} className="shrink-0" aria-hidden="true" />
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="text-xs text-text-muted">{t('next')}</span>
            <span className="truncate text-[14px] font-medium">
              {next.number} {localizedTopicTitle(next.file, next.title, lang)}
            </span>
          </span>
        </Link>
      )}
    </nav>
  );
}

function ContentComingSoon() {
  const { t } = useT();
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-prose flex-col justify-center gap-4">
      <h1 className="font-serif text-2xl font-bold text-text-primary">{t('notWrittenTitle')}</h1>
      <p className="font-sans text-text-secondary">{t('notWrittenBody')}</p>
      <Link to="/" className="font-sans text-sm text-accent hover:underline">
        {t('backToContents')}
      </Link>
    </div>
  );
}
