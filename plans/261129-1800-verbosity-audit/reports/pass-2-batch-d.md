# Pass 2 (one owner per concept) — batch-d (phase8, phase20, phase21)

Total: **49,714 → 45,839 words (−3,875)** across 12 chapters (EN + vi in lockstep, vi `sourceHash` and EN `readTime` refreshed). Each file was validated on its own: `validate-content` reported 1 topic checked with 0 errors and 0 warnings, and `validate-translations vi` reported 1/178 with 0 errors and 0 warnings. Nothing committed.

Resume note: an earlier run had already condensed `phase8/architecture-patterns` #10/#12/#16 (EN + vi, hash refreshed). I checked those cuts against the owners (load-balancing, message-queues, microservice-patterns), kept them, and built on top of them.

## Per chapter

| Chapter | Words before → after | Condensed (→ owner link) |
|---|---|---|
| phase8/architecture-patterns | 3,732 → 3,339 | #10 LB algorithms/health checks → [load-balancing]; #12 broker list, consumer groups, idempotency, outbox → [message-queues-and-streaming], [microservice-patterns]; #16 breaker state machine → [microservice-patterns]. **Owner additions** to #9 API Gateway (moved from microservice-patterns #18): routing by header/query param, edge retry/circuit-break (Kong, Envoy), Traefik auto-discovery. |
| phase8/scalability (survey) | 4,330 → 3,509 | #7 cache layers kept as a tight map; strategy list → phase7/caching-and-search-stores + caching-and-cdn. #10 replicas/sharding → phase14/replication-and-partitioning (PgBouncer section kept whole; vertical partitioning kept). #12 broker catalogue → message-queues (Redis AOF/noeviction and Postgres SKIP LOCKED notes kept: no owner has them). #14 CDN → caching-and-cdn. #17 rate-limit algorithms → rate-limiting; circuit breaker → microservice-patterns (graceful-degradation examples kept). |
| phase8/caching-and-cdn | 4,795 → 3,523 | #4 patterns, #6 TTL, #8 invalidation, #16 stampede, #19 eviction → phase7/caching-and-search-stores; #14 directive-by-directive → phase17/http-caching-cookies-cors. Kept the CDN angle: tag purge (Surrogate-Key/Cache-Tag/xkey), header recipes, SWR, the TTL tiers by data type, the refresh-ahead worker, Zipf capacity planning, and the jitter and `private` facts that quizzes ask about. |
| phase8/consistent-hashing | 4,191 → 4,053 | #10 N/R/W quorum maths → phase14/replication-and-partitioning; ring-specific replica placement and rack awareness kept. |
| phase8/api-design-styles | 3,988 → 3,914 | #10 HTTP/2 feature list → phase6/http-dns (per-stream flow control kept, the owner lacks it); #17 Cache-Control list → phase17/http-caching-cookies-cors. |
| phase8/microservice-patterns | 3,963 → 3,845 | #18 gateway responsibilities and vendor list → architecture-patterns #9; gateway-vs-LB and client/server-side discovery kept (quiz). |
| phase8/system-design-case-studies | 3,981 → 3,689 | #0 scaffold sentence → phase21/system-design-interview-framework; #13 generic rate limiting/statelessness/sharding/observability → rate-limiting, replication-and-partitioning, observability-basics (per-system shard keys, consistency choices and metrics kept); #15 timed scaffold → framework (case-specific asks and trade-off sentence kept); #18 cheat sheet → back-of-the-envelope-estimation (case-relevant anchors kept). |
| phase8/distributed-job-scheduler-design | 4,869 → 4,871 | #16 exactly-once argument → message-queues; full-jitter rationale → load-balancing. Job-specific idempotency techniques kept, so the net change is +2 words (link text). |
| phase20/neural-networks-intro | 3,802 → 3,608 | #8 loss list (duplicated inside the chapter) and gradient-descent detail → machine-learning-basics; #13 MSE/BCE and the L1/L2 terms → machine-learning-basics (MSE gradient, BCE `-log` intuition and categorical CE kept); #15 L2 and early stopping → machine-learning-basics (dropout, patience, BatchNorm kept); #17 Transformer paragraph → how-llms-work. |
| phase20/ml-systems-in-production | 4,311 → 4,276 | #13 generic canary and blue-green → phase19/deployment-strategies (ML angle, shadow mode, A/B and rollback kept). |
| phase21/system-design-interview-framework | 3,926 → 3,342 | #4 anchors → back-of-the-envelope-estimation; #7 store list shrunk to one line per store → phase7/sql-nosql-cap; #9 component explainers → caching-and-cdn, load-balancing, scalability, message-queues (narration tip kept); #12 deep-dive re-teaching → case-studies, consistent-hashing, database-storage-internals, rate-limiting (Snowflake/UUIDv7 and the MySQL binlog fact kept: no owner has them); #15 cache strategies and three pillars → caching-and-search-stores, observability-basics. **Owner additions** (moved from case-studies #15): "microservices without a reason" and "availability/consistency treated as binary" mistakes. |
| phase21/back-of-the-envelope-estimation (owner) | 3,826 → 3,870 | **Owner additions** (moved from case-studies #18): DAU ≠ concurrent users (assume 10–25% online at peak); Kafka broker ~hundreds of MB/s. |

Not done (left for later passes or out of scope): walkthrough-adjacent prose shortening (optional this pass); every TANGENT/DUP-IN item.

## Facts for other owners

These facts were in passages I condensed, but the owner outside batch-d does not have them. Each one is kept as a single sentence in my chapter:

- **phase7/caching-and-search-stores**: (1) the **write-around** pattern (writes go only to the database and the cache fills on the next read), kept in scalability #7; (2) the MySQL 8.0 query-cache removal (global invalidation lock) and "PostgreSQL never had one", kept in scalability #7; (3) TTL tiers by data type (1–10 s live counters … 1–24 h profiles … forever for content-addressed assets), kept in caching-and-cdn #6; (4) a refresh-ahead background worker for always-hot keys, kept in caching-and-cdn #16; (5) Zipf-based cache capacity planning, kept in caching-and-cdn #19.
- **phase8/message-queues-and-streaming** (batch-d, not edited this pass; candidate to absorb): Redis-backed job queue durability (AOF / `appendfsync everysec` / BullMQ `noeviction`), Postgres queues (`FOR UPDATE SKIP LOCKED`, transactional enqueue), and state-guarded naturally idempotent updates. These are kept in scalability #12 and scheduler #16.
- **phase17/http-caching-cookies-cors**: `CDN-Cache-Control` / `Surrogate-Control` as alternatives to `s-maxage`, kept in caching-and-cdn #14.
- **phase6/http-dns**: HTTP/2 per-stream flow control, kept in api-design-styles #10.
- **phase14/replication-and-partitioning**: Cassandra `NetworkTopologyStrategy` rack-aware replica placement, kept in consistent-hashing #10.
- **phase7/database-storage-internals**: MySQL replicates its logical binlog rather than the InnoDB redo log, kept in system-design-interview-framework #12.
- **phase19/deployment-strategies**: ML shadow mode (dark launch) and A/B testing for causal impact, kept in ml-systems-in-production #13 (ML-specific, probably fine where it is).

## Owner facts applied

Facts left by pass-2 batches (a, c, d, e, f) added to their owner chapters, EN and vi edited together. The vi sourceHash and EN readTime were refreshed, and each file passed both validators with 0 errors and 0 warnings.

- **phase7/caching-and-search-stores**: added TTL tiers by data type (#5); Zipf-based `maxmemory` sizing, the `maxmemory-samples` name, the Morris counter and W-TinyLFU (#6); write-around, and the MySQL 8.0 query-cache removal / PostgreSQL never having one (#10); a refresh-ahead worker (#12).
- **phase7/database-storage-internals**: added InnoDB midpoint insertion (3/8) and PostgreSQL ring buffers (#4); MySQL replicas replaying the logical binlog rather than the redo log (#11); the InnoDB secondary-index second lookup (#19).
- **phase8/architecture-patterns** #6: added team autonomy incl. on-call; sagas/2PC, with joins replaced by replication/denormalisation; contract tests (Pact).
- **phase8/message-queues-and-streaming** #3: added Redis job-queue durability (AOF, `appendfsync everysec`, `noeviction`) and Postgres queues (transactional enqueue, `FOR UPDATE SKIP LOCKED`).
- **phase8/consistent-hashing** #12: added Riak and memcached client libraries (ketama).
- **phase8/caching-and-cdn** #10: added TLS termination, HTTP/2 & HTTP/3 to clients in front of an HTTP/1.1 origin, and Brotli/gzip at the edge.
- **phase8/api-design-styles** #3: added the verb-in-URL anti-pattern, filtering/pagination in query params, and why GET must not change state (prefetchers and crawlers).
- **phase14/replication-and-partitioning** #19: added `NetworkTopologyStrategy` rack- and DC-aware placement.
- **Skipped (owner already had it):** resilience4j (microservice-patterns #3, #17) and `/api/v2` URL versioning (api-design-styles #13 already has `/v1/users`, `/v2/users`).
