import type { GeneratedQuestion } from '../../../types/interview-content-types.ts';
import { ATTRS, DOMAIN, constantAttrs, normalize, pickActive, toCell, type Attr, type FigureAttrs, type Val } from './figure-attribute-rules.ts';
import { seriesPredicted } from './figure-ambiguity-checker.ts';
import { figureChoices } from './mcq-distractor-builder.ts';
import { mulberry32, pick, randInt, sample, type Rng } from './seeded-random-number-generator.ts';

const LENGTH = 6; // five shown, the sixth is the answer

/** One attribute over six figures: a cycle of 2-3 values, or (rotation) a fixed turn per step. */
function ruleSeries(rng: Rng, attr: Attr): { values: Val[]; code: string } {
  if (attr === 'rotation') {
    const step = pick(rng, [45, 90, 135, -45, -90]);
    const start = 45 * randInt(rng, 0, 7);
    return { values: Array.from({ length: LENGTH }, (_, i) => (((start + step * i) % 360) + 360) % 360), code: `rotation.progress.${step}` };
  }
  const p = pick(rng, [2, 3]);
  const cycle = sample(rng, DOMAIN[attr], p);
  return { values: Array.from({ length: LENGTH }, (_, i) => cycle[i % p]), code: `${attr}.cycle.${p}` };
}

/** "What comes next?": `difficulty` attributes follow a cycle or turn, the rest stay fixed. */
export function generateFigureSeries(seed: number, difficulty: 1 | 2 | 3, id: string): GeneratedQuestion {
  const rng = mulberry32(seed);
  for (let attempt = 0; attempt < 80; attempt++) {
    const active = pickActive(rng, difficulty, ATTRS);
    const base = constantAttrs(rng, active);
    const rules = active.map((a) => ({ attr: a, ...ruleSeries(rng, a) }));
    const figs: FigureAttrs[] = Array.from({ length: LENGTH }, (_, i) =>
      normalize(rules.reduce<FigureAttrs>((f, { attr, values }) => ({ ...f, [attr]: values[i] }), { ...base })),
    );
    const unique = ATTRS.every((a) => {
      const predicted = seriesPredicted(a, figs.slice(0, 5).map((f) => f[a]));
      return predicted.length === 1 && predicted[0] === figs[5][a];
    });
    if (!unique) continue;
    const { choices, answerIndex } = figureChoices(rng, figs[5]);
    return {
      id, section: 'figure-series', difficulty,
      stem: { type: 'figure-grid', cols: 3, cells: figs.map((f, i) => (i === 5 ? null : toCell(f))) },
      choices, answerIndex, ruleKey: 'fig-series',
      ruleParams: { n: rules.length, ...Object.fromEntries(rules.map((r, i) => [`r${i + 1}`, r.code])) },
    };
  }
  throw new Error(`no unambiguous series for seed ${seed}`);
}
