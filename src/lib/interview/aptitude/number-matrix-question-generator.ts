import type { GeneratedQuestion } from '../../../types/interview-content-types.ts';
import { matrixPredictions } from './number-ambiguity-checker.ts';
import { numberChoices } from './mcq-distractor-builder.ts';
import { mulberry32, pick, randInt, type Rng } from './seeded-random-number-generator.ts';

// z = f(x, y) on every row (or every column); the last cell is missing.
interface Rule { key: string; params: Record<string, number>; f: (x: number, y: number) => number; /** keep x >= y so level 1 never shows negatives */ ordered?: boolean }

const RULES: Record<1 | 2 | 3, ((rng: Rng) => Rule)[]> = {
  1: [
    () => ({ key: 'nm-sum', params: {}, f: (x, y) => x + y }),
    () => ({ key: 'nm-difference', params: {}, f: (x, y) => x - y, ordered: true }),
  ],
  2: [
    () => ({ key: 'nm-product', params: {}, f: (x, y) => x * y }),
    (rng) => { const m = randInt(rng, 2, 3); return { key: 'nm-double-plus', params: { m }, f: (x, y) => m * x + y }; },
    (rng) => { const m = randInt(rng, 2, 3); return { key: 'nm-plus-double', params: { m }, f: (x, y) => x + m * y }; },
  ],
  3: [
    (rng) => { const k = randInt(rng, 1, 6); return { key: 'nm-product-minus', params: { k }, f: (x, y) => x * y - k }; },
    (rng) => { const k = randInt(rng, 1, 6); return { key: 'nm-product-plus', params: { k }, f: (x, y) => x * y + k }; },
    (rng) => { const m = randInt(rng, 2, 3); return { key: 'nm-double-minus', params: { m }, f: (x, y) => m * x - y }; },
  ],
};

export function generateNumberMatrix(seed: number, difficulty: 1 | 2 | 3, id: string): GeneratedQuestion {
  const rng = mulberry32(seed);
  for (let attempt = 0; attempt < 100; attempt++) {
    const rule = pick(rng, RULES[difficulty])(rng);
    const rowWise = rng() < 0.5;
    const lines = [0, 1, 2].map(() => {
      const a = randInt(rng, 1, 9);
      const b = randInt(rng, 1, 9);
      const [x, y] = rule.ordered && b > a ? [b, a] : [a, b];
      return [x, y, rule.f(x, y)];
    });
    // row-major grid: for a column rule the lines are the columns
    const grid = [0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => (rowWise ? lines[r][c] : lines[c][r])));
    const answer = grid[8];
    const shown: (number | null)[] = [...grid.slice(0, 8), null];
    const predicted = matrixPredictions(shown);
    if (predicted.size !== 1 || !predicted.has(answer) || grid.some((v) => Math.abs(v) > 999)) continue;
    const [x, y] = lines[2];
    const { choices, answerIndex } = numberChoices(rng, answer, [x + y, x * y, Math.abs(x - y), answer + 1, answer - 1, answer + x, answer - y, 2 * answer]);
    return {
      id, section: 'number-matrix', difficulty,
      stem: { type: 'number-grid', cols: 3, values: shown },
      choices, answerIndex, ruleKey: rule.key, ruleParams: { ...rule.params, along: rowWise ? 'row' : 'col' },
    };
  }
  throw new Error(`no unambiguous number matrix for seed ${seed}`);
}
