import { useEffect, useRef, useState } from 'react';
import { useColorScheme, type ColorScheme } from '@/hooks/use-color-scheme';
import { useT } from '@/lib/ui-strings';

type Mermaid = typeof import('mermaid').default;

// Lazy singleton mermaid module; re-initialized per render so diagrams follow light/dark.
let mermaidPromise: Promise<Mermaid> | null = null;

function getMermaid(): Promise<Mermaid> {
  if (!mermaidPromise) mermaidPromise = import('mermaid').then((m) => m.default);
  return mermaidPromise;
}

// Diagrams drawn like the notebook UI: paper boxes with ink edges, pastel notes and groups.
const THEMES: Record<ColorScheme, Record<string, string>> = {
  light: {
    background: '#f9f2e8',
    primaryColor: '#f9f2e8',
    primaryTextColor: '#1d1b18',
    primaryBorderColor: '#46413b',
    secondaryColor: '#e8efd9',
    secondaryBorderColor: '#2a7a3d',
    tertiaryColor: '#f4ebe0',
    lineColor: '#46413b',
    textColor: '#1d1b18',
    noteBkgColor: '#fcdcbd',
    noteTextColor: '#1d1b18',
    noteBorderColor: '#b8602f',
    actorBkg: '#f9f2e8',
    actorBorder: '#46413b',
    signalColor: '#34302b',
    clusterBkg: '#f4ebe0',
    clusterBorder: '#c6bbac',
    edgeLabelBackground: '#f9f2e8',
  },
  dark: {
    background: '#28241f',
    primaryColor: '#28241f',
    primaryTextColor: '#efe6d6',
    primaryBorderColor: '#c6bfb7',
    secondaryColor: '#3f4c2b',
    secondaryBorderColor: '#b3e5bf',
    tertiaryColor: '#211e1a',
    lineColor: '#a3998b',
    textColor: '#efe6d6',
    noteBkgColor: '#5a4531',
    noteTextColor: '#efe6d6',
    noteBorderColor: '#d97a4f',
    actorBkg: '#28241f',
    actorBorder: '#c6bfb7',
    signalColor: '#ddd3c2',
    clusterBkg: '#211e1a',
    clusterBorder: '#4f473d',
    edgeLabelBackground: '#28241f',
  },
};

let diagramSeq = 0;

// Wide diagrams would otherwise shrink to fit a phone and become unreadable.
// Never scale below this fraction of natural size — scroll horizontally instead.
const MIN_DIAGRAM_SCALE = 0.65;

function withMinReadableWidth(svg: string): string {
  const openTag = /^\s*<svg\b[^>]*>/.exec(svg)?.[0];
  const natural = Number(/viewBox="[\d.-]+ [\d.-]+ ([\d.]+)/.exec(openTag ?? '')?.[1]);
  if (!openTag || !natural) return svg;
  const minWidth = `min-width: ${Math.round(natural * MIN_DIAGRAM_SCALE)}px;`;
  const patched = openTag.includes('style="')
    ? openTag.replace('style="', `style="${minWidth} `)
    : openTag.replace('<svg', `<svg style="${minWidth}"`);
  return patched + svg.slice(openTag.length);
}

interface MermaidDiagramRendererProps {
  chart: string;
  caption?: string;
}

// Renders a Mermaid diagram to inline SVG. Falls back to the raw source on error.
export function MermaidDiagramRenderer({ chart, caption }: MermaidDiagramRendererProps) {
  const [scheme] = useColorScheme();
  const { t } = useT();
  const [svg, setSvg] = useState<string>('');
  const [failed, setFailed] = useState(false);
  const [overflows, setOverflows] = useState(false);
  const idRef = useRef(`mmd-${(diagramSeq += 1)}`);
  const scrollerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    setFailed(false);
    setSvg(''); // don't show the previous chart while the new one renders
    // Mermaid sizes boxes by measuring text, so the webfont must be ready first
    Promise.all([getMermaid(), document.fonts?.load('13px "JetBrains Mono"').catch(() => undefined)])
      .then(([mermaid]) => {
        mermaid.initialize({
          startOnLoad: false,
          theme: 'base',
          securityLevel: 'strict',
          fontFamily: '"JetBrains Mono", ui-monospace, monospace',
          themeVariables: { ...THEMES[scheme], fontSize: '13px' },
        });
        return mermaid.render(idRef.current, chart);
      })
      .then(({ svg }) => {
        if (!cancelled) setSvg(withMinReadableWidth(svg));
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [chart, scheme]);

  // Show a scroll hint only when the diagram is wider than its frame (phones)
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el || !svg) return;
    const check = () => setOverflows(el.scrollWidth > el.clientWidth + 1);
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    return () => ro.disconnect();
  }, [svg]);

  if (failed) {
    return (
      <pre className="rounded-card bg-bg-code p-4 text-xs text-text-muted overflow-x-auto font-mono">
        {chart}
      </pre>
    );
  }

  return (
    <figure className="-mx-4 border-y border-border-subtle bg-bg-card px-4 py-5 sm:mx-0 sm:rounded-card sm:border">
      {/* Block + auto margins (not flex centering) so overflow scrolls from the left edge */}
      <div
        ref={scrollerRef}
        className="min-h-[3rem] overflow-x-auto overscroll-x-contain [&_svg]:mx-auto [&_svg]:block [&_svg]:h-auto"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: svg }}
      />
      {(caption || overflows) && (
        <figcaption className="mx-auto mt-4 max-w-prose font-serif text-[15px] italic leading-snug text-text-muted">
          {overflows && (
            <span className="block pb-1 font-sans text-xs not-italic">{t('scrollFigure')}</span>
          )}
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
