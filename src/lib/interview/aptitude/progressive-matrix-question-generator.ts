import type { GeneratedQuestion } from '../../../types/interview-content-types.ts';
import { ATTRS, DOMAIN, NUMERIC, constantAttrs, normalize, pickActive, toCell, type Attr, type FigureAttrs, type Val } from './figure-attribute-rules.ts';
import { matrixPredicted } from './figure-ambiguity-checker.ts';
import { figureChoices } from './mcq-distractor-builder.ts';
import { mulberry32, pick, randInt, sample, type Rng } from './seeded-random-number-generator.ts';

const transpose = (g: Val[][]): Val[][] => g[0].map((_, c) => g.map((row) => row[c]));

/** One attribute's 3x3 values: each line holds the same three values (shifted per line), or steps by a fixed amount. */
function ruleGrid(rng: Rng, attr: Attr): { grid: Val[][]; code: string } {
  const orient = pick(rng, ['row', 'col']);
  let grid: Val[][];
  let type = 'latin';
  let step = 0;
  if (NUMERIC.has(attr) && rng() < 0.5) {
    type = 'progress';
    if (attr === 'rotation') {
      step = pick(rng, [45, 90, -45, -90]);
      grid = [0, 1, 2].map(() => {
        const start = 45 * randInt(rng, 0, 7);
        return [0, 1, 2].map((c) => (((start + step * c) % 360) + 360) % 360);
      });
    } else {
      step = pick(rng, [1, -1]);
      const starts = attr === 'count' ? (step > 0 ? [1, 2] : [3, 4]) : step > 0 ? [1] : [3];
      grid = [0, 1, 2].map(() => {
        const start = pick(rng, starts);
        return [0, 1, 2].map((c) => start + step * c);
      });
    }
  } else {
    const base = sample(rng, attr === 'rotation' ? [0, 90, 180, 270] : DOMAIN[attr], 3);
    const shift = pick(rng, [1, 2]);
    grid = [0, 1, 2].map((r) => [0, 1, 2].map((c) => base[(c + shift * r) % 3]));
  }
  if (orient === 'col') grid = transpose(grid);
  return { grid, code: `${attr}.${type}.${step}.${orient}` };
}

/** Raven-style 3x3: `difficulty` attributes follow a rule, the rest stay fixed; the last cell is missing. */
export function generateProgressiveMatrix(seed: number, difficulty: 1 | 2 | 3, id: string): GeneratedQuestion {
  const rng = mulberry32(seed);
  for (let attempt = 0; attempt < 80; attempt++) {
    const active = pickActive(rng, difficulty, ATTRS);
    const base = constantAttrs(rng, active);
    const rules = active.map((a) => ({ attr: a, ...ruleGrid(rng, a) }));
    const figs: FigureAttrs[][] = [0, 1, 2].map((r) =>
      [0, 1, 2].map((c) => normalize(rules.reduce<FigureAttrs>((f, { attr, grid }) => ({ ...f, [attr]: grid[r][c] }), { ...base }))),
    );
    const unique = ATTRS.every((a) => {
      const grid = figs.map((row) => row.map((f) => f[a]));
      const predicted = matrixPredicted(a, grid);
      return predicted.length === 1 && predicted[0] === grid[2][2];
    });
    if (!unique) continue;
    const { choices, answerIndex } = figureChoices(rng, figs[2][2]);
    return {
      id, section: 'matrix', difficulty,
      stem: { type: 'figure-grid', cols: 3, cells: figs.flat().map((f, i) => (i === 8 ? null : toCell(f))) },
      choices, answerIndex, ruleKey: 'fig-matrix',
      ruleParams: { n: rules.length, ...Object.fromEntries(rules.map((r, i) => [`r${i + 1}`, r.code])) },
    };
  }
  throw new Error(`no unambiguous matrix for seed ${seed}`);
}
