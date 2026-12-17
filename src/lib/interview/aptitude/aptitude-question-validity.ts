import type { GeneratedQuestion } from '../../../types/interview-content-types.ts';
import { ATTRS, fromCell, type Attr, type Val } from './figure-attribute-rules.ts';
import { loneExceptions, matrixPredicted, seriesPredicted } from './figure-ambiguity-checker.ts';
import { matrixPredictions, seriesPredictions } from './number-ambiguity-checker.ts';

/**
 * How many choices satisfy every rule, recomputed from the stem alone (never from the stored answer).
 * A well-formed question has exactly 1, and it is `answerIndex`.
 */
export function validChoiceIndexes(q: GeneratedQuestion): number[] {
  const all = q.choices.map((_, i) => i);
  if (q.section === 'odd-one-out') {
    const lone = loneExceptions(q.choices.map((c) => fromCell((c as { cell: Parameters<typeof fromCell>[0] }).cell)), ['kind', 'count', 'fill', 'size']);
    return lone.length === 1 ? lone : [];
  }
  if (q.stem.type === 'figure-grid') {
    const cells = q.stem.cells.map((c) => (c ? fromCell(c) : null));
    const column = (a: Attr): Val[] => cells.map((c) => c?.[a] ?? '');
    const predicted = (a: Attr): Val[] => {
      const col = column(a);
      if (q.section === 'matrix') return matrixPredicted(a, [col.slice(0, 3), col.slice(3, 6), col.slice(6, 9)]);
      return seriesPredicted(a, col.slice(0, 5));
    };
    const allowed = Object.fromEntries(ATTRS.map((a) => [a, predicted(a)])) as Record<Attr, Val[]>;
    return all.filter((i) => {
      const c = q.choices[i];
      if (c.type !== 'figure') return false;
      const f = fromCell(c.cell);
      return ATTRS.every((a) => allowed[a].includes(f[a]));
    });
  }
  const values = q.stem.type === 'number-list' || q.stem.type === 'number-grid' ? q.stem.values : [];
  const predicted = q.section === 'number-series' ? seriesPredictions(values.slice(0, 6) as number[]) : matrixPredictions(values);
  return all.filter((i) => {
    const c = q.choices[i];
    return c.type === 'number' && predicted.has(c.value);
  });
}
