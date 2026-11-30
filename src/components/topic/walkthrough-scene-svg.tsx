import { useId } from 'react';
import type { WalkthroughEdge, WalkthroughNode, WalkthroughStep } from '@/types/content-schema-types';

// Drawn like the mermaid figures: card boxes, ink lines, one accent. Every node stays
// mounted and only fades, so stepping back and forth reads as one scene changing.
const W = 400;
const H = 240;
const BOX_W = 88;
const BOX_H = 40;
// Monospace glyphs are 0.6em wide; squeeze only the few labels that would overflow the box.
const TEXT_MAX = BOX_W - 8;
function fitText(text: string, fontPx: number) {
  return text.length * fontPx * 0.6 > TEXT_MAX ? { textLength: TEXT_MAX, lengthAdjust: 'spacingAndGlyphs' as const } : {};
}

interface WalkthroughSceneSvgProps {
  nodes: WalkthroughNode[];
  step: WalkthroughStep;
  label: string;
}

export function WalkthroughSceneSvg({ nodes, step, label }: WalkthroughSceneSvgProps) {
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const shown = new Set(step.show);
  // One arrowhead per figure, so a hidden figure can't take the others' arrows with it
  const arrowId = `wt-arrow${useId().replace(/:/g, '')}`;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} className="mx-auto block h-auto w-full max-w-[560px]">
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" className="fill-text-muted" />
        </marker>
      </defs>

      {(step.edges ?? []).map((e) => {
        const a = byId.get(e.from);
        const b = byId.get(e.to);
        return a && b ? <Edge key={`${e.from}>${e.to}`} edge={e} a={a} b={b} arrowId={arrowId} /> : null;
      })}

      {nodes.map((n) => (
        <Node key={n.id} node={n} visible={shown.has(n.id)} state={step.state?.[n.id]} tag={step.tags?.[n.id]} />
      ))}
    </svg>
  );
}

/** Point where the line from a's centre towards b leaves a's box. */
function exitPoint(a: WalkthroughNode, b: WalkthroughNode, pad = 3) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const t = Math.min((BOX_W / 2 + pad) / Math.abs(dx || 1e-6), (BOX_H / 2 + pad) / Math.abs(dy || 1e-6));
  return { x: a.x + dx * t, y: a.y + dy * t };
}

function Edge({ edge, a, b, arrowId }: { edge: WalkthroughEdge; a: WalkthroughNode; b: WalkthroughNode; arrowId: string }) {
  const p = exitPoint(a, b);
  const q = exitPoint(b, a);
  const path = `M${p.x},${p.y} L${q.x},${q.y}`;
  const back = `M${q.x},${q.y} L${p.x},${p.y}`;
  const mid = { x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 };

  return (
    <g className="animate-[wt-fade_300ms_ease-out]">
      <path
        d={path}
        fill="none"
        strokeWidth="1.4"
        strokeDasharray={edge.dashed ? '4 4' : undefined}
        markerEnd={`url(#${arrowId})`}
        className="stroke-text-muted"
      />
      {(edge.flow === 'forward' || edge.flow === 'both') && <FlowDot path={path} className="fill-accent" />}
      {(edge.flow === 'back' || edge.flow === 'both') && <FlowDot path={back} className="fill-success" delay="0.8s" />}
      {edge.label && (
        <text x={mid.x} y={mid.y - 5} textAnchor="middle" className="fill-text-muted font-sans text-[11px]" paintOrder="stroke" stroke="rgb(var(--bg-card))" strokeWidth="4">
          {edge.label}
        </text>
      )}
    </g>
  );
}

// Requests (accent) and responses (green) travelling along an edge; hidden for reduced motion.
function FlowDot({ path, className, delay = '0s' }: { path: string; className: string; delay?: string }) {
  return (
    <circle r="3.5" className={`${className} motion-reduce:hidden`}>
      <animateMotion dur="1.6s" begin={delay} repeatCount="indefinite" path={path} />
    </circle>
  );
}

function Node({ node, visible, state, tag }: { node: WalkthroughNode; visible: boolean; state?: string; tag?: string }) {
  const x = node.x - BOX_W / 2;
  const y = node.y - BOX_H / 2;
  const stroke = state === 'hot' ? 'stroke-text-primary' : state === 'down' ? 'stroke-danger' : 'stroke-text-primary';
  const fill = state === 'hot' ? 'fill-active' : state === 'down' ? 'fill-danger/10' : node.kind === 'db' ? 'fill-chip-violet' : 'fill-bg-card';
  const text = state === 'down' ? 'fill-danger line-through' : 'fill-text-primary';
  const opacity = !visible ? 0 : state === 'dim' ? 0.4 : 1;

  return (
    <g style={{ opacity, transition: 'opacity 300ms ease-out' }} aria-hidden={!visible}>
      {node.kind === 'db' ? (
        <>
          {/* hard ink shadow, like the buttons */}
          <path d={`M${x + 1.5},${y + 8.5} v${BOX_H - 12} a${BOX_W / 2},6 0 0 0 ${BOX_W},0 v${-(BOX_H - 12)}`} className="fill-text-primary" />
          <path
            d={`M${x},${y + 6} v${BOX_H - 12} a${BOX_W / 2},6 0 0 0 ${BOX_W},0 v${-(BOX_H - 12)}`}
            strokeWidth={state ? 2 : 1.5}
            className={`${fill} ${stroke}`}
          />
          <ellipse cx={node.x} cy={y + 6} rx={BOX_W / 2} ry="6" strokeWidth={state ? 2 : 1.5} className={`fill-bg-card ${stroke}`} />
        </>
      ) : (
        <>
          <rect x={x + 1.5} y={y + 2.5} width={BOX_W} height={BOX_H} rx="8" className="fill-text-primary" />
          <rect x={x} y={y} width={BOX_W} height={BOX_H} rx="8" strokeWidth={state ? 2 : 1.5} strokeDasharray={state === 'down' ? '4 3' : undefined} className={`${fill} ${stroke}`} />
        </>
      )}
      <text x={node.x} y={node.sub ? node.y + 1 : node.y + 4} textAnchor="middle" className={`${text} font-sans text-[11px] font-semibold`} {...fitText(node.label, 11)}>
        {node.label}
      </text>
      {node.sub && (
        <text x={node.x} y={node.y + 13} textAnchor="middle" className="fill-text-muted font-mono text-[9px]" {...fitText(node.sub, 9)}>
          {node.sub}
        </text>
      )}
      {tag && (
        <text x={node.x} y={y - 6} textAnchor="middle" className={`font-mono text-[11px] font-semibold ${state === 'down' ? 'fill-danger' : 'fill-accent'}`} paintOrder="stroke" stroke="rgb(var(--bg-card))" strokeWidth="4">
          {tag}
        </text>
      )}
    </g>
  );
}
