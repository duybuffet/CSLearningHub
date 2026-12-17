import type { AptitudeSection, GeneratedQuestion } from '../../../types/interview-content-types.ts';

export interface RunScore {
  correct: number;
  total: number;
  perSection: Partial<Record<AptitudeSection, { correct: number; total: number }>>;
}

/** Unanswered (null) counts as wrong. `answers[i]` is the chosen choice index for `questions[i]`. */
export function scoreRun(questions: readonly GeneratedQuestion[], answers: readonly (number | null)[]): RunScore {
  const perSection: RunScore['perSection'] = {};
  let correct = 0;
  questions.forEach((q, i) => {
    const hit = answers[i] === q.answerIndex;
    const s = (perSection[q.section] ??= { correct: 0, total: 0 });
    s.total += 1;
    if (hit) {
      s.correct += 1;
      correct += 1;
    }
  });
  return { correct, total: questions.length, perSection };
}
