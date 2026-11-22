# rails-a report: Rails request lifecycle, AR querying, AR transactions

Files (phase 23, week 66, icon `code`, EN + VI overlay each):
- `src/content/phase23/rails-request-lifecycle-and-rack.json` + `src/content/vi/phase23/…` (26 sections, 5 diagrams, 3 code sections, of which 1 is code_concept, 1 callout, 10 takeaways, 10 quiz questions)
- `src/content/phase23/activerecord-querying-and-n-plus-one.json` + VI (25 sections, 4 diagrams, 4 code sections, of which 1 is code_concept, 1 callout, 10 takeaways, 10 quiz questions)
- `src/content/phase23/activerecord-transactions-locking-callbacks.json` + VI (24 sections, 5 diagrams, 4 code sections, 1 callout, 10 takeaways, 10 quiz questions)

Validators: `validate-content` 0 errors / 0 warnings; `validate-mermaid-diagrams` 14/14 parsed; `validate-translations vi` 0 errors (the only warning is "curriculum-titles out of sync", which the lead fixes by syncing titles).
Section counts run slightly above the brief's ~18–23 because each chapter has both a "Common mistakes" and a "How this comes up in interviews" section.

## 1. Rails Request Lifecycle & Rack
- Covers the Rack contract (Rack 3 lowercase headers, body close/BodyProxy), a runnable pure-Ruby middleware (run with Ruby 2.7, output in the comments is real), Puma workers × threads, pool sizing, PgBouncer and Thruster, the full `bin/rails middleware` list with what each key layer does, a custom middleware with the autoload caveat (require it explicitly and keep `lib/middleware` out of `autoload_lib`), the router as a Rack app, controller callbacks and halting, `rescue_from`, `rate_limit`, `allow_browser`, `params.expect`, rendering and the log line, concerns, Zeitwerk (dev reload, `to_prepare`/`on_load`, eager load in prod, `zeitwerk:check`), the boot order, `ActionController::API`, and request IDs, log tags and filter_parameters.
- Verified: the middleware list and the `config.middleware` API come from the Rails 8.1.4.1 "Rails on Rack" guide (guides.rubyonrails.org/rails_on_rack.html). Rails 8.1 is the current line, with 8.1.4.1 on RubyGems in November 2026. Puma threads default to 3 (Heroku/Rails guides). `WEB_CONCURRENCY=auto` comes from the Rails tuning guide.
- From memory, fairly confident: `params.expect` arrived in 8.0. `rate_limit` and `allow_browser` arrived in 7.2. The `/up` health route arrived in 7.1. `:unprocessable_content` is the Rack 3.1 name for 422. Rails 8 production.rb sets `config.log_tags = [:request_id]`. Thruster ships in the Rails 8 Dockerfile. `Rails.event` arrived in 8.1.
- Not certain: the exact "Completed …" log format (the query count and the GC segment) is shown as an example, and the version that introduced each segment is not named.

## 2. ActiveRecord Querying & N+1
- Covers lazy Relations and query triggers, the two caches (relation records vs the query cache), N+1 detection (Bullet, Prosopite, strict_loading modes and the global config, `assert_queries_count`, APM), a preload/eager_load/includes/joins table with the generated SQL, the `includes`+`where` filtered-association trap, eager_load+limit running two queries, pluck/pick/select/ids, an exists?/any?/present? and count/size/length table, batches (keyset on the PK, ignored order), keyset vs OFFSET pagination, counter caches (atomic SQL, drift, hot rows, `active: false`), scopes vs class methods, default_scope pitfalls, SQL injection forms and the `order` allowlist, Arel, Rails index checklist, and `.explain(:analyze)`.
- SQL is shown in Rails-log style with binds written inline (stated in the intro).
- Verified: the batches `cursor:` option exists in current docs but I could not find its first version, so the text says "recent versions". `counter_cache: { active: false }` is 7.2 (BigBinary). The public query assertions are 7.2.
- From memory: the `UnknownAttributeReference` raw-SQL guard in `order`/`pluck` (6.0), `explain` options (7.1), `where.missing` (6.1), `where.associated` (7.0), `in_order_of` (7.0) and `pick` (6.0).

## 3. ActiveRecord Transactions, Locking & Callbacks
- Covers rollback rules (exceptions, swallowed `ActiveRecord::Rollback`, a `save` that returns false, return/break), multi-DB caveats, nested transactions and the docs' "both users created" example, savepoints and PostgreSQL's aborted-transaction state, callback order and skip methods, after_commit vs after_save for jobs, `enqueue_after_transaction_commit`, `ActiveRecord.after_all_transactions_commit`, same-DB vs separate queue databases and the outbox pattern, callback pitfalls vs service/form objects, double spend, atomic `update_all`, `with_lock`/`FOR UPDATE`/NOWAIT/SKIP LOCKED, `lock_version`, a comparison table, uniqueness (find_or_create_by vs create_or_find_by vs upsert), a validation→constraint table, and zero-downtime migrations (lock_timeout, concurrent index, ignored_columns, NOT NULL via a check constraint, FK validate: false, expand/contract, batched backfills, strong_migrations, Rails 8's entrypoint running `db:prepare`).
- Verified: return/break inside a transaction rolled back in 7.0, was configurable in 7.1 (`commit_transaction_on_non_local_return`) and always commits from 7.2 (RuboCop cop docs plus write-ups). `enqueue_after_transaction_commit`: Rails 8.0 release notes deprecate the global config, and the edge API shows the per-job attribute defaulting to `false`. Sources disagree on whether 8.2 flips the default, so the text tells readers to set it explicitly in ApplicationJob and names no default.
- From memory: callback order, `after_commit` running in definition order (7.1 new default), `normalizes` (7.1), `add_check_constraint` (6.1), `create_enum` (7.0), `create_or_find_by` (6.0) and `after_all_transactions_commit` (7.2).
- PostgreSQL facts (constant default is instant in 11+, SET NOT NULL uses a valid check in 12+, CONCURRENTLY can't run in a transaction, VALIDATE CONSTRAINT takes SHARE UPDATE EXCLUSIVE) are standard and were not re-verified online.

## Code checks
- Every Ruby snippet (code sections and fenced prose blocks) passes `ruby -c` on the local Ruby 2.7, except two that use endless methods (Ruby 3.0+, intended: the `Archivable` concern and the `after_create` bug example). I replaced the other endless methods with normal defs to avoid edge-case parsing.
- The pure Rack example was executed and its output matches the comments. Rails code was not executed (no Rails here). Method names were checked against docs and memory as listed above.

## VI terms glossed / choices
- Kept in English: middleware, callback, transaction, savepoint, lock, race condition, double spend, lost update, hot row, backfill, expand and contract, idempotency key, outbox, eager/lazy loading, counter cache, scope.
- Vietnamese used: "dừng chuỗi" (halt the callback chain), "kiểm-tra-rồi-hành-động" (check-then-act), "lưới an toàn" (backstop), "bão retry" (retry storm), "điều tiết" (throttle), "nguyên tử" (atomic, when used as an adjective in prose), "đóng băng" (table frozen behind a lock).
- VI titles: "Vòng đời request trong Rails & Rack", "ActiveRecord Querying & N+1" (kept), "ActiveRecord: Transaction, Locking & Callback". The lead syncs `vi/curriculum-titles.json`.
