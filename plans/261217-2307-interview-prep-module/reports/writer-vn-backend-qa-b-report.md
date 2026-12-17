# writer-vn-backend-qa-b report
File: src/interview-content/technical/backend-infra-questions-vn-vi.json (43 items, market vn, lang vi, sourceId original)
Counts: database 14, caching 7, messaging 6, networking 6, os 4, security 6. Levels: junior 9, mid 22, senior 12.
Validator: 0 errors, 0 warnings. learnHrefs use /phase/phase<N>/<slug> (the validator requires the "phase" prefix in the phaseId).
Executed: sqlite3 EXPLAIN QUERY PLAN to confirm composite-index leftmost prefix, covering index, and that a function-wrapped column skips the index (general principle, SQLite only). Generated JSON via scratchpad Node script.
Not executed or verified locally (reasoned from knowledge; engine-specific claims are labelled PostgreSQL or MySQL in the text):
- PostgreSQL error codes 40P01 and 40001, MySQL deadlock error 1213, Linux TIME_WAIT 60s, tcp_tw_recycle removal.
- PostgreSQL INCLUDE index, visibility map and index-only scan, CREATE INDEX CONCURRENTLY, NOT VALID/VALIDATE, lock_timeout, HOT updates.
- InnoDB undo log and next-key locks, MySQL online DDL (INSTANT/INPLACE), gh-ost.
- Redis eviction policy names, AOF everysec, single-threaded command execution. Kafka partition/consumer-group and idempotent-producer semantics.
- bcrypt 72-byte limit, IMDSv2, 169.254.169.254.
- Node keep-alive default is not stated (the text says "depends on version"). No version numbers claimed.
