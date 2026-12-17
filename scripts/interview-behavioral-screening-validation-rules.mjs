// Rules for src/interview-content/behavioral/** and screening/** (same ctx contract as interview-content-validation-rules.mjs).
import { COMPETENCIES } from '../src/lib/interview/behavioral-competencies.ts';
import { checkItemBase, checkLearnHref, checkVietnamese } from './interview-content-validation-rules.mjs';

const KINDS = new Set(['behavioral', 'situational', 'eq', 'hr']);
const GROUPS = new Set(['recruiter-screen', 'self-intro', 'motivation', 'salary-offer', 'remote']);
const COMPETENCY_SET = new Set(COMPETENCIES);
const str = (v) => typeof v === 'string' && v.trim().length > 0;
// Local calendar day (the authors' day), not UTC: a guide written this morning must not read as "future"
const localToday = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
const ISO_DAY = /^\d{4}-\d{2}-\d{2}$/;

export function validateBehavioralQuestions(ctx, data) {
  if (!Array.isArray(data?.items)) return ctx.err('expected { items: [...] }');
  const seen = (ctx.shared.bqIds ??= new Set());
  for (const q of data.items) {
    const label = `question ${q?.id}`;
    checkItemBase(ctx, q, label, seen);
    if (!/^[a-z0-9-]+$/.test(q.id ?? '')) ctx.err(`${label}: id must be kebab-case`);
    if (!str(q.text)) ctx.err(`${label}: missing text`);
    if (!KINDS.has(q.kind)) ctx.err(`${label}: kind must be behavioral|situational|eq|hr`);
    if (!Array.isArray(q.competencies) || q.competencies.length === 0) ctx.err(`${label}: needs at least one competency`);
    else for (const c of q.competencies) if (!COMPETENCY_SET.has(c)) ctx.err(`${label}: unknown competency "${c}"`);
    if (q.rubricId !== undefined) (ctx.shared.rubricRefs ??= []).push({ ctx, id: q.id, rubricId: q.rubricId });
    for (const f of ['assessesMd', 'strongAnswerMd']) if (q[f] !== undefined && !str(q[f])) ctx.err(`${label}: ${f} must be non-empty when present`);
    if (q.learnHrefs !== undefined) {
      if (!Array.isArray(q.learnHrefs)) ctx.err(`${label}: learnHrefs must be an array`);
      else q.learnHrefs.forEach((h) => checkLearnHref(ctx, h, label));
    }
    checkVietnamese(ctx, q, label, ['text', 'assessesMd', 'strongAnswerMd']);
  }
}

/** behavioral-original-guidance-overlay.json: our own text keyed by question id; ids must exist in the question files. */
export function validateGuidanceOverlay(ctx, data) {
  if (data?.sourceId !== 'original' || !ctx.sourceIds.has('original')) ctx.err('overlay must declare sourceId "original"');
  if (typeof data?.items !== 'object' || data.items === null || Array.isArray(data.items)) return ctx.err('expected { sourceId, items: { <questionId>: {...} } }');
  (ctx.shared.overlays ??= []).push({ ctx, ids: Object.keys(data.items) });
  for (const [id, g] of Object.entries(data.items)) {
    if (!str(g?.assessesMd) || !str(g?.strongAnswerMd)) ctx.err(`overlay ${id}: needs non-empty assessesMd and strongAnswerMd`);
  }
}

/** Run after every file is read: overlay ids must point at real questions. */
export function checkOverlayTargets(ctx) {
  for (const { ctx: c, ids } of ctx.shared.overlays ?? []) for (const id of ids) if (!ctx.shared.bqIds?.has(id)) c.err(`overlay ${id}: no such question`);
}

export function validateCompetencyLabels(ctx, data) {
  if (typeof data !== 'object' || data === null || Array.isArray(data)) return ctx.err('expected an object keyed by competency');
  for (const c of COMPETENCIES) if (!str(data[c]?.en) || !str(data[c]?.vi)) ctx.err(`competency "${c}": needs en and vi labels`);
  for (const k of Object.keys(data)) if (!COMPETENCY_SET.has(k)) ctx.err(`competency "${k}" is not in the taxonomy`);
}

export function validateScreeningGuides(ctx, data, today = localToday()) {
  if (!Array.isArray(data?.items)) return ctx.err('expected { items: [...] }');
  const seen = (ctx.shared.guideIds ??= new Set());
  const slugs = (ctx.shared.guideSlugs ??= new Set());
  for (const g of data.items) {
    const label = `guide ${g?.slug ?? g?.id}`;
    checkItemBase(ctx, g, label, seen);
    if (!/^[a-z0-9-]+$/.test(g.slug ?? '')) ctx.err(`${label}: slug must be kebab-case`);
    else if (slugs.has(g.slug)) ctx.err(`${label}: duplicate slug`);
    slugs.add(g.slug);
    for (const f of ['title', 'summary', 'bodyMd']) if (!str(g[f])) ctx.err(`${label}: missing ${f}`);
    if (!GROUPS.has(g.group)) ctx.err(`${label}: group must be ${[...GROUPS].join('|')}`);
    if (!ISO_DAY.test(g.asOf ?? '') || Number.isNaN(Date.parse(g.asOf))) ctx.err(`${label}: asOf must be an ISO date (YYYY-MM-DD)`);
    else if (g.asOf > today) ctx.err(`${label}: asOf is in the future`);
    if (g.group === 'salary-offer' && g.market === 'vn' && !str(g.verifyNote)) ctx.err(`${label}: Vietnam salary-offer guides need a verifyNote`);
    if (g.verifyNote !== undefined && !str(g.verifyNote)) ctx.err(`${label}: verifyNote must be non-empty when present`);
    if (g.templates !== undefined) {
      if (!Array.isArray(g.templates)) ctx.err(`${label}: templates must be an array`);
      else g.templates.forEach((t, i) => (!str(t?.label) || !str(t?.textMd)) && ctx.err(`${label}: templates[${i}] needs label and textMd`));
    }
    if (g.learnHrefs !== undefined) {
      if (!Array.isArray(g.learnHrefs)) ctx.err(`${label}: learnHrefs must be an array`);
      else g.learnHrefs.forEach((h) => checkLearnHref(ctx, h, label));
    }
    checkVietnamese(ctx, g, label, ['title', 'summary', 'bodyMd']);
  }
}
