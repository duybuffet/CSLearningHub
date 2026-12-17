#!/usr/bin/env node
// Imports English behavioral/HR questions from two MIT repos into
// src/interview-content/behavioral/behavioral-questions-global-en.json and records the pinned SHAs in the sources registry.
//   minianon/Most-common-HR-interview-questions (README.md: 30 HR questions + answer frameworks)
//   kindel/biq (data/questions.json: Amazon + GitLab behavioral question bank, picked per principle)
// Usage: node scripts/import-behavioral-question-banks.mjs --minianon-sha <40hex> --biq-sha <40hex>
//          [--minianon-dir <dir with README.md + LICENSE>] [--biq-dir <dir with questions.json + LICENSE>]
// Fails loud on 0 parsed items / unknown shapes / a LICENSE that is not MIT. Re-running keeps hand-edited
// competencies / assessesMd / strongAnswerMd / learnHrefs of existing ids (merge by id).
import fs from 'node:fs';
import path from 'node:path';
import { COMPETENCIES } from '../src/lib/interview/behavioral-competencies.ts';
import { ORIGINAL_GUIDANCE } from './behavioral-original-guidance-templates.mjs';
import { CONTENT, ROOT, isMitLicense, makeCli, mergeById, rawAtSha, readJsonIfExists, today, upsertSource, writeJson } from './interview-import-helpers.mjs';

const OUT = path.join(CONTENT, 'behavioral/behavioral-questions-global-en.json');
const OVERLAY = path.join(CONTENT, 'behavioral/behavioral-original-guidance-overlay.json');
const { opt, die, sha } = makeCli('import-behavioral');
const MINIANON_SHA = sha('minianon-sha');
const BIQ_SHA = sha('biq-sha');
const MINIANON = 'minianon-hr-interview-questions';
const BIQ = 'kindel-biq';

const raw = (repo, commit, file, dir) => rawAtSha(repo, commit, file, { dir, die });
const assertMit = (text, repo) => isMitLicense(text) || die(`${repo}: LICENSE is not MIT, refusing to bundle`);

// ---- minianon: competency + kind per question number (manual map; checked against the taxonomy below) ----
const HR_MAP = {
  1: ['hr', ['communication']], 2: ['hr', ['communication', 'learning']], 3: ['hr', ['communication']], 4: ['hr', ['learning', 'failure']],
  5: ['hr', ['communication']], 6: ['hr', ['communication']], 7: ['behavioral', ['ownership']], 8: ['behavioral', ['ownership', 'ambiguity']],
  9: ['hr', ['communication']], 10: ['hr', ['communication']], 11: ['hr', ['learning', 'leadership']], 12: ['hr', ['communication']],
  13: ['hr', ['communication']], 14: ['hr', ['ownership', 'learning']], 15: ['hr', ['communication']], 16: ['behavioral', ['conflict', 'collaboration']],
  17: ['hr', ['collaboration']], 18: ['behavioral', ['prioritization']], 19: ['behavioral', ['pressure-deadline', 'failure']], 20: ['behavioral', ['pressure-deadline']],
  21: ['hr', ['collaboration']], 22: ['behavioral', ['learning', 'communication']], 23: ['behavioral', ['leadership']], 24: ['hr', ['collaboration', 'leadership']],
  25: ['behavioral', ['leadership', 'mentoring']], 26: ['hr', ['communication']], 27: ['hr', ['communication', 'collaboration']], 28: ['situational', ['pressure-deadline']],
  29: ['hr', ['learning']], 30: ['hr', ['learning', 'communication']],
};
const generic = (s) => s.replace(/\bat Microsoft\b/g, 'at this company').replace(/\bMicrosoft\b/g, 'the company');

function parseMinianon(md) {
  const out = [];
  const re = /^(\d+)\.\s+\*\*(.+?)\*\*\s*\n\s*-\s+\*\*Answer:\*\*\s*(.+)$/gm;
  for (const m of md.matchAll(re)) {
    const n = Number(m[1]);
    const [kind, competencies] = HR_MAP[n] ?? die(`minianon question ${n} has no competency mapping`);
    out.push({
      id: `bq-en-hr-${String(n).padStart(2, '0')}`, market: 'global', lang: 'en', sourceId: MINIANON,
      text: generic(m[2].trim()), kind, competencies,
      strongAnswerMd: `**Answer framework:** ${generic(m[3].trim())}\n\nUse your own real experience and numbers.`,
    });
  }
  if (out.length === 0) die('parsed 0 questions from minianon README');
  if (out.length !== Object.keys(HR_MAP).length) die(`expected ${Object.keys(HR_MAP).length} minianon questions, parsed ${out.length}`);
  return out;
}

// ---- biq: take the first N non-manager questions of chosen principles ----
const PICK = [
  ['amazon', 'Customer Obsession', ['customer-focus'], 4], ['amazon', 'Ownership', ['ownership'], 5],
  ['amazon', 'Learn and Be Curious', ['learning'], 3], ['amazon', 'Earn Trust', ['communication', 'collaboration'], 3],
  ['amazon', 'Dive Deep', ['ambiguity'], 3], ['amazon', 'Have Backbone; Disagree and Commit', ['disagreement-with-manager', 'conflict'], 4],
  ['amazon', 'Deliver Results', ['pressure-deadline'], 3], ['amazon', 'Bias for Action', ['ambiguity', 'prioritization'], 3],
  ['amazon', 'Are Right, A Lot', ['ambiguity'], 2], ['amazon', 'Hire and Develop the Best', ['mentoring'], 2],
  ['amazon', 'Think Big', ['leadership'], 2], ['gitlab', 'Collaboration', ['collaboration'], 2],
];

function parseBiq(json) {
  const out = [];
  for (const [companyId, principle, competencies, take] of PICK) {
    const company = json.companies?.find((c) => c.id === companyId) ?? die(`biq: company ${companyId} missing`);
    const p = company.principles?.find((x) => x.name === principle) ?? die(`biq: principle "${principle}" missing`);
    const picked = p.questions.filter((q) => q.manager === false && typeof q.id === 'string' && typeof q.text === 'string').slice(0, take);
    if (picked.length < take) die(`biq: "${principle}" has only ${picked.length} usable questions`);
    for (const q of picked) {
      out.push({ id: `bq-en-biq-${q.id}`, market: 'global', lang: 'en', sourceId: BIQ, text: q.text.trim(), kind: 'behavioral', competencies });
    }
  }
  return out;
}

const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const taxonomy = new Set(COMPETENCIES);

const miniDir = opt('minianon-dir');
const biqDir = opt('biq-dir');
assertMit(await raw('minianon/Most-common-HR-interview-questions', MINIANON_SHA, 'LICENSE', miniDir), 'minianon');
assertMit(await raw('kindel/biq', BIQ_SHA, 'LICENSE', biqDir), 'kindel/biq');
const fresh = [
  ...parseMinianon(await raw('minianon/Most-common-HR-interview-questions', MINIANON_SHA, 'README.md', miniDir)),
  ...parseBiq(JSON.parse(await raw('kindel/biq', BIQ_SHA, 'data/questions.json', biqDir))),
];

// dedupe by normalized text, then merge with hand edits already in the data file
const seenText = new Set();
const items = fresh.filter((q) => !seenText.has(norm(q.text)) && seenText.add(norm(q.text)));
const merged = mergeById(items, readJsonIfExists(OUT, { items: [] }).items, ['competencies', 'assessesMd', 'strongAnswerMd', 'learnHrefs', 'kind', 'tags']);
for (const q of merged) for (const c of q.competencies) if (!taxonomy.has(c)) die(`${q.id}: unknown competency ${c}`);
// Drop the old blanket timing sentence; per-question framework text already carries its own timing (e.g. "about 60 seconds").
for (const q of merged) if (q.strongAnswerMd) q.strongAnswerMd = q.strongAnswerMd.replace(/\s*Keep it to about two minutes\.\s*$/, '');
writeJson(OUT, { items: merged });

// biq items ship question text only. Our own concise guidance (per primary competency) goes in a separate
// overlay marked sourceId "original"; the loader merges it. Existing overlay entries (hand edits) are kept.
const oldOverlay = readJsonIfExists(OVERLAY, { items: {} }).items ?? {};
const overlayItems = {};
for (const q of merged.filter((x) => x.sourceId === BIQ && !x.assessesMd && !x.strongAnswerMd)) {
  const g = ORIGINAL_GUIDANCE[q.competencies[0]] ?? die(`${q.id}: no original guidance template for ${q.competencies[0]}`);
  overlayItems[q.id] = oldOverlay[q.id] ?? { assessesMd: g.assessesMd, strongAnswerMd: g.strongAnswerMd };
}
writeJson(OVERLAY, { sourceId: 'original', items: overlayItems });

// registry: upsert both sources with the pinned commits
upsertSource({
  id: MINIANON, name: 'Most common HR interview questions (minianon)', url: 'https://github.com/minianon/Most-common-HR-interview-questions',
  license: 'MIT', licenseUrl: `https://github.com/minianon/Most-common-HR-interview-questions/blob/${MINIANON_SHA}/LICENSE`, commit: MINIANON_SHA, importedAt: today(),
  usedFor: 'Behavioral question bank (EN): the 30 HR/behavioral questions and their answer frameworks. The upstream sample answers are not bundled.',
  attribution: 'Questions and answer frameworks from minianon/Most-common-HR-interview-questions (MIT License, Copyright (c) 2025-2026 Tushar Bhardwaj). Company name generalised.',
});
upsertSource({
  id: BIQ, name: 'biq behavioral interview question bank (kindel)', url: 'https://github.com/kindel/biq',
  license: 'MIT', licenseUrl: `https://github.com/kindel/biq/blob/${BIQ_SHA}/LICENSE`, commit: BIQ_SHA, importedAt: today(),
  usedFor: 'Behavioral question bank (EN): a subset of non-manager questions from the Amazon and GitLab principle sets, tagged here with our own competencies. Example answer packs are not bundled; the short assesses/answer guidance shown with these questions is original text.',
  attribution: 'Questions from kindel/biq (MIT License, Copyright (c) 2026 Kindel, LLC).',
});
console.log(`import-behavioral: ${merged.length} questions (${fresh.length - merged.length} duplicates dropped) → ${path.relative(ROOT, OUT)}`);
