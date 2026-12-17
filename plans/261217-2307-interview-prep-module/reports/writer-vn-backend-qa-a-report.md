# Report: vn-backend-qa part A

File: src/interview-content/technical/backend-app-questions-vn-vi.json (40 items). Validator: 0 errors, 0 warnings.

Counts: nodejs 13, ruby 7, rails 12, testing 8. Levels: junior 9, mid 20, senior 11.

## Executed (Node 23.11.1 / Ruby 2.7.4 local)
Node: nextTick/Promise/timeout/immediate order; readFile callback (immediate before timeout); unhandledRejection handler and default crash (exit 1); Buffer length 6 vs 4 + base64; SIGTERM + server.close; Writable.write() returns false over highWaterMark + pipeline; blocking loop delays timer; .mjs (require/__dirname undefined, top-level await); worker_threads; uncaughtException handler; node:test with stub/spy + assert.rejects.
Ruby: proc vs lambda return/arity; symbol vs string object_id; method_missing + respond_to_missing?; Comparable + Enumerable; GVL benchmark (CPU threads ratio ~1.0, sleep threads 0.2s); prepend ancestors; lazy enumerator.

## Not executable here (flagged)
- Rails/ActiveRecord snippets (includes, with_lock, touch, migration, Active Job, strong params, STI), Sidekiq job, pg Pool, Worker('./heavy.js'), graceful shutdown timer variant: activerecord gem fails to load without sqlite3 (and no Rails env). Syntax follows standard docs; behavior claims are from knowledge.

## Facts not verified (state version caveats)
- Sidekiq default 25 retries / backoff "nhiều ngày"; K8s terminationGracePeriodSeconds default 30s; server.closeIdleConnections Node 18.2+; node-postgres claims (max default not stated numerically in the answer beyond `max: 10` example); Postgres max_connections default 100.
- Node 22 require(esm) "conditional support" (hedged in text); Express 5 auto-catches rejected promises; Solid Cache default from Rails 8 (hedged); strict_loading Rails 6.1+; delegated_type Rails 6.1+; after_commit in transactional tests Rails 5+ (hedged); LocalJumpError for orphan proc return.
- Ruby ran on 2.7.4 (not 3.3); no 3.x-only syntax used.
