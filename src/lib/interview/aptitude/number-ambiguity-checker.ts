// What could the missing number be under any rule family we use? A puzzle is accepted only when that set is exactly the answer.

/** Next term if the k-th differences of `t` are constant (k = 1 arithmetic, 2 quadratic, 3 cubic), else null. */
function nextByDifferences(t: number[], k: number): number | null {
  const levels: number[][] = [t];
  for (let i = 0; i < k; i++) levels.push(levels[i].slice(1).map((v, j) => v - levels[i][j]));
  const top = levels[k];
  if (top.length < 2 || top.some((v) => v !== top[0])) return null;
  let n = top[0];
  for (let lvl = k - 1; lvl >= 0; lvl--) n = levels[lvl][levels[lvl].length - 1] + n;
  return n;
}

/** Predictions for the 7th term from the six shown. */
export function seriesPredictions(t: number[]): Set<number> {
  const out = new Set<number>();
  for (const k of [1, 2, 3]) {
    const n = nextByDifferences(t, k);
    if (n !== null) out.add(n);
  }
  if (t[0] !== 0 && t.slice(1).every((v, i) => v * t[0] === t[i] * t[1])) {
    const next = (t[5] * t[1]) / t[0]; // geometric: constant ratio
    if (Number.isInteger(next)) out.add(next);
  }
  if (t.every((v, i) => i < 2 || v === t[i - 1] + t[i - 2])) out.add(t[4] + t[5]);
  if (t[4] - t[2] === t[2] - t[0] && t[5] - t[3] === t[3] - t[1]) out.add(t[4] + (t[4] - t[2]));
  if (t[4] - t[2] === t[2] - t[0] && t[1] !== 0 && t[3] * t[3] === t[1] * t[5] && t[3] * t[1] !== 0) out.add(t[4] + (t[4] - t[2])); // evens climb, odds multiply
  const x = t[1] - t[0];
  if (t[1] !== 0 && t[2] % t[1] === 0 && t[3] - t[2] === x && t[5] - t[4] === x) {
    const y = t[2] / t[1];
    if (t[4] === t[3] * y) out.add(t[5] * y);
  }
  return out;
}

/** Predictions for the missing last cell of a 3x3 grid (`g` row-major, last entry ignored). Rules: z = a*x + b*y + c, z = x*y + k, along rows or columns. */
export function matrixPredictions(g: (number | null)[]): Set<number> {
  const out = new Set<number>();
  const lines = (rowWise: boolean) => {
    const at = (r: number, c: number) => g[rowWise ? r * 3 + c : c * 3 + r] as number;
    return { full: [0, 1].map((r) => [at(r, 0), at(r, 1), at(r, 2)]), x: at(2, 0), y: at(2, 1) };
  };
  for (const rowWise of [true, false]) {
    const { full, x, y } = lines(rowWise);
    for (let a = -3; a <= 3; a++) {
      for (let b = -3; b <= 3; b++) {
        for (let c = -12; c <= 12; c++) if (full.every(([p, q, z]) => a * p + b * q + c === z)) out.add(a * x + b * y + c);
      }
    }
    const k = full[0][0] * full[0][1] - full[0][2];
    if (full.every(([p, q, z]) => p * q - z === k)) out.add(x * y - k);
  }
  return out;
}
