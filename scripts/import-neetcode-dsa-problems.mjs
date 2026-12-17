#!/usr/bin/env node
// Imports the NeetCode problem list (MIT) into src/interview-content/dsa/neetcode-dsa-problems.json.
// Usage: node scripts/import-neetcode-dsa-problems.mjs --sha <commit> [--file <local .problemSiteData.json>] [--lists-only]
// Without --file it fetches raw.githubusercontent.com at the pinned SHA. Fails loud on unknown shapes/patterns.
import fs from 'node:fs';
import path from 'node:path';
import { CONTENT, makeCli, rawAtSha, updateRegistryCommit, writeJson } from './interview-import-helpers.mjs';

const DSA_DIR = path.join(CONTENT, 'dsa');
const SOURCE_ID = 'neetcode-leetcode';

const { opt, die, sha: shaOf, has } = makeCli('import-neetcode');
const sha = shaOf('sha');
const patternsFile = opt('patterns') ?? path.join(DSA_DIR, 'dsa-patterns-with-learn-links.json');
const outFile = opt('out') ?? path.join(DSA_DIR, 'neetcode-dsa-problems.json');
const listsOnly = has('lists-only');

async function loadRaw() {
  const file = opt('file');
  if (file) return fs.readFileSync(file, 'utf8');
  return rawAtSha('neetcode-gh/leetcode', sha, '.problemSiteData.json', { die });
}

let upstream;
try {
  upstream = JSON.parse(await loadRaw());
} catch (e) {
  die(`cannot read upstream data: ${e.message}`);
}
if (!Array.isArray(upstream) || upstream.length === 0) die('upstream data is not a non-empty array');

const patterns = JSON.parse(fs.readFileSync(patternsFile, 'utf8'));
const byName = new Map(patterns.map((p) => [p.neetcodeName, p]));
const DIFFS = new Set(['Easy', 'Medium', 'Hard']);

const items = [];
const seen = new Set();
for (const [i, row] of upstream.entries()) {
  const where = `row ${i} (${row?.problem})`;
  if (typeof row.problem !== 'string' || typeof row.link !== 'string' || typeof row.pattern !== 'string') die(`${where}: missing problem/link/pattern`);
  const slug = row.link.replace(/\/$/, '');
  if (!/^[a-z0-9-]+$/.test(slug)) die(`${where}: unexpected link "${row.link}"`);
  if (seen.has(slug)) die(`${where}: duplicate slug ${slug}`);
  seen.add(slug);
  const pattern = byName.get(row.pattern);
  if (!pattern) die(`${where}: unknown pattern "${row.pattern}" — add it to ${path.basename(patternsFile)}`);
  if (!DIFFS.has(row.difficulty)) die(`${where}: bad difficulty "${row.difficulty}"`);
  const lists = [row.neetcode150 && 'neetcode150', row.blind75 && 'blind75'].filter(Boolean);
  if (listsOnly && lists.length === 0) continue;
  items.push({
    id: `dsa-${slug}`,
    market: 'both',
    lang: 'en',
    sourceId: SOURCE_ID,
    slug,
    title: row.problem,
    pattern: pattern.slug,
    difficulty: row.difficulty,
    url: `https://leetcode.com/problems/${slug}/`,
    lists,
  });
}

const order = new Map(patterns.map((p) => [p.slug, p.order]));
items.sort((a, b) => order.get(a.pattern) - order.get(b.pattern) || a.title.localeCompare(b.title));
writeJson(outFile, { items });

// Record provenance on the registry entry (commit, importedAt and the licenseUrl blob SHA move together)
try {
  updateRegistryCommit(SOURCE_ID, sha);
} catch (e) {
  die(e.message);
}

const count = (l) => items.filter((p) => p.lists.includes(l)).length;
console.log(`imported ${items.length} problems (neetcode150: ${count('neetcode150')}, blind75: ${count('blind75')}) @ ${sha}`);
