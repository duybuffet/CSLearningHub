// Stories and AI records in the interview store (split from interview-state-migrate-and-backup.test.mjs).
import test from 'node:test';
import assert from 'node:assert/strict';
import { defaultInterviewState, migrateInterviewState, INTERVIEW_STORE_VERSION, MAX_NOTES_LENGTH, MAX_STORY_FIELD, MAX_STORIES } from '../../src/store/interview/interview-state-migrations.ts';
import { MAX_AI_RECORDS, pruneOldest } from '../../src/store/interview/ai-practice-state-validation.ts';
import { newStoryId } from '../../src/lib/interview/new-story-id.ts';
import { buildBackup, parseBackup, backupFileName } from '../../src/lib/interview/interview-data-export-import.ts';
import { dueCardIds, newReviewRecord, nextReview, Rating, todaysReviewBatch } from '../../src/lib/interview/fsrs-scheduler-adapter.ts';
import { grade, sample, session, story } from './interview-test-fixtures.mjs';

test('v1 → v2: missing stories become {} and other data is kept', () => {
  const v1 = { marketFilter: 'vn', dsa: sample().dsa, srs: sample().srs };
  const out = migrateInterviewState(v1, 1);
  assert.deepEqual(out.stories, {});
  assert.deepEqual(out.dsa, v1.dsa);
  assert.equal(INTERVIEW_STORE_VERSION, 5);
  assert.deepEqual(parseBackup(JSON.stringify(buildBackup({ ...v1, stories: {}, aiSessions: {}, aiGrades: {}, sdAttempts: {}, sdDrafts: {}, aptitudeRuns: {} }))).stories, {});
});

test('stories: lenient repairs bad ones, strict throws; key must equal id; caps enforced', () => {
  const good = story('ok');
  const bad = [
    ['bad-lang', story('bad-lang', undefined, { lang: 'fr' })],
    ['bad-comp', story('bad-comp', undefined, { competencies: ['nope'] })],
    ['huge', story('huge', undefined, { situation: 'x'.repeat(MAX_STORY_FIELD + 1) })],
    ['bad-date', story('bad-date', undefined, { createdAt: 'yesterday-ish' })],
    ['bad-q', story('bad-q', undefined, { questionIds: [42] })],
    ['mismatch-key', story('another-id')],
  ];
  const stories = { ok: good, ...Object.fromEntries(bad) };
  // lenient: fixable stories are repaired and kept; only a key/id mismatch is dropped
  const lenient = migrateInterviewState({ stories }, 2).stories;
  assert.deepEqual(Object.keys(lenient), ['ok', 'bad-lang', 'bad-comp', 'huge', 'bad-date', 'bad-q']);
  assert.deepEqual(lenient['bad-comp'].competencies, []);
  assert.equal(lenient.huge.situation.length, MAX_STORY_FIELD);
  for (const [k, v] of bad) assert.throws(() => migrateInterviewState({ stories: { [k]: v } }, 2, true), /stories/);
  assert.throws(() => migrateInterviewState({ stories: [] }, 2, true), /object/);
});

test('stories: __proto__ key is rejected and does not pollute', () => {
  const raw = JSON.parse('{"stories":{"__proto__":{"id":"x"}}}');
  assert.deepEqual(migrateInterviewState(raw, 2).stories, {});
  assert.throws(() => migrateInterviewState(raw, 2, true), /forbidden/);
  assert.equal({}.id, undefined);
});

test('stories: entry-count cap', () => {
  const many = Object.fromEntries(Array.from({ length: MAX_STORIES + 1 }, (_, i) => [`s${i}`, story(`s${i}`)]));
  assert.equal(Object.keys(migrateInterviewState({ stories: many }, 2).stories).length, MAX_STORIES);
  assert.throws(() => migrateInterviewState({ stories: many }, 2, true), /too many/);
});

test('stories: lenient rehydrate sanitises instead of dropping the story; strict still rejects', () => {
  const messy = story('keep', undefined, {
    competencies: ['ownership', 'renamed-away', 'ownership'],
    questionIds: ['bq-en-hr-7', 42, 'bad id!', 'bq-en-hr-7'],
    situation: 'x'.repeat(MAX_STORY_FIELD + 10),
    createdAt: 'yesterday-ish',
    lang: 'fr',
  });
  const out = migrateInterviewState({ stories: { keep: messy, 'no-id': { title: 'x' } } }, 2).stories;
  assert.deepEqual(Object.keys(out), ['keep']);
  assert.deepEqual(out.keep.competencies, ['ownership']);
  assert.deepEqual(out.keep.questionIds, ['bq-en-hr-7']);
  assert.equal(out.keep.situation.length, MAX_STORY_FIELD);
  assert.equal(out.keep.action, 'a');
  assert.equal(out.keep.lang, 'en');
  assert.ok(!Number.isNaN(Date.parse(out.keep.createdAt)));
  assert.throws(() => migrateInterviewState({ stories: { keep: messy } }, 2, true), /stories/);
});

test('newStoryId: randomUUID, getRandomValues and no-crypto fallbacks all give id-safe unique ids', () => {
  const ID = /^[\w.:-]{1,100}$/;
  assert.equal(newStoryId({ randomUUID: () => 'uuid-1' }), 'uuid-1');
  const viaValues = newStoryId({ getRandomValues: (a) => a.fill(7) });
  assert.match(viaValues, /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
  const a = newStoryId(undefined ?? {});
  assert.match(a, ID);
  assert.notEqual(a, newStoryId({}));
});

test('v2 → v3: missing aiSessions/aiGrades become {} and stories are kept', () => {
  const v2 = { marketFilter: 'all', dsa: {}, srs: {}, stories: { 's-1': story('s-1') } };
  const out = migrateInterviewState(v2, 2);
  assert.deepEqual(out.aiSessions, {});
  assert.deepEqual(out.aiGrades, {});
  assert.deepEqual(Object.keys(out.stories), ['s-1']);
  assert.deepEqual(parseBackup(JSON.stringify({ app: 'cs-learning-hub', kind: 'interview-backup', schemaVersion: 2, exportedAt: 'x', data: v2 })).aiGrades, {});
});

test('AI records: valid round-trip; lenient repairs/drops, strict throws; key must equal id', () => {
  const s = session('ok'), g = grade('ok');
  const out = migrateInterviewState({ aiSessions: { ok: s }, aiGrades: { ok: g } }, 3, true);
  assert.deepEqual(out.aiSessions.ok, s);
  assert.deepEqual(out.aiGrades.ok, g);
  const longMsg = session('long', undefined, { messages: [{ role: 'user', content: 'x'.repeat(5000) }, { role: 'system', content: 'y' }, 7] });
  const lenient = migrateInterviewState({ aiSessions: { long: longMsg, bad: { id: 'bad', interviewType: 'nope' }, wrongkey: session('other') } }, 3).aiSessions;
  assert.deepEqual(Object.keys(lenient), ['long']);
  assert.equal(lenient.long.messages.length, 1);
  assert.equal(lenient.long.messages[0].content.length, 4000);
  assert.throws(() => migrateInterviewState({ aiSessions: { bad: { id: 'bad' } } }, 3, true), /aiSessions/);
  assert.throws(() => migrateInterviewState({ aiSessions: { wrongkey: session('other') } }, 3, true), /malformed/);
  const badScore = grade('b', undefined, { result: { ...g.result, overall: 9 } });
  assert.deepEqual(migrateInterviewState({ aiGrades: { b: badScore } }, 3).aiGrades, {});
  assert.throws(() => migrateInterviewState({ aiGrades: { b: badScore } }, 3, true), /aiGrades/);
  assert.throws(() => migrateInterviewState({ aiGrades: [] }, 3, true), /object/);
});

test('AI records: __proto__ rejected; cap of 50 keeps the newest', () => {
  const raw = JSON.parse('{"aiGrades":{"__proto__":{"id":"x"}}}');
  assert.deepEqual(migrateInterviewState(raw, 3).aiGrades, {});
  assert.throws(() => migrateInterviewState(raw, 3, true), /forbidden/);
  const many = Object.fromEntries(Array.from({ length: 60 }, (_, i) => [`g${i}`, grade(`g${i}`, new Date(Date.UTC(2026, 0, 1 + i)))]));
  const kept = Object.keys(migrateInterviewState({ aiGrades: many }, 3).aiGrades);
  assert.equal(kept.length, MAX_AI_RECORDS);
  assert.ok(kept.includes('g59') && !kept.includes('g0') && !kept.includes('g9') && kept.includes('g10'));
  assert.throws(() => migrateInterviewState({ aiGrades: many }, 3, true), /too many/);
  const sessions = Object.fromEntries(Array.from({ length: 51 }, (_, i) => [`s${i}`, { ...session(`s${i}`), startedAt: new Date(Date.UTC(2026, 0, 1 + i)).toISOString() }]));
  const pruned = pruneOldest(sessions, (x) => x.startedAt);
  assert.equal(Object.keys(pruned).length, 50);
  assert.ok(!('s0' in pruned) && 's50' in pruned);
});
