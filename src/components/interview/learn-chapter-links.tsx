import { Link } from 'react-router-dom';
import { getCurriculum } from '@/lib/content-loader';
import { useInterviewT, type InterviewStringKey } from '@/lib/interview-ui-strings';

function chapterTitle(href: string): string {
  const [, , phaseId, slug] = href.split('/');
  return getCurriculum().phases.find((p) => p.id === phaseId)?.weeks.flatMap((w) => w.topics).find((tp) => tp.slug === slug)?.title ?? slug;
}

// "Learn more: chapter, chapter" row linking into the Learn area (hrefs are validated against curriculum.json).
export function LearnChapterLinks({ hrefs, labelKey = 'learnMore' }: { hrefs?: string[]; labelKey?: InterviewStringKey }) {
  const { t } = useInterviewT();
  if (!hrefs?.length) return null;
  return (
    <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1 font-sans text-[13.5px]">
      <span className="text-text-muted">{t(labelKey)}</span>
      {hrefs.map((h) => <Link key={h} to={h} className="text-accent underline underline-offset-[3px]">{chapterTitle(h)}</Link>)}
    </p>
  );
}
