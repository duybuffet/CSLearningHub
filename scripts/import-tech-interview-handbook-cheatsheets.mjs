#!/usr/bin/env node
// Imports the algorithm cheatsheets of yangshun/tech-interview-handbook (MIT) as DSA "cheatsheet cards" into
// src/interview-content/technical/dsa-cheatsheet-cards-global-en.json: per page, one card each for "Corner cases",
// "Things to look out for during interviews" and every technique under "Techniques". Time-complexity tables, reading lists,
// practice-question lists and paid-course links are not imported.
// Usage: node scripts/import-tech-interview-handbook-cheatsheets.mjs --sha <40hex> [--dir <dir with the .md files>]
import path from 'node:path';
import { CONTENT, cleanDocusaurusMd, isMitLicense, makeCli, mergeById, rawAtSha, readJsonIfExists, slugify, today, upsertSource, writeJson } from './interview-import-helpers.mjs';

const { opt, die, sha: shaOf } = makeCli('import-tih');
const SHA = shaOf('sha');
const SOURCE_ID = 'tech-interview-handbook';
const OUT = path.join(CONTENT, 'technical/dsa-cheatsheet-cards-global-en.json');

// page file (apps/website/contents/algorithms/<file>.md) → title, DSA pattern slug (src/interview-content/dsa/dsa-patterns-with-learn-links.json)
const PAGES = {
  array: ['Array', 'arrays-hashing'], string: ['String', 'arrays-hashing'], 'hash-table': ['Hash table', 'arrays-hashing'],
  binary: ['Binary (bits)', 'bit-manipulation'], 'sorting-searching': ['Sorting and searching', 'binary-search'],
  'linked-list': ['Linked list', 'linked-list'], tree: ['Tree', 'trees'], trie: ['Trie', 'tries'], heap: ['Heap', 'heap-priority-queue'],
  graph: ['Graph', 'graphs'], interval: ['Interval', 'intervals'], matrix: ['Matrix', 'math-geometry'], stack: ['Stack', 'stack'],
  queue: ['Queue', 'stack'], recursion: ['Recursion', 'backtracking'], 'dynamic-programming': ['Dynamic programming', '1d-dp'],
};

// react-markdown renders no raw HTML: turn the few inline tags the upstream uses into markdown
const decode = (t) => t.replace(/&#124;/g, '\\|').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const inlineHtml = (md) => md.replace(/<sup>(.*?)<\/sup>/g, '^$1').replace(/<code>(.*?)<\/code>/g, (_, c) => `\`${decode(c)}\``);

const section = (md, title) => {
  const m = md.match(new RegExp(`^## ${title}\\s*\\n([\\s\\S]*?)(?=^## |(?![\\s\\S]))`, 'm'));
  return m ? m[1].trim() : '';
};

function cardsFor(file, md) {
  const [title, dsaPattern] = PAGES[file];
  const body = inlineHtml(cleanDocusaurusMd(md.replace(/^---\n[\s\S]*?\n---\n/, '')));
  const base = { market: 'global', lang: 'en', sourceId: SOURCE_ID, topic: 'dsa-cheatsheet', dsaPattern };
  const card = (key, question, answerMd) => ({ id: `qa-tih-${file}-${key}`, ...base, question, answerMd });
  const out = [];
  const corner = section(body, 'Corner cases');
  if (corner) out.push(card('corner-cases', `${title}: which corner cases should you test?`, corner));
  const watch = section(body, 'Things to look out for during interviews');
  if (watch) out.push(card('watch-for', `${title}: what should you look out for during an interview?`, watch));
  const techniques = section(body, 'Techniques');
  if (techniques) {
    const parts = techniques.split(/^### /m);
    const intro = parts.shift().trim();
    if (parts.length === 0) out.push(card('techniques', `${title}: key techniques`, techniques));
    for (const part of parts) {
      const nl = part.indexOf('\n');
      const name = part.slice(0, nl).trim();
      const text = [part.slice(nl + 1).trim(), ''].join('').trim();
      if (name && text) out.push(card(slugify(name), `${title} technique: ${name}`, intro && parts.indexOf(part) === 0 ? `${intro}\n\n${text}` : text));
    }
  }
  return out;
}

const dir = opt('dir');
const raw = (f) => rawAtSha('yangshun/tech-interview-handbook', SHA, f, { dir, die });
isMitLicense(await raw('LICENSE')) || die('tech-interview-handbook: LICENSE is not MIT, refusing to bundle');

const items = [];
for (const file of Object.keys(PAGES)) items.push(...cardsFor(file, await raw(`apps/website/contents/algorithms/${file}.md`)));
if (items.length === 0) die('parsed 0 cards');
const ids = new Set();
for (const c of items) { if (ids.has(c.id)) die(`duplicate id ${c.id}`); ids.add(c.id); }
writeJson(OUT, { items: mergeById(items, readJsonIfExists(OUT, { items: [] }).items, ['level', 'learnHrefs', 'seniorAddsMd', 'tags']) });

upsertSource({
  id: SOURCE_ID, name: 'Tech Interview Handbook (yangshun)', url: 'https://github.com/yangshun/tech-interview-handbook',
  license: 'MIT', licenseUrl: `https://github.com/yangshun/tech-interview-handbook/blob/${SHA}/LICENSE`, commit: SHA, importedAt: today(),
  usedFor: 'DSA cheatsheet cards (EN): corner cases, interview watch-outs and techniques from the algorithm study pages. Complexity tables, reading lists and paid-course links are not bundled.',
  attribution: 'Cheatsheet text from yangshun/tech-interview-handbook (MIT License, Copyright (c) 2017-Present Yangshun Tay).',
});
console.log(`import-tih: ${items.length} cheatsheet cards → ${path.relative(process.cwd(), OUT)}`);
