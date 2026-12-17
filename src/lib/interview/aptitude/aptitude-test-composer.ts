import type { AptitudeConfig, AptitudeSection, GeneratedQuestion } from '../../../types/interview-content-types.ts';
import { generateFigureSeries } from './figure-series-question-generator.ts';
import { generateNumberMatrix } from './number-matrix-question-generator.ts';
import { generateNumberSeries } from './number-series-question-generator.ts';
import { generateOddOneOut } from './odd-one-out-question-generator.ts';
import { generateProgressiveMatrix } from './progressive-matrix-question-generator.ts';
import { mulberry32, shuffle, subSeed } from './seeded-random-number-generator.ts';

type Generator = (seed: number, difficulty: 1 | 2 | 3, id: string) => GeneratedQuestion;

export const GENERATORS: Record<AptitudeSection, Generator> = {
  matrix: generateProgressiveMatrix,
  'figure-series': generateFigureSeries,
  'odd-one-out': generateOddOneOut,
  'number-series': generateNumberSeries,
  'number-matrix': generateNumberMatrix,
};
export const APTITUDE_SECTIONS = Object.keys(GENERATORS) as AptitudeSection[];

/** Deterministic test: the same seed and config always give the same questions in the same order. */
export function composeTest({ seed, config }: { seed: number; config: AptitudeConfig }): GeneratedQuestion[] {
  const order = shuffle(mulberry32(seed), Array.from({ length: config.count }, (_, i) => config.sections[i % config.sections.length]));
  const seen = new Set<string>();
  return order.map((section, i) => {
    // A repeated puzzle inside one test is re-drawn from a derived seed (bounded, still deterministic).
    let q = GENERATORS[section](subSeed(seed, i), config.difficulty, `q${i + 1}`);
    for (let k = 1; k <= MAX_REDRAWS && seen.has(puzzleKey(q)); k++) q = GENERATORS[section](subSeed(seed, i + k * config.count), config.difficulty, `q${i + 1}`);
    seen.add(puzzleKey(q));
    return q;
  });
}

const MAX_REDRAWS = 40;
/** Same puzzle regardless of the random wrong answers or how the choices were shuffled (odd-one-out has no stem: its figures are the puzzle). */
export const puzzleKey = (q: GeneratedQuestion): string =>
  q.stem.type === 'prompt-only' ? JSON.stringify([q.section, q.choices.map((c) => JSON.stringify(c)).sort()]) : JSON.stringify([q.section, q.stem]);

/** One untimed practice puzzle; the section is picked from the seed so "all types" mixes. */
export function generatePracticeQuestion(seed: number, sections: readonly AptitudeSection[], difficulty: 1 | 2 | 3): GeneratedQuestion {
  return GENERATORS[sections[seed % sections.length]](seed, difficulty, 'practice');
}
