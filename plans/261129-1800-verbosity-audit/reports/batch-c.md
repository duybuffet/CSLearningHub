# Verbosity audit — batch-c (phase5, phase7, phase14, phase15)

24 chapters. I read the prose of every one in full and skipped code blocks. Word totals are prose plus captions plus takeaways. They include the walkthrough JSON, which adds about 150–200 words of keys per walkthrough, so the real prose is a little shorter than the total shown. R is an estimate from section word counts.

## phase5

### phase5/processes-threads.json — HEAVY  (total ~5870 words, est. removable ~1500)
- #11 "Concurrency vs Parallelism: A Critical Distinction" — DUP-X — 330w that re-teach the whole distinction, including the GIL. Cut to a 2-line recap. Owner: phase15/concurrency-vs-parallelism.
- #12 "CPU Scheduling Algorithms" (+#13 MLFQ diagram) — DUP-X — 466w on FCFS/SJF/RR/MLFQ/CFS/EEVDF. The section itself says "the CPU Scheduling topic covers these in depth". Keep 2 sentences. Owner: phase5/cpu-scheduling.
- #17 "Race Conditions, Mutexes, and Deadlocks" — DUP-X — 370w on mutex, semaphore, RWLock, condvar, Coffman and livelock. Owner: phase5/concurrency-deadlocks.
- #19 "The Event Loop" + #20 code explanation — DUP-X — 400w on call stack, queues and microtasks. Owner: phase15/async-and-event-loop.
- #22 "Thread Pools, Worker Pools, and Goroutines" — DUP-X — the goroutine M:N and async state-machine paragraphs repeat phase15/concurrency-vs-parallelism #5. Keep only the pool paragraphs (~150 removable).
- #16 fork-exec history callout — DUP-IN/TANGENT — repeats fork/exec from #3. Keep the posix_spawn sentence and cut ~100.
- #23 "Brief history" callout — TANGENT — 115w of dates. Cut.

### phase5/virtual-memory.json — TRIM  (total ~5570 words, est. removable ~450)
- #5 "The Page Table" — DUP-IN — the COW paragraph is re-explained in full in #18. Cut it from #5 (~70).
- #6 "The TLB" — DUP-IN — the page-fault bullet repeats #11's major-fault costs (~60).
- #9 "Multi-Level Page Tables" — TANGENT — the 5-level paging/LA57 paragraph (~80).
- #20 historical callout (Atlas, B5000, Multics) — TANGENT — cut (~120).
- #21 mistakes callout — DUP-IN — the Meltdown and fork bullets restate #15 and #18 (~60).

### phase5/concurrency-deadlocks.json — TRIM  (total ~5590 words, est. removable ~800)
- #2 analogy — PADDING — four analogies in a row (bridge, traffic light, car park, accountants). The accountant race repeats #3. Halve it (~120).
- #11 "Four Coffman Conditions" — PADDING — each condition gets a paragraph, and #12 diagram, #16 walkthrough and #25 restate them (~120).
- #18 "Timeout and Retry" — TANGENT — the CSMA/CD Ethernet paragraph (~60).
- #19 "Banker's Algorithm" — TANGENT — 282w on an algorithm the section itself calls "rarely used in practice". Cut to 2 sentences (~220).
- #22 "Atomic Operations and Lock-Free" — DUP-X — 276w on CAS, retry loops and ABA. Cut to a recap plus link (~180). Owner: phase15/lock-free-and-atomics.
- #23 history callout — TANGENT — cut (~100).

### phase5/system-calls-and-interrupts.json — TRIM  (total ~6460 words, est. removable ~1200)
- #3 "Anatomy of a System Call" — TANGENT — register-level detail (IA32_LSTAR, swapgs, pt_regs) and the macOS ABI/Go paragraph (~120).
- #9 "Interrupts, Exceptions, and Traps" — TANGENT — IDT/APIC/MSI-X/IPI/NMI internals go beyond backend needs. Keep the fault/trap/abort taxonomy (~150).
- #11 "Top Halves and Bottom Halves" — TANGENT — 365w of kernel driver internals (softirq, threaded IRQ, BH workqueues). Keep NAPI in 2 sentences (~250).
- #12 "DMA, and Polling vs Interrupts" — TANGENT — IOMMU, DPDK/SPDK and kernel bypass. The #14 walkthrough already shows DMA (~200).
- #18 "io_uring" — PADDING — the full opcode list and user list (~100).
- #7 "System Calls You Actually Use" — DUP-X — the fork=clone bullet repeats processes-threads #6 (~60).
- #20 "How Node.js and libuv Use All of This" — DUP-X (partial) — the threadpool consequences overlap phase22/nodejs-runtime-internals #10. Trim the Python/Go paragraph (~100).
- #22 "Common Mistakes" + #24 takeaways — DUP-IN — EPOLLET, *Sync, threadpool and strace are each said twice more (~200).

### phase5/cpu-scheduling.json — TRIM  (total ~5800 words, est. removable ~870)
- #11 "EEVDF" — TANGENT — the sched_ext/PREEMPT_RT/distro-versions paragraph (~120).
- #14 "Real-Time Scheduling" — TANGENT — 326w on SCHED_DEADLINE/CBS/RT throttling, which a backend engineer will not use. Keep ~100 (~220 removable).
- #15 "Multicore Scheduling" — TANGENT — the heterogeneous-cores and NUMA detail. Keep the container-quota part, which is the valuable bit (~100).
- #16 "Mars Pathfinder" — PADDING — the story is also told in #1, #17, #22 and #23, and in concurrency-deadlocks #21. Shorten the narrative (~120).
- #7 / #8 — TANGENT — the Windows/macOS QoS and Corbató/Solaris/BSD lineage asides (~100).
- #21 "Common Mistakes" + #22 cheat-sheet — DUP-IN — both restate #19 and #23 almost line for line (~190).

### phase5/file-systems.json — TRIM  (total ~5940 words, est. removable ~1000)
- #9 "Allocating Blocks" — TANGENT — 543w covering indirect-pointer arithmetic, FAT, and XFS/ZFS free-space maps. Keep extents plus "keep disks <85% full" (~350).
- #16 "Copy-on-Write and Log-Structured" — TANGENT — the ZFS/Btrfs/ReFS product survey and Sprite LFS history (~150).
- #19 "SSDs" — TANGENT — zoned devices, partition alignment, TBW/DWPD (~150).
- #18 "VFS, Mounting, Permissions" — PADDING — the ACL/LSM and special-bits detail (~100).
- #22 key_takeaways — DUP-IN — 458w that re-explain every section (~150).
- #2 inodes — TANGENT — ext4-specific sizes and htree trivia (~50).

## phase7

### phase7/sql-queries-and-joins.json — TRIM  (total ~5260 words, est. removable ~480)
- #18 "N+1 Queries and SQL Injection" — DUP-X — 437w. The N+1 fixes list ORMs from five ecosystems, and the injection rules repeat the security chapters. Keep the SQL-level core (~200). N+1 owner: phase23/activerecord-querying-and-n-plus-one. Injection owner: phase16 secure-coding/OWASP.
- #21 callout "Three NULL traps" + #20 "Common Mistakes" — DUP-IN — the callout repeats #5, #6 and #20 verbatim (~130).
- #15 "UPSERT" — TANGENT — the MERGE/MySQL/SQLite equivalents (~50).
- #22 key_takeaways — DUP-IN — long; re-explains (~80).

### phase7/acid-indexes.json — HEAVY  (total ~4450 words, est. removable ~960)
- #5 "Isolation — Anomalies" — DUP-X — 434w covering all levels, InnoDB vs PG and SSI. It says itself that "the Transaction Isolation Levels chapter goes deeper". Keep ~150 (~280 removable). Owner: phase7/transaction-isolation-levels.
- #10 "MVCC" — DUP-X — xmin/xmax/VACUUM/InnoDB undo. Owner: phase7/transaction-isolation-levels #9 (~180).
- #7 "Durability — WAL" — DUP-X — recovery, ARIES, group commit and fsync. Owner: phase7/database-storage-internals #11 (~200).
- #12 "B-Trees" — DUP-X/TANGENT — the Bayer/Boeing naming trivia and the node anatomy repeat storage-internals #6 and #20 (~150).
- #17 "Reading EXPLAIN ANALYZE" — DUP-X — the join-strategy paragraph and node glossary. Owner: phase7/sql-queries-and-joins #16 (~150).

### phase7/normalization-and-data-modeling.json — TRIM  (total ~5420 words, est. removable ~440)
- #6 "Functional Dependencies" — TANGENT — the Armstrong's axioms block (~100).
- #9 "3NF and BCNF" — TANGENT — the dependency-preservation proof talk and 4NF/5NF. Halve the BCNF part (~200).
- #3 "ER Modeling" — PADDING — the crow's-foot/"this app draws class diagrams" aside (~60).
- #22 key_takeaways — DUP-IN — long (~80).

### phase7/sql-nosql-cap.json — HEAVY  (total ~4140 words, est. removable ~1000)
- #0 intro — PADDING/DUP-IN — 382w, including NoSQL history and a full CAP statement that #8 repeats (~150).
- #3 "Relational Databases" + #4 diagram — DUP-X — the ACID bullet list re-teaches phase7/acid-indexes (~120).
- #10 "Eventual Consistency" — DUP-X — quorum, sloppy quorum, LWW/vector clocks/CRDTs (~200). Owners: phase14/replication-and-partitioning #8 and phase14/crdts.
- #12 "Sharding" — DUP-X — hash/range/directory partitioning and shard-key rules (~200). Owner: phase14/replication-and-partitioning #10–#13.
- #14 "Replication" — DUP-X — primary-replica, lag, RYW, multi-primary, leaderless (~250). Owner: phase14/replication-and-partitioning.
- #18 traps callout — DUP-IN — "P is mandatory" and "C≠C" are already in #8 and #19 (~80).
- Note: keep #8 CAP here as the canonical CAP section (see the summary).

### phase7/transaction-isolation-levels.json — TRIM, borderline HEAVY  (total ~5230 words, est. removable ~1000)
- #0 intro — PADDING — re-defines ACID and previews MVCC (~120).
- #3 "The Three Anomalies" — PADDING — long examples. One line each would do (~100).
- #7 "The Four Levels in Detail" — DUP-IN — the MySQL/Oracle remarks repeat #18, and the "when to use" lines repeat #17 (~150).
- #12 "Write-Skew" — DUP-IN — the doctor example is narrated step by step and then repeated almost verbatim by the #13 walkthrough, #15 diagram and #11 code. Keep the definition plus the fixes paragraph (~200).
- #14 "SSI: How PostgreSQL Detects Cycles" — TANGENT — ww/wr taxonomy, Cahill–Fekete and SIREAD granularity promotion. Keep "retry 40001, READ ONLY DEFERRABLE" (~200).
- #17 "Practical Guidance" — DUP-IN — the idle-in-transaction paragraph repeats #9 (~80).
- #20 historical callout — TANGENT — cut (~100).
- #21 mistakes callout — DUP-IN — restates #4, #7 and #9 (~80).

### phase7/database-storage-internals.json — TRIM  (total ~5400 words, est. removable ~880)
- #11 "Write-Ahead Logging" — DUP-IN — the recovery steps, LSN skip and standby/PITR are replayed step for step by the #12 walkthrough and #14 diagram (~180).
- #16 "MVCC" — DUP-X — the xmin/xmax visibility rules (keep the XID wraparound paragraph). Owner: phase7/transaction-isolation-levels #9 (~180).
- #19 "Comparing B+ Trees and LSM Trees" — DUP-IN — restates #8 and #10 amplification and Bloom filters (~120).
- #10 "Compaction Strategies" — TANGENT — the TWCS/FIFO/UCS paragraph (~80).
- #3 "Pages" — TANGENT — the page-header field list (special-space pointer, pd_lower/pd_upper) (~80).
- #20 history callout — TANGENT — it also duplicates acid-indexes #12's B-tree history (~100).
- #0 intro + #22 takeaways — PADDING (~140).

### phase7/oltp-vs-olap.json — HEAVY  (total ~4220 words, est. removable ~1110)
- #14 "The Modern Warehouse Ecosystem" — TANGENT — 510w vendor catalogue covering Snowflake editions, BigQuery billing, Redshift Serverless, DuckDB and ClickHouse. Keep a 4-line table (~390).
- #12 "Partitioning, Clustering, MVs" — TANGENT — Snowflake micro-partition sizes and result-cache lifetimes (~150).
- #15 "HTAP / Lakehouse" — TANGENT — the lakehouse paragraph. Keep the read-replica warning, which is the useful part (~100).
- #5 "OLTP Schema Design: 3NF" — DUP-X — re-explains normalization and anomalies. Owner: phase7/normalization-and-data-modeling (~120).
- #0 intro — PADDING — 365w that preview every section plus a tool list (~120).
- #16 history callout — TANGENT (~120). #9/#18 — tool name lists (~110).

### phase7/caching-and-search-stores.json — HEAVY  (total ~6400 words, est. removable ~1670)
- #10 "Cache-Aside, Write-Through, Write-Behind" + #5 TTL + #22 "Cache Invalidation" — DUP-X — generic caching strategy, about 1,100w across the three. Keep the Redis-specific parts (~300). Owner: phase8/caching-and-cdn (#4, #6, #8).
- #12 "Cache Stampede" — DUP-X — 488w, which the #13 walkthrough repeats (stampede plus mutex). Owner: phase8/caching-and-cdn #16 (~250).
- #5/#10/#22/#24 — DUP-IN — "TTL as safety net + delete on write" is said four times (~150).
- #6 "Eviction Policies" — PADDING — one paragraph per policy, eight in all. A 4-row table would do (~150).
- #14 "Inverted Index" — TANGENT — the FST/skip-data internals and vector-search paragraph (~150).
- #21 licensing callout + #24 licensing takeaway — TANGENT — Redis/Valkey/OpenSearch licence history (~170).
- #0 intro — PADDING — 411w (~150). #20 Redis vs Memcached (~80). #3 encoding internals, listpack/quicklist (~80).

## phase14

### phase14/distributed-systems-fundamentals.json — HEAVY  (total ~4440 words, est. removable ~1200)
- #10 "The CAP Theorem" + #11 diagram — DUP-X — a full re-teach. Owner: phase7/sql-nosql-cap #8 (~230).
- #12 "PACELC, System Models, FLP" — DUP-X — PACELC is the 4th copy in this batch. Keep system models; FLP belongs to consensus-raft-paxos #0 (~100).
- #13 "Consistency Models: A Spectrum" — DUP-X — linearizable/sequential/causal/RYW/eventual. Owner: phase14/consistency-models (~260).
- #15 "Replication" + #16 code — DUP-X — single/multi/leaderless and quorums. Owner: phase14/replication-and-partitioning (~280).
- #17 "Retries, Circuit Breakers, Backpressure" — DUP-X — circuit breaker and saga. Owner: phase8/microservice-patterns (~150).
- #19 DNS callout + #20 traps — DUP-IN — the idempotency-key, replication-lag and jitter bullets repeat #8, #15 and #17 (~180).

### phase14/consistency-models.json — HEAVY  (total ~4530 words, est. removable ~1150)
- #12 "The CAP Theorem" + #13 diagram + #19 PACELC callout — DUP-X/DUP-IN — CAP re-taught (owner: phase7/sql-nosql-cap #8), and PACELC appears in both #12 and #19 (~330).
- #14 "CRDTs" + #15 code — DUP-X — G-Counter, LWW, OR-Set, OT. Owner: phase14/crdts-eventual-consistency (~280).
- #9 "Eventual Consistency" — DUP-X — the conflict-resolution list, LWW/siblings/CRDTs/OT (~120).
- #6 "Causal Consistency" — DUP-X — the vector-clock mechanics paragraph. Owner: phase14/logical-clocks-and-ordering #8 (~100).
- #4 "Sequential Consistency" — TANGENT — CPU memory models (TSO, SC-DRF). Owner: phase15/lock-free-and-atomics #11 (~100).
- #0 intro — PADDING — 342w (~120). #20/#21 — DUP-IN (~100).

### phase14/consensus-raft-paxos.json — HEAVY  (total ~5380 words, est. removable ~1200)
- #0 intro — PADDING/TANGENT — 428w, including the Lamport quip, VR history and a Raft user list (~150).
- #2 analogy — PADDING — the Paxos half of the analogy (~100).
- #5 "Leader Election" + #7 "Log Replication" — DUP-IN — the #9 walkthrough now replays both almost step for step (~240).
- #11 "Safety (Election Restriction)" — TANGENT — the Raft paper's Figure-8 scenario goes beyond interview depth for a Node/Rails backend role (~150).
- #12 "Paxos: The Two-Phase Protocol" — TANGENT — full Phase 1/2 mechanics. 2 paragraphs plus "Multi-Paxos ≈ Raft" would do (~150).
- #16 "Edge Cases" — DUP-IN — the stale-read and ReadIndex point appears three times (#16 twice, plus #17) (~140).
- #18 history callout — TANGENT (~150). #19 traps / #20 takeaways — DUP-IN (~120).

### phase14/replication-and-partitioning.json — TRIM  (total ~5430 words, est. removable ~980)
- #13 "Consistent Hashing" + #14 code — DUP-X — ring, vnodes, Redis slots. Owner: phase8/consistent-hashing (~280).
- #5 "Replication Lag and Consistency Models" — DUP-X — RYW, monotonic reads, consistent prefix. Owner: phase14/consistency-models #8 (~200).
- #7 "Multi-Leader" — DUP-X — the LWW/OT/CRDT list again (~100).
- #0 intro — PADDING — 389w that define replication and partitioning, which #2, #3 and #10 then define again (~150).
- #20 history callout — TANGENT — it also restates CAP (~130).
- #8 "Leaderless" — TANGENT — the Cassandra ANY/LOCAL_QUORUM/EACH_QUORUM detail (~80).

### phase14/logical-clocks-and-ordering.json — HEAVY  (total ~4170 words, est. removable ~1000)
- #0 intro — PADDING — 440w, including quartz drift numbers, the citation count and a chapter preview (~180).
- #3 "Happens-Before" — PADDING — the "profound shift" and "why it matters" paragraphs (~100).
- #13 "Vector Clock Size" — TANGENT — DVV, plausible clocks, interval tree clocks (~150).
- #14 "Hybrid Logical Clocks" — TANGENT — the full receive-rule case list. The idea plus CockroachDB AS OF is enough (~120).
- #16 "Causal Consistency" — DUP-X — owner: phase14/consistency-models #6 (~200).
- #17 history callout — TANGENT (~116). #18 — TANGENT — the CockroachDB epsilon/80% shutdown detail (~80).

### phase14/crdts-eventual-consistency.json — TRIM  (total ~3420 words, est. removable ~500)
- #12 "CRDTs in Collaborative Text Editing" — TANGENT — LOGOOT/LSEQ/RGA/YATA internals (~180).
- #14 "Production CRDTs" — PADDING — library and company list (~80).
- #0 intro — PADDING (~100).
- #7 — DUP-X — the LWW/MV-Register paragraphs repeat consistency-models #9 (~60).
- #16 history callout — TANGENT (~85).

## phase15

### phase15/concurrency-vs-parallelism.json — HEAVY  (total ~4400 words, est. removable ~1450)
- #14 "The Event Loop in Depth: How Node.js Handles Concurrency" — DUP-X — 392w of libuv phases and the nextTick rule. Owner: phase15/async-and-event-loop #15 (~320).
- #12 "Shared State and Synchronisation" — DUP-X/TANGENT — mutex, Coffman, CAS and lock-free (owners: phase5/concurrency-deadlocks, phase15/lock-free-and-atomics). STM is a tangent. Keep the data-race vs race-condition paragraph (~350).
- #5 "Concurrency Mechanisms" — DUP-X — the event loop/epoll (owner: phase5/system-calls #16) and actors (owner: phase15/actor-and-message-passing) (~250).
- #3 "The Hardware Reality" — DUP-X — the context-switch mechanics/cost. Owners: phase5/processes-threads #8, cpu-scheduling (~200).
- #9 "I/O-Bound vs CPU-Bound" — PADDING — two long example lists (~120).
- #15 misconceptions — DUP-X — the GIL explanation is the 3rd copy, after processes-threads #11 (~100).
- #16 history callout — TANGENT (~110).

### phase15/async-and-event-loop.json — TRIM  (total ~4210 words, est. removable ~730)
- #6 "Microtasks vs Macrotasks" + #15 "Node.js libuv Event Loop Phases" — DUP-X — the same material is in phase17/javascript-event-loop (#6, #15) and phase22/nodejs-runtime-internals #7. Pick one owner; whichever chapter is not it cuts ~300.
- #4 "The Web APIs Sandbox" — DUP-X — the libuv threadpool. Owner: phase5/system-calls #20 (~80).
- #11 "Promises" — PADDING — the full API/combinator list. Owner of combinators: phase22/nodejs-concurrency-and-scaling #12 (~80).
- #3 "The Call Stack" — TANGENT — the stack-depth/TCO trivia (~60).
- #21 history callout — TANGENT (~128). #22 traps — DUP-IN — repeats #6 and #14 (~80).

### phase15/actor-and-message-passing.json — TRIM  (total ~4270 words, est. removable ~760)
- #0 intro — PADDING/TANGENT — WhatsApp headcounts, nine nines, Akka licensing (~150).
- #2 analogy — PADDING — re-explains races and deadlock in office terms (~100).
- #13 "Real-World Actor Systems" — TANGENT — 398w vendor history (Elixir, Phoenix, Orleans/Halo). Keep the Akka-doesn't-copy point (~200).
- #16 "Common Patterns" — DUP-X — the saga and circuit-breaker paragraphs. Owner: phase8/microservice-patterns (~100).
- #17 misconceptions — DUP-IN — the "actor ≠ OS thread" point repeats #4 and #13 (~80).
- #18 history callout — TANGENT (~130).

### phase15/lock-free-and-atomics.json — HEAVY  (total ~4850 words, est. removable ~1180)
- #3 "What Makes an Operation Atomic: Hardware View" — TANGENT — split-lock detection, LL/SC reservation loss, ARMv8.1 LSE (~200).
- #13 "Building a Lock-Free Stack" — DUP-IN — re-narrates #7's ABA scenario (~150).
- #7 "The ABA Problem" — TANGENT — the mitigation catalogue (hazard pointers, EBR, LL/SC). Keep version stamps plus GC (~150).
- #11 "Memory Ordering" — TANGENT — Peterson's lock, fence taxonomy. Keep acquire/release plus "JS Atomics are seq_cst" (~150).
- #15 "Real-World Applications" + #19 + #20 — DUP-IN — the SharedArrayBuffer COOP/COEP/Atomics.wait detail appears three times. Disruptor is a tangent (~170).
- #0 intro (POSIX robust mutexes), #5 (DCAS), #9 (obstruction-free) — TANGENT (~170).
- #18 history callout — TANGENT (~113). #19 traps — DUP-IN (~80).

## Batch summary
1. Worst three: **phase15/concurrency-vs-parallelism** (~33%), **phase14/distributed-systems-fundamentals** (~27%), **phase5/processes-threads** (~26%). caching-and-search-stores and oltp-vs-olap come close behind at ~26%.
2. The main pattern is "survey" chapters (processes-threads, concurrency-vs-parallelism, distributed-systems-fundamentals, acid-indexes, sql-nosql-cap) that fully re-teach topics owned by their sibling chapters in the same phase, instead of recapping in 2–3 lines with a pointer.
3. Concepts taught in full more than once: CAP (3×), PACELC (4×), MVCC (3×), event loop/libuv phases (4× in this batch, plus phase17/phase22), mutex/Coffman/CAS (4×), CRDT/LWW conflict lists (5×), GIL (3×). Suggested owners: sql-nosql-cap for CAP, transaction-isolation-levels for MVCC, async-and-event-loop or phase17 for the event loop.
4. Nearly every chapter has a 100–150w "Historical context" callout (TANGENT, ~2,800w across the batch). Many also have "Common mistakes" callouts and 300–450w takeaways that re-explain sections rather than summarise them.
5. The new walkthroughs now duplicate the prose of the section they illustrate: write skew, WAL recovery, Raft election/replication, cache stampede, deadlock. Where a walkthrough exists, the step-by-step prose next to it can shrink to definitions plus fixes.
