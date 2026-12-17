// Rules for src/interview-content/rubrics/*.json (one GradingRubric per file; same ctx contract as the other rule files).
import { checkItemBase, checkVietnamese } from './interview-content-validation-rules.mjs';

const TYPES = new Set(['system-design', 'behavioral', 'technical', 'hr-screen']);
const str = (v) => typeof v === 'string' && v.trim().length > 0;

export function validateRubric(ctx, r) {
  const label = `rubric ${r?.id}`;
  if (typeof r !== 'object' || r === null || Array.isArray(r)) return ctx.err('expected one rubric object');
  checkItemBase(ctx, r, label, (ctx.shared.rubricIds ??= new Set()));
  if (!/^[a-z0-9-]+$/.test(r.id ?? '')) ctx.err(`${label}: id must be kebab-case`);
  if (!TYPES.has(r.interviewType)) ctx.err(`${label}: interviewType must be ${[...TYPES].join('|')}`);
  if (!str(r.title)) ctx.err(`${label}: missing title`);
  if (!Array.isArray(r.criteria) || r.criteria.length < 2) return ctx.err(`${label}: needs at least 2 criteria`);
  const ids = new Set();
  let sum = 0;
  for (const c of r.criteria) {
    if (!/^[a-z0-9-]+$/.test(c?.id ?? '')) ctx.err(`${label}: criterion id must be kebab-case`);
    else if (ids.has(c.id)) ctx.err(`${label}: duplicate criterion id "${c.id}"`);
    ids.add(c?.id);
    if (!str(c?.label?.en) || !str(c?.label?.vi)) ctx.err(`${label}/${c?.id}: needs en and vi labels`);
    if (!str(c?.description)) ctx.err(`${label}/${c?.id}: missing description`);
    if (typeof c?.weight !== 'number' || c.weight <= 0 || c.weight > 1) ctx.err(`${label}/${c?.id}: weight must be in (0, 1]`);
    else sum += c.weight;
    checkVietnamese(ctx, { lang: 'vi', t: c?.label?.vi }, `${label}/${c?.id}`, ['t']);
  }
  if (Math.abs(sum - 1) > 0.01) ctx.err(`${label}: weights sum to ${sum.toFixed(3)}, expected 1 (±0.01)`);
}

/** After all files are read: every question `rubricId` must name a rubric. */
export function checkRubricRefs(shared) {
  for (const { ctx, id, rubricId } of shared.rubricRefs ?? []) {
    if (!shared.rubricIds?.has(rubricId)) ctx.err(`question ${id}: rubricId "${rubricId}" is not a rubric`);
  }
}
