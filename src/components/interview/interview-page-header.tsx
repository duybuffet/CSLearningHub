import { Link } from 'react-router-dom';

interface InterviewPageHeaderProps {
  title: string;
  lede?: string;
  /** small breadcrumb link above the title */
  back?: { to: string; label: string };
}

// Page opening used by every interview screen: optional back link, title, one-line lede.
export function InterviewPageHeader({ title, lede, back }: InterviewPageHeaderProps) {
  return (
    <header className="max-w-prose pb-6 pt-2 sm:pt-6">
      {back && (
        <p className="mb-4 font-sans text-sm text-text-muted">
          <Link to={back.to} className="hover:text-accent">← {back.label}</Link>
        </p>
      )}
      <h1 className="font-serif text-[27px] font-bold leading-[1.15] tracking-[-0.02em] text-text-primary sm:text-[36px]">{title}</h1>
      {lede && <p className="mt-4 font-sans text-[15px] leading-relaxed text-text-secondary sm:text-[16px]">{lede}</p>}
    </header>
  );
}
