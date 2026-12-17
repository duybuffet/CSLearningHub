# Phase 02 Implementation Report (2026-12-18)

Status: implemented; QA + code review pending. No commit made.

## Files
- Strings split: `src/lib/interview-ui-strings{,-core,-dsa,-behavioral,-screening}.ts` (all <200 lines, same `translateInterview`/`useInterviewT`).
- Store: `interview-state-migrations.ts` (v2, `validStory`, caps, key==id check, entry cap), `story-bank-slice.ts`, `interview-store-with-persist.ts`, types (`interview-store-types.ts`, `interview-content-types.ts`), `lib/interview/behavioral-competencies.ts`.
- Lib/hooks: `behavioral-question-filters.ts`, `bq-review-card-source.ts` (+ index line, `learnLabelKey` on ReviewCardView/flashcard), loader getters, `use-competency-labels.ts`.
- UI: 7 components (competency-chip-list, behavioral-question-card, star-story-picker-dialog, linked-stories-panel, star-story-editor-form, copyable-template-block, interview-guide-renderer), 6 pages, routes, sidebar (3 items), home (3 cards), settings export/confirm include stories.
- Content: `behavioral-questions-global-en.json` (66), `-vn-vi.json` (48: 19 behavioral, 14 situational, 8 eq, 7 hr), `competency-labels.json`, `screening-guides-vn-vi.json` (8), `-global-en.json` (7), `self-intro-templates.json` (2 guides x 2 templates = EN/VI x 60s/2min).
- Scripts: `import-behavioral-question-banks.mjs`, `interview-behavioral-screening-validation-rules.mjs`, `validate-interview-content.mjs` (rules wired, optional path-substring arg), tests extended (14 pass).
- Registry: added `minianon-hr-interview-questions` (5723ae68...) and `kindel-biq` (34cb293e...), both LICENSE files read and confirmed MIT (script also asserts MIT).
- Docs/plan: `docs/interview-prep-module.md`, plan.md row, phase-02 todos.

## Deviations
- Upstream: minianon sample answers ("Example:", author-specific) NOT bundled, only questions + answer frameworks; "Microsoft" generalised; four frameworks hand-reworded (internship context). biq: 41 non-manager questions picked from Amazon/GitLab principle sets (per-principle caps, mapped to our competencies); example packs not bundled. Total EN 66.
- Self-intro = 2 guides (EN `both`, VI `vn`) each with 2 templates; "Why leaving" VN is group `motivation`.
- Validator `asOf` check uses local date (UTC made same-day guides fail).
- "Settings nudge: last export date" from the risk list skipped (YAGNI).
- Practice textarea intentionally not persisted (per spec). Linked-story "picker" is an inline modal.
- Story `lang` default on creation: UI lang, or the question's lang when created from a question.

## Verification
- `yarn build` OK, `yarn validate:content` 0 errors/0 warnings, `yarn test:interview` 14/14.
- Headless (puppeteer, preview :4173) at 375px dark + 1280px: all interview routes, 100+ question list, VN question detail, create story from question + autosave + shows on question, add to review -> Today card, every guide page: no horizontal scroll, no console errors, `cs-hub-progress` byte-identical. 66 checks pass.
- Files all <200 lines.

## VN legal facts (as of 2026-12-18; sources are WebSearch results, primary texts not readable: thuvienphapluat 403)
Verified by search: PIT 5 brackets (5/10/20/30/35%) Luat Thue TNCN 109/2025/QH15, eff. 1/7/2026, applied to ky tinh thue 2026; family deduction 15.5M/6.2M (NQ 110/2025/UBTVQH15, 1/1/2026); luong co so 2,530,000 from 1/7/2026 (ND 161/2026/ND-CP); BHXH/BHYT cap 20x = 50.6M; rates 10.5% employee, 21.5% employer; vung I min wage 5,310,000 (ND 293/2025/ND-CP), BHTN cap 106.2M; probation 60 days college+/85% (BLLD 2019 Dieu 25-26) and OT 40h/month, 200h/year, 300h sectors (Dieu 107) confirmed by secondary articles in my own check.
Not confirmed (writer + me): probation 180/30/6-day tiers, OT multipliers 150/200/300% and 12h/day (known BLLD rules, not re-read), Dieu 104 bonus, notice period 30/45 days (Dieu 35), BHTN legal basis wording, sector list for 300h, probation-without-BHXH practice claim, H1-2026 withholding practice. Every salary-offer guide has asOf + verifyNote; owner should check these items.
Global guides: no VN tax/insurance figures stated; USD/VND figures labelled illustrative; timezone offsets from memory.

## For QA
- Phone: modal story picker, editor typing with Vietnamese IME, copy button on iOS, tables in gross/net guide scroll inside their wrapper.
- Light theme not screenshot-checked by me (dark at 375, light at 1280 only functionally).
- Backup round-trip with stories in the real UI (unit-tested only); import v1 backup.
- Re-importing Learn key check after using the language toggle is out of scope (known P1 item).

## Unresolved questions
1. Owner to confirm the unverified legal items above before relying on VN guides.
2. biq is Amazon/GitLab-framed question text; acceptable as generic bank?
3. `strongAnswerMd` of VN items run 124-187 words (slightly above 160 brief target).

## Post-review fixes

Source: phase-02-code-review-report.md + phase-02-vn-legal-fact-check.md. Gate: `yarn build` OK, `yarn validate:content` 0 errors/0 warnings (10 interview files), `yarn test:interview` 16/16.

- **A. VN legal content** (`screening-guides-vn-vi.json`): fact-check items 1-5 applied (BHTN cite Luật Việc làm 2025 + NĐ 374/2025; "20 lần lương cơ sở", speculative sentences removed; PIT effective-date/Điều 9, 29; probation BHXH per NĐ 158/2025; OT limits sentence, 300h list per NĐ 145 Điều 61, IT outsourcing default 200h, "cơ quan chuyên môn về lao động cấp tỉnh"). Night OT per lead override: 200% (no daytime OT) / 210% (with daytime OT); rest day 250%/270%; holiday 350%/390%; cites BLLĐ Điều 98(3) + NĐ 145 Điều 57; verifyNote flags primary-text recheck. Notice period: added XĐTH <12 tháng = ít nhất 3 ngày làm việc in probation body+verifyNote and recruiter-screen body+verifyNote.
- **B (M1)**: lenient rehydrate now sanitises stories (`sanitizeStory`: drop unknown competencies / bad linked ids, clip over-cap fields, default bad dates/lang). Only entries without a valid id (or key != id) drop. Strict import unchanged. Tests added; old "lenient drops" test updated to the new contract (strict assertions untouched).
- **C (M2)**: `src/lib/interview/new-story-id.ts` (randomUUID -> getRandomValues v4 -> Date+Math.random); used by story slice; tested.
- **D (M3)**: importer no longer appends "about two minutes" (stripped from 30 existing items). Schema cannot mark per-field authorship, so biq guidance is an original overlay `behavioral-original-guidance-overlay.json` (`sourceId: "original"`, keyed by question id, 36 entries, text from `scripts/behavioral-original-guidance-templates.mjs`, per primary competency). Loader merges overlay (item's own fields win). Importer regenerates overlay, keeps hand edits. Validator checks overlay (non-empty fields, ids exist). No upstream answer text.
- **E**: timezone DST wording (US 2nd Sun Mar/1st Sun Nov; EU last Sun Mar/Oct; AU Apr/Oct); story titles escaped in bq card markdown; editor catches persist errors on keystroke saves and shows `role=alert` warning (`storyNotSaved`, EN+VI); registry `licenseUrl` (LICENSE at pinned SHA, verified via gh) for all 4 MIT sources, rendered as link on Sources page, validated to point at pinned commit; `engines.node >=22.18`; validator: market/lang enums were already enforced via checkItemBase for all item kinds, added market<->lang consistency (vn=>vi, global=>en).
- Skipped as instructed: focus trap, template personalisation, v1 backup clears stories.

Unresolved: night-OT 210% basis and Điều 61 sector list still need primary-text check (noted in verifyNote). Importer not re-run against upstream (data patched equivalently); next real run should confirm identical output.
