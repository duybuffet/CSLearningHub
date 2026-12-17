# Phase 01 implementation report (2026-12-17/18)

## Status
Implemented; manual visual QA pending. NOT committed.

## Verification
- `yarn build` (tsc -b + vite): pass. PWA precache 444 entries.
- `yarn validate:content`: 0 errors (interview: 3 files, 0 errors, 0 warnings). Negative test: bad Learn href -> exit 1.
- `yarn test:interview` (node --test scripts/tests/*.test.mjs): 7/7 pass (migrate lenient/strict, backup round-trip + rejects, FSRS adapter).
- `yarn lint`: `eslint: command not found` - PRE-EXISTING (no eslint dep/config in repo). No new lint run possible.
- Entry chunk: 83.47 KB gz (HEAD baseline built in scratchpad) -> 84.50 KB gz = +1.03 KB. Entry has 0 refs to `cs-hub-interview`/ts-fsrs. Interview pages, store+ts-fsrs (25 KB), 122 KB problems JSON (14 KB gz) are separate chunks.
- Headless browser smoke (agent-browser on `vite preview`): /interview renders, DSA overview 18 pattern cards, pattern page 9 rows + real Learn links, set solved -> `cs-hub-interview` written + card enrolled, Today shows card, reveal, intervals (1m/6m/10m/10d), Good -> due moved, reps=1. `cs-hub-progress` string unchanged after all of that.

## Upstream data
neetcode-gh/leetcode @ `458175e3e750e29a405ab1e82bdbb12cc25594d3` (main at import time, MIT). Fetched via curl into scratchpad dir, importer run with `--file` + `--sha`. 450 problems (150 NeetCode150, 75 Blind75). SHA + date recorded in registry. ts-fsrs registry commit = tag v5.4.2 SHA bb71e35a....

## Files
Created: src/types/interview-{content,store}-types.ts; src/store/interview/{interview-store-with-persist,dsa-tracker-slice,srs-review-slice,interview-state-migrations}.ts; src/lib/interview-ui-strings.ts; src/lib/interview/{interview-content-loader,fsrs-scheduler-adapter,review-card-source-registry,review-card-sources-index,dsa-review-card-source,interview-data-export-import,dsa-problem-filters}.ts; src/hooks/use-interview-content.ts; src/interview-route-table.tsx; src/components/layout/learn-interview-area-switch.tsx; src/components/interview/{interview-sidebar-navigation,interview-page-header,market-filter-select,dsa-status-select,dsa-problem-row,dsa-problem-detail-panel,review-flashcard,review-rating-buttons,dsa-filter-bar,interview-content-status}.tsx; src/pages/interview/{home-dashboard,review-queue-today,dsa-tracker-overview,dsa-pattern-problems,sources-and-licenses,settings}; src/interview-content/{sources/...registry,dsa/neetcode-dsa-problems,dsa/dsa-patterns-with-learn-links}.json; scripts/{import-neetcode-dsa-problems,validate-interview-content,interview-content-validation-rules}.mjs; scripts/tests/interview-state-migrate-and-backup.test.mjs.
Modified: package.json (ts-fsrs, scripts), src/router.tsx, app-layout-shell.tsx, sidebar-navigation-tree.tsx, src/lib/ui-strings.ts (makeTranslator + 2 keys), vite.config.ts (denylist), plan.md, phase-01 file.
Untouched: progress-store-with-persist.ts.

## Deviations
1. **ts-fsrs ^5.3.1 (installed 5.4.2), not ^6**: v6.0.1 declares engines node>=24; yarn refuses on Node 23 (and likely Vercel's default). Card shape (incl. `learning_steps`, `elapsed_days`) matches plan. Upgrade later when Node 24 is baseline.
2. **Test script glob**: `node --test scripts/tests` fails on Node 23 (treats dir as module); script is `node --test scripts/tests/*.test.mjs`.
3. **Extra pattern `javascript`** (30 upstream "JavaScript" utility problems, none in NC150/Blind75). Importer would otherwise exit 1; only visible under list "All 450". Pattern titles of other 17 follow upstream names.
4. Added small files not in plan: dsa-filter-bar.tsx (filters in URL params), interview-content-status.tsx + use-interview-content.ts (load/error/retry). Overview page = pattern cards (solved/total); problem rows + difficulty/status filters on pattern page.
5. Interview sidebar is a default export (for React.lazy); `InterviewSidebarNavigation` home link added as first section.
6. Daily cap: `DAILY_CAP = 50` constant per Today page visit (owner decision: fixed, no setting). Not tracked across visits within a day (rate 50, reopen -> next 50). Acceptable? see Q2.
7. Plan.md Q1 (model = Gemini Flash) and Q6 (cap 50) marked resolved per coordinator.
8. `interview-ui-strings.ts` is 193 lines: later phases must split (e.g. per-area dict files) before adding keys.

## Manual QA still needed
- 375px + dark mode on all 6 pages (row wrapping, 4 rating buttons, sidebar drawer in /interview shows area switch + sections).
- Real-browser Learn check incl. mobile drawer open/close on interview routes (toggleSidebar rewrites the same JSON).
- Settings export -> clear `cs-hub-interview` -> import round trip (unit-tested only; window.confirm path not driven).
- Offline (PWA) visit of /interview after first load; `/api/` denylist untested (no api yet).
- code-reviewer pass not run.

## Unresolved questions
1. Phase 1 is Learn-lang-coupled: toggling language in the interview sidebar writes `cs-hub-progress` (plan Q7) - still open.
2. Should the 50 cap be per calendar day (needs a persisted counter) rather than per Today visit?
3. Install ESLint (+config) so `yarn lint` works? Out of scope here.
