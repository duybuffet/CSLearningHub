# Backend Interview Track (Node.js + Rails, mid–senior)

Goal: close the gaps found in the 2026-11-22 coverage check so the hub prepares the owner for
mid–senior **backend** interviews in **Node.js** and **Ruby on Rails**, including soft skills and
tech-lead questions. 30 new chapters, each with a Vietnamese overlay.

Writer instructions: [writer-brief.md](writer-brief.md) (extends the earlier
[content review brief](../261026-1400-content-review-and-ui-polish/content-review-brief.md) and
[Vietnamese translation brief](../261026-1400-content-review-and-ui-polish/vietnamese-translation-brief.md)).

## Groundwork (lead) — done
- Ruby syntax highlighting: vendored slim grammar `src/lib/shiki-ruby-grammar-without-embedded-languages.json`
  (shiki's stock grammar pulls ~750 KB of embedded heredoc languages), `ruby`/`rb` accepted by the validator.
- `curriculum.json`: new week63 in phase8, 2 topics in phase21, new phase22/23/24; VI phase titles.

## Groups (one writer agent each, EN + VI)
| Group | Chapters | Status |
|---|---|---|
| sd-cases-a | notification, payments & ledger, ticket booking | done |
| sd-cases-b | file storage & sync, web crawler, proximity (geospatial), job scheduler | done |
| interview-core | back-of-the-envelope estimation, low-level design | done |
| node-a | runtime internals, streams/backpressure, concurrency & scaling | done |
| node-b | production debugging, frameworks & backend patterns | done |
| ruby | core idioms, object model & metaprogramming, concurrency | done |
| rails-a | request lifecycle & Rack, AR querying & N+1, AR transactions/locking/callbacks | done |
| rails-b | background jobs, performance/caching/scaling, security & testing | done |
| senior | DDD, design docs, tech debt, incident management | done |
| people | conflict resolution, tech lead skills, soft-skills question bank | done |

## Done when
- `yarn validate:content` → 0 errors; `yarn build` passes; `node scripts/sync-translated-titles.mjs vi` run.
- Every group report exists in `reports/`; lead spot-checks code, quizzes, and versions.
