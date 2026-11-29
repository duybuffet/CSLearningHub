# Pass 1 — batch-g (phase19, phase22, phase23)

Prose words (section content + explanation + items, code fences excluded), before → after. EN and vi edited in lockstep, sourceHash and readTime updated. Validators: 0 errors and 0 warnings for phase19/, phase22/ and phase23/.

| Chapter | Words | What was cut |
|---|---|---|
| phase19/ci-cd-pipelines | 4365 → 3871 | Intro paragraphs that pre-taught the CI/CD tiers; analogy cut to its core mapping; history callout deleted; "common mistakes" tip cut to the one new point (CI from day one) |
| phase19/deployment-strategies | 4245 → 3687 | Intro roadmap paragraph; 373w analogy → ~120w; history callout cut to one sentence on automated canary analysis/Kayenta; mistakes callout: dropped the maxUnavailable, stale-flag and "it depends" bullets (already in the body and takeaways) |
| phase19/monitoring-and-metrics | 3717 → 3322 | Intro roadmap; analogy trimmed; "histograms vs averages" callout deleted (same as #6 Duration); mistakes tip kept only `topk` and the RED→USE→golden-signals interview answer |
| phase19/logging-and-distributed-tracing | 4163 → 3570 | Intro paragraphs that pre-taught structured logs/tracing/OTel; analogy trimmed (dropped the JSON example inside it); history callout deleted; interview callout dropped 3 Q&As that repeated the takeaways |
| phase19/sre-and-reliability | 4852 → 4245 | Intro origin story condensed (kept the 50% rule), roadmap paragraph cut; 398w analogy cut to SLA/SLO/SLI/budget; history callout deleted; pitfalls that restated body sections removed (kept 90-day data and the toil 70–80% points); burn-rate sentence dropped from the interview tip (same as takeaway) |
| phase22/nodejs-runtime-internals | 3973 → 3793 | Intro version line; analogy trimmed; mistakes callout cut to its one new point (wrapping CPU work in a Promise does not help); 9 → 8 takeaways (versions item dropped, still covered in #20) |
| phase22/nodejs-streams-buffers-backpressure | 3268 → 3112 | Intro roadmap; analogy trimmed; "rules of thumb" callout deleted; 10 → 8 takeaways (merged) |
| phase22/nodejs-concurrency-and-scaling | 3636 → 3422 | Intro pointer paragraph; analogy trimmed; mistakes callout deleted (every bullet already in the body or takeaways); 9 → 8 takeaways (merged) |
| phase22/nodejs-production-debugging | 5553 → 5091 | Intro table of contents and scoping paragraphs; analogy trimmed; Common Mistakes cut from 11 bullets to 2 new ones (swallowed rejections, catch-all 500s); 10 → 8 takeaways (merged) |
| phase22/nodejs-backend-frameworks-and-patterns | 4842 → 4502 | Intro table of contents (kept the version line); analogy trimmed; Common Mistakes cut to the one point not in the body (`bcrypt.hashSync`); 10 → 8 takeaways (merged) |
| phase23/ruby-core-idioms | 4209 → 3954 | Pointer sentence in the intro; analogy trimmed; Common Mistakes cut to 3 new items; "practice out loud" tip deleted; 10 → 8 takeaways (merged) |
| phase23/ruby-object-model-and-metaprogramming | 3976 → 3685 | Intro roadmap and scoping (kept the versions sentence); analogy trimmed; Common Mistakes cut to 2 new items; 10 → 8 takeaways (merged) |
| phase23/ruby-concurrency-gvl-threads-fibers | 4094 → 3737 | Intro roadmap and pointers (kept the version facts); analogy trimmed; Common Mistakes cut to 2 new items (16 Puma threads, swallowed thread exceptions); 10 → 8 takeaways (merged) |
| phase23/rails-request-lifecycle-and-rack | 4187 → 3884 | Intro table of contents and pointer sentences; analogy trimmed; Common Mistakes cut to 2 new items (slow I/O in a global `before_action`, `Rack::BodyProxy`); 10 → 8 takeaways (merged) |
| phase23/activerecord-querying-and-n-plus-one | 4233 → 3985 | Intro table of contents and pointer (kept the example schema); Common Mistakes cut to 2 new items; 10 → 8 takeaways (merged) |
| phase23/activerecord-transactions-locking-callbacks | 4453 → 4120 | Intro table of contents; analogy trimmed; Common Mistakes section deleted (all 11 bullets restated body sections); 10 → 8 takeaways (merged) |
| phase23/rails-background-jobs-sidekiq | 3914 → 3687 | Intro table of contents (kept the failure-mode hook and versions); analogy trimmed; mistakes callout deleted (all covered in the body); 9 → 8 takeaways (merged) |
| phase23/rails-performance-caching-scaling | 3432 → 3293 | Intro table of contents and pointer; 10 → 8 takeaways (merged) |
| phase23/rails-security-and-testing | 3805 → 3612 | Intro table of contents and pointers; analogy trimmed; mistakes callout cut to the one point not in the body (secrets in `database.yml` / ENV defaults); 10 → 8 takeaways (merged) |

**Total: 78,917 → 72,572 words (−6,345, about 8%, ~334 per chapter).**

## Deliberately kept
- All "How This Comes Up in Interviews" sections. They hold quotable mid vs senior answers.
- Interview tips with a quotable answer: ruby-concurrency "one sentence to memorise", rails-performance "optimization order", frameworks "which framework would you pick?", object-model debugging toolkit.
- Version and number callouts (ruby-core, ruby-concurrency).
- Gotcha callouts: transactions "nothing slow inside a transaction", request-lifecycle "middleware is a singleton" (now the only place that states it, since the matching Mistakes bullet was removed), production-debugging "diagnostics have a cost".
- logging #15: the head- vs tail-sampling example policy, with its numbers.
- The DUP-X and TANGENT items in the audit are left for later passes.
- No quiz needed rewording.
