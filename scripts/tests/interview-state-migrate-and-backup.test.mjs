// Run: node --test scripts/tests   (Node strips TS types; modules under test are React/zustand-free)
import test from 'node:test';
import assert from 'node:assert/strict';
import { defaultInterviewState, migrateInterviewState, INTERVIEW_STORE_VERSION, MAX_NOTES_LENGTH, MAX_STORY_FIELD, MAX_STORIES } from '../../src/store/interview/interview-state-migrations.ts';
import { MAX_AI_RECORDS, pruneOldest } from '../../src/store/interview/ai-practice-state-validation.ts';
import { newStoryId } from '../../src/lib/interview/new-story-id.ts';
import { buildBackup, parseBackup, backupFileName } from '../../src/lib/interview/interview-data-export-import.ts';
import { dueCardIds, newReviewRecord, nextReview, Rating, todaysReviewBatch } from '../../src/lib/interview/fsrs-scheduler-adapter.ts';
import { sample } from './interview-test-fixtures.mjs';

test('v0 → current is identity for valid data', () => {
  const s = sample();
  assert.deepEqual(migrateInterviewState(s, 0), s);
});

test('lenient migrate drops bad entries and defaults bad fields', () => {
  const out = migrateInterviewState({ marketFilter: 'mars', dsa: { a: { status: 'bogus', attempts: 1 }, b: { status: 'todo', attempts: 0 } }, srs: 5 }, 0);
  assert.equal(out.marketFilter, 'all');
  assert.deepEqual(Object.keys(out.dsa), ['b']);
  assert.deepEqual(out.srs, {});
  assert.deepEqual(migrateInterviewState('garbage', 0), defaultInterviewState());
});

test('strict migrate throws on malformed data', () => {
  assert.throws(() => migrateInterviewState({ dsa: { a: { status: 'x', attempts: 1 } } }, 1, true), /malformed/);
  assert.throws(() => migrateInterviewState({ srs: [] }, 1, true), /object/);
  assert.throws(() => migrateInterviewState({ marketFilter: 'zz' }, 1, true), /marketFilter/);
});

test('backup round-trips exactly', () => {
  const s = sample();
  assert.deepEqual(parseBackup(JSON.stringify(buildBackup(s))), s);
});

test('backup rejects wrong app/kind, newer schema, bad JSON, oversize', () => {
  const ok = buildBackup(sample());
  assert.throws(() => parseBackup('{nope'), /JSON/);
  assert.throws(() => parseBackup(JSON.stringify({ ...ok, kind: 'other' })), /not a CS Learning Hub/i);
  assert.throws(() => parseBackup(JSON.stringify({ ...ok, app: 'x' })), /not a CS Learning Hub/i);
  assert.throws(() => parseBackup(JSON.stringify({ ...ok, schemaVersion: INTERVIEW_STORE_VERSION + 1 })), /newer/);
  assert.throws(() => parseBackup(JSON.stringify({ ...ok, data: { dsa: 'x' } })), /object/);
  assert.throws(() => parseBackup(' '.repeat(5 * 1024 * 1024 + 1)), /5 MB/);
});

test('backup file name is dated', () => {
  assert.equal(backupFileName(new Date('2026-12-17T10:00:00Z')), 'cs-hub-interview-20261217.json');
});

test('FSRS: new card is due, rating moves due forward and Easy > Again', () => {
  const t0 = new Date('2026-12-17T10:00:00Z');
  const rec = newReviewRecord(t0);
  assert.deepEqual(dueCardIds({ 'dsa:a': rec }, t0), ['dsa:a']);
  const good = nextReview(rec, Rating.Good, t0);
  const easy = nextReview(rec, Rating.Easy, t0);
  const again = nextReview(rec, Rating.Again, t0);
  assert.ok(new Date(good.due) > t0);
  assert.ok(new Date(easy.due) >= new Date(good.due));
  assert.ok(new Date(again.due) <= new Date(good.due));
  assert.deepEqual(dueCardIds({ 'dsa:a': good }, t0), []);
  assert.equal(typeof good.due, 'string');
  // survives JSON round trip (what localStorage does)
  assert.deepEqual(JSON.parse(JSON.stringify(good)), JSON.parse(JSON.stringify(good)));
  assert.ok(nextReview(JSON.parse(JSON.stringify(good)), Rating.Good, new Date(good.due)).reps === 2);
});

test('FSRS: daily cap counts cards reviewed today; same-day repeats are exempt', () => {
  const morning = new Date(2026, 11, 18, 9, 0);
  const later = new Date(2026, 11, 18, 9, 5); // Again (1m step) is due again, Good (10m step) not yet
  const srs = {};
  for (let i = 0; i < 5; i++) srs[`dsa:new-${i}`] = newReviewRecord(morning);
  // two cards reviewed this morning: one rated Again (due again soon), one Good (due later)
  srs['dsa:again'] = nextReview(newReviewRecord(morning), Rating.Again, morning);
  srs['dsa:good'] = nextReview(newReviewRecord(morning), Rating.Good, morning);

  const b = todaysReviewBatch(srs, 4, later);
  assert.equal(b.queue[0], 'dsa:again'); // repeat first, not counted against the cap
  assert.equal(b.queue.length, 1 + 2); // cap 4 − 2 reviewed today = 2 fresh
  assert.equal(b.waiting, 3);

  const full = todaysReviewBatch(srs, 2, later);
  assert.deepEqual(full.queue, ['dsa:again']);
  assert.equal(full.waiting, 5);

  // next day the count resets
  const tomorrow = todaysReviewBatch(srs, 4, new Date(2026, 11, 19, 9, 0));
  assert.equal(tomorrow.queue.length, 4);
});

test('migrate drops __proto__ keys (lenient) and rejects them (strict)', () => {
  const raw = JSON.parse('{"dsa":{"__proto__":{"status":"solved","attempts":1},"two-sum":{"status":"todo","attempts":0}},"srs":{}}');
  const out = migrateInterviewState(raw, INTERVIEW_STORE_VERSION);
  assert.deepEqual(Object.keys(out.dsa), ['two-sum']);
  assert.equal(Object.getPrototypeOf(out.dsa), Object.prototype);
  assert.equal(out.dsa.status, undefined);
  assert.throws(() => migrateInterviewState(raw, INTERVIEW_STORE_VERSION, true), /forbidden key/);
});

test('migrate rejects notes over the length cap', () => {
  const raw = { dsa: { a: { status: 'todo', attempts: 0, notes: 'x'.repeat(MAX_NOTES_LENGTH + 1) } } };
  assert.deepEqual(migrateInterviewState(raw, INTERVIEW_STORE_VERSION).dsa, {});
  assert.throws(() => migrateInterviewState(raw, INTERVIEW_STORE_VERSION, true), /malformed/);
});
