import type { GeneratedQuestion } from '../../../types/interview-content-types.ts';
import { DOMAIN, figureKey, normalize, toCell, type Attr, type FigureAttrs } from './figure-attribute-rules.ts';
import { loneExceptions } from './figure-ambiguity-checker.ts';
import { mulberry32, pick, randInt, sample } from './seeded-random-number-generator.ts';

const POOL: readonly Attr[] = ['kind', 'count', 'fill', 'size'];
const SIZE = 5;

/**
 * Five figures: four share (4 - difficulty) attributes and one breaks exactly one of them; the other attributes vary freely.
 * Higher level = more noise around the one thing that matters, so the odd one is harder to spot.
 */
export function generateOddOneOut(seed: number, difficulty: 1 | 2 | 3, id: string): GeneratedQuestion {
  const rng = mulberry32(seed);
  for (let attempt = 0; attempt < 3000; attempt++) {
    const shared = sample(rng, POOL, 4 - difficulty);
    const broken = pick(rng, shared);
    const common = Object.fromEntries(shared.map((a) => [a, pick(rng, DOMAIN[a])]));
    const oddIndex = randInt(rng, 0, SIZE - 1);
    const figs: FigureAttrs[] = Array.from({ length: SIZE }, (_, i) => {
      const f = { rotation: 0 } as FigureAttrs;
      for (const a of POOL) f[a] = common[a] ?? pick(rng, DOMAIN[a]);
      if (i === oddIndex) f[broken] = pick(rng, DOMAIN[broken].filter((v) => v !== common[broken]));
      return normalize(f);
    });
    const distinct = new Set(figs.map(figureKey)).size === SIZE;
    const lone = loneExceptions(figs, POOL);
    if (!distinct || lone.length !== 1 || lone[0] !== oddIndex) continue;
    return {
      id, section: 'odd-one-out', difficulty,
      stem: { type: 'prompt-only' },
      choices: figs.map((f) => ({ type: 'figure', cell: toCell(f) })),
      answerIndex: oddIndex, ruleKey: 'fig-odd',
      ruleParams: { n: shared.length, ...Object.fromEntries(shared.map((a, i) => [`r${i + 1}`, a])), broken },
    };
  }
  throw new Error(`no unambiguous odd-one-out for seed ${seed}`);
}
