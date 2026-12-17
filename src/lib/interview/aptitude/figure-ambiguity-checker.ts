import { DOMAIN, NUMERIC, stepBetween, type Attr, type FigureAttrs, type Val } from './figure-attribute-rules.ts';

// Ambiguity checks, independent of the generators. For each attribute they ask: which values of the whole domain
// would complete the puzzle under ANY rule we use (constant, "same three values per line", progression, cycle)?
// A puzzle is accepted only when that set is exactly the answer, so one choice can satisfy all rules.

const allEqual = (vals: readonly Val[]) => vals.every((v) => v === vals[0]);
const transpose = (g: Val[][]): Val[][] => g[0].map((_, c) => g.map((row) => row[c]));

function linesFit(attr: Attr, lines: Val[][]): boolean {
  const first = [...lines[0]].sort().join();
  const latin = lines.every((l) => new Set(l).size === 3 && [...l].sort().join() === first);
  if (latin) return true;
  if (!NUMERIC.has(attr)) return false;
  const step = stepBetween(attr, lines[0][0], lines[0][1]);
  return step !== 0 && lines.every((l) => stepBetween(attr, l[0], l[1]) === step && stepBetween(attr, l[1], l[2]) === step);
}

function matrixFits(attr: Attr, grid: Val[][]): boolean {
  return allEqual(grid.flat()) || linesFit(attr, grid) || linesFit(attr, transpose(grid));
}

/** Values that could fill the last cell of a 3x3 grid of one attribute (last cell of `grid` is ignored). */
export function matrixPredicted(attr: Attr, grid: Val[][]): Val[] {
  return DOMAIN[attr].filter((v) => matrixFits(attr, grid.map((row, r) => row.map((x, c) => (r === 2 && c === 2 ? v : x)))));
}

function seriesFits(attr: Attr, s: Val[]): boolean {
  if (allEqual(s)) return true;
  if ([2, 3].some((p) => s.every((v, i) => i < p || v === s[i - p]))) return true;
  if (!NUMERIC.has(attr)) return false;
  const step = stepBetween(attr, s[0], s[1]);
  return step !== 0 && s.every((v, i) => i === 0 || stepBetween(attr, s[i - 1], v) === step);
}

/** Values that could come next after the 5 shown values of one attribute. */
export function seriesPredicted(attr: Attr, shown: Val[]): Val[] {
  return DOMAIN[attr].filter((v) => seriesFits(attr, [...shown, v]));
}

/** Indices that are the lone exception (4 equal, 1 different) in some attribute. */
export function loneExceptions(figs: FigureAttrs[], attrs: readonly Attr[]): number[] {
  const out = new Set<number>();
  for (const a of attrs) {
    const counts = new Map<Val, number>();
    for (const f of figs) counts.set(f[a], (counts.get(f[a]) ?? 0) + 1);
    const majority = [...counts.entries()].find(([, n]) => n === figs.length - 1)?.[0];
    if (majority !== undefined) figs.forEach((f, i) => f[a] !== majority && out.add(i));
  }
  return [...out];
}
