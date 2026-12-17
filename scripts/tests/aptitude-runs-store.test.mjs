// Phase 5 store: v4 → v5, aptitude run validation (lenient/strict), cap 30, backup round trip, timestamp deadline.
import test from 'node:test';
import assert from 'node:assert/strict';
import { defaultInterviewState, INTERVIEW_STORE_VERSION, migrateInterviewState } from '../../src/store/interview/interview-state-migrations.ts';
import { MAX_APTITUDE_RUNS, pickAptitudeRuns, pruneRuns } from '../../src/store/interview/aptitude-runs-state-validation.ts';
import { composeTest } from '../../src/lib/interview/aptitude/aptitude-test-composer.ts';
import { scoreRun } from '../../src/lib/interview/aptitude/aptitude-run-scoring.ts';
import { elapsedMs } from '../../src/lib/interview/practice-timer-math.ts';
import { buildBackup, parseBackup } from '../../src/lib/interview/interview-data-export-import.ts';
import { validateAptitudePresets } from '../interview-aptitude-validation-rules.mjs';
import { sample } from './interview-test-fixtures.mjs';

const config = { sections: ['matrix', 'number-series'], count: 4, difficulty: 2 };
const open = (id, i = 0, extra = {}) => ({
  id, preset: 'mixed-30', seed: 1234 + i, config, startedAt: new Date(Date.UTC(2026, 11, 18, 10, i)).toISOString(), limitSec: 600,
  answers: [null, 2, null, 0], flags: [1], ...extra,
});
const done = (id, i = 0) => open(id, i, { finishedAt: new Date(Date.UTC(2026, 11, 18, 10, i, 30)).toISOString(), usedSec: 30, result: { correct: 2, total: 4, perSection: { matrix: { correct: 1, total: 2 }, 'number-series': { correct: 1, total: 2 } } } });
const runs = (...rs) => Object.fromEntries(rs.map((r) => [r.id, r]));

test('store is v5; a v4 snapshot gains empty aptitudeRuns and keeps its data', () => {
  assert.equal(INTERVIEW_STORE_VERSION, 5);
  const { aptitudeRuns: _skip, ...v4 } = sample();
  assert.deepEqual(migrateInterviewState(v4, 4), { ...v4, aptitudeRuns: {} });
  assert.deepEqual(defaultInterviewState().aptitudeRuns, {});
});

test('valid open and finished runs survive both modes', () => {
  const good = runs(open('r1', 1), done('r2', 2));
  assert.deepEqual(pickAptitudeRuns(good, true), good);
  assert.deepEqual(pickAptitudeRuns(good, false), good);
  assert.deepEqual(migrateInterviewState({ aptitudeRuns: good }, 5, true).aptitudeRuns, good);
});

test('lenient drops malformed runs, strict throws', () => {
  const bad = {
    ...runs(open('ok')),
    wrongKey: open('other'),
    badSeed: open('badSeed', 0, { seed: -1 }),
    shortAnswers: open('shortAnswers', 0, { answers: [null] }),
    badChoice: open('badChoice', 0, { answers: [null, 9, null, null] }),
    badConfig: open('badConfig', 0, { config: { ...config, sections: ['nope'] } }),
    badFlag: open('badFlag', 0, { flags: [7] }),
    shortLimit: open('shortLimit', 0, { limitSec: 1 }),
    noResult: open('noResult', 0, { finishedAt: '2026-12-18T10:00:00.000Z', usedSec: 3 }),
    badResult: done('badResult'),
  };
  bad.badResult.result.correct = 99;
  assert.deepEqual(Object.keys(pickAptitudeRuns(bad, false)), ['ok']);
  assert.throws(() => pickAptitudeRuns(bad, true), /malformed|too many/);
  assert.throws(() => pickAptitudeRuns({ r: 'x' }, true), /malformed/);
  assert.throws(() => pickAptitudeRuns([], true), /object/);
  assert.deepEqual(pickAptitudeRuns('junk', false), {});
  assert.deepEqual(pickAptitudeRuns(JSON.parse('{"__proto__": {}}'), false), {});
  assert.throws(() => pickAptitudeRuns(JSON.parse('{"__proto__": {}}'), true), /forbidden/);
});

test('history cap: newest 30 kept (lenient), strict rejects more than 30', () => {
  const many = runs(...Array.from({ length: 40 }, (_, i) => done(`r${i}`, i)));
  const kept = pickAptitudeRuns(many, false);
  assert.equal(Object.keys(kept).length, MAX_APTITUDE_RUNS);
  assert.ok(kept.r39 && !kept.r0);
  assert.throws(() => pickAptitudeRuns(many, true), /too many/);
  assert.equal(Object.keys(pruneRuns(many)).length, MAX_APTITUDE_RUNS);
});

test('backup round trip keeps runs; a backup without the field imports as empty', () => {
  const state = { ...sample(), aptitudeRuns: runs(open('a', 1), done('b', 2)) };
  assert.deepEqual(parseBackup(JSON.stringify(buildBackup(state))).aptitudeRuns, state.aptitudeRuns);
  const { aptitudeRuns: _skip, ...old } = state;
  assert.deepEqual(parseBackup(JSON.stringify({ app: 'cs-learning-hub', kind: 'interview-backup', schemaVersion: 4, exportedAt: 'x', data: old })).aptitudeRuns, {});
  const tampered = buildBackup({ ...state, aptitudeRuns: { a: { ...open('a'), seed: 'x' } } });
  assert.throws(() => parseBackup(JSON.stringify(tampered)), /malformed/);
});

test('a run rebuilds the same questions from seed + config, so its stored answers score the same after a reload', () => {
  const r = open('x', 0, { seed: 777 });
  const first = scoreRun(composeTest({ seed: r.seed, config: r.config }), r.answers);
  const afterReload = scoreRun(composeTest({ seed: r.seed, config: JSON.parse(JSON.stringify(r.config)) }), JSON.parse(JSON.stringify(r.answers)));
  assert.deepEqual(afterReload, first);
});

test('deadline comes from the start timestamp (same math as the system design timer)', () => {
  const r = open('t');
  const start = Date.parse(r.startedAt);
  const draft = { accumulatedMs: 0, runningSince: r.startedAt };
  assert.equal(elapsedMs(draft, start + 90_000), 90_000);
  assert.equal(r.limitSec * 1000 - elapsedMs(draft, start + 700_000) < 0, true); // past the limit after a long sleep/reload
});

test('preset validator: valid passes; bad section, zero count/minutes, bad level, wrong market are rejected', () => {
  const run = (items) => {
    const errs = [];
    validateAptitudePresets({ sourceIds: new Set(['original']), shared: {}, err: (m) => errs.push(m) }, { items });
    return errs;
  };
  const ok = { id: 'p-1', market: 'both', lang: 'en', sourceId: 'original', label: { en: 'A', vi: 'B' }, sections: ['matrix'], count: 5, minutes: 5, difficulty: 1 };
  assert.deepEqual(run([ok]), []);
  assert.equal(run([{ ...ok, sections: ['matrix', 'iq-vn'] }]).length, 1);
  assert.equal(run([{ ...ok, sections: [] }]).length, 1);
  assert.equal(run([{ ...ok, count: 0 }]).length, 1);
  assert.equal(run([{ ...ok, minutes: 0 }]).length, 1);
  assert.equal(run([{ ...ok, difficulty: 4 }]).length, 1);
  assert.equal(run([{ ...ok, market: 'vn', lang: 'vi' }]).length, 1);
  assert.equal(run([ok, ok]).length, 1);
});
