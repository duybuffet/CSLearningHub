import { useState } from 'react';
import type { ContentSection } from '@/types/content-schema-types';
import { useT } from '@/lib/ui-strings';
import { ProseMarkdownRenderer } from './prose-markdown-renderer';
import { WalkthroughSceneSvg } from './walkthrough-scene-svg';
import { ArrowLeft, ArrowRight } from 'lucide-react';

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

      <div className="paper-grid -mx-1 rounded-btn border border-border-subtle px-1 py-2">
        <WalkthroughSceneSvg nodes={section.nodes} step={step} label={step.title} />
      </div>

      <div aria-live="polite" className="mt-4 min-h-[7.5rem]">
        <p className="font-sans text-xs tabular-nums text-text-muted">{t('stepOf', { n: index + 1, total: steps.length })}</p>
        <p className="mt-0.5 font-sans text-[15px] font-bold leading-snug text-text-primary">{step.title}</p>
        <ProseMarkdownRenderer text={step.content} className="mt-1.5 font-serif text-[14.5px] leading-[1.65] text-text-secondary" />
      </div>

      {/* Numbered stepper: done steps joined by an ink line, the current one filled green */}
      <ol className="mt-4 flex items-center overflow-x-auto pb-1 font-sans" aria-label={t('stepOf', { n: index + 1, total: steps.length })}>
        {steps.map((s, i) => (
          <li key={i} className="flex flex-1 items-center last:flex-none">
            <button
              onClick={() => setIndex(i)}
              aria-label={s.title}
              aria-current={i === index ? 'step' : undefined}
              className={[
                'grid h-7 w-7 shrink-0 place-items-center rounded-full border text-[11px] tabular-nums',
                i === index
                  ? 'border-edge bg-active font-bold text-text-primary shadow-pop'
                  : i < index
                    ? 'border-edge bg-bg-card text-text-primary'
                    : 'border-border-subtle bg-bg-card text-text-muted',
              ].join(' ')}
            >
              {i + 1}
            </button>
            {i < last && <span className={`h-[2px] min-w-[10px] flex-1 ${i < index ? 'bg-text-primary' : 'bg-border-subtle'}`} aria-hidden="true" />}
          </li>
        ))}
      </ol>

      <div className="mt-3 flex items-center justify-between gap-2 font-sans text-sm">
        <button onClick={() => setIndex(index - 1)} disabled={index === 0} className="btn px-3 py-1.5">
          <ArrowLeft size={14} aria-hidden="true" />
          {t('prevStep')}
        </button>
        <button onClick={() => setIndex(index + 1)} disabled={index === last} className="btn-primary px-3 py-1.5">
          {t('nextStep')}
          <ArrowRight size={14} aria-hidden="true" />
        </button>
      </div>

      {section.caption && (
        <figcaption className="mt-4 font-serif text-[15px] italic leading-snug text-text-muted">
          <ProseMarkdownRenderer text={section.caption} inline />
        </figcaption>
      )}
    </figure>
  );
}
