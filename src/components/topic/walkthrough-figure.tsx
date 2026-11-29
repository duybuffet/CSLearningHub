import { useState } from 'react';
import type { ContentSection } from '@/types/content-schema-types';
import { useT } from '@/lib/ui-strings';
import { ProseMarkdownRenderer } from './prose-markdown-renderer';
import { WalkthroughSceneSvg } from './walkthrough-scene-svg';

// A system diagram read one step at a time: the figure changes, the text under it explains why.
export function WalkthroughFigure({ section }: { section: ContentSection }) {
  const { t } = useT();
  const [index, setIndex] = useState(0);
  const steps = section.steps ?? [];
  const step = steps[index];
  if (!step || !section.nodes) return null;
  const last = steps.length - 1;

  return (
    <figure className="-mx-4 border-y border-border-subtle bg-bg-card px-4 py-5 sm:mx-0 sm:rounded-card sm:border sm:px-6">
      {section.title && <p className="mb-3 font-sans text-sm font-semibold text-text-primary">{section.title}</p>}

      <WalkthroughSceneSvg nodes={section.nodes} step={step} label={step.title} />

      <div aria-live="polite" className="mt-4 min-h-[7.5rem]">
        <p className="font-sans text-xs tabular-nums text-text-muted">{t('stepOf', { n: index + 1, total: steps.length })}</p>
        <p className="mt-0.5 font-sans text-[16px] font-semibold leading-snug text-text-primary">{step.title}</p>
        <ProseMarkdownRenderer text={step.content} className="mt-1.5 font-serif text-[16px] leading-[1.6] text-text-secondary" />
      </div>

      <div className="mt-4 flex items-center gap-2 font-sans text-sm">
        <StepButton onClick={() => setIndex(index - 1)} disabled={index === 0} dir="prev">
          {t('prevStep')}
        </StepButton>
        <ol className="flex flex-1 flex-wrap justify-center">
          {steps.map((s, i) => (
            <li key={i}>
              <button
                onClick={() => setIndex(i)}
                aria-label={s.title}
                aria-current={i === index ? 'step' : undefined}
                className="grid h-7 w-6 place-items-center"
              >
                <span className={`block h-2 w-2 rounded-full ${i === index ? 'bg-accent' : i < index ? 'bg-text-muted' : 'bg-border-subtle'}`} />
              </button>
            </li>
          ))}
        </ol>
        <StepButton onClick={() => setIndex(index + 1)} disabled={index === last} dir="next">
          {t('nextStep')}
        </StepButton>
      </div>

      {section.caption && (
        <figcaption className="mt-4 font-serif text-[15px] italic leading-snug text-text-muted">
          <ProseMarkdownRenderer text={section.caption} inline />
        </figcaption>
      )}
    </figure>
  );
}

function StepButton({ onClick, disabled, dir, children }: { onClick: () => void; disabled: boolean; dir: 'prev' | 'next'; children: React.ReactNode }) {
  const chevron = (
    <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" className={dir === 'prev' ? 'rotate-180' : undefined}>
      <path d="M4.5 2.5L8 6l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="flex shrink-0 items-center gap-1.5 rounded-btn border border-border-subtle px-3 py-1.5 text-text-primary hover:border-accent/60 disabled:opacity-40 disabled:hover:border-border-subtle"
    >
      {dir === 'prev' && chevron}
      {children}
      {dir === 'next' && chevron}
    </button>
  );
}
