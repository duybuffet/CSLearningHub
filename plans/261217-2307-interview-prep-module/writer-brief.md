# Writer Brief — Interview Prep content

Reader: site owner, Vietnamese backend engineer (Node.js, Rails), mid–senior, Hà Nội, targeting VN product/outsourcing
companies AND remote/global roles. Reads on phone. Wants answers he can say out loud. **Correctness first.**

## Read first
1. [plan.md](plan.md) invariants + the phase file of your group (schemas are in its Architecture section).
2. `src/types/interview-content-types.ts` — the contract. Your JSON must type-check against it.
3. Existing Learn chapters you must link, not repeat (listed in your task). Link as `/phase/<phaseId>/<slug>`.

## Files and rules
- Only edit files assigned to you under `src/interview-content/<area>/`. Never touch `src/content/`, `curriculum.json`,
  the sources registry, or code. Other writers work in parallel.
- Every item: unique kebab-case `id` (prefix by area, e.g. `bq-vn-ot-pressure`), `market`, `lang`, `sourceId: "original"`.
- Write JSON with Write or a scratchpad Node script; never hand-escape strings in the repo.
- Validate: `node scripts/validate-interview-content.mjs <your-file-substring>` → 0 errors before reporting.
- Report to `plans/261217-2307-interview-prep-module/reports/writer-<group>-report.md`: files, counts, facts you could not verify.

## Language
- `lang:"vi"`: natural Vietnamese as spoken in Hà Nội tech offices. Keep tech terms in English (deadline, OT, offer,
  gross/net, take-home, system design). Not a translation of an EN item — write for the VN context directly.
- `lang:"en"`: plain, direct English; sample phrasing a non-native speaker can actually say.

## Content standards
- Behavioral/EQ/situational: concrete scenario (dev vs QA on severity, PM cuts scope, sếp giao việc gấp cuối tuần,
  teammate underperforms, production incident you caused). `assessesMd` = what interviewer checks (2–4 bullets).
  `strongAnswerMd` = STAR skeleton + 1 example phrasing + common mistakes. No platitudes.
- Salary/offer VN: cite the law/decree by name (Bộ luật Lao động 2019, Luật BHXH, Luật Thuế TNCN + current
  family-deduction decree). Give a worked gross→net table in VND. Set `asOf` (today) and `verifyNote` naming what to
  re-check yearly. If you cannot verify a number with WebSearch, write the rule without the number and flag it in report.
- Remote/global: async writing samples, timezone-overlap phrasing, take-home scope/time negotiation, contractor vs EOR
  trade-offs (tax, social insurance, leave, termination), USD invoicing for VN residents (bank FX, PIT self-declaration —
  flag as "verify with accountant"). No vendor endorsements, no affiliate links.
- Self-intro: 60s and 2-min versions, EN + VI, placeholders like `{years}`, `{current_stack}`, one metric-driven win.
- Technical Q&A VN (P4): question, short answer (≤120 words), "senior adds" bullet, Learn links. Code in fenced blocks
  with language tag from the Learn validator's CODE_LANGS list.
- Aptitude (P5): no authored content — generator-only (language-independent).

## Groups
| Phase | Group | Output | Count |
|---|---|---|---|
| 2 | vn-behavioral | `behavioral/behavioral-questions-vn-vi.json` | ≥40 (≥10 eq/situational) |
| 2 | vn-salary-offer | `screening/screening-guides-vn-vi.json` | 6–8 guides |
| 2 | global-remote | `screening/screening-guides-global-en.json` | 6–7 guides |
| 2 | self-intro | `screening/self-intro-templates.json` | 4 templates (EN/VI × 60s/2min) |
| 3 | rubrics | `rubrics/*.json` | 4 rubrics (star, system-design, technical, hr-screen) |
| 4 | vn-backend-qa | `technical/backend-questions-vn-vi.json` | ≥60 (Node, Rails, DB, cache, queue, security) |
| 4 | sd-prompts | `system-design/system-design-practice-prompts.json` | 10–12 prompts |

## Do not
- Copy text from GPL/ND/SA/unlicensed repos (ByteByteGo, karanpratapsingh, arialdomartini, ren0503, VN blogs).
  Reading for ideas is fine; wording must be original.
- Name real people; invent fake company quotes; claim specific company interview questions as leaked.
