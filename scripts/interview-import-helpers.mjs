// Shared by scripts/import-*.mjs: CLI args, fetch-at-pinned-SHA, slugify, merge-by-id, sources-registry updates.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const CONTENT = path.join(ROOT, 'src/interview-content');
export const REGISTRY = path.join(CONTENT, 'sources/interview-content-sources-registry.json');
export const today = () => new Date().toISOString().slice(0, 10);

/** Tiny CLI helper: `die` prefixes the importer name; `sha(name)` demands a 40-hex commit; `opt(name)` reads --name value. */
export function makeCli(tag, argv = process.argv.slice(2)) {
  const opt = (n) => (argv.includes(`--${n}`) ? argv[argv.indexOf(`--${n}`) + 1] : undefined);
  const die = (m) => {
    console.error(`${tag}: ${m}`);
    process.exit(1);
  };
  const sha = (n) => {
    const v = opt(n);
    if (!v || !/^[0-9a-f]{40}$/.test(v)) die(`--${n} <40-char commit> is required`);
    return v;
  };
  return { opt, die, sha, has: (n) => argv.includes(`--${n}`) };
}

/** Text of `file` in `repo` at commit `commit` (raw.githubusercontent), or from a local dir (`dir/<basename>`) when given. */
export async function rawAtSha(repo, commit, file, { dir, die = (m) => { throw new Error(m); } } = {}) {
  if (dir) return fs.readFileSync(path.join(dir, path.basename(file)), 'utf8');
  const url = `https://raw.githubusercontent.com/${repo}/${commit}/${file.split('/').map(encodeURIComponent).join('/')}`;
  const res = await fetch(url, { signal: AbortSignal.timeout(30_000) });
  if (!res.ok) die(`fetch ${url} → HTTP ${res.status}`);
  return res.text();
}

/** Same as rawAtSha but bytes (for .apkg). */
export async function rawBytesAtSha(repo, commit, file, die) {
  const url = `https://raw.githubusercontent.com/${repo}/${commit}/${file.split('/').map(encodeURIComponent).join('/')}`;
  const res = await fetch(url, { signal: AbortSignal.timeout(60_000) });
  if (!res.ok) die(`fetch ${url} → HTTP ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}

export const isMitLicense = (text) => /^\s*(The )?MIT License/m.test(text) && /Permission is hereby granted, free of charge/.test(text);
export const isCcBy4License = (text) => /Creative Commons Attribution 4\.0 International/.test(text) && !/NonCommercial|NoDerivatives|ShareAlike/i.test(text);

/** ASCII kebab-case slug (strips Vietnamese diacritics), at most `max` chars. */
export function slugify(s, max = 60) {
  return s
    .normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, max).replace(/-+$/, '');
}

/** Fresh items win, except the hand-editable fields of an item that already exists (by id). */
export function mergeById(fresh, existingItems, keepFields) {
  const old = new Map(existingItems.map((q) => [q.id, q]));
  return fresh.map((q) => {
    const prev = old.get(q.id);
    return prev ? { ...q, ...Object.fromEntries(keepFields.filter((k) => prev[k] !== undefined).map((k) => [k, prev[k]])) } : q;
  });
}

export const readJsonIfExists = (file, fallback) => (fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : fallback);
export const writeJson = (file, data) => fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n');

/** Insert or update one source (inserted before the `original` entry). `licenseUrl` should be built from the same pinned commit. */
export function upsertSource(entry) {
  const registry = JSON.parse(fs.readFileSync(REGISTRY, 'utf8'));
  const i = registry.findIndex((s) => s.id === entry.id);
  if (i === -1) registry.splice(registry.findIndex((s) => s.id === 'original'), 0, entry);
  else registry[i] = { ...registry[i], ...entry };
  writeJson(REGISTRY, registry);
}

/** Re-pin an existing source: commit, importedAt and the licenseUrl blob SHA move together. */
export function updateRegistryCommit(id, commit) {
  const registry = JSON.parse(fs.readFileSync(REGISTRY, 'utf8'));
  const entry = registry.find((s) => s.id === id);
  if (!entry) throw new Error(`registry has no "${id}" entry`);
  if (entry.licenseUrl && entry.commit) entry.licenseUrl = entry.licenseUrl.replace(`/blob/${entry.commit}/`, `/blob/${commit}/`);
  entry.commit = commit;
  entry.importedAt = today();
  writeJson(REGISTRY, registry);
}

/** Docusaurus markdown → plain markdown: drop imports/JSX, turn admonitions into quotes, relative `.md` links into text. */
export function cleanDocusaurusMd(md) {
  let inFence = false;
  const out = [];
  for (const line of md.split('\n')) {
    if (/^```/.test(line)) inFence = !inFence;
    if (inFence || /^```/.test(line)) { out.push(line); continue; }
    if (/^(import .* from |<TOCInline)/.test(line)) continue;
    const adm = line.match(/^:::(\w+)(?:\[(.*)\])?\s*$/);
    if (adm) { if (adm[2]) out.push(`> **${adm[2]}**`); continue; }
    if (/^:::\s*$/.test(line)) continue;
    out.push(line.replace(/\[([^\]]+)\]\((?:\.\.?\/)?[\w/-]+\.md(?:#[\w-]*)?\)/g, '$1'));
  }
  return out.join('\n');
}
