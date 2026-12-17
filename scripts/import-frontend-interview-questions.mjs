#!/usr/bin/env node
// Imports front end Q&A (MIT) into src/interview-content/technical/:
//   yangshun/front-end-interview-handbook  website/contents/{css,html,javascript}-questions.md  → frontend-questions-global-en.json
//   duyet/vietnamese-frontend-interview-questions  README.md (Vietnamese, only questions that carry an answer) → frontend-questions-vn-vi.json
// Usage: node scripts/import-frontend-interview-questions.mjs --feh-sha <40hex> --duyet-sha <40hex> [--feh-dir <dir>] [--duyet-dir <dir>]
// Fails loud on 0 parsed items, a LICENSE that is not MIT, or duplicate ids. Re-import keeps hand-edited level/learnHrefs/seniorAddsMd/tags (merge by id).
import path from 'node:path';
import { CONTENT, cleanDocusaurusMd as cleanMd, isMitLicense, makeCli, mergeById, rawAtSha, readJsonIfExists, slugify, today, upsertSource, writeJson } from './interview-import-helpers.mjs';

const { opt, die, sha } = makeCli('import-frontend');
const FEH_SHA = sha('feh-sha');
const DUYET_SHA = sha('duyet-sha');
const FEH = 'front-end-interview-handbook';
const DUYET = 'duyet-vn-frontend-interview-questions';
const KEEP = ['level', 'learnHrefs', 'seniorAddsMd', 'tags'];
const raw = (repo, commit, file, dir) => rawAtSha(repo, commit, file, { dir, die });

// Best-effort Learn chapter links by question wording (hand edits survive re-import)
const LEARN = [
  [/closure|scope|hoisting/i, '/phase/phase2/functions-scope-closures'],
  [/event loop|asynchronous|setTimeout|promise|async/i, '/phase/phase17/javascript-event-loop'],
  [/cors|cookie|cache|etag|localstorage|sessionstorage/i, '/phase/phase17/http-caching-cookies-cors'],
  [/websocket|long-polling|server-sent/i, '/phase/phase17/websockets-and-sse'],
  [/render|reflow|repaint|critical rendering|layout.*paint|dom\b/i, '/phase/phase17/dom-and-rendering-pipeline'],
  [/performance|load time|page load/i, '/phase/phase17/web-performance-optimization'],
  [/xss|csrf|security/i, '/phase/phase16/owasp-top-ten'],
];
const learnFor = (text) => [...new Set(LEARN.filter(([re]) => re.test(text)).map(([, href]) => href))].slice(0, 2);

/** `### Question` sections of a handbook page; "#### References" blocks and the trailing "Other Answers" are dropped. */
function parseFeh(md, topic) {
  const body = cleanMd(md.replace(/^---\n[\s\S]*?\n---\n/, ''));
  const items = [];
  for (const sec of body.split(/^### /m).slice(1)) {
    const nl = sec.indexOf('\n');
    const question = sec.slice(0, nl).trim();
    if (/^Other Answers$/i.test(question)) continue;
    const answerMd = sec.slice(nl + 1).replace(/^#### References\n(?:(?!#{3,4} )[\s\S])*/gm, '').replace(/\n{3,}/g, '\n\n').trim();
    if (!answerMd) continue;
    const learnHrefs = learnFor(question);
    items.push({ id: `qa-feh-${topic}-${slugify(question)}`, market: 'global', lang: 'en', sourceId: FEH, topic, question, answerMd, ...(learnHrefs.length && { learnHrefs }) });
  }
  if (items.length === 0) die(`parsed 0 questions from ${topic}-questions.md`);
  return items;
}

const DUYET_TOPIC = { 'Hỏi chung': 'frontend', 'Hỏi về HTML': 'html', 'Hỏi về CSS': 'css', 'Hỏi về Javascript': 'javascript', 'Hỏi về Testing': 'testing', 'Hỏi về Performance': 'frontend', 'Hỏi về Network': 'networking' };

/** Top-level bullets are questions, their nested bullets the answer. Questions without nested bullets (no upstream answer) are skipped. */
function parseDuyet(md) {
  const items = [];
  let topic;
  let cur;
  const flush = () => {
    if (cur && cur.lines.length) {
      const question = cur.q.replace(/\*\*/g, '').trim();
      const learnHrefs = learnFor(question);
      items.push({ id: `qa-duyet-${cur.topic}-${slugify(question)}`, market: 'vn', lang: 'vi', sourceId: DUYET, topic: cur.topic, question, answerMd: cur.lines.join('\n'), ...(learnHrefs.length && { learnHrefs }) });
    }
    cur = undefined;
  };
  for (const line of md.split('\n')) {
    const h = line.match(/^## (.+?)\s*$/);
    if (h) { flush(); topic = DUYET_TOPIC[h[1]]; continue; }
    if (!topic) continue;
    if (/^\* /.test(line)) { flush(); cur = { topic, q: line.slice(2), lines: [] }; }
    else if (cur && /^\s+\* /.test(line)) cur.lines.push(line.replace(/^ {2}/, '').replace(/^(\s*)\* /, '$1- '));
  }
  flush();
  if (items.length === 0) die('parsed 0 questions from the duyet README');
  return items;
}

function unique(items, file) {
  const seen = new Set();
  for (const q of items) { if (seen.has(q.id)) die(`${file}: duplicate id ${q.id}`); seen.add(q.id); }
  return items;
}

isMitLicense(await raw('yangshun/front-end-interview-handbook', FEH_SHA, 'LICENSE', opt('feh-dir'))) || die('front-end-interview-handbook: LICENSE is not MIT, refusing to bundle');
isMitLicense(await raw('duyet/vietnamese-frontend-interview-questions', DUYET_SHA, 'LICENSE', opt('duyet-dir'))) || die('duyet: LICENSE is not MIT, refusing to bundle');

const fehItems = [];
for (const topic of ['javascript', 'css', 'html']) {
  fehItems.push(...parseFeh(await raw('yangshun/front-end-interview-handbook', FEH_SHA, `website/contents/${topic}-questions.md`, opt('feh-dir')), topic));
}
const duyetItems = parseDuyet(await raw('duyet/vietnamese-frontend-interview-questions', DUYET_SHA, 'README.md', opt('duyet-dir')));

for (const [file, items] of [['frontend-questions-global-en.json', fehItems], ['frontend-questions-vn-vi.json', duyetItems]]) {
  const out = path.join(CONTENT, 'technical', file);
  writeJson(out, { items: mergeById(unique(items, file), readJsonIfExists(out, { items: [] }).items, KEEP) });
  console.log(`import-frontend: ${items.length} questions → technical/${file}`);
}

upsertSource({
  id: FEH, name: 'Front End Interview Handbook (yangshun)', url: 'https://github.com/yangshun/front-end-interview-handbook',
  license: 'MIT', licenseUrl: `https://github.com/yangshun/front-end-interview-handbook/blob/${FEH_SHA}/LICENSE`, commit: FEH_SHA, importedAt: today(),
  usedFor: 'Technical Q&A bank (EN): the JavaScript, CSS and HTML quiz questions and answers (website/contents/*-questions.md). Reference lists are dropped; Learn links are ours.',
  attribution: 'Questions and answers from yangshun/front-end-interview-handbook (MIT License, Copyright (c) 2017-Present Yangshun Tay).',
});
upsertSource({
  id: DUYET, name: 'Vietnamese front-end interview questions (duyet)', url: 'https://github.com/duyet/vietnamese-frontend-interview-questions',
  license: 'MIT', licenseUrl: `https://github.com/duyet/vietnamese-frontend-interview-questions/blob/${DUYET_SHA}/LICENSE`, commit: DUYET_SHA, importedAt: today(),
  usedFor: 'Technical Q&A bank (VI): front-end questions that carry a short upstream answer (README.md). Unanswered questions and the code riddles are not imported.',
  attribution: 'Questions and answers from duyet/vietnamese-frontend-interview-questions (MIT License, Copyright (c) 2015 Contributors to duyetdev/phong-van-frontend-toan-tap).',
});
