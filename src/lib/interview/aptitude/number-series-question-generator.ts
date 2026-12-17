import type { GeneratedQuestion } from '../../../types/interview-content-types.ts';
import { seriesPredictions } from './number-ambiguity-checker.ts';
import { numberChoices } from './mcq-distractor-builder.ts';
import { mulberry32, pick, randInt, type Rng } from './seeded-random-number-generator.ts';

// 7 terms: six shown + the answer. Params hold the real (signed) step so explanations can print them directly.
type Built = { terms: number[]; key: string; params: Record<string, number> };
const range = (n: number, f: (i: number) => number) => Array.from({ length: n }, (_, i) => f(i));
const signedIn = (rng: Rng, lo: number, hi: number) => pick(rng, [-1, 1]) * randInt(rng, lo, hi);

// `hard` (level 3) widens parameters; level 3 also drops the plain families (fibonacci, plain interleaved).
const BUILDERS: Record<string, (rng: Rng, hard: boolean) => Built> = {
  arithmetic: (rng) => {
    const d = signedIn(rng, 2, 12);
    const a = d > 0 ? randInt(rng, 1, 30) : randInt(rng, 70, 99);
    return { terms: range(7, (i) => a + d * i), key: 'ns-arithmetic', params: { d } };
  },
  geometric: (rng) => {
    const r = randInt(rng, 2, 5);
    const a = randInt(rng, 1, 9);
    return { terms: range(7, (i) => a * r ** i), key: 'ns-geometric', params: { r } };
  },
  interleaved: (rng) => {
    const d1 = randInt(rng, 2, 9);
    const d2 = signedIn(rng, 2, 9);
    const a = randInt(rng, 1, 20);
    const b = d2 > 0 ? randInt(rng, 1, 20) : randInt(rng, 40, 70);
    return { terms: range(7, (i) => (i % 2 === 0 ? a + d1 * (i / 2) : b + d2 * ((i - 1) / 2))), key: 'ns-interleaved', params: { d1, d2 } };
  },
  // positions 1, 3, 5 climb by a fixed step; positions 2, 4, 6 multiply
  interleavedMixed: (rng) => {
    const d1 = randInt(rng, 2, 9);
    const r = randInt(rng, 2, 3);
    const a = randInt(rng, 1, 12);
    const b = randInt(rng, 1, 4);
    return { terms: range(7, (i) => (i % 2 === 0 ? a + d1 * (i / 2) : b * r ** ((i - 1) / 2))), key: 'ns-interleaved-mixed', params: { d1, r } };
  },
  secondDifference: (rng, hard) => {
    const d0 = randInt(rng, 1, hard ? 9 : 5);
    const k = hard ? randInt(rng, 3, 8) : randInt(rng, 1, 4);
    const a = randInt(rng, 1, 10);
    return { terms: range(7, (i) => a + d0 * i + (k * i * (i - 1)) / 2), key: 'ns-second-difference', params: { d0, k } };
  },
  squares: (rng, hard) => {
    const s = randInt(rng, 0, hard ? 8 : 4);
    const k = hard ? signedIn(rng, 5, 20) : signedIn(rng, 1, 6);
    return { terms: range(7, (i) => (i + 1 + s) ** 2 + k), key: 'ns-squares', params: { k } };
  },
  cubes: (rng, hard) => {
    const k = signedIn(rng, 1, hard ? 15 : 6);
    return { terms: range(7, (i) => (i + 1) ** 3 + k), key: 'ns-cubes', params: { k } };
  },
  fibonacci: (rng) => {
    const t = [randInt(rng, 1, 6), randInt(rng, 1, 6)];
    while (t.length < 7) t.push(t[t.length - 1] + t[t.length - 2]);
    return { terms: t, key: 'ns-fibonacci', params: {} };
  },
  addThenMultiply: (rng, hard) => {
    const x = randInt(rng, 1, hard ? 9 : 6);
    const y = pick(rng, [2, 3]);
    const t = [randInt(rng, 1, 5)];
    while (t.length < 7) t.push(t.length % 2 === 1 ? t[t.length - 1] + x : t[t.length - 1] * y);
    return { terms: t, key: 'ns-add-then-multiply', params: { x, y } };
  },
};

const BY_DIFFICULTY: Record<1 | 2 | 3, string[]> = {
  1: ['arithmetic', 'geometric'],
  2: ['interleaved', 'secondDifference', 'squares', 'fibonacci'],
  3: ['cubes', 'addThenMultiply', 'interleavedMixed', 'secondDifference', 'squares'],
};

export function generateNumberSeries(seed: number, difficulty: 1 | 2 | 3, id: string): GeneratedQuestion {
  const rng = mulberry32(seed);
  for (let attempt = 0; attempt < 100; attempt++) {
    const { terms, key, params } = BUILDERS[pick(rng, BY_DIFFICULTY[difficulty])](rng, difficulty === 3);
    const shown = terms.slice(0, 6);
    const answer = terms[6];
    const predicted = seriesPredictions(shown);
    if (predicted.size !== 1 || !predicted.has(answer) || terms.some((v) => Math.abs(v) > 9999)) continue;
    const step = shown[5] - shown[4];
    const { choices, answerIndex } = numberChoices(rng, answer, [answer + step, answer - step, answer + 1, answer - 1, shown[5] + shown[4], shown[5] * 2, shown[5] + step, answer + 2 * step]);
    return { id, section: 'number-series', difficulty, stem: { type: 'number-list', values: [...shown, null] }, choices, answerIndex, ruleKey: key, ruleParams: params };
  }
  throw new Error(`no unambiguous number series for seed ${seed}`);
}
