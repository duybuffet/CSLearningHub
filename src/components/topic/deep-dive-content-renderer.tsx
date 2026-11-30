import type { ContentSection, CalloutVariant } from '@/types/content-schema-types';
import { MermaidDiagramRenderer } from '@/components/ui/mermaid-diagram-renderer';
import { SyntaxHighlightedCodeBlock } from '@/components/ui/syntax-highlighted-code-block';
import { ProseMarkdownRenderer } from './prose-markdown-renderer';
import { WalkthroughFigure } from './walkthrough-figure';
import { useT, type StringKey } from '@/lib/ui-strings';
import { AlertTriangle, Check, Info, Lightbulb, type LucideIcon } from 'lucide-react';

interface DeepDiveContentRendererProps {
  sections: ContentSection[];
  mode?: 'deep' | 'compact';
}

// Compact (quick review) shows only the skimmable essentials.
const COMPACT_TYPES = new Set<string>([
  'intro',
  'diagram',
  'callout',
  'code_concept',
  'key_takeaways',
  'walkthrough',
]);

// Margin-note style asides: a colored rule plus a plain-language label.
const CALLOUTS: Record<CalloutVariant, { fill: string; label: StringKey; Icon: LucideIcon }> = {
  tip: { fill: 'bg-active/45', label: 'tip', Icon: Lightbulb },
  info: { fill: 'bg-chip-violet/45', label: 'note', Icon: Info },
  warning: { fill: 'bg-chip-orange/50', label: 'watchOut', Icon: AlertTriangle },
};

// Reading text: serif, generous leading, ~68ch measure.
const BODY = 'font-serif text-[15px] leading-[1.75] text-text-secondary sm:text-[15.5px]';

export function DeepDiveContentRenderer({
  sections,
  mode = 'deep',
}: DeepDiveContentRendererProps) {
  // Keep each section's original index: it is the #s-<n> anchor search results link to
  const visible = sections
    .map((section, index) => ({ section, index }))
    .filter(({ section }) => mode !== 'compact' || COMPACT_TYPES.has(section.type));

  if (visible.length === 0) return null;

  return (
    <article className="max-w-prose space-y-7 pb-6">
      {visible.map(({ section, index }, i) => (
        <div key={index} id={`s-${index}`} className="scroll-mt-20">
          <SectionBlock section={section} first={i === 0} />
        </div>
      ))}
    </article>
  );
}

function SectionBlock({ section, first }: { section: ContentSection; first: boolean }) {
  switch (section.type) {
    case 'intro':
    case 'explanation':
      return <ProseBlock section={section} lead={first && section.type === 'intro'} />;

    case 'analogy':
      return <AnalogyAside section={section} />;

    case 'diagram':
      return section.mermaid ? (
        <MermaidDiagramRenderer chart={section.mermaid} caption={section.caption} />
      ) : null;

    case 'code_example':
    case 'code_concept':
      return <InlineCodeBlock section={section} />;

    case 'callout':
      return <CalloutBox section={section} />;

    case 'key_takeaways':
      return <KeyTakeaways section={section} />;

    case 'walkthrough':
      return <WalkthroughFigure section={section} />;

    default:
      return null;
  }
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-3 pt-4 font-sans text-[18px] font-bold leading-snug tracking-[-0.01em] text-text-primary sm:text-[20px]">
      {children}
    </h2>
  );
}

function ProseBlock({ section, lead }: { section: ContentSection; lead: boolean }) {
  return (
    <section>
      {section.title && <SectionHeading>{section.title}</SectionHeading>}
      <ProseMarkdownRenderer
        text={section.content ?? ''}
        // Opening paragraph reads a touch larger, like a chapter lede
        className={lead ? `${BODY} [&>p:first-child]:text-[1.06em] [&>p:first-child]:text-text-primary` : BODY}
      />
    </section>
  );
}

function AnalogyAside({ section }: { section: ContentSection }) {
  return (
    <aside className="border-l-2 border-accent-purple/60 pl-5">
      {section.title && (
        <p className="mb-1.5 font-sans text-sm font-semibold text-text-primary">{section.title}</p>
      )}
      <ProseMarkdownRenderer
        text={section.content ?? ''}
        className="font-serif text-[14.5px] italic leading-[1.7] text-text-secondary sm:text-[15px]"
      />
    </aside>
  );
}

function CalloutBox({ section }: { section: ContentSection }) {
  const style = CALLOUTS[section.variant ?? 'info'];
  const { t } = useT();
  return (
    <aside className={`rounded-card border border-edge/80 ${style.fill} px-4 py-3.5`}>
      <p className="mb-1 flex items-center gap-1.5 font-sans text-sm">
        <style.Icon size={15} className="shrink-0 text-text-primary" aria-hidden="true" />
        <span className="font-semibold text-text-primary">{t(style.label)}</span>
        {section.title && <span className="font-semibold text-text-primary">: {section.title}</span>}
      </p>
      <ProseMarkdownRenderer
        text={section.content ?? ''}
        className="font-serif text-[14.5px] leading-[1.65] text-text-secondary"
      />
    </aside>
  );
}

function InlineCodeBlock({ section }: { section: ContentSection }) {
  if (!section.code) return null;
  return (
    <section className="space-y-3">
      {section.title && (
        <h3 className="font-sans text-base font-semibold text-text-primary">{section.title}</h3>
      )}
      <SyntaxHighlightedCodeBlock code={section.code} language={section.language} />
      {section.explanation && (
        <ProseMarkdownRenderer text={section.explanation} className="font-serif text-[14.5px] leading-[1.65] text-text-secondary" />
      )}
    </section>
  );
}

function KeyTakeaways({ section }: { section: ContentSection }) {
  const { t } = useT();
  return (
    <section className="border-t border-border-subtle pt-6">
      <h2 className="mb-4 font-sans text-[18px] font-bold text-text-primary sm:text-[20px]">
        {section.title || t('keyTakeaways')}
      </h2>
      <ul className="space-y-3">
        {(section.items ?? []).map((item, i) => (
          <li key={i} className="flex gap-3 font-serif text-[14.5px] leading-[1.65] text-text-secondary sm:text-[15px]">
            <span className="mt-[0.3em] grid h-4 w-4 shrink-0 place-items-center rounded-[4px] border border-edge bg-active text-text-primary" aria-hidden="true">
              <Check size={11} strokeWidth={3} />
            </span>
            <span className="min-w-0 break-words">
              <ProseMarkdownRenderer text={item} inline />
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
