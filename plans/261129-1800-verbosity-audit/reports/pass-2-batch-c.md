# Pass 2 — batch-c (phase5, phase7, phase14, phase15)

Words are prose words (section content, explanation and items, with code excluded), counted from HEAD (after pass 1) to now. EN and vi were edited in lockstep. The vi `sourceHash` and EN `readTime` were refreshed for every touched file. Each file was validated on its own with `validate-content` and `validate-translations vi`: "1 topics checked" / "1/178", 0 errors, 0 warnings.

Resume note: the killed run had already finished `phase5/processes-threads` and `phase5/concurrency-deadlocks`. I checked both. The vi files matched the EN, the hashes were current, and the facts that were cut exist in the owner chapters. I kept that work unchanged.

Owners follow the brief's table, which overrides the audit where they disagree. CAP's owner is `phase14/consistency-models`, not sql-nosql-cap. `phase7/caching-and-search-stores` owns caching, so it was not cut. Node's event-loop phases belong to `phase22/nodejs-runtime-internals`. The GIL now belongs to `phase15/concurrency-vs-parallelism`, since processes-threads #11 already links there.

| Chapter | Words | What was condensed → owner link |
|---|---|---|
| phase5/processes-threads | 4640 → 3613 | (earlier run) #11 concurrency vs parallelism → phase15/concurrency-vs-parallelism; #12 scheduling algorithms → phase5/cpu-scheduling; #17 mutex/semaphore/deadlock toolkit → phase5/concurrency-deadlocks; #19 event loop → phase15/async-and-event-loop; #22 goroutine/async paragraphs merged, with a link to cvp |
| phase5/concurrency-deadlocks | 4549 → 4433 | (earlier run) #22 CAS/lock-free → phase15/lock-free-and-atomics; RWLock paragraph **added** to #5, because the processes-threads recap relies on it |
| phase5/system-calls-and-interrupts | 5321 → 5312 | #7 the `fork` is really `clone` bullet now gives the gist and links to processes-threads. #20 not cut: its Python asyncio / Go netpoller paragraph and its libuv syscall details (eventfd, io_uring off by default, `dns.promises`) exist nowhere else |
| phase7/acid-indexes | 4142 → 3438 | #5 isolation → transaction-isolation-levels (it keeps the anomaly definitions the quiz needs); #7 durability → database-storage-internals; #10 MVCC → transaction-isolation-levels; #12 B-tree node anatomy trimmed (InnoDB clustering, half-full invariant and height numbers kept) → database-storage-internals; #17 join-algorithm line → sql-queries-and-joins |
| phase7/database-storage-internals | 4318 → 4381 | owner: **added** to #11 the fsync/fdatasync/O_DSYNC, group commit, volatile write cache, `fsync = off` and `synchronous_commit = off` facts from acid-indexes. #16 MVCC visibility rules → transaction-isolation-levels (storage angle and XID wraparound kept) |
| phase7/transaction-isolation-levels | 4027 → 4103 | owner: **added** to #9 where old versions live (InnoDB/Oracle undo log) and SQL Server's MVCC only under SI/RCSI |
| phase7/oltp-vs-olap | 3703 → 3680 | #5 update-anomaly paragraph → normalization-and-data-modeling |
| phase7/sql-nosql-cap | 3685 → 2961 | #3 ACID bullets → acid-indexes; #8 CAP → consistency-models; #10 eventual consistency → replication-and-partitioning + crdts; #12 sharding and #14 replication → replication-and-partitioning. These were tightened into map-style sections; quiz support and the chapter's own facts (2PC, directory partitioning, remote_apply, LWT) were kept |
| phase7/sql-queries-and-joins | unchanged | #18 skipped: the cross-ORM N+1 fixes (Django/Hibernate/SQLAlchemy/Prisma, DataLoader, nplusone) and the Postgres injection details (`format('%I')`, quote_ident, LIKE escaping, tagged-template libraries) exist in no owner. The owners are Rails- and OWASP-specific |
| phase14/distributed-systems-fundamentals | 4036 → 3566 | survey map: #10 CAP and #12 PACELC → consistency-models (system models and FLP kept); #13 consistency spectrum → consistency-models; #15 replication → replication-and-partitioning; #17 circuit breaker and saga → phase8/microservice-patterns |
| phase14/consistency-models | 4051 → 3794 | #6 vector-clock mechanics → logical-clocks-and-ordering; #9 conflict-resolution list → crdts; #14 CRDT catalogue → crdts (merge laws and G-Counter kept for quiz q2/q8). As owner: **added** to #12 "cannot reach quorum = unavailable", "CAP C ≠ ACID C", MongoDB/Riak examples; **added** to #8 consistent prefix reads |
| phase14/replication-and-partitioning | 4272 → 3913 | #5 session guarantees → consistency-models (pg_wal_lsn_diff/GTID kept); #7 LWW/OT/CRDT list → crdts; #13 consistent hashing → phase8/consistent-hashing (quiz numbers 75%/91% and vnodes kept) |
| phase14/logical-clocks-and-ordering | 3590 → 3520 | #16 causal consistency definition and "sweet spot" → consistency-models; causal delivery mechanism kept |
| phase14/crdts-eventual-consistency | 2929 → 2988 | owner: **added** to #7 the LWW use cases (preferences, location), DynamoDB global tables LWW, the Dynamo cart's union merge resurrecting deleted items, and Riak siblings / CouchDB revisions |
| phase15/concurrency-vs-parallelism | 3925 → 3626 | survey map: #3 context-switch cost → processes-threads; #5 event loop/actor paragraphs → system-calls, actor-and-message-passing; #12 mutex/Coffman/CAS → concurrency-deadlocks, lock-free-and-atomics (the data race vs race condition section and STM were kept); #14 libuv phases → phase22/nodejs-runtime-internals + async-and-event-loop. Now owns the GIL (#15 kept) |
| phase15/async-and-event-loop | 3004 → 2874 | #15 phase list → phase22/nodejs-runtime-internals (it keeps the nextTick/Promise order, the ESM exception and setImmediate vs setTimeout for quiz q7/q9). #4 kept: it is the host-boundary angle and quiz q5 relies on it |
| phase15/actor-and-message-passing | 3614 → 3594 | #16 saga and circuit breaker → phase8/microservice-patterns (the actor angle was kept) |

**Total over touched chapters: 63,806 → 59,796 (−4,010 words, −6.3%).** Owners grew by about 300 words of facts that were moved in.

Not done (optional in this pass): shortening prose that re-narrates a walkthrough (transaction-isolation-levels #12 write skew, consensus-raft-paxos #5/#7, database-storage-internals #11 recovery steps).

## Facts for other owners

These facts were kept in batch-c chapters because the owner lacks them:

- **phase8/microservice-patterns**: resilience4j (Java) as a current circuit-breaker library. It is kept in distributed-systems-fundamentals #17.
- **phase8/consistent-hashing**: Riak and memcached client libraries as consistent-hashing users. They are kept in replication-and-partitioning #13.
- **phase22/nodejs-runtime-internals**: the libuv pool wakes the loop via `eventfd`/pipe; `UV_USE_IO_URING=1` (io_uring is off by default since early 2024); `dns.promises.resolve*()` avoids the pool. All three are kept in system-calls-and-interrupts #20. phase22 should also confirm it has the ESM top-level "Promise before nextTick" exception, which is kept in async-and-event-loop #15.
- **phase23/activerecord-querying-and-n-plus-one** and **phase16/owasp-top-ten**: cross-ecosystem N+1 fixes and the Postgres injection details are kept in sql-queries-and-joins #18.
