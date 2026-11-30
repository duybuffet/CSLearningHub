#!/usr/bin/env node
// Validates curriculum + topic JSON against the content schema and renderer limits.
// Usage: node scripts/validate-content.mjs [file-substring ...]   (exit 1 on errors)
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../src/content');
const filters = process.argv.slice(2);

// Must match the renderer: section types, shiki languages, precached mermaid types.
const SECTION_TYPES = new Set(['intro', 'analogy', 'explanation', 'diagram', 'code_example', 'code_concept', 'callout', 'key_takeaways', 'walkthrough']);
const CODE_LANGS = new Set(['javascript', 'js', 'typescript', 'ts', 'json', 'bash', 'sh', 'shell', 'sql', 'yaml', 'yml', 'proto', 'protobuf', 'dockerfile', 'hcl', 'html', 'markdown', 'python', 'ruby', 'rb', 'text']);
const MERMAID_TYPES = new Set(['flowchart', 'graph', 'sequenceDiagram', 'stateDiagram-v2', 'stateDiagram', 'classDiagram']);
const CALLOUT_VARIANTS = new Set(['tip', 'warning', 'info']);

const errors = [];
const warnings = [];
const err = (f, m) => errors.push(`${f}: ${m}`);
const warn = (f, m) => warnings.push(`${f}: ${m}`);

function lintMermaid(f, i, src) {
  const lines = src.split('\n');
  const kind = lines[0].trim().split(/\s/)[0];
  if (!MERMAID_TYPES.has(kind)) err(f, `#${i} mermaid type "${kind}" not supported offline (use flowchart/sequenceDiagram/stateDiagram-v2/classDiagram)`);
  lines.forEach((line, n) => {
    const t = line.trim();
    if (kind === 'sequenceDiagram' && /->>|-->>|->|-x|-\)/.test(t) && t.includes(';')) err(f, `#${i} mermaid line ${n + 1}: ";" ends a sequence statement — reword`);
    if (/^note (left|right) of|^note over/i.test(t) && t.includes(':') && t.split(':').slice(1).join(':').trim().startsWith('"') && !t.trim().endsWith('"')) err(f, `#${i} mermaid line ${n + 1}: single-line note spans lines — use note ... end note`);
    if (/^(flowchart|graph)/.test(kind) && /\[[^\]"]*[()][^\]"]*\]/.test(t)) err(f, `#${i} mermaid line ${n + 1}: parentheses inside [label] — quote it: A["label (x)"]`);
  });
}

// Does the straight line between two node centres cross node n's 88×40 box? (Liang–Barsky clip)
function segmentHitsBox(a, b, n) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  let t0 = 0;
  let t1 = 1;
  for (const [p, q] of [[-dx, a.x - (n.x - 44)], [dx, n.x + 44 - a.x], [-dy, a.y - (n.y - 20)], [dy, n.y + 20 - a.y]]) {
    if (p === 0) { if (q < 0) return false; continue; }
    const r = q / p;
    if (p < 0) t0 = Math.max(t0, r); else t1 = Math.min(t1, r);
    if (t0 > t1) return false;
  }
  return true;
}

// Walkthrough figures: every id a step uses must be a declared node inside the 400×240 grid.
function lintWalkthrough(f, i, s) {
  if (!(s.nodes?.length > 0) || !(s.steps?.length > 1)) return err(f, `#${i} walkthrough needs nodes and 2+ steps`);
  const ids = new Set(s.nodes.map((n) => n.id));
  if (ids.size !== s.nodes.length) err(f, `#${i} duplicate node ids`);
  for (const n of s.nodes) {
    if (!(n.x >= 40 && n.x <= 360 && n.y >= 30 && n.y <= 215)) err(f, `#${i} node ${n.id} outside the figure grid`);
    if (n.kind && !['box', 'db'].includes(n.kind)) err(f, `#${i} node ${n.id} unknown kind "${n.kind}"`);
    if (!n.label?.trim()) { err(f, `#${i} node ${n.id} missing label`); continue; }
    if (n.label.length > 13) warn(f, `#${i} node ${n.id} label "${n.label}" may overflow its box`);
  }
  s.steps.forEach((st, j) => {
    if (!st.title?.trim() || !st.content?.trim()) err(f, `#${i} step ${j} needs title and content`);
    const used = [...(st.show ?? []), ...Object.keys(st.state ?? {}), ...Object.keys(st.tags ?? {}), ...(st.edges ?? []).flatMap((e) => [e.from, e.to])];
    for (const id of used) if (!ids.has(id)) err(f, `#${i} step ${j} uses unknown node "${id}"`);
    const pairs = (st.edges ?? []).map((e) => `${e.from}>${e.to}`);
    if (new Set(pairs).size !== pairs.length) err(f, `#${i} step ${j} has the same edge twice`);
    for (const e of st.edges ?? []) if (!st.show?.includes(e.from) || !st.show?.includes(e.to)) err(f, `#${i} step ${j} edge ${e.from}→${e.to} to a hidden node`);
    const shown = s.nodes.filter((n) => st.show?.includes(n.id));
    shown.forEach((a, k) => shown.slice(k + 1).forEach((b) => {
      if (Math.abs(a.x - b.x) < 92 && Math.abs(a.y - b.y) < 44) err(f, `#${i} step ${j} nodes ${a.id} and ${b.id} overlap`);
    }));
    for (const e of st.edges ?? []) {
      const a = s.nodes.find((n) => n.id === e.from);
      const b = s.nodes.find((n) => n.id === e.to);
      if (!a || !b) continue;
      for (const n of shown) if (n !== a && n !== b && segmentHitsBox(a, b, n)) err(f, `#${i} step ${j} edge ${e.from}→${e.to} passes through ${n.id}`);
    }
    // Text that lands on top of other text: edge labels vs boxes and tags (approx. 6.5px per char at 11px)
    const rects = shown.flatMap((n) => {
      const out = [{ what: n.id, x0: n.x - 44, x1: n.x + 44, y0: n.y - 20, y1: n.y + 20 }];
      const tag = st.tags?.[n.id];
      if (tag) out.push({ what: `tag on ${n.id}`, x0: n.x - tag.length * 3.3, x1: n.x + tag.length * 3.3, y0: n.y - 37, y1: n.y - 24 });
      return out;
    });
    for (const e of st.edges ?? []) {
      const a = s.nodes.find((n) => n.id === e.from);
      const b = s.nodes.find((n) => n.id === e.to);
      if (!e.label || !a || !b) continue;
      const mx = (a.x + b.x) / 2;
      const my = (a.y + b.y) / 2 - 5;
      const lab = { x0: mx - e.label.length * 3.3, x1: mx + e.label.length * 3.3, y0: my - 10, y1: my + 2 };
      for (const r of rects) if (r.what !== a.id && r.what !== b.id && lab.x0 < r.x1 && lab.x1 > r.x0 && lab.y0 < r.y1 && lab.y1 > r.y0) warn(f, `#${i} step ${j} edge label "${e.label}" overlaps ${r.what}`);
    }
    for (const [id, tag] of Object.entries(st.tags ?? {})) if (tag.length > 18) warn(f, `#${i} step ${j} tag on ${id} is long (${tag.length} chars) — it will cover edges`);
  });
}

// "Go deeper" links on a part or a chapter (curriculum.json `references`)
function lintReferences(where, refs = []) {
  refs.forEach((r, i) => {
    if (!r.title?.trim()) err(where, `reference ${i} missing title`);
    if (!/^https:\/\/\S+$/.test(r.url ?? '')) err(where, `reference ${i} url must be https`);
  });
  if (refs.length > 3) warn(where, `${refs.length} references — keep it to the best 1-3`);
}

function validateTopic(file, entry, phaseId) {
  const full = path.join(ROOT, file);
  let d;
  try {
    d = JSON.parse(fs.readFileSync(full, 'utf8'));
  } catch (e) {
    return err(file, `invalid JSON — ${e.message}`);
  }
  for (const k of ['id', 'title', 'phase', 'week', 'icon', 'tagline', 'readTime', 'sections', 'visualizer', 'quiz']) {
    if (d[k] === undefined) err(file, `missing "${k}"`);
  }
  if (`phase${d.phase}` !== phaseId) err(file, `phase ${d.phase} does not match curriculum ${phaseId}`);
  if (!Array.isArray(d.sections) || !Array.isArray(d.quiz)) return;

  d.sections.forEach((s, i) => {
    if (!SECTION_TYPES.has(s.type)) return err(file, `#${i} unknown section type "${s.type}"`);
    if (['intro', 'explanation', 'analogy', 'callout'].includes(s.type) && !s.content?.trim()) err(file, `#${i} ${s.type} has no content`);
    if (s.type === 'callout' && s.variant && !CALLOUT_VARIANTS.has(s.variant)) err(file, `#${i} bad callout variant "${s.variant}"`);
    if (s.type === 'diagram') (s.mermaid ? lintMermaid(file, i, s.mermaid) : err(file, `#${i} diagram without mermaid`));
    if (s.type.startsWith('code_')) {
      if (!s.code?.trim()) err(file, `#${i} code section without code`);
      if (s.language && !CODE_LANGS.has(s.language)) err(file, `#${i} language "${s.language}" not highlighted — add it to syntax-highlighted-code-block.tsx`);
    }
    if (s.type === 'key_takeaways' && !(s.items?.length > 0)) err(file, `#${i} key_takeaways without items`);
    if (s.type === 'walkthrough') lintWalkthrough(file, i, s);
    const prose = [s.content, s.explanation, ...(s.items ?? [])].filter(Boolean).join('\n');
    if ((prose.match(/```/g) ?? []).length % 2) err(file, `#${i} unbalanced \`\`\` fence`);
    for (const m of prose.matchAll(/\]\((\/[^)\s]*)\)/g)) if (!ROUTES.has(m[1])) err(file, `#${i} link ${m[1]} is not a chapter (use /phase/<phaseId>/<slug>)`);
    for (const m of prose.matchAll(/```(\w+)/g)) if (!CODE_LANGS.has(m[1])) warn(file, `#${i} fenced language "${m[1]}" not highlighted`);
  });
  for (const t of ['intro', 'key_takeaways']) if (!d.sections.some((s) => s.type === t)) err(file, `no ${t} section`);

  if (d.quiz.length < 5) warn(file, `only ${d.quiz.length} quiz questions`);
  const ids = new Set();
  d.quiz.forEach((q, i) => {
    if (ids.has(q.id)) err(file, `quiz ${i} duplicate id ${q.id}`);
    ids.add(q.id);
    if (q.type !== 'mcq') err(file, `quiz ${i} type must be "mcq"`);
    if (!Array.isArray(q.options) || q.options.length < 2) return err(file, `quiz ${i} needs options`);
    if (!(Number.isInteger(q.correct) && q.correct >= 0 && q.correct < q.options.length)) err(file, `quiz ${i} correct index out of range`);
    if (new Set(q.options).size !== q.options.length) err(file, `quiz ${i} duplicate options`);
    if (!q.explanation?.trim()) err(file, `quiz ${i} missing explanation`);
    if (q.options.some((o) => /^(all|none) of the above$/i.test(o.trim()))) warn(file, `quiz ${i} uses "all/none of the above"`);
  });
  const positions = new Set(d.quiz.map((q) => q.correct));
  if (d.quiz.length > 3 && positions.size === 1) err(file, `every quiz answer is option ${'ABCD'[[...positions][0]]}`);
}

const curriculum = JSON.parse(fs.readFileSync(path.join(ROOT, 'curriculum.json'), 'utf8'));
// Chapter routes that in-text links may point to
const ROUTES = new Set(curriculum.phases.flatMap((p) => p.weeks.flatMap((w) => w.topics.map((t) => `/phase/${p.id}/${t.slug}`))));
const referenced = new Set();
let checked = 0;
for (const phase of curriculum.phases) {
  lintReferences(phase.id, phase.references);
  for (const week of phase.weeks) {
    for (const t of week.topics) {
      lintReferences(`${phase.id}/${t.slug}`, t.references);
      if (!t.file) continue;
      referenced.add(t.file);
      if (filters.length && !filters.some((f) => t.file.includes(f))) continue;
      if (!fs.existsSync(path.join(ROOT, t.file))) { err(t.file, 'listed in curriculum but file missing'); continue; }
      validateTopic(t.file, t, phase.id);
      checked++;
    }
  }
}
if (!filters.length) {
  (function walk(dir) {
    for (const f of fs.readdirSync(dir)) {
      const p = path.join(dir, f);
      // Only English phase folders; translation overlays (vi/…) are checked by validate-translations
      if (fs.statSync(p).isDirectory()) { if (dir !== ROOT || f.startsWith('phase')) walk(p); }
      else if (f.endsWith('.json') && f !== 'curriculum.json') {
        const rel = path.relative(ROOT, p);
        if (!referenced.has(rel)) err(rel, 'file not referenced from curriculum.json');
      }
    }
  })(ROOT);
}

for (const w of warnings) console.warn(`warn  ${w}`);
for (const e of errors) console.error(`error ${e}`);
console.log(`\n${checked} topics checked — ${errors.length} errors, ${warnings.length} warnings`);
process.exit(errors.length ? 1 : 0);
