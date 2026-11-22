# rails-b report: background jobs, performance/caching/scaling, security & testing

All three chapters: phase 23, week 66, icon `code`. Each has 22–23 sections, 4 diagrams, 3 code sections (`ruby`), 1 callout, 9–10 takeaways and 10 quiz questions with answers spread across A–D. Each ends with a "How This Comes Up in Interviews" section (mid-level answer vs what a senior adds). Every chapter has a VI overlay.

Validators: `validate-content` 0 errors / 0 warnings. `validate-mermaid-diagrams` 12/12 parsed. `validate-translations vi` 0 errors. The only warnings are 3 "curriculum-titles out of sync", which the lead clears by running `sync-translated-titles`.
Ruby check: every code block passes `ruby -c` on 2.7. The two blocks that use endless methods (Ruby 3.0+) pass once those are rewritten as normal methods.

## 1. phase23/rails-background-jobs-sidekiq.json
- **Covers:** Active Job vs `Sidekiq::Job` (table, the double-retry trap) and Sidekiq internals: LPUSH/BRPOP lists, schedule/retry/dead sorted sets, capsules, GVL, and OSS losing in-flight jobs on `kill -9` vs Pro `super_fetch`.
- **Connection-pool math:** the per-process pool, a fleet total against Postgres `max_connections`, and PgBouncer.
- **Solid Queue:** its tables, `FOR UPDATE SKIP LOCKED`, dispatcher, scheduler and supervisor, `limits_concurrency`, and how it compares with Sidekiq.
- **Correctness:** idempotency layers plus an idempotent Stripe job. Passing IDs. Enqueue-after-commit (race sequence diagram) with three ways to fix it. Uniqueness and locks.
- **Operations:** cron, weighted vs strict queues, latency-named queues. Monitoring on latency, memory (jemalloc), long jobs (IterableJob, Continuations).
- **Verified from source (GitHub raw / rubygems API):**
  - Sidekiq `config.rb` defaults: concurrency 5, timeout 25, dead set 10k / 6 months, `on_complex_arguments: :raise`.
  - `job_retry.rb`: 25 retries, `count**4 + 15` plus jitter.
  - `fetch.rb` uses `brpop` with a 2 s timeout.
  - Sidekiq 8.0 upgrade doc: metrics kept 72 h, `Sidekiq::ActiveJob::Wrapper`. Sidekiq 8.1.1 changelog: `Sidekiq.testing!`. Latest Sidekiq is 8.1.7.
  - Solid Queue README: 3 threads, 0.1 s / 1 s polling, batch size 500, `limits_concurrency` defaults, no built-in retries.
  - Rails 8-1-stable: `enqueue_after_transaction_commit` defaults to `false`. On Rails main it is `true` in the 8.2 `load_defaults`.
- **Unsure / hedged:** I didn't state a Sidekiq jobs/s figure. "37signals runs it at tens of millions of jobs/day" is from memory of their announcement (I recall about 20M/day for HEY), so I phrased it loosely.

## 2. phase23/rails-performance-caching-scaling.json
- **Measuring:** the Rails log line, APM by total time, request queue time, rack-mini-profiler, stackprof/vernier, query log tags.
- **Puma:** workers × threads, the GVL, Little's Law sizing, and a pool-math code block.
- **Runtime and HTTP:** YJIT, and ZJIT in Ruby 4.0. `fresh_when` / `stale?` / `etag` / `expires_in`.
- **Caching:** Russian-doll keys (template digest + `cache_key` + `cache_version`, `touch`, `cached: true`) and their pitfalls. `Rails.cache.fetch` with `race_condition_ttl`, jitter and refresh-ahead. A store comparison table: Solid Cache, Redis, Memcached, MemoryStore.
- **Scaling the database:** replicas with automatic role switching (sequence diagram) and horizontal sharding with the shard selector.
- **Memory and deploys:** jemalloc / `MALLOC_ARENA_MAX`, copy-on-write. Kamal 2 + Thruster, briefly. N+1 is only linked to the AR chapter.
- **Verified:**
  - Rails 8-1-stable templates: `puma.rb` uses `RAILS_MAX_THREADS` with default 3 and the `SOLID_QUEUE_IN_PUMA` plugin. `database.yml` uses `max_connections:` (it replaces `pool:`). `cache.yml` has `max_size: 256.megabytes`. The Dockerfile preloads jemalloc via `LD_PRELOAD`.
  - Puma `configuration.rb` reads `WEB_CONCURRENCY` and accepts `auto`.
  - Rails tuning guide: 3 threads, 1.3–1.5 processes/core for latency, YJIT on automatically for 7.2+ with Ruby 3.3+, jemalloc / `MALLOC_ARENA_MAX=2`.
  - Solid Cache README: FIFO, Maglev sharding, encryption.
  - Ruby 4.0.0 release (2025-12-25): ZJIT ships but is off by default, not yet for production.
- **Unsure:**
  - The YJIT speedup is stated as "double-digit percent, measure your own", with no fixed number.
  - "Prepared statements work in PgBouncer transaction mode from 1.21" is from memory.
  - Puma's latest gem is 8.1.2, but I gave no Puma version in the text.

## 3. phase23/rails-security-and-testing.json
- **Built-in protections:** CSRF (Sec-Fetch-Site noted as Rails 8.2 in development) with a sequence diagram. XSS bypasses (`html_safe`, `raw`, `<%==`, `javascript:` URLs) and CSP, which ships commented out. SQL injection: interpolation, `order`/`Arel.sql`, `sanitize_sql_like`.
- **Params and access:** mass assignment with `params.expect` (Rails 8, including the double-bracket arrays) and IDOR.
- **Secrets and headers:** credentials, `encrypts` (deterministic vs not), `authenticate_by`, the password reset token. Default headers, `force_ssl` / `assume_ssl`, `config.hosts`, `rate_limit`. Brakeman, bundler-audit, `bin/ci`.
- **Auth:** the Rails 8 generator vs Devise, with a flow diagram. Pundit, with a code block wired to `Current.user` via `pundit_user`.
- **Testing:** RSpec vs Minitest, test types, pyramid diagram. Factories vs fixtures (`build_stubbed`, `let_it_be`). A request spec + FactoryBot + WebMock code block. WebMock/VCR. Flaky tests, DB cleaning, CI parallelization.
- **Verified:**
  - Rails 8-1-stable: authentication concern template (signed permanent httponly SameSite=Lax cookie, `allow_unauthenticated_access`). CSP initializer commented out. `filter_parameter_logging` default list (quoted exactly). `ci.rb` with bundler-audit and Brakeman steps; both gems are in the Gemfile template.
  - Railties CHANGELOG: "Don't generate system tests by default" (8.1).
  - activemodel 8.0 `secure_password.rb`: `reset_token` on by default, `find_by_password_reset_token!`.
  - Edge 8.2 release notes: `protect_from_forgery using: :header_only`.
  - Gem versions: rspec-rails 8.1.0, devise 5.0.4, pundit 2.5.2, brakeman 8.1.1, webmock 3.38.0, vcr 6.4.1.
- **Unsure:** Rails 8.2 isn't released as of 2026-11-22 (latest is 8.1.4.1), so the 8.2 items are marked "in development / upcoming".

## VI terms glossed / kept
- Kept in English: job, queue, worker, thread, process, pool, retry, backoff, dead set, capsule, payload, idempotent, fan out, cron, latency, throughput, fragment, cache key, stampede, replica, shard, role switching, factory, fixture, spec, flaky, mock/stub, policy, scope.
- Vietnamese with the English term: authentication (xác thực) and authorization (phân quyền), introduced once in the intro.
- Analogies adapted: tiệm giặt ủi (dry-cleaner ticket), nhà thuốc (pharmacy line), toà nhà có sẵn khoá (building with default locks).
