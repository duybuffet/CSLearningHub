# Phase 01 — Foundation + DSA tracker + unified review queue

## Context links
- [plan.md](plan.md) · [brainstorm](../reports/brainstorm-261217-interview-prep-module.md) · [research §1, §8](../reports/researcher-interview-prep-open-source-report.md)
- Code: `src/router.tsx`, `src/components/layout/{app-layout-shell,sidebar-navigation-tree,mobile-navigation-drawer}.tsx`, `src/lib/ui-strings.ts`, `src/lib/content-loader.ts`, `src/store/progress-store-with-persist.ts` (read-only reference), `scripts/validate-content.mjs`, `vite.config.ts`
- Upstream: https://github.com/neetcode-gh/leetcode `.problemSiteData.json` (MIT); https://github.com/open-spaced-repetition/ts-fsrs (MIT, npm `ts-fsrs` v6)

## Overview
- Date: 2026-12-17 · Priority: P1 (blocks all) · Effort: 18h
- Implementation status: done · QA status: passed (headless; 1280 + 375 light/dark; D1, D2 fixed) · Review status: reviewed (8/10, 0 critical/high; M1–M4, L1, L3 fixed)
- Separate `/interview` area (lazy), Learn|Interview switch, `cs-hub-interview` store with versioned migrate + JSON export/import, shared item schema, content loader + validator, Sources page, DSA tracker (NeetCode 150/Blind 75/all, by pattern), pattern → Learn deep links, generic FSRS "Today" queue.

## Key Insights
- Learn globs are `../content/phase*` — anything under `src/interview-content/` is invisible to Learn loader, search plugin, validate-content. Zero coupling by location.
- `ui-strings.ts` is 159 lines; adding ~60 interview keys breaks the 200-line rule → separate `interview-ui-strings.ts` reusing exported `translate`-style helper (export a generic `makeTranslator(dict)` from ui-strings, DRY).
- `useT` reads `lang` from progress store (read-only use is fine). `MobileNavigationDrawer` calls `toggleSidebar(false)` on route change → rewrites same JSON (bytes identical). Opening a Learn chapter link calls `setLastVisited` → that IS Learn usage; exclude from the byte check.
- react-router 6.26 supports route `lazy` → each interview page its own chunk; workbox globPatterns `**/*.js` precaches them (offline OK). NeetCode import stripped to ~10 fields → ~60–80 KB JSON chunk, far under 3 MB cap.
- zustand persist merges persisted state shallowly over initial state → new top-level keys added in later phases get defaults automatically; bump `version` only when an existing field changes shape.
- ts-fsrs `Card` has `Date` fields → store ISO strings, rehydrate in adapter. No review logs stored (YAGNI).
- No test runner in repo. Node 23 strips TS types → `node --test scripts/tests/*.test.mjs` can import pure `.ts` modules (`interview-state-migrations.ts`, backup parse/validate) if they use only `import type` from `@/…` and relative `.ts` value imports. Keep those modules React/zustand-free. Add `"test:interview": "node --test scripts/tests"`.

## Requirements
Functional
- Nav: Learn | Interview segmented switch in sidebar header (desktop) and mobile top bar. In `/interview/*` sidebar shows interview section list + due count instead of curriculum tree.
- Routes (table below). Home: due-today count, section cards, market filter (all/vn/global, persisted).
- DSA: list filters (list: neetcode150|blind75|all; difficulty; status), grouped by pattern with solved/total. Per problem: status `todo|attempted|solved|review`, attempts (+1 button), last attempt time minutes, notes (markdown textarea, rendered with ProseMarkdownRenderer), link `leetcode.com/problems/<slug>/` (new tab), "Add to review" (auto on first `solved`).
- Pattern page: problems + "Learn" links to phase3/4/21 chapters (in-app).
- Today: all due FSRS cards across sources, reveal → rate Again/Hard/Good/Easy, cap 50/day shown + "N more".
- Settings: export interview JSON (download), import (file → validate → confirm → replace). Never touches `cs-hub-progress`.
- Sources page: table of every source (name, repo URL, license, commit, what we use, attribution text, NC flag).
Non-functional
- Initial Learn bundle grows ≤ ~3 KB gz (switch + lazy route stubs). Interview chunks lazy.
- All files <200 lines; works offline (PWA) after first visit.

## Architecture
Route table (`src/interview-route-table.tsx`, imported by `router.tsx`, children of `AppLayoutShell`):
| Path | Page (lazy) | Phase |
|---|---|---|
| `/interview` | `interview-home-dashboard-page` | 1 |
| `/interview/today` | `interview-review-queue-today-page` | 1 |
| `/interview/dsa` | `dsa-tracker-overview-page` | 1 |
| `/interview/dsa/:patternSlug` | `dsa-pattern-problems-page` | 1 |
| `/interview/sources` | `interview-sources-and-licenses-page` | 1 |
| `/interview/settings` | `interview-settings-page` (export/import; P3 adds passcode) | 1 |
| `/interview/behavioral[/:questionId]`, `/interview/stories[/:storyId]`, `/interview/screening[/:guideSlug]` | P2 | 2 |
| `/interview/mock`, `/interview/mock/:sessionId` | P3 | 3 |
| `/interview/technical[/:bankSlug]`, `/interview/system-design[/:promptId]` | P4 | 4 |
| `/interview/aptitude`, `/interview/aptitude/test/:runId` | P5 | 5 |
Each entry: `{ path, lazy: () => import('./pages/interview/x').then((m) => ({ Component: m.X })) }` via tiny helper `lazyPage()`. Unknown `/interview/*` → interview home.

Shared schema (`src/types/interview-content-types.ts`):
```ts
export type Market = 'vn' | 'global' | 'both';
export type ContentLang = 'vi' | 'en';
export interface InterviewItemBase { id: string; market: Market; lang: ContentLang; sourceId: string; tags?: string[] }
export interface InterviewSource { id: string; name: string; url: string; license: 'MIT'|'Apache-2.0'|'CC-BY-4.0'|'CC-BY-NC-4.0'|'original';
  commit?: string; importedAt?: string; usedFor: string; attribution: string }
export type DsaDifficulty = 'Easy' | 'Medium' | 'Hard';
export interface DsaProblem extends InterviewItemBase { slug: string; title: string; pattern: string; difficulty: DsaDifficulty;
  url: string; lists: ('neetcode150' | 'blind75')[] }   // market 'both', lang 'en', sourceId 'neetcode-leetcode'
export interface DsaPattern { slug: string; title: string; neetcodeName: string; order: number; learnHrefs: string[]; summary?: string }
```
Content files:
- `src/interview-content/sources/interview-content-sources-registry.json` → `InterviewSource[]` (incl. `original` = self-authored)
- `src/interview-content/dsa/neetcode-dsa-problems.json` → `{ items: DsaProblem[] }` (generated)
- `src/interview-content/dsa/dsa-patterns-with-learn-links.json` → `DsaPattern[]` (hand-written; mapping below)

Pattern → Learn (href `/phase/<phaseId>/<slug>`): arrays-hashing→phase3/arrays-linked-lists, phase3/hash-tables · two-pointers, sliding-window→phase21/coding-interview-patterns · stack→phase3/stacks-queues · binary-search→phase4/binary-search · linked-list→phase3/arrays-linked-lists, phase3/lru-lfu-cache · trees→phase3/trees-heaps, phase3/balanced-search-trees · tries→phase3/tries · heap→phase3/trees-heaps · backtracking→phase4/backtracking · graphs→phase3/graphs, phase3/union-find-disjoint-set, phase4/topological-sort · advanced-graphs→phase4/shortest-path-algorithms, phase4/minimum-spanning-tree · 1d-dp, 2d-dp→phase4/dynamic-programming · greedy→phase4/greedy-algorithms · intervals→phase4/sorting-algorithms, phase4/greedy-algorithms · math-geometry→phase4/math-for-algorithms · bit-manipulation→phase4/bit-manipulation. All patterns also → phase21/coding-interview-patterns, phase21/big-o-cheatsheet-review.

Store (`cs-hub-interview`, version 1):
```ts
export type DsaStatus = 'todo' | 'attempted' | 'solved' | 'review';
export interface DsaProblemProgress { status: DsaStatus; attempts: number; lastAttemptAt?: string; lastTimeMin?: number; notes?: string }
export interface SrsCardRecord { due: string; stability: number; difficulty: number; elapsed_days: number; scheduled_days: number;
  learning_steps: number; reps: number; lapses: number; state: 0|1|2|3; last_review?: string }   // ts-fsrs Card, dates as ISO
export interface InterviewPersistedState {
  marketFilter: 'all' | 'vn' | 'global';
  dsa: Record<string, DsaProblemProgress>;   // key = problem slug
  srs: Record<string, SrsCardRecord>;        // key = `${source}:${itemId}` e.g. 'dsa:two-sum'
  // P2 stories, P3 aiSessions/aiGrades, P5 aptitudeRuns — added later with defaults
}
```
Slices: `dsa-tracker-slice.ts` (setStatus, bumpAttempt, setTime, setNotes), `srs-review-slice.ts` (enroll, rate, remove). `persist({ name:'cs-hub-interview', version:1, migrate })`. Passcode (P3) NOT in this store.

Review source registry (generic, `src/lib/interview/review-card-source-registry.ts`):
```ts
export type ReviewSourceKind = 'dsa' | 'qa' | 'fc' | 'bq';      // P1 registers 'dsa' only
export interface ReviewCardView { title: string; promptMd?: string; answerMd?: string; externalUrl?: string; learnHrefs?: string[] }
export interface ReviewCardSource { kind: ReviewSourceKind; labelKey: InterviewStringKey; load(ids: string[]): Promise<Record<string, ReviewCardView>> }
export function registerReviewSource(s: ReviewCardSource): void; export function getReviewSource(k: ReviewSourceKind): ReviewCardSource | undefined;
```
Today page: `dueCardIds(srs, now)` → group by prefix → `source.load(ids)` → card UI (front → reveal → 4 ratings) → `rate(cardId, Rating)` via `fsrs-scheduler-adapter.ts` (`toCard(record)`, `fromCard(card)`, `nextReview(record, rating, now)`). Sources register in a single `review-card-sources-index.ts` (lazy-imported by Today page), so later phases add one line.

Export/import (`src/lib/interview/interview-data-export-import.ts`):
`{ app:'cs-learning-hub', kind:'interview-backup', schemaVersion, exportedAt, data: InterviewPersistedState }`. Import: size ≤5 MB, JSON.parse in try/catch, check `app`/`kind`, `schemaVersion ≤ current`, run shared `migrateInterviewState(data, fromVersion)`, shape-guard each top-level field (objects/strings), confirm dialog, `useInterviewStore.setState(data)`. Download via Blob + `<a download="cs-hub-interview-YYYYMMDD.json">`.

Import script (`scripts/import-neetcode-dsa-problems.mjs`):
- Args: `--sha <commit>` (required) or `--file <local path>` + `--sha`. Fetch `https://raw.githubusercontent.com/neetcode-gh/leetcode/<sha>/.problemSiteData.json`.
- Map: `problem`→title, `link` (`two-sum/`)→slug + `url=https://leetcode.com/problems/<slug>/`, `pattern`→pattern slug (via neetcodeName map in patterns JSON; unknown pattern → exit 1), `difficulty`, `neetcode150`/`blind75` flags → `lists`. Drop video/code paths. Keep problems with any list flag OR all (flag `--all`; default: all 450, filter in UI).
- Write items sorted by pattern order then title; update registry entry `neetcode-leetcode` `commit` + `importedAt`.

Validator (`scripts/validate-interview-content.mjs` + `scripts/interview-content-validation-rules.mjs`):
- Walk `src/interview-content/**/*.json`; dispatch by dir (`dsa/`, `sources/`, later `behavioral/`, `screening/`, `rubrics/`, `technical/`, `system-design/`, `aptitude/`).
- Global: unique ids per kind; `market`/`lang` enums; `sourceId` ∈ registry; registry license ∈ allowlist; non-`original` sources need `commit`; CC-BY-NC sources need `attribution`; every `/phase/...` href exists in `src/content/curriculum.json`; `lang:'vi'` items contain Vietnamese diacritics (warn).
- package.json: `"validate:interview": "node scripts/validate-interview-content.mjs"`, append `&& node scripts/validate-interview-content.mjs` to `validate:content`.

## Related code files
Modify
- `src/router.tsx` (spread `interviewRoutes` into shell children)
- `src/components/layout/app-layout-shell.tsx` (mobile top bar: `LearnInterviewAreaSwitch`)
- `src/components/layout/sidebar-navigation-tree.tsx` (header switch; render `<InterviewSidebarNavigation/>` (React.lazy + Suspense) when `useMatch('/interview/*')`)
- `src/lib/ui-strings.ts` (export `makeTranslator` + 2 keys `areaLearn`, `areaInterview` only)
- `vite.config.ts` (`manualChunks` untouched; add `navigateFallbackDenylist: [/^\/api\//]` now, harmless)
- `package.json` (`ts-fsrs` dep, scripts)
Create
- `src/interview-route-table.tsx`
- `src/types/interview-content-types.ts`, `src/types/interview-store-types.ts`
- `src/store/interview/interview-store-with-persist.ts`, `dsa-tracker-slice.ts`, `srs-review-slice.ts`, `interview-state-migrations.ts`
- `src/lib/interview-ui-strings.ts` (`useInterviewT`)
- `src/lib/interview/interview-content-loader.ts` (`import.meta.glob('../../interview-content/**/*.json', { import:'default' })`, typed getters, memoized)
- `src/lib/interview/fsrs-scheduler-adapter.ts`, `review-card-source-registry.ts`, `review-card-sources-index.ts`, `dsa-review-card-source.ts`, `interview-data-export-import.ts`, `dsa-problem-filters.ts`
- `src/components/layout/learn-interview-area-switch.tsx`, `src/components/interview/interview-sidebar-navigation.tsx`
- `src/components/interview/{market-filter-select,dsa-problem-row,dsa-problem-detail-panel,dsa-status-select,review-flashcard,review-rating-buttons,interview-page-header}.tsx`
- `src/pages/interview/{interview-home-dashboard-page,interview-review-queue-today-page,dsa-tracker-overview-page,dsa-pattern-problems-page,interview-sources-and-licenses-page,interview-settings-page}.tsx`
- `src/interview-content/sources/interview-content-sources-registry.json`, `src/interview-content/dsa/{neetcode-dsa-problems,dsa-patterns-with-learn-links}.json`
- `scripts/import-neetcode-dsa-problems.mjs`, `scripts/validate-interview-content.mjs`, `scripts/interview-content-validation-rules.mjs`
- `scripts/tests/interview-state-migrate-and-backup.test.mjs` (node --test; pure functions only)
Delete: none.

## Implementation Steps
1. `yarn add ts-fsrs`. Confirm v6 API (`fsrs`, `createEmptyCard`, `Rating`, `generatorParameters({ enable_fuzz: true })`) via docs-seeker.
2. Types files. Store + slices + `migrateInterviewState` (v0→v1 identity; structure for later).
3. `makeTranslator` refactor in ui-strings (behaviour-identical), `interview-ui-strings.ts` EN+VI dict.
4. Content: sources registry (neetcode, ts-fsrs, `original`), patterns JSON with Learn links. Run importer with current neetcode `main` SHA (`gh api repos/neetcode-gh/leetcode/commits/main --jq .sha`).
5. Validator + rules; wire scripts; run until 0 errors.
6. Content loader with lazy glob + getters (`loadDsaProblems`, `loadDsaPatterns`, `loadSources`).
7. Route table + lazy helper; router; area switch; interview sidebar (sections: Today (due badge), DSA, Sources, Settings; later phases append).
8. DSA pages + components; filters util; auto-enroll on first `solved`.
9. FSRS adapter, registry, DSA source, Today page.
10. Settings page export/import; Sources page.
11. `vite.config.ts` denylist. `yarn build`; check chunk list: interview pages + JSON in separate chunks, main entry delta small.
12. Learn byte check (devtools: `const a = localStorage['cs-hub-progress']` → use interview → `a === localStorage['cs-hub-progress']`). Export → clear `cs-hub-interview` → import → data restored, Learn key unchanged.

## Todo list
- [x] ts-fsrs dep + API check
- [x] types + store/slices/migrate
- [x] makeTranslator + interview strings
- [x] sources registry + patterns JSON + NeetCode import (SHA recorded)
- [x] validator wired into validate:content
- [x] content loader
- [x] routes + area switch + interview sidebar
- [x] DSA overview + pattern pages + problem detail
- [x] FSRS adapter + review registry + Today page
- [x] settings export/import + sources page
- [x] PWA denylist, build, chunk check
- [x] node --test migrate/backup; Learn byte check (headless, desktop)
- [x] Headless QA: 1280 + 375 light/dark, no horizontal scroll; D1 (375px header overflow) and D2 (stale import message) fixed
- [x] code-reviewer run (8/10); fixes M1–M4, L1, L3 applied
- [x] Verified: `node --test scripts/tests/*.test.mjs` 10/10, `yarn validate:content` 0 errors, `yarn build` OK

## Post-review fixes
- M1 notes/time saved on change (20k notes cap)
- M2 persist `merge` runs migrate on same-version data
- M3 `file.size` check before read, byte-based size check, `replaceAll` rolls back on quota error
- M4 `untrusted` prop on ProseMarkdownRenderer drops images in notes and flashcard answers
- L1 `__proto__` / `constructor` / `prototype` keys rejected on import
- L3 orphan cards excluded before the daily cap; dashboard and sidebar counts use the capped batch
- Owner decisions: daily cap fixed at 50/calendar day (same-day repeats exempt); Interview shares Learn `lang` (kept); ESLint deferred; Again cards not re-shown in same visit (accepted)

## Follow-ups (deferred lows)
- L2 SRS numeric fields not range-checked; normalize `due`/`last_review` to ISO on validation
- L4 preview intervals use `repeat()` while rating uses `next()` with fuzz; label may differ, show "~" or disable fuzz
- L5 import script: `--sha` not verified against `--file`; use `fileURLToPath`; add fetch timeout
- L6 validator: source `url` scheme not checked; `original` source URL is a placeholder
- L7 `errorElement` on lazy route failure (offline first visit); `kind` cast unvalidated; Sources page note that LeetCode titles are LeetCode's
- D2-adjacent: opening the mobile drawer writes `sidebarOpen` into the Learn key (pre-existing shared-store behaviour, accepted)

## Success Criteria
- `yarn build`, `yarn validate:content`, `yarn validate:interview`, `node --test scripts/tests` pass.
- NeetCode 150 + Blind 75 visible by pattern; status/attempts/time/notes persist across reload.
- Solved problem appears in Today when due; rating reschedules (due moves forward).
- Export → import round-trip identical `cs-hub-interview`; `cs-hub-progress` string unchanged.
- Learn first-load JS delta ≤ ~3 KB gz vs before (compare `dist/assets` entry size).

## Risk Assessment
- NeetCode JSON shape drift → importer validates fields, fails loud; pinned SHA.
- ts-fsrs Card field names change across majors → adapter is single conversion point; pin `^6`.
- Shell growth leaks interview code into Learn chunk → interview sidebar via React.lazy; check build output.
- Import of malformed backup corrupts state → shape guard + confirm + replace only on success; suggest export before import.

## Security Considerations
- Import: parse only JSON, no eval; size cap; reject unknown `kind`; strings rendered as text or via react-markdown (no raw HTML — current renderer has no rehype-raw).
- External links `rel="noopener noreferrer"` (ProseLink already does).
- No PII leaves device.

## Next steps
- P2 adds `bq` source + stories slice; P4 adds `qa`/`fc`; P5 adds aptitude. Interview search integration deferred.
