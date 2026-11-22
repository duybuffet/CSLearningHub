# Writer Brief — Backend Interview Track

Today is 2026-11-22. The reader is the site owner: a Vietnamese backend engineer strong in **Node.js**
and **Ruby on Rails**, preparing for **mid–senior backend** interviews. They read on a phone, want
book-chapter depth, and use "compact" mode (intro, diagrams, callouts, code_concept, key_takeaways)
to cram right before an interview. **Correctness matters more than anything else.**

## Read first (mandatory)
1. `plans/261026-1400-content-review-and-ui-polish/content-review-brief.md` — schema, renderer
   limits, Mermaid pitfalls, "New topic files (writers)" shape. Everything there applies.
2. `plans/261026-1400-content-review-and-ui-polish/vietnamese-translation-brief.md` — VI overlay workflow,
   terminology, style. Everything there applies (its report path does not — see below).
3. 2–3 existing chapters close to yours (listed in your task) so you match depth and don't repeat them.

## Files
- English: `src/content/<phase>/<slug>.json`. `id` = `<phase>_<slug>`, `phase` = number, `week` = the
  number from your task. The entry already exists in `curriculum.json` — **do not edit curriculum.json,
  vi/curriculum-titles.json, or any file not assigned to you.** Other agents work in parallel.
- Vietnamese: create with `node scripts/extract-translation-skeleton.mjs vi <phase>/<slug>.json`, then
  translate. Write the English chapter completely and validate it **before** extracting the skeleton.
- Validate: `node scripts/validate-content.mjs <slug>`, `node scripts/validate-mermaid-diagrams.mjs <slug>`
  (check its usage line if it takes no filter), `node scripts/validate-translations.mjs vi <slug>`.
  All must report 0 errors for your files.
- Edit JSON with Write or a small Node script in the scratchpad, never by hand-escaping strings in the repo.

## What these chapters must do (beyond the base brief)
- **Interview-first.** Each chapter ends in content the reader can say out loud: include a section like
  "How this comes up in interviews" with typical questions and the shape of a strong answer
  (what a mid-level answer says vs. what a senior answer adds). Key takeaways = a cheat-sheet.
- **Real numbers, real trade-offs.** Name the options, when each wins, and what breaks at scale.
- **Code languages:** Node chapters → JavaScript/TypeScript (run with `node`; Node 23 is installed).
  Ruby/Rails chapters → `"language": "ruby"`. Local Ruby is **2.7** — run snippets with `ruby` when the
  syntax works on 2.7; for 3.x-only features (e.g. endless methods, `it`, Ractor/Fiber scheduler details)
  reason carefully and say which version introduced them. Rails code can't be run here — keep it
  idiomatic for current Rails and double-check method names. System design → TypeScript/SQL/pseudocode.
- **Versions as of late 2026:** verify current versions and defaults with WebSearch before stating them
  (Node.js LTS lines, Ruby 3.4/4.x, Rails 8.x defaults like Solid Queue/Solid Cache/Kamal, Sidekiq 8,
  Puma, etc.). If you can't verify something, state it without a version number rather than guess.
- **Don't duplicate** existing chapters — link the idea in one sentence ("see the Rate Limiting chapter")
  and go deeper on what is new. Existing relevant chapters: phase8 (scalability, caching-and-cdn,
  message-queues-and-streaming, microservice-patterns, rate-limiting, consistent-hashing,
  system-design-case-studies = URL shortener/news feed/chat), phase7 (transaction-isolation-levels,
  acid-indexes, sql-queries-and-joins), phase14 (distributed systems), phase15 (async-and-event-loop),
  phase17 (javascript-event-loop), phase16 (security), phase19 (sre, monitoring, tracing),
  phase21 (behavioral-interviews-star, system-design-interview-framework, mock-interview-strategy),
  phase10 (solid-clean-code, testing-cicd, refactoring-techniques, agile-and-process).
- **Soft-skill chapters** use concrete workplace scenarios (dev vs QA on a bug's severity, dev vs PM on
  scope, disagreeing with a senior/architect, underperforming teammate, missed deadline). Give example
  phrasing and sample STAR-shaped answers; no generic platitudes. "Code" sections there can be
  `language: "markdown"` templates (e.g. a postmortem, a design doc skeleton, an answer outline).
- Shape: ~18–23 sections, 4–6 diagrams, 3–4 code sections (soft-skill chapters: templates count),
  1–2 callouts, key_takeaways 6–10 bullets, 10 quiz questions with answers spread across positions.

## Report
Write `plans/261122-1840-backend-interview-track/reports/<your-group>.md`: per chapter, a few bullets on
what it covers, versions/facts you verified (with source), anything you were unsure of, and VI terms you
glossed. Final message: files created + validator output summary.
