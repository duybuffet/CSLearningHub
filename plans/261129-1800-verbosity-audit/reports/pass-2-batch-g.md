# Pass 2 (one owner per concept) — batch-g: phase19, phase22, phase23

Prose words (content + explanation + items, code excluded; same counter as readTime). EN + vi edited in
lockstep, vi `sourceHash` and EN `readTime` refreshed, each file validated alone (0 errors, 0 warnings,
"1 topics checked" / "1/178"). Not committed.

**Total: 54,606 → 53,689 words (−917) across 14 chapters.** Owner chapters gained a few facts, so they grew slightly.

## Resumed partial work (earlier killed run), checked and kept

| Chapter | Words | Change | Owner link |
|---|---|---|---|
| phase19/ci-cd-pipelines | 3871 → 3751 | #17 blue/green, canary and feature-flag paragraphs → one recap paragraph; redeploy-previous-SHA part kept | deployment-strategies |
| phase19/deployment-strategies | 3687 → 3542 | #16 observability: errors/latency/business gates, SLO promote-or-abort, `version` on logs and spans kept as a recap, three links. Also #5 canary: "how the percentage works" and "rollback" prose shortened, since walkthrough #8 steps through both | monitoring-and-metrics, sre-and-reliability, logging-and-distributed-tracing |
| phase19/monitoring-and-metrics (owner) | 3322 → 3370 | #16 gained the SRE chapter's golden-signal facts (p50–p999 distribution / early warning, 1% at 10 vs 10,000 RPS, 95% vs 99% CPU headroom); #17 SLO burn-rate paragraph → pointer | sre-and-reliability |
| phase19/sre-and-reliability | 4245 → 4088 | #18 four golden signals → 1 paragraph recap, SLO-driven alert design kept; #3 averages-hide-the-tail example → pointer | monitoring-and-metrics |

## This run

| Chapter | Words | Change | Owner link |
|---|---|---|---|
| phase22/nodejs-production-debugging | 5091 → 4992 | #14 delay/ELU definitions → recap; nanoseconds, resolution baseline, export p99+max, ELU delta and the delay-vs-ELU table kept. #11 `--max-old-space-size` 75% paragraph → one sentence. #21 pino: general logging rules → link; Node-specific points kept (worker-thread transports, stdout, ALS `mixin`, `cause`, runtime level switch) | phase22/nodejs-runtime-internals, phase19/logging-and-distributed-tracing |
| phase22/nodejs-backend-frameworks-and-patterns | 4502 → 4380 | #14 N+1 explanation → recap (kept "slow-query logs miss it" for quiz 7) plus the Node fixes; #16 auth: session/JWT re-teaching → recap; JWKS + pinned algorithms + exp/iss/aud (quiz 8), 401 vs 403, authN/authZ placement, async bcrypt kept | phase23/activerecord-querying-and-n-plus-one, phase16/authentication-and-authorization, phase16/oauth2-and-openid-connect |
| phase19/logging-and-distributed-tracing (owner) | 3570 → 3622 | #3 gained two facts from nodejs-production-debugging #21: runtime-switchable log level, and one JSON line per log to stdout with no log files inside containers | — |
| phase23/ruby-concurrency-gvl-threads-fibers (owner) | 3737 → 3770 | Added from request-lifecycle/jobs: `load_async` needs connections, Rails 8.1 `max_connections:` rename, 10×4×3 = 120 fleet example, `WEB_CONCURRENCY=auto` | — |
| phase23/rails-request-lifecycle-and-rack | 3884 → 3709 | #5 Puma workers × threads + pool maths → recap (pool ≥ threads → `ConnectionTimeoutError` kept for quiz 2), Thruster/proxy kept; #17 Concerns mechanics → recap, autoload-root fact, code and "extract an object" advice kept; #22 propagation/structured logs → link, Rails config keys kept | ruby-concurrency, ruby-object-model-and-metaprogramming, phase19/logging-and-distributed-tracing |
| phase23/activerecord-transactions-locking-callbacks (owner) | 4120 → 4134 | #9 gained "off in Rails 8.1, on for new apps in 8.2" for `enqueue_after_transaction_commit` | — |
| phase23/rails-background-jobs-sidekiq | 3687 → 3620 | #14 enqueue-after-commit prose → recap (code kept), `transactional_push!` kept; #8 pool intro → recap, Sidekiq-same-`database.yml` bug, table, deploy overlap, concurrency choice kept; #5 GVL bullet → one line | activerecord-transactions-locking-callbacks, ruby-concurrency |
| phase23/rails-performance-caching-scaling | 3293 → 3184 | #4 Puma model → recap; tuning numbers (3 threads and why, tuning-guide rule, 1.3–1.5 procs/core) and Little's Law sizing kept; #7 YJIT → recap with the perf points; #18 jemalloc/CoW bullets merged into one recap bullet | ruby-concurrency |
| phase23/rails-security-and-testing | 3612 → 3548 | #6 SQL injection and strong params → recaps (allowlist sort for quiz 2), IDOR kept in full; #8 `filter_parameters` default list → link | activerecord-querying-and-n-plus-one, rails-request-lifecycle-and-rack |
| phase23/activerecord-querying-and-n-plus-one | 3985 → 3979 | #15 user-facing keyset-pagination aside → one sentence + link; #19 (owner) gained `exists?` in the unsafe list | phase8/api-design-styles |

## Deliberately not done
- performance #5 diagram caption and #6 code explanation (pool maths): diagrams and code are out of scope for this pass.
- Fenced code inside prose (Concerns example, enqueue-before-commit snippet) kept.
- Owner chapters themselves (runtime-internals, logging, querying #5, object-model #8): not cut.

## Facts for other owners
None. Every fact cut from a chapter was either already in its owner or added to the owner, since all owners used here are in batch-g, except phase16 auth/OAuth and phase8 api-design-styles, which already had every fact.
