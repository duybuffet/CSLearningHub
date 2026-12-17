# Phase 05 — IQ / aptitude practice (language-independent)

## Context links
- [plan.md](plan.md) · [phase-04 timer hook](phase-04-technical-qa-and-system-design-practice.md) · [research §5](../reports/researcher-interview-prep-open-source-report.md)
- Optional upstream (later, not this phase): ARC-AGI (Apache-2.0) as a "hard abstract" set. AQuA dropped: English word problems, language-dependent.

## Overview
- Date: 2026-12-17 · Priority: P3 · Effort: 10h (code only, no content authoring)
- Implementation status: done 2026-12-18 (reports/phase-05-implementation-report.md) · Review status: reviewed 7.0 (reports/phase-05-code-review-report.md) → fixes applied (H1 sign bug, M1 dedupe, M4 ARIA, others) → re-verified 2026-12-18: `yarn build` OK, `yarn test:interview` 80/80, `yarn validate:content` 0 errors, browser smoke 17/17, final integrated QA passed (reports/final-integrated-qa-report.md)
- IQ tests are language-independent (figural/abstract + numeric reasoning), not VN- or company-specific. Everything is produced by deterministic seeded generators: unlimited fresh items, always-correct answers, no bank to write or review. Timed test mode + results history.

## Key Insights
- Typical SWE-hiring IQ/aptitude tests (online screening, Raven-style, GSAT-like, etc.) = progressive matrices, figure sequences, odd-one-out, number series, number matrices. All expressible with symbols/numbers/SVG → no translation, `market:'both'`, no `lang` on items; only UI chrome is translated.
- Generators compute the answer from the rule → no LLM, no review gate, no wrong-answer risk (fixes the main risk of the old bank approach).
- Seeded RNG (mulberry32) → a run is reproducible from `{ seed, preset }`: store seed, not items (small localStorage).
- Figural items = data (`FigureCell[]`) rendered by one SVG component → generators stay pure, testable with `node --test`.
- Node 23 strips TS types natively → generators use relative `.ts` imports, no `@/` alias, no enums.

## Requirements
Functional
- `/interview/aptitude`: sections `matrix` (3×3 progressive matrix, pick missing cell), `figure-series` (next figure), `odd-one-out` (figures), `number-series`, `number-matrix` (grid with row/col rule). "Practice" (untimed, instant feedback + rule explanation), "Timed test" presets ("Matrices 20 Q / 20 min", "Numeric 20 Q / 15 min", "Mixed 30 Q / 30 min", custom), results history (score %, per-section accuracy, avg sec/question, difficulty level).
- `/interview/aptitude/test/:runId`: one question at a time, timer (P4 hook), skip/flag, auto-submit at 0, review screen showing the rule.
- Difficulty 1–3 = number of simultaneous rules (1 attribute → 3 attributes changing).
- No FSRS for aptitude (speed skill, not recall) — YAGNI.

## Architecture
Types (append to `interview-content-types.ts`):
```ts
export type AptitudeSection = 'matrix' | 'figure-series' | 'odd-one-out' | 'number-series' | 'number-matrix';
export type ShapeKind = 'circle' | 'square' | 'triangle' | 'diamond' | 'star' | 'line';
export interface FigureShape { kind: ShapeKind; count: number; rotation: 0|45|90|135|180|225|270|315; fill: 'none'|'solid'|'striped'; size: 1|2|3; position?: 'center'|'tl'|'tr'|'bl'|'br' }
export interface FigureCell { shapes: FigureShape[] }
export type ChoiceContent = { type: 'figure'; cell: FigureCell } | { type: 'number'; value: number };
export interface GeneratedQuestion { id: string; section: AptitudeSection; difficulty: 1|2|3;
  stem: { type: 'figure-grid'; cells: (FigureCell | null)[]; cols: number } | { type: 'number-list'; values: (number | null)[] } | { type: 'number-grid'; values: (number | null)[]; cols: number };
  choices: ChoiceContent[]; answerIndex: number; ruleKey: string; ruleParams: Record<string, number | string> }
```
`ruleKey` + params → explanation via `interview-ui-strings.ts` templates (EN/VI), so items stay language-free.

Generators (`src/lib/interview/aptitude/`, pure, alias-free):
- `seeded-random-number-generator.ts` — `mulberry32(seed)`, `randInt`, `pick`, `shuffle`.
- `figure-attribute-rules.ts` — rules per attribute: count progression, rotation step, shape cycle, fill cycle, size progression, XOR/union of rows.
- `progressive-matrix-question-generator.ts` — 3×3 grid, 1–3 rules (row-wise), blank last cell.
- `figure-series-question-generator.ts` — 4–5 figures then next; `odd-one-out-question-generator.ts` — 4 follow rule, 1 breaks one attribute.
- `number-series-question-generator.ts` — arithmetic, geometric, alternating, second-difference, squares/cubes ± k, Fibonacci-like.
- `number-matrix-question-generator.ts` — row/col sum, product, a·b−c patterns.
- `mcq-distractor-builder.ts` — figure distractors = answer with one attribute perturbed (classic Raven trap); number distractors = off-by-step, wrong op; dedupe + shuffle.
- `aptitude-test-composer.ts` — `composeTest({ seed, preset }) → GeneratedQuestion[]` deterministic.

Store (version 5; migrate adds `aptitudeRuns: {}`):
```ts
export interface AptitudeRun { id: string; preset: string; seed: number; startedAt: string; durationSec: number;
  answers: (number | null)[]; correct: number; total: number; perSection: Partial<Record<AptitudeSection, { correct: number; total: number }>> }
aptitudeRuns: Record<string, AptitudeRun>   // cap 30, drop oldest
```
Content: only `aptitude/aptitude-test-presets.json` (preset id, label {en,vi}, section mix, count, minutes, difficulty).

Validator rules: presets reference valid sections, count > 0, minutes > 0.

## Related code files
Modify: `src/interview-route-table.tsx` (2 routes), `interview-sidebar-navigation.tsx` (Aptitude), `interview-content-types.ts`, store + migrations (v5), `interview-content-loader.ts`, `interview-ui-strings.ts` (section names + rule explanation templates), `scripts/interview-content-validation-rules.mjs`.
Create: generator modules above, `src/store/interview/aptitude-runs-slice.ts`, `src/components/interview/{figure-cell-svg,aptitude-question-view,aptitude-test-setup-form,aptitude-run-result-summary,aptitude-run-history-list}.tsx`, `src/pages/interview/{aptitude-home-page,aptitude-test-run-page}.tsx`, presets JSON, `scripts/tests/aptitude-generators.test.mjs`.
Delete: none.

## Implementation Steps
1. RNG + figure rules + generators + distractor builder + composer (pure TS, relative imports).
2. `node --test`: same seed ⇒ identical output; answer appears exactly once; no duplicate choices; figure answer unique under all active rules (no ambiguous items); 1,000 seeds × each generator no throw.
3. `figure-cell-svg.tsx`: render `FigureCell` (theme tokens for stroke/fill, works dark/light, readable on mobile 3×3).
4. Types, store v5, runs slice, migrate test.
5. Presets JSON + validator rules.
6. Pages: home (practice + setup + history), run page (P4 timer hook, auto-submit, review with rule explanation).
7. Build, validators, Learn byte check, offline run of a full timed test.

## Todo list
- [x] RNG + figure rules + generators + distractors + composer
- [x] generator node tests (incl. ambiguity check)
- [x] figure SVG renderer
- [x] types, store v5, runs slice
- [x] presets + validator rules
- [x] aptitude home + run page + results
- [x] build, validators, Learn byte check, offline test

## Success Criteria
- Same `runId` reload reproduces identical questions (seed-based).
- No ambiguous figure item across 1,000 seeds (exactly one choice satisfies all rules).
- Timed test auto-submits at 0; results + per-section accuracy persisted; history capped at 30.
- Works fully offline; identical items regardless of UI language.

## Risk Assessment
- Ambiguous/unsolvable figure items → uniqueness check in generator (reject + regenerate, max tries) + test.
- Visual clutter at difficulty 3 on mobile → cap shapes per cell (≤4), test at 360px width.
- Real tests differ in style → label as "practice", not real test items.

## Security Considerations
- Purely local; no network. Seeds/results only in `cs-hub-interview`.

## Implementation notes (2026-12-18)
- Deviations from the sketch above: `ShapeKind` has no `line` (unused, a rotated line is ambiguous); only triangles carry a rotation (other kinds look the same or ambiguous when turned); `FigureShape.position` dropped (the renderer lays out `count` copies); stem gained `{ type: 'prompt-only' }` (odd-one-out: the five figures are the choices); `AptitudeRun` stores `config` (sections/count/difficulty) next to `seed`, `limitSec`, `flags`, and `result`/`finishedAt`/`usedSec` only once submitted; a preset has `sections`, `count`, `minutes`, `difficulty` (stored in JSON, run copies the config so later preset edits never change old runs).
- Ambiguity check lives in `figure-ambiguity-checker.ts` / `number-ambiguity-checker.ts`: for each attribute (or the number) it computes every value in the whole domain that fits ANY rule we use; a puzzle is kept only if that set is exactly the answer. `aptitude-question-validity.ts` recomputes it from the stem alone (the test does not trust the stored answer).
- Timer: P4 hook reused with `{ accumulatedMs: 0, runningSince: startedAt }` (no pause in a timed test). Auto-submit effect runs at 0 and also when a run is opened after its deadline.
- Practice mode stores nothing; only timed tests are persisted (cap 30 incl. open ones).

## Next steps
- Possible later: ARC-AGI import as hard abstract set (Apache-2.0). Voice/English speaking practice remains deferred.
