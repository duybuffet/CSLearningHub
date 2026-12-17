// Phase 4 pure logic: store v3 → v4, system design attempt/draft validation, 14-day enroll spread, timer math, importer helpers.
import test from 'node:test';
import assert from 'node:assert/strict';
import { defaultInterviewState, INTERVIEW_STORE_VERSION, migrateInterviewState } from '../../src/store/interview/interview-state-migrations.ts';
import { MAX_SD_ATTEMPTS_PER_PROMPT, MAX_SD_NOTES, pickSdAttempts, pickSdDrafts } from '../../src/store/interview/system-design-practice-state-validation.ts';
import { spreadDueDates } from '../../src/lib/interview/review-enroll-spread.ts';
import { clock, elapsedMs } from '../../src/lib/interview/practice-timer-math.ts';
import { buildBackup, parseBackup } from '../../src/lib/interview/interview-data-export-import.ts';
import { cleanDocusaurusMd, mergeById, slugify } from '../interview-import-helpers.mjs';
import { htmlToMarkdown, htmlToPlainText } from '../anki-note-html-to-markdown.mjs';

const attempt = (i = 0, extra = {}) => ({ startedAt: new Date(Date.UTC(2026, 11, 18, 10, i)).toISOString(), durationSec: 2700, checkedSteps: ['clarify', 'estimate'], notesMd: 'notes', ...extra });
const draft = (extra = {}) => ({ accumulatedMs: 60_000, checkedSteps: ['clarify'], notesMd: 'x', ...extra });

test('a v3 snapshot gains empty sdAttempts/sdDrafts (and aptitudeRuns) without losing data', () => {
  assert.ok(INTERVIEW_STORE_VERSION >= 4);
  const v3 = { marketFilter: 'vn', dsa: {}, srs: {}, stories: {}, aiSessions: {}, aiGrades: {} };
  const out = migrateInterviewState(v3, 3);
  assert.deepEqual(out, { ...v3, sdAttempts: {}, sdDrafts: {}, aptitudeRuns: {} });
  assert.deepEqual(defaultInterviewState().sdAttempts, {});
});

test('sd attempts: valid data survives, lenient clips and drops, strict throws', () => {
  const good = { 'sd-url-shortener': [attempt(2), attempt(1)] };
  assert.deepEqual(pickSdAttempts(good, true), good);
  const many = { p: Array.from({ length: 15 }, (_, i) => attempt(i)) };
  assert.equal(pickSdAttempts(many, false).p.length, MAX_SD_ATTEMPTS_PER_PROMPT);
  assert.throws(() => pickSdAttempts(many, true), /too many/);
  const messy = { p: [attempt(0, { notesMd: 'n'.repeat(MAX_SD_NOTES + 5), durationSec: 999_999, checkedSteps: ['ok', 5, 'bad id!'] }), { startedAt: 'nope', durationSec: 1, checkedSteps: [] }] };
  const lenient = pickSdAttempts(messy, false).p;
  assert.equal(lenient.length, 1);
  assert.equal(lenient[0].notesMd.length, MAX_SD_NOTES);
  assert.equal(lenient[0].durationSec, 86_400);
  assert.deepEqual(lenient[0].checkedSteps, ['ok']);
  assert.throws(() => pickSdAttempts(messy, true), /malformed/);
  assert.throws(() => pickSdAttempts({ p: 'x' }, true), /array/);
  assert.deepEqual(pickSdAttempts(JSON.parse('{"__proto__": []}'), false), {});
  assert.throws(() => pickSdAttempts(JSON.parse('{"__proto__": []}'), true), /forbidden/);
});

test('sd drafts: timer fields validated', () => {
  const d = draft({ runningSince: '2026-12-18T10:00:00.000Z', summaryMd: 's' });
  assert.deepEqual(pickSdDrafts({ p: d }, true), { p: d });
  assert.deepEqual(pickSdDrafts({ p: draft({ accumulatedMs: -1 }) }, false), {});
  assert.throws(() => pickSdDrafts({ p: draft({ accumulatedMs: 'a' }) }, true), /malformed/);
  assert.equal(pickSdDrafts({ p: draft({ runningSince: 'garbage' }) }, false).p.runningSince, undefined);
});

test('backup round-trips sd data and an old backup without it still imports', () => {
  const s = { ...defaultInterviewState(), sdAttempts: { p: [attempt()] }, sdDrafts: { p: draft() } };
  assert.deepEqual(parseBackup(JSON.stringify(buildBackup(s))), s);
  const old = { app: 'cs-learning-hub', kind: 'interview-backup', schemaVersion: 3, exportedAt: 'x', data: { marketFilter: 'all', dsa: {}, srs: {}, stories: {}, aiSessions: {}, aiGrades: {} } };
  assert.deepEqual(parseBackup(JSON.stringify(old)).sdAttempts, {});
});

test('spreadDueDates spreads cards evenly over the window: first day due now, later days at local midnight', () => {
  const now = new Date(2026, 11, 18, 23, 30); // late evening: day 1 must still start at midnight, not at 23:30 tomorrow
  const dates = spreadDueDates(56, 14, now);
  assert.equal(dates.length, 56);
  assert.equal(dates[0].getTime(), now.getTime());
  const dayIndex = (d) => Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - new Date(2026, 11, 18)) / 86_400_000);
  const perDay = new Map();
  for (const d of dates) perDay.set(dayIndex(d), (perDay.get(dayIndex(d)) ?? 0) + 1);
  assert.equal(perDay.size, 14);
  assert.equal(Math.max(...perDay.keys()), 13);
  assert.ok([...perDay.values()].every((n) => n === 4));
  assert.ok(dates.slice(1).filter((d) => dayIndex(d) > 0).every((d) => d.getHours() === 0 && d.getMinutes() === 0));
  assert.deepEqual(spreadDueDates(3, 14, now).map(dayIndex), [0, 4, 9]);
  assert.deepEqual(spreadDueDates(0, 14, now), []);
});

test('sd attempts keep the AI summary; older attempts without it stay valid', () => {
  const withSummary = { p: [attempt(0, { summaryMd: 'Design summary' })] };
  assert.deepEqual(pickSdAttempts(withSummary, true), withSummary);
  const clipped = pickSdAttempts({ p: [attempt(0, { summaryMd: 's'.repeat(MAX_SD_NOTES + 9) })] }, false).p[0];
  assert.equal(clipped.summaryMd.length, MAX_SD_NOTES);
  assert.deepEqual(pickSdAttempts({ p: [attempt()] }, true).p[0].summaryMd, undefined);
});

test('timer math uses timestamps: running time survives a long gap, paused time does not move', () => {
  const t0 = Date.parse('2026-12-18T10:00:00Z');
  assert.equal(elapsedMs({ accumulatedMs: 0, runningSince: new Date(t0).toISOString() }, t0 + 5 * 60_000), 300_000); // phone locked 5 min
  assert.equal(elapsedMs({ accumulatedMs: 90_000 }, t0 + 999_999), 90_000);
  assert.equal(elapsedMs({ accumulatedMs: 10, runningSince: new Date(t0 + 5000).toISOString() }, t0), 10); // clock set back: never negative
  assert.equal(clock(45 * 60_000), '45:00');
  assert.equal(clock(-61_000), '01:01');
});

test('importer helpers: slugify strips Vietnamese diacritics, mergeById keeps hand edits, docusaurus cleanup', () => {
  assert.equal(slugify('Khác nhau giữa `cookie` và Đồ thị?'), 'khac-nhau-giua-cookie-va-do-thi');
  assert.ok(slugify('x'.repeat(100)).length <= 60);
  const merged = mergeById([{ id: 'a', answerMd: 'new', level: undefined }], [{ id: 'a', answerMd: 'old', level: 'mid' }], ['level']);
  assert.deepEqual(merged, [{ id: 'a', answerMd: 'new', level: 'mid' }]);
  const md = cleanDocusaurusMd(':::note[Why]\nBody\n:::\n\nSee [lists](./linked-list.md) and [web](https://x.dev).\n```js\n:::keep\n```');
  assert.ok(md.includes('> **Why**') && md.includes('See lists and [web](https://x.dev).') && md.includes(':::keep'));
});

test('anki html → markdown: no raw html, images dropped, links and code kept, svg removed', () => {
  const html = '<h3><a href="#x"><svg><path d="M1"/></svg></a>Sources</h3><p>A <b>bold</b>&nbsp;<span style="x">claim</span> <a href="https://e.com/a">link</a> <img src="x.png"> <a href="javascript:alert(1)">bad</a></p><ul><li>one</li><li>two</li></ul><pre>a &lt; b\nc</pre>';
  const md = htmlToMarkdown(html);
  assert.ok(md.includes('**Sources**') && md.includes('**bold**') && md.includes('[link](https://e.com/a)') && md.includes('- one\n- two') && md.includes('```text\na < b\nc\n```'));
  assert.ok(!/<[a-z]/i.test(md.replace(/```[\s\S]*```/, '')) && !md.includes('javascript:') && !md.includes('x.png') && !md.includes('M1'));
  assert.equal(htmlToPlainText('<h2 style="a">Load&nbsp;balancer</h2>'), 'Load balancer');
});
