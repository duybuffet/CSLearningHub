#!/usr/bin/env node
// Imports the Anki decks of donnemartin/system-design-primer (resources/flash_cards/*.apkg, CC BY 4.0) into
// src/interview-content/system-design/system-design-primer-flashcards.json.
// An .apkg is a zip holding SQLite `collection.anki2`; we shell out to `unzip` and `sqlite3 -readonly` (no new deps) in a temp dir
// and never execute upstream content. `.anki21b` (zstd) is not supported: the importer fails loud.
// Usage: node scripts/import-system-design-primer-flashcards.mjs --sha <40hex> [--dir <dir with the three .apkg files>]
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { CONTENT, isCcBy4License, makeCli, rawAtSha, rawBytesAtSha, today, upsertSource, writeJson } from './interview-import-helpers.mjs';
import { htmlToMarkdown, htmlToPlainText } from './anki-note-html-to-markdown.mjs';

const { opt, die, sha: shaOf } = makeCli('import-primer-flashcards');
const SHA = shaOf('sha');
const REPO = 'donnemartin/system-design-primer';
const OUT = path.join(CONTENT, 'system-design/system-design-primer-flashcards.json');
const DECKS = [
  ['System Design.apkg', 'sdp-system-design'],
  ['System Design Exercises.apkg', 'sdp-exercises'],
  ['OO Design.apkg', 'sdp-oo-design'],
];

// Repo-wide licence (no per-file licence exists beside the decks): must be CC BY 4.0 at the pinned commit
isCcBy4License(await rawAtSha(REPO, SHA, 'LICENSE.txt', { dir: opt('dir'), die })) || die('LICENSE.txt is not CC BY 4.0, refusing to bundle');

const scratch = fs.mkdtempSync(path.join(os.tmpdir(), 'sdp-apkg-'));
const items = [];
try {
  for (const [file, deck] of DECKS) {
    const dir = path.join(scratch, deck);
    fs.mkdirSync(dir);
    const apkg = path.join(dir, 'deck.apkg');
    fs.writeFileSync(apkg, opt('dir') ? fs.readFileSync(path.join(opt('dir'), file)) : await rawBytesAtSha(REPO, SHA, `resources/flash_cards/${file}`, die));
    const names = execFileSync('unzip', ['-Z1', apkg], { encoding: 'utf8' }).split('\n');
    if (!names.includes('collection.anki2')) die(`${file}: no collection.anki2 (found: ${names.join(', ')}); .anki21b is unsupported`);
    execFileSync('unzip', ['-o', '-q', apkg, 'collection.anki2', '-d', dir]);
    const rows = JSON.parse(execFileSync('sqlite3', ['-readonly', '-json', path.join(dir, 'collection.anki2'), 'select id, flds from notes order by id'], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }) || '[]');
    if (rows.length === 0) die(`${file}: 0 notes`);
    for (const r of rows) {
      const [front, back, ...rest] = String(r.flds).split('\x1f');
      if (rest.length || back === undefined) die(`${file}: note ${r.id} does not have exactly 2 fields`);
      const f = htmlToPlainText(front);
      const b = htmlToMarkdown(back);
      if (!f || !b) die(`${file}: note ${r.id} is empty after conversion`);
      items.push({ id: `fc-sdp-${r.id}`, market: 'global', lang: 'en', sourceId: 'system-design-primer', deck, front: f, back: b });
    }
  }
} finally {
  fs.rmSync(scratch, { recursive: true, force: true });
}
writeJson(OUT, { items });

upsertSource({
  id: 'system-design-primer', name: 'The System Design Primer (donnemartin)', url: 'https://github.com/donnemartin/system-design-primer',
  license: 'CC-BY-4.0', licenseUrl: `https://github.com/${REPO}/blob/${SHA}/LICENSE.txt`, commit: SHA, importedAt: today(),
  usedFor: 'System design flashcards (EN): the three Anki decks (System Design, System Design Exercises, Object Oriented Design) converted to text. Images are dropped; source links are kept.',
  attribution: 'Flashcards from donnemartin/system-design-primer (Creative Commons Attribution 4.0 International, Copyright 2017 Donne Martin). Converted from Anki HTML to markdown; images removed.',
});
console.log(`import-primer-flashcards: ${items.length} cards → ${path.relative(process.cwd(), OUT)}`);
