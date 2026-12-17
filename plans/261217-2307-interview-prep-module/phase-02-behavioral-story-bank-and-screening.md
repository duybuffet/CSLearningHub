# Phase 02 — Behavioral (+EQ/situational), STAR story bank, screening & offer

## Context links
- [plan.md](plan.md) · [phase-01](phase-01-foundation-dsa-tracker-and-review-queue.md) · [writer-brief.md](writer-brief.md) · [research §4, §6](../reports/researcher-interview-prep-open-source-report.md)
- Upstream (MIT): https://github.com/minianon/Most-common-HR-interview-questions (30 HR Qs, Markdown), https://github.com/kindel/biq (behavioral Q bank)
- Learn chapters to deep-link (not duplicate): `/phase/phase21/behavioral-interviews-star`, `/phase/phase21/mock-interview-strategy`, `/phase/phase24/soft-skills-interview-question-bank`, `/phase/phase24/conflict-resolution-at-work`, `/phase/phase24/tech-lead-skills`

## Overview
- Date: 2026-12-17 · Priority: P2 · Effort: 16h (code 7h, import 1h, content drafting+review 8h)
- Implementation status: done 2026-12-18 (reports/phase-02-implementation-report.md) · QA passed (reports/phase-02-qa-report.md) · Review 7.5/10, fixes applied (reports/phase-02-code-review-report.md)
- Behavioral/EQ/situational question bank (imported EN + self-authored VN in Vietnamese), STAR story bank (user CRUD, competency tags, link to questions), Screening & offer guides split VN/global, self-intro templates EN + VI.

## Key Insights
- Story bank is the highest-value feature: user writes ~8–12 stories once, maps each to many questions. Question page shows "your linked stories" + suggested stories by shared competency.
- Questions are short; guides (salary, offer, remote) are prose → one `InterviewGuide` schema with markdown `bodyMd`, rendered by existing `ProseMarkdownRenderer` (GFM tables for gross/net examples).
- VN content is original Vietnamese with VN-specific framing (Hà Nội market, VND, Bộ luật Lao động 2019) — not a translation. Same id never shared between EN/VN items.
- Legal/salary numbers age fast (insurance rates, base salary caps, PIT brackets). Each guide carries `asOf` date + `verifyNote`; writers must cite law/decree names, owner re-verifies yearly.
- Behavioral Qs join FSRS as source `bq` (prompt = question, answer = competency hint + linked stories) — practice recall of which story fits.

## Requirements
Functional
- `/interview/behavioral`: list filter by competency, type (`behavioral|situational|eq|hr`), market/lang filter (global store filter). Item → detail.
- `/interview/behavioral/:questionId`: question, "what they assess" + strong-answer shape (md), linked stories (pick/unlink), suggested stories (same competency), practice textarea (draft not persisted beyond session — YAGNI), "Add to review", Learn links. P3 adds "Grade my answer".
- `/interview/stories`: list + create; `/interview/stories/:storyId`: edit title, situation, task, action, result, reflection (lesson learned), competencies (multi), linked question ids, `lang` (vi|en), updatedAt. Delete with confirm. Word count hint (target 150–250 words spoken ≈ 2 min).
- `/interview/screening`: guides grouped: Recruiter screen, Self-intro, Why leaving / motivation, Salary & offer, Remote-specific. Market tabs VN | Global.
- `/interview/screening/:guideSlug`: render guide; self-intro guides show template blocks with copy button.
- Competency taxonomy (fixed list): ownership, conflict, failure, leadership, collaboration, ambiguity, prioritization, customer-focus, learning, communication, pressure-deadline, ethics, mentoring, disagreement-with-manager.
Content (minimum for done)
- Imported EN: minianon 30 + biq subset (dedupe) → ~60–80 Qs, `market:'global'`, `lang:'en'`.
- VN authored: ≥40 Qs in Vietnamese (`market:'vn'`, `lang:'vi'`) incl. ≥10 EQ/situational (OT pressure, sếp giao việc gấp, xung đột với QA/PM, câu hỏi về gia đình/kế hoạch dài hạn, "tại sao nghỉ việc", lương mong muốn).
- Guides VN (vi): gross vs net + PIT/insurance breakdown, lương tháng 13 & thưởng, thử việc (≥85% lương, max 60 ngày cho vị trí cao đẳng trở lên), BHXH/BHYT/BHTN employee vs employer %, OT rates (150/200/300%), đàm phán offer, recruiter screen VN, "tại sao nghỉ việc".
- Guides global (en): recruiter screen, async comms, timezone overlap, take-home etiquette, contractor vs EOR (Deel/Remote-style, no endorsements), USD invoicing & FX/tax awareness for VN residents, salary negotiation for remote roles.
- Self-intro templates: EN (60s / 2min) + VI (60s / 2min), backend Node/Rails mid–senior flavour, with placeholders.

## Architecture
Types (append to `src/types/interview-content-types.ts`):
```ts
export type Competency = 'ownership'|'conflict'|'failure'|'leadership'|'collaboration'|'ambiguity'|'prioritization'
  |'customer-focus'|'learning'|'communication'|'pressure-deadline'|'ethics'|'mentoring'|'disagreement-with-manager';
export type BehavioralKind = 'behavioral' | 'situational' | 'eq' | 'hr';
export interface BehavioralQuestion extends InterviewItemBase { text: string; kind: BehavioralKind; competencies: Competency[];
  assessesMd?: string; strongAnswerMd?: string; learnHrefs?: string[]; rubricId?: string }   // rubricId used in P3
export type GuideGroup = 'recruiter-screen' | 'self-intro' | 'motivation' | 'salary-offer' | 'remote';
export interface InterviewGuide extends InterviewItemBase { slug: string; title: string; group: GuideGroup; summary: string;
  bodyMd: string; asOf: string; verifyNote?: string; templates?: { label: string; textMd: string }[] }
```
Store (append; no version bump needed — new top-level key defaults via merge; still add migrate case `v1→v2` setting `stories: {}` for explicitness, version 2):
```ts
export interface StarStory { id: string; title: string; lang: ContentLang; situation: string; task: string; action: string;
  result: string; reflection?: string; competencies: Competency[]; questionIds: string[]; createdAt: string; updatedAt: string }
stories: Record<string, StarStory>
```
Slice `story-bank-slice.ts`: `createStory()` (id = `crypto.randomUUID()`), `updateStory(id, patch)`, `deleteStory(id)`, `linkStory(storyId, questionId)`, `unlinkStory(...)`. Link direction stored on story only (single source of truth); question page derives via selector.

Content files (`src/interview-content/`):
- `behavioral/behavioral-questions-global-en.json`, `behavioral/behavioral-questions-vn-vi.json` → `{ items: BehavioralQuestion[] }`
- `behavioral/competency-labels.json` → `{ [Competency]: { en, vi } }` (content labels, not chrome)
- `screening/screening-guides-vn-vi.json`, `screening/screening-guides-global-en.json`, `screening/self-intro-templates.json` → `{ items: InterviewGuide[] }`
- If a guide file nears ~150 KB, split by group (`screening/salary-offer-guides-vn-vi.json`) — loader globs the dir.

Import script `scripts/import-behavioral-question-banks.mjs --minianon-sha <sha> --biq-sha <sha>`: fetch raw Markdown at SHA, parse headings/list items into questions (manual competency map table inside script for 30 minianon Qs; biq tagged by its section headers), dedupe by normalized text, write global file preserving any hand-edited `competencies`/`assessesMd` for existing ids (merge by id), update registry commits. Answer frameworks from minianon → `strongAnswerMd` with attribution via `sourceId`.

Validator rules (add to rules module): `behavioral/` items: text non-empty, kind enum, competencies ⊆ taxonomy and ≥1; `screening/` guides: slug unique, group enum, `asOf` ISO date, bodyMd non-empty; `salary-offer` group with market vn requires `verifyNote`.

Review source `bq-review-card-source.ts`: front = question text; back = competencies + titles of linked stories + strongAnswerMd.

## Related code files
Modify
- `src/interview-route-table.tsx` (6 routes), `src/components/interview/interview-sidebar-navigation.tsx` (Behavioral, Stories, Screening)
- `src/types/interview-content-types.ts`, `src/types/interview-store-types.ts`, `src/store/interview/interview-store-with-persist.ts`, `interview-state-migrations.ts`
- `src/lib/interview/interview-content-loader.ts` (getters), `review-card-sources-index.ts` (+bq), `src/lib/interview-ui-strings.ts`
- `scripts/interview-content-validation-rules.mjs`, `src/interview-content/sources/interview-content-sources-registry.json`
Create
- `src/store/interview/story-bank-slice.ts`
- `src/lib/interview/bq-review-card-source.ts`, `behavioral-question-filters.ts`
- `src/components/interview/{behavioral-question-card,competency-chip-list,star-story-editor-form,star-story-picker-dialog,linked-stories-panel,interview-guide-renderer,copyable-template-block}.tsx`
- `src/pages/interview/{behavioral-question-bank-page,behavioral-question-detail-page,star-story-bank-page,star-story-edit-page,screening-guides-page,screening-guide-detail-page}.tsx`
- content JSON listed above; `scripts/import-behavioral-question-banks.mjs`
Delete: none.

## Implementation Steps
1. Types + store v2 + story slice + migrate case; update node test for v1→v2.
2. Validator rules for behavioral/screening; competency labels JSON.
3. Import script; run with pinned SHAs; hand-tune competency tags (owner skim).
4. Pages/components: bank → detail → story editor/picker → screening list/detail. Reuse `ProseMarkdownRenderer`, `interview-page-header`, market filter.
5. `bq` review source; "Add to review" on question detail.
6. Content: spawn writer agents in parallel per group (see [writer-brief.md](writer-brief.md) §Groups): `vn-behavioral` (40 Qs), `vn-salary-offer` (guides), `global-remote` (guides), `self-intro` (EN+VI templates). Each validates own file; lead reviews; owner reviews VN legal numbers.
7. `yarn validate:content`, `yarn build`, Learn byte check, export/import round-trip incl. stories.

## Todo list
- [x] types, store v2, story slice, migrate test
- [x] validator rules + competency labels
- [x] behavioral import script (SHAs recorded)
- [x] behavioral bank + detail pages
- [x] story bank list + editor + link/unlink
- [x] screening list + guide renderer + templates copy
- [x] bq review source
- [x] writer groups: vn-behavioral, vn-salary-offer, global-remote, self-intro
- [ ] owner review VN salary/legal numbers (asOf set; flagged items in implementation report)
- [x] build, validators, Learn byte check, backup round-trip

## Success Criteria
- ≥60 global EN + ≥40 VN VI questions, all tagged market/lang/competency; validators 0 errors.
- Create story → link to 3 questions → each question shows it; delete story removes links everywhere.
- Every VN salary/offer guide shows `asOf` + verify note; gross→net worked example in VND table.
- Backup includes stories; Learn key unchanged.

## Risk Assessment
- Outdated VN legal numbers (insurance %, base salary, PIT deductions) → `asOf`, cite decree, owner verification step, yearly recheck note.
- Markdown parsing of upstream repos brittle → script fails loud on 0 parsed items; manual fix-up allowed (data file is ours after import, merge-by-id preserves edits).
- Writer drift into generic platitudes → brief demands concrete scenarios + sample phrasing.
- Story text in localStorage lost if browser cleared → Settings nudge "Export backup" (last export date shown).
- `src/lib/interview-ui-strings.ts` is ~195 lines (P1). Adding P2 keys breaks the 200-line rule → split first (e.g. `interview-ui-strings-core.ts` + `interview-ui-strings-behavioral.ts`, merged in one exported dict) before adding any key.

## Security Considerations
- Stories are personal → localStorage only, export manual; never sent anywhere until P3 grader (explicit user action, passcode-gated).
- Render user text as plain text / react-markdown without raw HTML.

## Next steps
- Before step 4 (UI): split `src/lib/interview-ui-strings.ts` (~195 lines) so P2 keys don't exceed 200 lines (see Risk).
- P3: `rubricId` on questions + "Grade my answer" (STAR rubric) + HR-screen mock persona using screening guides.
