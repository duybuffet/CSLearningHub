// Rules for src/interview-content/technical/** and system-design/** (same ctx contract as interview-content-validation-rules.mjs).
import { checkItemBase, checkLearnHref, checkVietnamese } from './interview-content-validation-rules.mjs';

export const TECH_TOPICS = ['javascript', 'css', 'html', 'frontend', 'nodejs', 'ruby', 'rails', 'database', 'caching', 'messaging', 'os', 'networking', 'security', 'testing', 'dsa-cheatsheet'];
const TOPIC_SET = new Set(TECH_TOPICS);
const LEVELS = new Set(['junior', 'mid', 'senior']);
const DECKS = new Set(['sdp-system-design', 'sdp-exercises', 'sdp-oo-design']);
const str = (v) => typeof v === 'string' && v.trim().length > 0;
const kebab = (v) => /^[a-z0-9-]+$/.test(v ?? '');
const wordCount = (s) => (s ?? '').split(/\s+/).filter(Boolean).length;

export function validateTechBanks(ctx, data) {
  if (!Array.isArray(data)) return ctx.err('expected an array of banks');
  const seen = new Set();
  for (const b of data) {
    const label = `bank ${b?.slug}`;
    if (!TOPIC_SET.has(b?.slug)) { ctx.err(`${label}: slug must be one of ${TECH_TOPICS.join('|')}`); continue; }
    if (seen.has(b.slug)) ctx.err(`${label}: duplicate slug`);
    seen.add(b.slug);
    if (!str(b.title?.en) || !str(b.title?.vi)) ctx.err(`${label}: needs en and vi title`);
    if (!Number.isInteger(b.order)) ctx.err(`${label}: order must be an integer`);
  }
  ctx.shared.bankSlugs = seen;
}

export function validateTechQuestions(ctx, data) {
  if (!Array.isArray(data?.items)) return ctx.err('expected { items: [...] }');
  const seen = (ctx.shared.techIds ??= new Set());
  const topics = (ctx.shared.techTopicsUsed ??= new Set());
  for (const q of data.items) {
    const label = `question ${q?.id}`;
    checkItemBase(ctx, q, label, seen);
    if (!kebab(q.id)) ctx.err(`${label}: id must be kebab-case`);
    if (!TOPIC_SET.has(q.topic)) ctx.err(`${label}: unknown topic "${q.topic}"`);
    else topics.add(q.topic);
    for (const f of ['question', 'answerMd']) if (!str(q[f])) ctx.err(`${label}: missing ${f}`);
    if (q.seniorAddsMd !== undefined && !str(q.seniorAddsMd)) ctx.err(`${label}: seniorAddsMd must be non-empty when present`);
    if (q.level !== undefined && !LEVELS.has(q.level)) ctx.err(`${label}: level must be junior|mid|senior`);
    if (q.topic === 'dsa-cheatsheet') {
      if (!ctx.shared.patternSlugs?.has(q.dsaPattern)) ctx.err(`${label}: dsaPattern "${q.dsaPattern}" is not a DSA pattern`);
    } else if (q.dsaPattern !== undefined) ctx.err(`${label}: dsaPattern is only for dsa-cheatsheet cards`);
    if (q.learnHrefs !== undefined) {
      if (!Array.isArray(q.learnHrefs)) ctx.err(`${label}: learnHrefs must be an array`);
      else q.learnHrefs.forEach((h) => checkLearnHref(ctx, h, label));
    }
    // Self-authored answers are meant to be said out loud: keep them short
    if (q.sourceId === 'original' && wordCount(q.answerMd) > 170) ctx.warn(`${label}: answer is ${wordCount(q.answerMd)} words (target <= 120)`);
    checkVietnamese(ctx, q, label, ['question', 'answerMd', 'seniorAddsMd']);
  }
}

/** After all files are read: every topic used by a question needs a bank card. */
export function checkTechBanks(shared, ctx) {
  for (const t of shared.techTopicsUsed ?? []) if (!shared.bankSlugs?.has(t)) ctx.err(`topic "${t}" has questions but no entry in tech-question-banks-index.json`);
}

const hints = (ctx, p, label, f) => {
  if (!Array.isArray(p[f]) || p[f].length === 0 || !p[f].every(str)) ctx.err(`${label}: ${f} must be a non-empty array of strings`);
};

export function validateSdPrompts(ctx, data) {
  if (!Array.isArray(data?.items)) return ctx.err('expected { items: [...] }');
  const seen = (ctx.shared.sdIds ??= new Set());
  for (const p of data.items) {
    const label = `prompt ${p?.id}`;
    checkItemBase(ctx, p, label, seen);
    if (!kebab(p.id)) ctx.err(`${label}: id must be kebab-case`);
    for (const f of ['title', 'briefMd']) if (!str(p[f])) ctx.err(`${label}: missing ${f}`);
    if (p.difficulty !== 'core' && p.difficulty !== 'advanced') ctx.err(`${label}: difficulty must be core|advanced`);
    for (const f of ['functionalHints', 'nonFunctionalHints', 'deepDiveHints']) hints(ctx, p, label, f);
    if (!Array.isArray(p.learnHrefs) || p.learnHrefs.length === 0) ctx.err(`${label}: needs at least one Learn link`);
    else p.learnHrefs.forEach((h) => checkLearnHref(ctx, h, label));
    checkVietnamese(ctx, p, label, ['title', 'briefMd']);
  }
}

export function validateFrameworkChecklist(ctx, data) {
  if (!Array.isArray(data?.steps)) return ctx.err('expected { steps: [...] }');
  const ids = new Set();
  let total = 0;
  for (const s of data.steps) {
    const label = `step ${s?.id}`;
    if (!kebab(s?.id) || ids.has(s.id)) ctx.err(`${label}: id must be unique kebab-case`);
    ids.add(s?.id);
    if (!str(s?.label?.en) || !str(s?.label?.vi)) ctx.err(`${label}: needs en and vi label`);
    if (!str(s?.promptsMd?.en) || !str(s?.promptsMd?.vi)) ctx.err(`${label}: needs en and vi promptsMd`);
    if (!Number.isInteger(s?.minutes) || s.minutes <= 0) ctx.err(`${label}: minutes must be a positive integer`);
    else total += s.minutes;
  }
  if (total !== 45) ctx.err(`checklist minutes sum to ${total}, expected 45`);
}

export function validateFlashcards(ctx, data) {
  if (!Array.isArray(data?.items)) return ctx.err('expected { items: [...] }');
  const seen = (ctx.shared.fcIds ??= new Set());
  for (const c of data.items) {
    const label = `flashcard ${c?.id}`;
    checkItemBase(ctx, c, label, seen);
    if (!kebab(c.id)) ctx.err(`${label}: id must be kebab-case`);
    if (!DECKS.has(c.deck)) ctx.err(`${label}: unknown deck "${c.deck}"`);
    for (const f of ['front', 'back']) if (!str(c[f])) ctx.err(`${label}: missing ${f}`);
    if (/<\/?[a-z][^>]*>/i.test(`${c.front} ${c.back}`.replace(/`[^`]*`/g, ''))) ctx.warn(`${label}: raw HTML left in text`);
  }
}
