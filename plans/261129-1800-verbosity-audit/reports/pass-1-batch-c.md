# Pass 1 — batch-c (phase5, phase7, phase14, phase15)

Words are prose words (section content, explanation and items, with code excluded), counted before → after. EN and vi were edited in lockstep. The overlay `sourceHash` and the EN `readTime` were updated for every file. `validate-content` and `validate-translations vi` report 0 errors and 0 warnings for all four phases.

| Chapter | Words | What was cut |
|---|---|---|
| phase5/processes-threads | 5078 → 4640 | intro roadmap; analogy cut to ~130w; fork-exec history reframed as facts only (posix_spawn/CreateProcess kept); "Brief history" callout deleted |
| phase5/virtual-memory | 4434 → 4099 | intro roadmap; analogy ~110w; history callout deleted; fork/Meltdown bullets removed from mistakes callout (taught in #18/#15) |
| phase5/concurrency-deadlocks | 4857 → 4549 | intro roadmap; analogy cut (accountant race dropped, it repeats #3); history callout cut to one Dining Philosophers sentence |
| phase5/system-calls-and-interrupts | 5594 → 5321 | intro roadmap (2 paragraphs); analogy ~130w; takeaway that restated #7 (clone/openat/futex/strace) |
| phase5/cpu-scheduling | 5642 → 5325 | intro roadmap (2 paragraphs); analogy ~140w; "confusing the metrics" mistake (in #4 and takeaways); priority-inversion takeaway (the cheat-sheet states it right above) |
| phase5/file-systems | 5782 → 5356 | intro roadmap; analogy ~130w; takeaways rewritten from 10 long items to 8 short ones (all facts checked as present in the body) |
| phase7/sql-queries-and-joins | 5132 → 4822 | intro bullet roadmap; analogy ~120w; "Three NULL traps" callout deleted (all 3 are in #5/#20); fan-out takeaway |
| phase7/acid-indexes | 4321 → 4142 | intro roadmap; analogy ~120w; trap (6) on RR≠serializable (in takeaways/#5) |
| phase7/normalization-and-data-modeling | 5310 → 5090 | intro bullet roadmap; analogy ~120w; anomalies takeaway |
| phase7/sql-nosql-cap | 3982 → 3685 | intro CAP pre-teach cut to 1 sentence + roadmap removed + NoSQL hashtag trivia; analogy ~130w; PACELC date trivia; "P is mandatory" and "C≠C" traps (in #8); polyglot takeaway |
| phase7/transaction-isolation-levels | 4389 → 4027 | intro ACID re-definition and MVCC preview cut; analogy ~140w; history callout deleted; traps (3) and (5) (in #9/#4/#18); not-portable takeaway |
| phase7/database-storage-internals | 4571 → 4318 | intro roadmap; analogy ~130w; history callout deleted |
| phase7/oltp-vs-olap | 4085 → 3703 | intro roadmap; analogy ~110w; history callout deleted; OLTP-analytics warning removed from traps (kept warehouse cost tips); read-replica takeaway |
| phase7/caching-and-search-stores | 5665 → 5388 | intro roadmap and Redis founding trivia; analogy ~130w; licensing callout cut to 2 sentences; licensing takeaway |
| phase14/distributed-systems-fundamentals | 4279 → 4036 | intro roadmap; analogy ~120w; idempotency/replication-lag/jitter traps (in #8/#15/#17) |
| phase14/consistency-models | 4302 → 4051 | intro roadmap; analogy ~130w; PACELC callout cut to the per-system classification (#12 teaches it); trap (1) (in #16) |
| phase14/consensus-raft-paxos | 4524 → 4074 | intro VR/Lamport-quip trivia; analogy cut to the Raft mapping (Paxos half dropped; #12 covers it); history callout deleted; randomized-timeout and 4-node traps (in #5/q7/takeaways) |
| phase14/replication-and-partitioning | 4727 → 4272 | intro roadmap and definitions that #2/#3/#10 repeat (shortened to 1 sentence each); analogy ~130w; history callout deleted; time-series shard-key trap (q4/#11) |
| phase14/logical-clocks-and-ordering | 3966 → 3590 | intro roadmap and citation count; analogy ~120w; history callout deleted |
| phase14/crdts-eventual-consistency | 3265 → 2929 | intro roadmap; analogy ~130w; history callout deleted; traps callout cut to SEC and the three laws |
| phase15/concurrency-vs-parallelism | 4285 → 3925 | intro roadmap; analogy ~130w; history callout deleted; Node.js and race-tools bullets (in #15) |
| phase15/async-and-event-loop | 3407 → 3004 | intro roadmap; analogy ~120w; history callout deleted; "interview insight" paragraph |
| phase15/actor-and-message-passing | 4102 → 3614 | intro roadmap, WhatsApp headcounts and Akka licence history (kept the 2M-connections fact for q9, plus nine nines); analogy ~120w; "actor ≠ OS thread" misconception (in #4/#13 and takeaways); history callout deleted |
| phase15/lock-free-and-atomics | 4542 → 4210 | intro roadmap; analogy ~120w; history callout cut to the consensus-number fact; CAS-vs-mutex, SharedArrayBuffer and interview-insight traps (in #17/#15/takeaways) |

**Total: 110,241 → 102,170 (−8,071 words, −7.3%).**
