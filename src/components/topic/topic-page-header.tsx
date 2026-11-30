import { Link } from 'react-router-dom';
import { useT } from '@/lib/ui-strings';
import { Clock, HelpCircle, ListOrdered } from 'lucide-react';

interface TopicPageHeaderProps {
  number?: string;
  partTitle: string;
  title: string;
  tagline: string;
  readTime: string;
  sectionCount: number;
  quizCount: number;
}

// Chapter opening: chapter number + part link, title, one-line summary.
export function TopicPageHeader({ number, partTitle, title, tagline, readTime, sectionCount, quizCount }: TopicPageHeaderProps) {
  const { t } = useT();
  // readTime is authored as "~20 min"
  const minutes = /(\d+)/.exec(readTime)?.[1];
  return (
    <header className="max-w-prose pb-6 pt-2 sm:pt-6">
      <p className="mb-5 flex flex-wrap items-baseline gap-x-3 gap-y-1 font-sans text-sm text-text-muted">
        <Link to="/" className="hover:text-accent">
          {t('contents')}
        </Link>
        <span aria-hidden="true">/</span>
        <span>{partTitle}</span>
      </p>

      {number && (
        <p className="mb-1 font-serif text-[20px] font-medium leading-none text-accent sm:text-[24px]" aria-label={t('chapter', { n: number })}>
          {number}
        </p>
      )}
      <h1 className="font-serif text-[27px] font-bold leading-[1.15] tracking-[-0.02em] text-text-primary sm:text-[36px]">
        {title}
      </h1>
      <p className="mt-4 font-sans text-[15px] leading-relaxed text-text-secondary sm:text-[16px]">{tagline}</p>
      <p className="mt-4 flex flex-wrap gap-2 font-sans">
        <span className="chip bg-chip-orange" title={minutes ? t('readTime', { min: t('minutes', { n: minutes }) }) : readTime}>
          <Clock size={13} aria-hidden="true" />
          {minutes ? t('minutes', { n: minutes }) : readTime}
        </span>
        <span className="chip bg-active">
          <ListOrdered size={13} aria-hidden="true" />
          {t('sectionsCount', { n: sectionCount })}
        </span>
        {quizCount > 0 && (
          <span className="chip bg-chip-violet">
            <HelpCircle size={13} aria-hidden="true" />
            {t('questions', { n: quizCount })}
          </span>
        )}
      </p>
    </header>
  );
}
