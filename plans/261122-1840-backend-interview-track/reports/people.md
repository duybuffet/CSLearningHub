# Report — group: people (phase 24, week 68)

Files (EN + VI overlay each):
- `src/content/phase24/conflict-resolution-at-work.json` + `src/content/vi/phase24/conflict-resolution-at-work.json`
- `src/content/phase24/tech-lead-skills.json` + `src/content/vi/phase24/tech-lead-skills.json`
- `src/content/phase24/soft-skills-interview-question-bank.json` + `src/content/vi/phase24/soft-skills-interview-question-bank.json`

Validators: validate-content 0 errors / 0 warnings, mermaid 5 + 5 + 4 diagrams parsed with 0 failed,
validate-translations 0 errors for each file. The only warning is "curriculum-titles out of sync", which is the lead's sync step. I did not touch curriculum files.

## 1. Resolving Conflict (Dev, QA, PM) — 25 sections, 5 diagrams, 3 markdown templates, 1 callout
- Four sources of conflict (goals, information, style, ego) with a fix for each, plus the Thomas-Kilmann modes as a self-check.
- A six-step approach: channel and moment, people vs problem, interests vs positions, data, agreed criteria, then decide or escalate jointly and disagree-and-commit. Includes an escalation-path flowchart and a markdown conversation script.
- Scenarios, each walked through with phrasing to use: dev vs QA (is it a bug / severity vs priority / "works on my machine"), QA blocking a release (go/no-go triage per bug), dev vs PM on scope and date, disagreeing with a staff engineer in a PR, two devs arguing over Kafka vs outbox (one-way vs two-way doors), a teammate who keeps missing commitments (SBI), a cross-team dependency, remote/async conflict across cultures.
- Prevention: Definition of Done and Definition of Ready, a severity rubric template, a working-agreement template, ADRs, RACI/DACI.
- Interview section: a mid/senior/lead table, red flags, a full 2-minute sample answer, and an outline template.
- Note: 25 sections is a little over the 18–23 guide. I kept all the requested scenarios rather than merge them.

## 2. Tech Lead Skills — 25 sections, 5 diagrams, 3 markdown templates, 1 callout
- TL vs EM vs Staff table. Delegation: keep vs delegate, delegate outcomes, four autonomy levels, plus a flowchart.
- Estimation: vertical slices, spikes, ranges with assumptions (P50/P90), buffers, re-estimating early, the "90% done" trap. Templates: work breakdown with a cut line, and a weekly update.
- Risk: a risk log, killing the biggest risk first, and a status state diagram ("red is fine, surprise red is not").
- Review culture, mentoring with SBI, onboarding, unblocking, saying no as "yes, and here is the cost", managing up, an underperformer handled as a lead (lead vs manager boundary flowchart), technical direction, coding time, failure modes of new leads.
- Interview section with a full sample answer ("project you led"), a first-30-days checklist, and 10 judgment quiz questions.

## 3. Soft-Skills Interview Question Bank — 23 sections, 4 diagrams, 3 markdown templates, 1 callout
- 25 questions in 8 themes. For each: what it is really testing, an answer outline, and red flags. Themes: conflict, failure and incidents, pressure and priorities, leadership and mentoring, ambiguity, feedback, motivation and fit, technical showcase.
- A level-calibration table and a follow-up probing section with a sequence diagram.
- Templates: an incident answer outline (Postgres CREATE INDEX blocking writes), an achievement outline (pg_trgm GIN), and an English phrase bank (buying time, clarifying, signposting, recovering, closing).
- A second-language section: signposting, short past-tense sentences, slowing down 10–20%, keywords not scripts, common Vietnamese-speaker slips (dropped plural -s / final consonants, "discuss about", "I very like", "can" for past ability). Also a freeze-recovery flowchart and a one-week prep plan.
- All 10 quiz questions are scenario judgment calls ("pick the best response").

## Facts I relied on (well-known sources; no version-sensitive claims were needed)
- Fisher & Ury, *Getting to Yes* (1981). Thomas-Kilmann conflict modes (1974). SBI model from the Center for Creative Leadership.
- Bezos 2015 shareholder letter (Type 1 / Type 2 decisions). Amazon LP "Have Backbone; Disagree and Commit".
- Google eng-practices: one business day as the maximum time to respond to a review. Conventional Comments labels.
- Will Larson, *Staff Engineer* (2021), four archetypes. Paul Graham, "Maker's Schedule, Manager's Schedule" (2009). Hofstadter's law.
- Postgres: a plain CREATE INDEX blocks writes until it finishes; CONCURRENTLY avoids that. pg_trgm supports GIN and GiST indexes for LIKE '%x%'.
- I checked these from memory and did not WebSearch them. Since none are version facts, I judged the risk low.

## Unsure / judgment calls
- Numbers inside the sample stories (40 orders/day, 7-minute COPY upsert, −60% tickets, etc.) are made up for the examples and are clearly framed as sample answers. The chapter tells the reader to use real stories only.
- "TL codes roughly 30–60%" and "20–30% buffer" are stated as typical ranges that vary, not as rules.

## VI notes
- Interview phrasing (what to say out loud), the sample answers, the English question texts and the phrase bank are kept in English on purpose, since the owner will interview in English. Most quoted phrases get a Vietnamese gloss in parentheses. A few quiz options in the question bank are English speech quotes and are kept as is.
- Glossed once: interest/position (lợi ích/lập trường), disagree and commit (không đồng ý nhưng vẫn cam kết), working agreement (thỏa thuận làm việc), cut line (ranh giới cắt giảm), managing up (làm việc hiệu quả với cấp trên), signposting (báo trước cấu trúc), blameless (không đổ lỗi), shadowing (on-call quan sát), WIP (việc dang dở).
- Kept in English: severity, priority, rubric, trade-off, stakeholder, delegate, spike, risk log, red flag, follow-up, ownership, critical path, buffer.
