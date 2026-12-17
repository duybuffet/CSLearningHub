# Phase 2 Code Review (Behavioral, STAR story bank, screening & offer)

Score: **7.5/10**. Verdict: approve with fixes. 0 critical. 1 high (content fact error in a legal guide). Rest medium/low. No security or license blockers.

Verified: `yarn build` OK (precache 462 entries); `yarn validate:content` 0 errors/0 warnings (9 interview files); `yarn test:interview` 14/14. All new/changed code files <200 lines (max: `interview-ui-strings-behavioral.ts` 142, `import-behavioral-question-banks.mjs` 141). `progress-store-with-persist.ts` not touched (reads `lang` only). Sources page/registry SHAs checked via `gh` (below).

## License hygiene (verified via gh)
- `minianon/Most-common-HR-interview-questions@5723ae68` LICENSE = MIT, "Copyright (c) 2025-2026 Tushar Bhardwaj"; GitHub SPDX = MIT; tree = README, LICENSE, hr.png only. Commit exists (2026-12-01).
- `kindel/biq@34cb293e` LICENSE = MIT, "Copyright (c) 2026 Kindel, LLC"; SPDX MIT; commit exists (2026-12-03).
- Bundled text check: 0 "Example:" strings, 0 "Microsoft" in global JSON. minianon items carry only question + reworded "Answer framework"; biq items are question text only (no example packs). No author-specific sample answers bundled. OK.
- Residual (Low): biq is a generated bank derived from Amazon/GitLab principles; MIT covers Kindel's text only. 2 GitLab-principle questions (GitLab handbook is CC BY-SA). Questions are generic and not copied from the handbook as far as visible; risk low. Report claims "41 picked"; 36 are present (5 deduped) - harmless.

## High
**H1 Night-overtime pay stated wrong (200% vs 210%), wrong article cited** - `src/interview-content/screening/screening-guides-vn-vi.json` guide `overtime-and-working-hours` (bodyMd "Làm đêm" bullet 3, line ~77) + verifyNote (line ~78 "Điều 57"). Text: "OT đêm ngày thường tối thiểu 150% + 30% + 20% = 200%", citing ND 145/2020 Điều 57. Under ND 145/2020 (Điều 55, not 57) the extra 20% is computed on the OT multiple, i.e. weekday night OT = 150% + 30% + 20%x150% = **210%** (270% weekly rest day, 390% holiday - the widely cited figures). Guide understates a statutory minimum, and the verifyNote sends the owner to the wrong article. Fix: change to 210% with the formula, cite Điều 55, and list 270%/390%; also recompute any example. (Confidence high; owner should confirm against the primary text, thuvienphapluat was unreadable for the writer too.)

## Medium
**M1 Lenient rehydrate drops a whole story for one bad field -> permanent loss** - `src/store/interview/interview-state-migrations.ts:47-55` (`validStory`), `:61-64`. Any single failing check (an unknown competency e.g. after a taxonomy rename, a field over cap, one bad questionId) makes `pickValid` skip the entire story in lenient mode; the next persist write then overwrites storage without it. Stories are the only irreplaceable user-authored data in the module. Fix: in lenient mode sanitise instead of reject: `competencies.filter(isCompetency)`, `questionIds.filter(ID_RE.test)`, clip strings to caps, default bad dates to now; keep reject-on-malformed for strict backup import. Add a test for "story with one unknown competency survives rehydrate".

**M2 `crypto.randomUUID()` throws in insecure contexts** - `src/store/interview/story-bank-slice.ts:35`. Undefined on plain-http origins (e.g. `yarn dev --host` opened from a phone on the LAN, the plan's 375px QA path) and iOS < 15.4; "New story" then throws TypeError and does nothing. Fix: small `newId()` helper with fallback (`crypto.getRandomValues` hex or `Date.now().toString(36)+random`). Prod is https so impact is dev/QA/old devices.

**M3 36 of 66 EN questions have no guidance; HR boilerplate contradictory** - `behavioral-questions-global-en.json` (all `kindel-biq` items have no `assessesMd`/`strongAnswerMd`/`learnHrefs`; 0 items have `assessesMd`/`learnHrefs`). Detail page shows only chips + story panel; review card "reveal" shows only competencies + your stories, so adding one to the review queue gives nothing to check against. Also the importer appends "Keep it to about two minutes." to every framework (`scripts/import-behavioral-question-banks.mjs` ~line 58) which contradicts e.g. `bq-en-hr-01` "about 60 seconds"; repeated 30x. Fix: generate a one-line generic STAR hint per competency for biq items (or hide add-to-review when no `strongAnswerMd`); drop the appended sentence or make it per-question.

## Low
- **L1 MIT permission notice not carried** - registry `attribution` (`interview-content-sources-registry.json:30,40`) has the copyright line but not the permission notice; Sources page should link the LICENSE at the pinned SHA (`https://github.com/<repo>/blob/<sha>/LICENSE`) or include the text. Same pattern as P1 neetcode; fix once for all.
- **L2 Notice-period claim imprecise** - `recruiter-screen-vn` verifyNote/template #5: "xác định thời hạn 30 ngày". Điều 35 BLLĐ: fixed-term 12-36 months = 30 days, <12 months = 3 working days, indefinite = 45 days. Hedged by verifyNote, tighten wording.
- **L3 Timezone guide DST months** - `timezone-overlap` says recheck "in March and November": Europe changes Mar/Oct, Australia Apr/Oct, US Mar/Nov. Table values themselves check out (UK 7h, CET 6h/5h, AEDT 4h/AEST 3h, US East 12/11h, West 15/14h).
- **L4 Story title injected into markdown** - `src/lib/interview/bq-review-card-source.ts:25`. Safe (rendered `untrusted` -> images disallowed, newlines stripped, react-markdown sanitises URLs, links get `noopener`), but a title like `snake_case_*x*` renders mangled. Escape `[\\`*_[\]()<>#|]` for cosmetics.
- **L5 Per-keystroke persist can hit quota silently** - `star-story-editor-form.tsx` + `story-bank-slice.ts:41`. Each keystroke serialises the whole store; zustand persist's `setItem` throws QuotaExceededError out of the change handler (uncaught, text stays in memory but is not saved). Worst case caps = 500 x ~25k chars > localStorage 5 MB and > the 5 MB backup limit (an export could not be re-imported). Unlikely for real use; consider total-size guard or debounce 300ms + try/catch with a visible "not saved" status.
- **L6 Old v1 backup import clears stories** - `interview-settings-page.tsx:24-26`; confirm text shows "0 stories" so it is disclosed. Acceptable; optionally keep existing stories when `schemaVersion < 2`.
- **L7 Validator gaps** - `interview-behavioral-screening-validation-rules.mjs:50-60`: no market<->lang consistency (vn+en passes), `verifyNote` required only for `market==='vn'` salary-offer (the global VN-tax guide passes only because author added one), `checkVietnamese` warn-only, no `asOf` staleness warning (> 12 months), `strongAnswerMd` length not checked (brief target ~160 words, VN 124-187 per report).
- **L8 `.ts` imports from `.mjs`** - `scripts/import-behavioral-question-banks.mjs:15`, validation rules, tests: need Node >= 22.18/23.6 type stripping. `validate:content` now depends on it, no `engines`/`.nvmrc`. Add `engines.node` or `.nvmrc`.
- **L9 Focus handling in picker dialog** - `star-story-picker-dialog.tsx`: Esc/overlay close OK, but no focus move on open, no trap, no focus restore. Fine for personal PWA.
- **L10 Content voice** - VN templates hard-code "backend engineer, Node.js va Rails, Ha Noi" (`self-intro-templates.json`, `recruiter-screen-vn`); "Vi du noi thanh loi" blocks use invented metrics (30 ticket, cut 9, 40 -> 8 feedback) and mix "minh"/"em". Label metrics as illustrative. Global guides use first-person "I give no tax rates" (voice nit). "Khung STAR" heading reused for non-STAR questions (weakness, career plan).
- **L11 Data caveat** - figures I could not independently confirm (post my knowledge): luong co so 2.53M from 1/7/2026 (ND 161/2026), ND 293/2025 vung I 5.31M. Internally consistent and carry verifyNote/asOf; owner review item already open.

## Correctness checks that passed
- v1 -> v2: persist `migrate` + `merge` (P1 M2 fix) both run `migrateInterviewState`; missing `stories` -> `{}`; test covers it. Strict import: key==id enforced, `__proto__/constructor/prototype` rejected, entry cap 500, field caps, per-story link cap 100.
- `replaceAll` rolls back on quota failure (P1 M3 fix). File size checked before read.
- Link integrity: single source of truth `story.questionIds`; deleting a story removes all links; stale `questionIds` for removed questions are filtered in editor/question views and harmless otherwise; `linkStory` dedupes + caps. Orphan `bq:` SRS cards when a question is removed = P1 L3 (known).
- Review source `bq`: registered in index, unknown ids omitted, `learnLabelKey` falls back to default for DSA; answer rendered with `untrusted` (img off, Learn P1 M4 fixed in renderer).
- Untrusted text: stories are plain `<textarea>`/text nodes (React-escaped); no `dangerouslySetInnerHTML` introduced; guide/question markdown is bundled content.
- Gross/net examples recomputed by hand: 30M -> tax 635,000, net 26,215,000; 50M -> 2,425,000 / 42,325,000; with 1 dependent 257,500 / 26,592,500 and 1,805,000 / 42,945,000; 80M BH split 4,807,000 + 800,000; employer 6,450,000. All correct. PIT 5 brackets (5/10/20/30/35, 10/30/60/100M monthly), 15.5M/6.2M deductions, BH rates 10.5%/21.5%, probation tiers 180/60/30/6 + 85%, OT 150/200/300%, 12h/day, 40h/200h/300h all match my knowledge of the law (except H1).
- Global guides: no VN figures asserted; USD/FX numbers labelled illustrative; take-home, async, contractor/EOR, remote-negotiation advice reasonable and appropriately hedged.
- VN question text natural, idiomatic (go-live, OT, counter-offer, BrSE, Nhật client); no machine-translation tell found in 10 sampled items.
- DRY/YAGNI: strings split cleanly with type-checked key parity (`Record<InterviewStringKey,string>`); importer merges by id preserving hand edits; style matches P1.

## Positives
Strong pure/testable store layer with strict vs lenient split; caps shared between editor `maxLength`, slice clip and validator; importer fails loud (SHA format, MIT assert, 0-parse, count mismatch, taxonomy); every VN salary guide has asOf + verifyNote + disclaimer; autosave-on-change avoids P1 M1 class bug; no raw HTML.

## Recommended actions
1. Fix H1 (210/270/390%, Điều 55) and re-check other ND 145 citations.
2. M1 sanitise-not-drop stories on lenient load (+ test).
3. M2 UUID fallback.
4. M3 give biq items a generic hint or gate add-to-review; remove contradictory boilerplate.
5. L1 license links on Sources page; L8 engines; rest as time permits.

## Metrics
- Type coverage: `tsc -b` clean (strict). Tests: 14/14 (6 new for stories). Lint: not run (not in gate). Interview validator: 0 errors/0 warnings.
- Files >200 lines in code: 0.

## Unresolved questions
1. Owner to confirm H1 and the still-unverified items from the implementation report (notice period, BHTN wording, 300h sector list) against primary texts.
2. Keep biq (Amazon/GitLab-framed) as the generic bank, or add original generic questions to replace GitLab-derived ones?
3. Should lenient load keep best-effort stories (M1) - assumed yes.
