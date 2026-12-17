// Per-kind rules for scripts/validate-interview-content.mjs. Each rule gets a `ctx`:
// { file, err(msg), warn(msg), sourceIds:Set, learnTargets:Set<'/phase/<id>/<slug>'> }
// New content kinds (behavioral, screening, …) add a rule here and a line in RULES_BY_DIR.

export const MARKETS = new Set(['vn', 'global', 'both']);
export const LANGS = new Set(['vi', 'en']);
export const LICENSES = new Set(['MIT', 'Apache-2.0', 'CC-BY-4.0', 'CC-BY-NC-4.0', 'original']); // never GPL / ND / SA
const DIFFICULTIES = new Set(['Easy', 'Medium', 'Hard']);
const VI_DIACRITICS = /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i;
const str = (v) => typeof v === 'string' && v.trim().length > 0;

/** Fields every content item carries. */
export function checkItemBase(ctx, item, label, seen) {
  if (!str(item.id)) return ctx.err(`${label}: missing id`);
  if (seen.has(item.id)) ctx.err(`${label}: duplicate id "${item.id}"`);
  seen.add(item.id);
  if (!MARKETS.has(item.market)) ctx.err(`${label}: market must be vn|global|both`);
  if (!LANGS.has(item.lang)) ctx.err(`${label}: lang must be vi|en`);
  if (item.market === 'vn' && item.lang === 'en') ctx.err(`${label}: a vn-market item must be lang vi`);
  if (item.market === 'global' && item.lang === 'vi') ctx.err(`${label}: a global-market item must be lang en`);
  if (!ctx.sourceIds.has(item.sourceId)) ctx.err(`${label}: sourceId "${item.sourceId}" not in sources registry`);
}

/** Warn when a `lang: vi` item has no Vietnamese diacritics in any of its string fields. */
export function checkVietnamese(ctx, item, label, fields) {
  if (item.lang !== 'vi') return;
  const text = fields.map((f) => item[f]).filter(str).join(' ');
  if (text && !VI_DIACRITICS.test(text)) ctx.warn(`${label}: lang is "vi" but text has no Vietnamese diacritics`);
}

/** Internal Learn links must resolve to a real chapter in curriculum.json. */
export function checkLearnHref(ctx, href, label) {
  if (!ctx.learnTargets.has(href)) ctx.err(`${label}: Learn link "${href}" is not a chapter in curriculum.json`);
}

export function validateSources(ctx, data) {
  if (!Array.isArray(data)) return ctx.err('registry must be an array');
  const seen = new Set();
  for (const s of data) {
    const label = `source ${s?.id}`;
    if (!str(s?.id)) { ctx.err('source without id'); continue; }
    if (seen.has(s.id)) ctx.err(`${label}: duplicate id`);
    seen.add(s.id);
    for (const f of ['name', 'url', 'usedFor', 'attribution']) if (!str(s[f])) ctx.err(`${label}: missing ${f}`);
    if (!LICENSES.has(s.license)) ctx.err(`${label}: license "${s.license}" not allowed (MIT, Apache-2.0, CC-BY-4.0, CC-BY-NC-4.0, original)`);
    if (s.license !== 'original' && !/^[0-9a-f]{40}$/.test(s.commit ?? '')) ctx.err(`${label}: non-original source needs a pinned 40-char commit SHA`);
    if (s.commit && s.licenseUrl !== undefined && typeof s.licenseUrl === 'string' && !s.licenseUrl.includes(`/blob/${s.commit}/`)) ctx.err(`${label}: licenseUrl must point at the pinned commit`);
    if (s.licenseUrl !== undefined && !/^https:\/\/github\.com\//.test(s.licenseUrl)) ctx.err(`${label}: licenseUrl must be an https://github.com/ link`);
    if (s.license === 'CC-BY-NC-4.0' && !/NonCommercial|non-commercial|NC/i.test(s.attribution ?? '')) ctx.err(`${label}: CC BY-NC source attribution must state the NonCommercial terms`);
  }
}

export function validatePatterns(ctx, data) {
  if (!Array.isArray(data)) return ctx.err('patterns must be an array');
  const slugs = new Set();
  const names = new Set();
  for (const p of data) {
    const label = `pattern ${p?.slug}`;
    if (!str(p?.slug) || !str(p?.title) || !str(p?.neetcodeName)) { ctx.err(`${label}: needs slug, title, neetcodeName`); continue; }
    if (slugs.has(p.slug)) ctx.err(`${label}: duplicate slug`);
    if (names.has(p.neetcodeName)) ctx.err(`${label}: duplicate neetcodeName`);
    slugs.add(p.slug);
    names.add(p.neetcodeName);
    if (!Number.isInteger(p.order)) ctx.err(`${label}: order must be an integer`);
    if (!Array.isArray(p.learnHrefs)) ctx.err(`${label}: learnHrefs must be an array`);
    else p.learnHrefs.forEach((h) => checkLearnHref(ctx, h, label));
  }
  return slugs;
}

export function validateDsaProblems(ctx, data, patternSlugs) {
  if (!Array.isArray(data?.items)) return ctx.err('expected { items: [...] }');
  const seen = new Set();
  const slugs = new Set();
  for (const p of data.items) {
    const label = `problem ${p?.slug ?? p?.id}`;
    checkItemBase(ctx, p, label, seen);
    if (!/^[a-z0-9-]+$/.test(p.slug ?? '')) ctx.err(`${label}: bad slug`);
    if (slugs.has(p.slug)) ctx.err(`${label}: duplicate slug`);
    slugs.add(p.slug);
    if (!str(p.title)) ctx.err(`${label}: missing title`);
    if (patternSlugs && !patternSlugs.has(p.pattern)) ctx.err(`${label}: unknown pattern "${p.pattern}"`);
    if (!DIFFICULTIES.has(p.difficulty)) ctx.err(`${label}: bad difficulty`);
    if (p.url !== `https://leetcode.com/problems/${p.slug}/`) ctx.err(`${label}: url must be https://leetcode.com/problems/<slug>/`);
    if (!Array.isArray(p.lists) || p.lists.some((l) => l !== 'neetcode150' && l !== 'blind75')) ctx.err(`${label}: bad lists`);
    checkVietnamese(ctx, p, label, ['title']);
  }
}
