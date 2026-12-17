# Phase 05 implementation report (2026-12-18)

Status: implemented; code review pending. Not committed.

## Delivered
- Pure alias-free generators in `src/lib/interview/aptitude/` (matrix, figure series, odd-one-out, number series, number grid), seeded RNG, ambiguity checkers, distractor builder, composer, scoring, validity dispatcher.
- Store v5 `aptitudeRuns` (migration, strict/lenient validation, cap 30, backup via existing path), slice, presets JSON + validator rules, lazy routes `/interview/aptitude`, `/interview/aptitude/test/:runId`, sidebar + home card.
- UI: `figure-cell-svg` (theme tokens, per-size stripe pattern), question view, practice panel, setup form, taking view (P4 timer hook), review view, result summary, history list. EN/VI strings split into 2 new files.
- Docs: phase file, plan.md (status review-pending), `docs/interview-prep-module.md`, changelog.

## Verification
- `yarn build` green, `yarn validate:content` 0 errors, `yarn test:interview` 71/71 (22 generator tests incl. 1,000 seeds x 5 generators x 3 levels, 9 store/validator tests).
- Headless smoke (375 + 1280, light + dark, 17 checks each, 68/68 pass; plus a VI pass): practice for all 5 types with rule feedback, full timed test with mid-test reload (same question, answers, flag, timer continues), manual submit with inline confirm, auto-submit at 0 (1-minute custom run, reloaded mid-way), open-after-deadline submits immediately, review with rules, history + delete, unknown run id. Learn `cs-hub-progress` byte-identical; no console errors; no 404s. Preview killed.
- Screenshots read: figures legible at 375 and 1280, both themes. Found and fixed: equilateral triangle rotation looked ambiguous (now isosceles), small striped shapes read as outlines (stripe density/stroke now per size), `?` cell in number grid was oversized.
- Entry chunk has no `cs-hub-interview`/`ts-fsrs`; aptitude code is in lazy chunks.

## Deviations
`line` shape dropped; only triangles rotate; `position` dropped; stem has `prompt-only`; run stores `config`; presets carry `sections/count/minutes/difficulty`; practice mode stores nothing; existing tests updated for v5 (fixture + 2 version asserts).

## Open
- Code review pending. Difficulty calibration (levels) is untested with a human; vi copy not owner-reviewed.

## Post-review fixes (review 7.0)
Verified with `tsc --noEmit`, `yarn test:interview` 80/80, `yarn validate:content` 0 errors (no build/preview run, per coordinator).
- H1: number-series params now hold the real signed step (`d`, `k`, `d1`, `d2`; the separate `sign` is gone); explanation prints them directly. New `aptitude-independent-checks.test.mjs` asserts exact numbers (EN and VI) for all 9 series families, plus the review's +3 / -6 / +2 examples.
- M1: `composeTest` re-draws a repeated puzzle from `subSeed(seed, i + k*count)` (max 40 tries, deterministic); `puzzleKey` ignores random distractors; odd-one-out keys on its figures. Geometric widened (ratio 2-5, start 1-9, 9999 cap). Tests: 300 numeric level-1 20Q tests and 60 mixed 40Q tests have no repeated puzzle.
- M2: odd-one-out level now = 4 - shared attributes (level 3 has the most noise); number series level 3 = cubes, add-then-multiply, new "interleaved mixed" (climb + multiply), and wider second-difference / squares parameters (plain interleaved and Fibonacci dropped from level 3). Tests assert the ordering.
- M3: independent brute-force solvers in tests (recurrences, cubic polynomials, add/multiply, interleaved for series; linear a*x+b*y+c and x*y+c for grids) over 1,000 seeds x 3 levels. It found a real ambiguity (rule `x - y` vs `9 - y` when rows share x): the grid checker now includes the constant term (-12..12, coefficients -3..3) so such grids are rejected. Tests also regenerate the stored answer from `ruleKey`/`ruleParams`; run transitions moved to pure `aptitude-run-reducers.ts` (slice is a thin wrapper) and tested: finish idempotent, answers/flags/second finish no-ops after finish, usedSec clamped.
- M4 + L1: choices are `role=radiogroup` > `role=radio` buttons with `aria-checked` (no arrow-key promise); role-less aria-labels removed; figure choices and stem cells get spoken descriptions (EN/VI, e.g. "3 large triangle, striped, pointing down") via `aptitude-figure-description.ts`; the page notes that figural items are hard without sight. Practice/review mark right/wrong with a check/cross icon plus text, and the feedback names the right choice.
- L2: `newSeed` moved to `src/lib/interview/new-aptitude-seed.ts`. L3: `cleanResult` requires per-section totals/corrects to sum to the run's. L4: level 1 `x - y` grids keep x >= y (no negatives).
- Not done: cross-attribute figure rules (count x size) are still not modelled by the checker; the unresolved owner question stays open.
