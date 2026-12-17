import { figurePerturbations, toCell, type FigureAttrs } from './figure-attribute-rules.ts';
import { pick, randInt, shuffle, type Rng } from './seeded-random-number-generator.ts';
import type { ChoiceContent } from '../../../types/interview-content-types.ts';

// Wrong answers that look plausible: figures change one attribute of the right one; numbers are off-by-step or a wrong operation.
export function figureChoices(rng: Rng, answer: FigureAttrs, wrong = 5): { choices: ChoiceContent[]; answerIndex: number } {
  const distractors = shuffle(rng, figurePerturbations(answer)).slice(0, wrong);
  if (distractors.length < wrong) throw new Error('not enough distinct figure distractors');
  return assemble(rng, { type: 'figure', cell: toCell(answer) }, distractors.map((d) => ({ type: 'figure', cell: toCell(d) })));
}

/** `near` = plausible wrong values from the generator (answer +/- step, wrong operation). Filled up with small offsets. */
export function numberChoices(rng: Rng, answer: number, near: number[], wrong = 5): { choices: ChoiceContent[]; answerIndex: number } {
  const ok = (v: number) => Number.isInteger(v) && v !== answer && (answer < 0 || v >= 0) && Math.abs(v) < 100_000;
  const set = new Set<number>(shuffle(rng, near).filter(ok));
  const span = Math.max(3, Math.round(Math.abs(answer) * 0.15));
  for (let guard = 0; set.size < wrong && guard < 200; guard++) {
    const v = answer + pick(rng, [-1, 1]) * randInt(rng, 1, span + Math.floor(guard / 10));
    if (ok(v)) set.add(v);
  }
  if (set.size < wrong) throw new Error('not enough distinct number distractors');
  return assemble(rng, { type: 'number', value: answer }, [...set].slice(0, wrong).map((value) => ({ type: 'number', value })));
}

function assemble(rng: Rng, answer: ChoiceContent, wrong: ChoiceContent[]): { choices: ChoiceContent[]; answerIndex: number } {
  const all = shuffle(rng, [answer, ...wrong]);
  return { choices: all, answerIndex: all.indexOf(answer) };
}
