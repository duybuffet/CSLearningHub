#!/usr/bin/env node
// Validates src/interview-content/**/*.json (sources registry, DSA data, later phases' kinds).
// Usage: node scripts/validate-interview-content.mjs [path-substring]   (exit 1 on errors; the substring limits which files are checked)
import fs from 'node:fs';
import path from 'node:path';
import { validateDsaProblems, validatePatterns, validateSources } from './interview-content-validation-rules.mjs';
import { checkOverlayTargets, validateGuidanceOverlay, validateBehavioralQuestions, validateCompetencyLabels, validateScreeningGuides } from './interview-behavioral-screening-validation-rules.mjs';
import { validateAptitudePresets } from './interview-aptitude-validation-rules.mjs';
import { checkRubricRefs, validateRubric } from './interview-rubric-validation-rules.mjs';
import { checkTechBanks, validateFlashcards, validateFrameworkChecklist, validateSdPrompts, validateTechBanks, validateTechQuestions } from './interview-technical-practice-validation-rules.mjs';

const SRC = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../src');
const CONTENT = path.join(SRC, 'interview-content');

const errors = [];
const warnings = [];

function readJson(file) {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (e) {
    errors.push(`${path.relative(SRC, file)}: invalid JSON (${e.message})`);
    return null;
  }
}

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const full = path.join(dir, e.name);
    return e.isDirectory() ? walk(full) : e.name.endsWith('.json') ? [full] : [];
  });
}

// Every `/phase/<id>/<slug>` chapter that exists in the Learn curriculum
const curriculum = readJson(path.join(SRC, 'content/curriculum.json'));
const learnTargets = new Set(
  (curriculum?.phases ?? []).flatMap((p) => p.weeks.flatMap((w) => w.topics.map((t) => `/phase/${p.id}/${t.slug}`))),
);

const registryFile = path.join(CONTENT, 'sources/interview-content-sources-registry.json');
const registry = readJson(registryFile) ?? [];
const sourceIds = new Set(registry.map((s) => s.id));

const only = process.argv[2];
const shared = {}; // cross-file state (unique ids / slugs)
const ctxFor = (file) => {
  const rel = path.relative(SRC, file);
  return { file: rel, shared, sourceIds, learnTargets, err: (m) => errors.push(`${rel}: ${m}`), warn: (m) => warnings.push(`${rel}: ${m}`) };
};

const files = walk(CONTENT);
const patternsFile = files.find((f) => f.endsWith('dsa-patterns-with-learn-links.json'));
const patternSlugs = patternsFile ? validatePatterns(ctxFor(patternsFile), readJson(patternsFile)) : undefined;
shared.patternSlugs = patternSlugs;
if (!patternsFile) errors.push('interview-content/dsa: dsa-patterns-with-learn-links.json missing');

for (const file of files) {
  if (only && !file.includes(only)) continue;
  const data = readJson(file);
  if (data === null) continue;
  const ctx = ctxFor(file);
  const base = path.basename(file);
  const dir = path.basename(path.dirname(file));
  if (dir === 'sources') validateSources(ctx, data);
  else if (dir === 'dsa' && base === 'neetcode-dsa-problems.json') validateDsaProblems(ctx, data, patternSlugs);
  else if (dir === 'dsa' && file === patternsFile) continue; // validated above
  else if (dir === 'behavioral' && base === 'competency-labels.json') validateCompetencyLabels(ctx, data);
  else if (dir === 'behavioral' && base === 'behavioral-original-guidance-overlay.json') validateGuidanceOverlay(ctx, data);
  else if (dir === 'behavioral') validateBehavioralQuestions(ctx, data);
  else if (dir === 'screening') validateScreeningGuides(ctx, data);
  else if (dir === 'rubrics') validateRubric(ctx, data);
  else if (dir === 'technical' && base === 'tech-question-banks-index.json') validateTechBanks(ctx, data);
  else if (dir === 'technical') validateTechQuestions(ctx, data);
  else if (dir === 'aptitude') validateAptitudePresets(ctx, data);
  else if (dir === 'system-design' && base === 'system-design-framework-checklist.json') validateFrameworkChecklist(ctx, data);
  else if (dir === 'system-design' && base === 'system-design-primer-flashcards.json') validateFlashcards(ctx, data);
  else if (dir === 'system-design') validateSdPrompts(ctx, data);
  else errors.push(`${ctx.file}: no validation rule for this file (add one in interview-content-validation-rules.mjs)`);
}

if (!only) {
  checkOverlayTargets({ shared });
  checkRubricRefs(shared);
  checkTechBanks(shared, { err: (m) => errors.push(`interview-content/technical: ${m}`) });
}

for (const w of warnings) console.warn(`warn  ${w}`);
for (const e of errors) console.error(`error ${e}`);
console.log(`interview content: ${files.length} files, ${errors.length} errors, ${warnings.length} warnings`);
process.exit(errors.length ? 1 : 0);
