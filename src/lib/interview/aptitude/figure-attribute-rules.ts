import type { FigureCell, ShapeFill, ShapeKind } from '../../../types/interview-content-types.ts';
import { sample, pick, type Rng } from './seeded-random-number-generator.ts';

// A figure is five attributes. Rules (in the generators) change them across cells; this file holds the shared model.
export type Attr = 'kind' | 'count' | 'fill' | 'size' | 'rotation';
export type Val = number | string;
export type FigureAttrs = Record<Attr, Val>;

export const ATTRS: readonly Attr[] = ['kind', 'count', 'fill', 'size', 'rotation'];
export const DOMAIN: Record<Attr, readonly Val[]> = {
  kind: ['circle', 'square', 'triangle', 'diamond', 'star'],
  count: [1, 2, 3, 4],
  fill: ['none', 'striped', 'solid'],
  size: [1, 2, 3],
  rotation: [0, 45, 90, 135, 180, 225, 270, 315],
};
/** attributes that are numbers (can progress); rotation wraps at 360 */
export const NUMERIC: ReadonlySet<Attr> = new Set<Attr>(['count', 'size', 'rotation']);
export const modulusOf = (a: Attr): number => (a === 'rotation' ? 360 : Infinity);

/** Only a triangle shows its rotation (circles, squares, diamonds and stars look the same or ambiguous), so other kinds stay at 0. */
export const normalize = (a: FigureAttrs): FigureAttrs => (a.kind === 'triangle' ? a : { ...a, rotation: 0 });

export const toCell = (a: FigureAttrs): FigureCell => {
  const n = normalize(a);
  return { shapes: [{ kind: n.kind as ShapeKind, count: n.count as number, rotation: n.rotation as number, fill: n.fill as ShapeFill, size: n.size as number }] };
};

export const fromCell = (c: FigureCell): FigureAttrs => {
  const s = c.shapes[0];
  return { kind: s.kind, count: s.count, fill: s.fill, size: s.size, rotation: s.rotation };
};

export const figureKey = (a: FigureAttrs): string => ATTRS.map((k) => normalize(a)[k]).join('|');

/** Signed step on an attribute (mod 360 for rotation). */
export const stepBetween = (attr: Attr, from: Val, to: Val): number => {
  const d = (to as number) - (from as number);
  const m = modulusOf(attr);
  return Number.isFinite(m) ? ((d % m) + m) % m : d;
};

/** `d` attributes that will carry rules. Rotation needs a triangle, so it never shares a puzzle with a changing kind. */
export function pickActive(rng: Rng, d: number, pool: readonly Attr[]): Attr[] {
  let picked = sample(rng, pool, d);
  if (picked.includes('rotation') && picked.includes('kind')) {
    const spare = pool.filter((a) => !picked.includes(a) && a !== 'kind');
    picked = picked.filter((a) => a !== 'kind');
    if (spare.length) picked.push(pick(rng, spare));
  }
  return picked;
}

/** Values of the attributes no rule touches (they stay the same everywhere). */
export function constantAttrs(rng: Rng, active: readonly Attr[]): FigureAttrs {
  return {
    kind: active.includes('rotation') ? 'triangle' : pick(rng, DOMAIN.kind),
    count: pick(rng, [1, 2]),
    fill: pick(rng, DOMAIN.fill),
    size: pick(rng, DOMAIN.size),
    rotation: 0,
  };
}

/** Every one-attribute change of `answer` that still looks different (the classic Raven trap). */
export function figurePerturbations(answer: FigureAttrs): FigureAttrs[] {
  const base = normalize(answer);
  const seen = new Set([figureKey(base)]);
  const out: FigureAttrs[] = [];
  for (const attr of ATTRS) {
    for (const v of DOMAIN[attr]) {
      if (v === base[attr]) continue;
      const cand = { ...base, [attr]: v };
      const key = figureKey(cand);
      if (!seen.has(key)) {
        seen.add(key);
        out.push(normalize(cand));
      }
    }
  }
  return out;
}
