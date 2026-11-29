import type { PhaseReference } from '@/types/content-schema-types';
import { useT } from '@/lib/ui-strings';

// "Go deeper" list, like a textbook's further reading: outside link + one line on why.
export function FurtherReadingLinkList({ references, className }: { references: PhaseReference[]; className?: string }) {
  const { t } = useT();
  return (
    <div className={className}>
      <h3 className="pb-1 font-sans text-xs uppercase tracking-wider text-text-muted">{t('goDeeper')}</h3>
      <ul>
        {references.map((r) => (
          <li key={r.url} className="py-1.5 font-sans text-[15px] leading-snug">
            <a href={r.url} target="_blank" rel="noopener noreferrer" className="text-accent underline decoration-accent/40 underline-offset-[3px] hover:decoration-accent">
              {r.title}
            </a>
            {r.note && <span className="block text-sm text-text-muted">{r.note}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}
