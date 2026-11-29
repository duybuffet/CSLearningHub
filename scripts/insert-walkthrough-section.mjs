#!/usr/bin/env node
// Inserts a walkthrough figure into an English topic and its Vietnamese overlay in one go.
// Usage: node scripts/insert-walkthrough-section.mjs <spec.json>
// spec: { "file": "phase8/load-balancing.json", "after": <section index>,
//         "en": { type:"walkthrough", title, caption, nodes, steps },
//         "vi": { title, caption, steps: [{ title, content }] } }
// Refreshes the overlay's sourceHash only if it was current before the insert.
import fs from 'node:fs';
import path from 'node:path';
import { sourceHash } from './translation-overlay-helpers.mjs';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../src/content');
const spec = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const enPath = path.join(ROOT, spec.file);
const viPath = path.join(ROOT, 'vi', spec.file);
const en = JSON.parse(fs.readFileSync(enPath, 'utf8'));
const vi = fs.existsSync(viPath) ? JSON.parse(fs.readFileSync(viPath, 'utf8')) : null;

if (spec.en?.type !== 'walkthrough') throw new Error('spec.en must be a walkthrough section');
if (en.sections.some((s) => s.type === 'walkthrough' && s.title === spec.en.title)) throw new Error(`${spec.file}: "${spec.en.title}" already inserted`);
const at = spec.after + 1;
if (!(Number.isInteger(spec.after) && at > 0 && at < en.sections.length)) throw new Error(`after must be an index in 0..${en.sections.length - 2}`);
if (vi && spec.vi?.steps?.length !== spec.en.steps.length) throw new Error('vi steps must match en steps one-to-one');

const wasFresh = vi && vi.sourceHash === sourceHash(en);
en.sections.splice(at, 0, spec.en);
fs.writeFileSync(enPath, JSON.stringify(en, null, 2) + '\n');
if (vi) {
  vi.sections.splice(at, 0, { type: 'walkthrough', title: spec.vi.title, caption: spec.vi.caption, steps: spec.vi.steps });
  if (wasFresh) vi.sourceHash = sourceHash(en);
  fs.writeFileSync(viPath, JSON.stringify(vi, null, 2) + '\n');
}
console.log(`${spec.file}: walkthrough inserted at #${at}${vi ? (wasFresh ? ', vi hash refreshed' : ', vi hash was already stale') : ''}`);
