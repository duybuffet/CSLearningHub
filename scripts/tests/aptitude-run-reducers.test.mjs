// Phase 5 review fixes: pure run transitions (the core of the store slice) and result-sum validation.
import test from 'node:test';
import assert from 'node:assert/strict';
import { answerRun, finishRun, newRun, toggleFlagRun } from '../../src/store/interview/aptitude-run-reducers.ts';
import { pickAptitudeRuns } from '../../src/store/interview/aptitude-runs-state-validation.ts';

// ---- run transitions (the pure core of the store slice) ----
test('finishRun is idempotent; answers, flags and a second finish are no-ops once finished', () => {
  const config = { sections: ['matrix', 'number-series'], count: 4, difficulty: 1 };
  const run = newRun('r1', 99, { preset: 'custom', config, limitSec: 120 }, new Date('2026-12-18T10:00:00Z'));
  assert.deepEqual(run.answers, [null, null, null, null]);
  const answered = answerRun(toggleFlagRun(answerRun(run, 0, 2), 1), 1, 3);
  assert.deepEqual(answered.answers, [2, 3, null, null]);
  assert.deepEqual(answered.flags, [1]);
  assert.equal(answerRun(run, 9, 1), run);
  const done = finishRun(answered, Date.parse('2026-12-18T10:00:45Z'));
  assert.equal(done.usedSec, 45);
  assert.equal(done.result.total, 4);
  const clipped = finishRun(answered, Date.parse('2026-12-18T11:00:00Z'));
  assert.equal(clipped.usedSec, 120);
  assert.equal(finishRun(done, Date.parse('2026-12-18T10:01:30Z')), done);
  assert.equal(answerRun(done, 2, 1), done);
  assert.equal(toggleFlagRun(done, 0), done);
});

test('strict validation rejects a result whose per-section numbers do not add up', () => {
  const config = { sections: ['matrix'], count: 2, difficulty: 1 };
  const base = finishRun(newRun('r2', 5, { preset: 'custom', config, limitSec: 60 }), Date.now());
  assert.deepEqual(Object.keys(pickAptitudeRuns({ r2: base }, true)), ['r2']);
  const bad = { ...base, result: { ...base.result, perSection: { matrix: { correct: 0, total: 1 } } } };
  assert.throws(() => pickAptitudeRuns({ r2: bad }, true), /malformed/);
  assert.deepEqual(pickAptitudeRuns({ r2: bad }, false), {});
});
