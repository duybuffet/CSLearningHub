// Rules for src/interview-content/aptitude/** (same ctx contract as interview-content-validation-rules.mjs).
import { checkItemBase } from './interview-content-validation-rules.mjs';

export const APTITUDE_SECTIONS = ['matrix', 'figure-series', 'odd-one-out', 'number-series', 'number-matrix'];
const str = (v) => typeof v === 'string' && v.trim().length > 0;
const MAX_QUESTIONS = 60; // keep in sync with MAX_APTITUDE_QUESTIONS (aptitude-runs-state-validation.ts)

export function validateAptitudePresets(ctx, data) {
  if (!Array.isArray(data?.items)) return ctx.err('expected { items: [...] }');
  const seen = (ctx.shared.aptitudePresetIds ??= new Set());
  for (const p of data.items) {
    const label = `preset ${p?.id}`;
    checkItemBase(ctx, p, label, seen);
    if (!/^[a-z0-9-]+$/.test(p.id ?? '')) ctx.err(`${label}: id must be kebab-case`);
    if (!str(p.label?.en) || !str(p.label?.vi)) ctx.err(`${label}: needs en and vi label`);
    if (!Array.isArray(p.sections) || p.sections.length === 0) ctx.err(`${label}: sections must be a non-empty array`);
    else for (const s of p.sections) if (!APTITUDE_SECTIONS.includes(s)) ctx.err(`${label}: unknown section "${s}"`);
    if (!Number.isInteger(p.count) || p.count <= 0 || p.count > MAX_QUESTIONS) ctx.err(`${label}: count must be an integer 1-${MAX_QUESTIONS}`);
    if (!Number.isInteger(p.minutes) || p.minutes <= 0 || p.minutes > 240) ctx.err(`${label}: minutes must be an integer 1-240`);
    if (![1, 2, 3].includes(p.difficulty)) ctx.err(`${label}: difficulty must be 1, 2 or 3`);
    if (p.market !== 'both') ctx.err(`${label}: aptitude presets are language-independent, market must be "both"`);
  }
}
