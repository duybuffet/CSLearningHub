import { useId } from 'react';
import type { FigureCell, FigureShape } from '@/types/interview-content-types';

// Draws one figure from data. Colors are theme tokens (CSS variables), so it reads in light and dark.
// A cell holds at most 4 shapes laid out in a 100x100 box; size 1-3 maps to radius 12/16/20.
const INK = 'rgb(var(--text-primary))';
const RADIUS = [12, 16, 20];
const STROKE = [2.2, 2.8, 3];
// stripe spacing / width per size, so a small striped shape still reads as striped (not as an empty outline)
const STRIPE = [[3.4, 1.3], [4.4, 1.7], [6, 2]];
const SPOTS: Record<number, [number, number][]> = {
  1: [[0, 0]],
  2: [[-22, 0], [22, 0]],
  3: [[0, -20], [-22, 18], [22, 18]],
  4: [[-22, -22], [22, -22], [-22, 22], [22, 22]],
};

const points = (pts: [number, number][]) => pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
const star = (r: number) => points(Array.from({ length: 10 }, (_, i) => {
  const a = (Math.PI / 5) * i - Math.PI / 2;
  const rr = i % 2 === 0 ? r : r * 0.42;
  return [rr * Math.cos(a), rr * Math.sin(a)] as [number, number];
}));

function ShapeBody({ kind, r, fill, sw }: { kind: FigureShape['kind']; r: number; fill: string; sw: number }) {
  const common = { fill, stroke: INK, strokeWidth: sw, strokeLinejoin: 'round' as const };
  switch (kind) {
    case 'circle': return <circle r={r} {...common} />;
    case 'square': return <rect x={-r * 0.82} y={-r * 0.82} width={r * 1.64} height={r * 1.64} {...common} />;
    case 'diamond': return <polygon points={points([[0, -r], [r, 0], [0, r], [-r, 0]])} {...common} />;
    case 'triangle': return <polygon points={points([[0, -r], [r * 0.7, r * 0.75], [-r * 0.7, r * 0.75]])} {...common} />;
    default: return <polygon points={star(r)} {...common} />;
  }
}

export function FigureCellSvg({ cell, label }: { cell: FigureCell; label?: string }) {
  const pattern = `stripe-${useId().replace(/:/g, '')}`;
  return (
    <svg viewBox="0 0 100 100" className="block h-auto w-full" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <defs>
        {STRIPE.map(([gap, w], i) => (
          <pattern key={i} id={`${pattern}-${i}`} width={gap} height={gap} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2={gap} stroke={INK} strokeWidth={w} />
          </pattern>
        ))}
      </defs>
      {cell.shapes.map((s, i) => {
        const k = Math.min(2, Math.max(0, s.size - 1));
        const fill = s.fill === 'solid' ? INK : s.fill === 'striped' ? `url(#${pattern}-${k})` : 'none';
        return (SPOTS[s.count] ?? SPOTS[1]).map(([x, y], j) => (
          <g key={`${i}-${j}`} transform={`translate(${50 + x} ${50 + y}) rotate(${s.rotation})`}>
            <ShapeBody kind={s.kind} r={RADIUS[k]} fill={fill} sw={STROKE[k]} />
          </g>
        ));
      })}
    </svg>
  );
}
