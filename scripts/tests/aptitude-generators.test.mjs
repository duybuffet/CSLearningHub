// Phase 5: seeded aptitude generators. Pure modules, imported directly (Node strips the TS types).
import test from 'node:test';
import assert from 'node:assert/strict';
import { APTITUDE_SECTIONS, composeTest, GENERATORS } from '../../src/lib/interview/aptitude/aptitude-test-composer.ts';
import { validChoiceIndexes } from '../../src/lib/interview/aptitude/aptitude-question-validity.ts';
import { scoreRun } from '../../src/lib/interview/aptitude/aptitude-run-scoring.ts';
import { mulberry32, shuffle, subSeed } from '../../src/lib/interview/aptitude/seeded-random-number-generator.ts';

const SEEDS = 1000;
const cellsOf = (q) => [...(q.stem.cells ?? []), ...q.choices.filter((c) => c.type === 'figure').map((c) => c.cell)].filter(Boolean);
const choiceKey = (c) => JSON.stringify(c);

test('rng: same seed gives the same stream, different seeds differ, shuffle keeps the items', () => {
  const a = mulberry32(42); const b = mulberry32(42);
  assert.deepEqual([a(), a(), a()], [b(), b(), b()]);
  assert.notEqual(mulberry32(1)(), mulberry32(2)());
  assert.deepEqual(shuffle(mulberry32(7), [1, 2, 3, 4, 5]).sort(), [1, 2, 3, 4, 5]);
  assert.notEqual(subSeed(5, 0), subSeed(5, 1));
});

for (const section of APTITUDE_SECTIONS) {
  for (const difficulty of [1, 2, 3]) {
    test(`${section} d${difficulty}: ${SEEDS} seeds never throw; deterministic; one correct unique choice`, () => {
      for (let seed = 1; seed <= SEEDS; seed++) {
        const q = GENERATORS[section](seed, difficulty, 'q1');
        if (seed <= 50) assert.deepEqual(GENERATORS[section](seed, difficulty, 'q1'), q, `seed ${seed} must be deterministic`);
        assert.equal(q.section, section);
        assert.equal(q.difficulty, difficulty);
        assert.ok(Number.isInteger(q.answerIndex) && q.answerIndex >= 0 && q.answerIndex < q.choices.length);
        assert.ok(q.choices.length >= 5 && q.choices.length <= 6);
        assert.equal(new Set(q.choices.map(choiceKey)).size, q.choices.length, `seed ${seed}: duplicate choices`);
        // ambiguity: recomputed from the stem alone, only the answer satisfies all active rules
        assert.deepEqual(validChoiceIndexes(q), [q.answerIndex], `seed ${seed}: ambiguous or wrong answer`);
        assert.ok(q.ruleKey && typeof q.ruleParams === 'object');
      }
    });
  }
}

test('figures stay readable: at most 4 shapes per cell, only triangles rotate, no empty cells', () => {
  for (const section of ['matrix', 'figure-series', 'odd-one-out']) {
    for (let seed = 1; seed <= 300; seed++) {
      for (const cell of cellsOf(GENERATORS[section](seed, 3, 'q'))) {
        assert.ok(cell.shapes.length >= 1);
        const total = cell.shapes.reduce((n, s) => n + s.count, 0);
        assert.ok(total >= 1 && total <= 4, `seed ${seed}: ${total} shapes`);
        for (const s of cell.shapes) if (s.kind !== 'triangle') assert.equal(s.rotation, 0);
      }
    }
  }
});

test('shapes of one kind have distinct looks across choices (figure choices differ visually)', () => {
  for (let seed = 1; seed <= 200; seed++) {
    const q = GENERATORS.matrix(seed, 2, 'q');
    assert.equal(new Set(q.choices.map((c) => JSON.stringify(c.cell))).size, q.choices.length);
  }
});

test('items carry no language: only figures and numbers, never prose strings in stem or choices', () => {
  for (const section of APTITUDE_SECTIONS) {
    const q = GENERATORS[section](9, 2, 'q');
    assert.ok(q.stem.type === 'prompt-only' || ['figure-grid', 'number-list', 'number-grid'].includes(q.stem.type));
    for (const c of q.choices) assert.ok(c.type === 'figure' || (c.type === 'number' && Number.isInteger(c.value)));
  }
});

test('the ambiguity checker is not a rubber stamp: it catches a wrong answer and a duplicated right answer', () => {
  const q = GENERATORS['number-series'](3, 1, 'q');
  assert.deepEqual(validChoiceIndexes({ ...q, answerIndex: (q.answerIndex + 1) % q.choices.length }), [q.answerIndex]);
  const twice = { ...q, choices: [...q.choices, q.choices[q.answerIndex]] };
  assert.equal(validChoiceIndexes(twice).length, 2);
  const m = GENERATORS.matrix(3, 2, 'q');
  assert.equal(validChoiceIndexes({ ...m, choices: [...m.choices, m.choices[m.answerIndex]] }).length, 2);
});

test('composeTest: reproducible from the seed, honours count/sections/difficulty, ids unique', () => {
  const config = { sections: ['matrix', 'number-series', 'odd-one-out'], count: 12, difficulty: 2 };
  const a = composeTest({ seed: 123, config });
  assert.deepEqual(composeTest({ seed: 123, config }), a);
  assert.notDeepEqual(composeTest({ seed: 124, config }), a);
  assert.equal(a.length, 12);
  assert.equal(new Set(a.map((q) => q.id)).size, 12);
  for (const s of config.sections) assert.equal(a.filter((q) => q.section === s).length, 4);
  assert.ok(a.every((q) => q.difficulty === 2));
  for (const q of composeTest({ seed: 9, config: { sections: APTITUDE_SECTIONS, count: 60, difficulty: 3 } })) assert.deepEqual(validChoiceIndexes(q), [q.answerIndex]);
});

test('scoreRun: per-section accuracy, unanswered counts as wrong', () => {
  const qs = composeTest({ seed: 5, config: { sections: ['matrix', 'number-series'], count: 4, difficulty: 1 } });
  const answers = qs.map((q, i) => (i === 0 ? q.answerIndex : i === 1 ? (q.answerIndex + 1) % q.choices.length : null));
  const s = scoreRun(qs, answers);
  assert.equal(s.total, 4);
  assert.equal(s.correct, 1);
  assert.equal(s.perSection[qs[0].section].total, qs.filter((q) => q.section === qs[0].section).length);
  assert.equal(Object.values(s.perSection).reduce((n, v) => n + v.correct, 0), 1);
});
