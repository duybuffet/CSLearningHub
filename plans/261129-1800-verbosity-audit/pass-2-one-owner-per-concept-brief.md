# Pass 2: one owner per concept (EDIT brief)

**Reader's goal:** understand *every* software-engineering concept well enough to pass interviews
anywhere. Knowledge must never be lost — this pass removes *repetition*, not facts.

Pass 1 (scaffolding) is done and committed. This pass handles the audit's **DUP-X** findings
(`reports/batch-*.md`): the same concept taught in full (300–500 words) in several chapters.

## The rule

Each concept has one **owner chapter** that keeps the full explanation. Every other chapter that
re-teaches it replaces that passage with a **short recap + link**:

> 2–3 sentences with the core idea *as it matters for this chapter*, then e.g.
> `Full treatment: [TLS & HTTPS Internals](/phase/phase16/tls-and-https-internals).`

- Keep in the non-owner chapter whatever is *specific to this chapter's angle* (e.g. load-balancing
  keeps "where to terminate TLS"; it drops the handshake walkthrough).
- **Before cutting a passage, check the owner has every fact in it.** If the passage holds a fact the
  owner lacks: if the owner is in *your* batch, add the fact to the owner (EN + vi); if not, keep that
  fact in your chapter (one sentence) and list it in your report under "facts for other owners".
- Links: markdown `[Chapter title](/phase/<phaseId>/<slug>)` — the validator rejects links that are
  not real chapter routes. Get routes from `src/content/curriculum.json` (`/phase/${phase.id}/${topic.slug}`).
- Never edit a chapter outside your batch.

## Owners (use these; for concepts not listed, use the owner the audit names)

| Concept | Owner | Notes on boundaries |
|---|---|---|
| JS language async: promises, microtasks vs macrotasks, async/await | phase15/async-and-event-loop | |
| Browser event loop: rendering steps, rAF, long tasks in the page | phase17/javascript-event-loop | keep only browser-specific parts there; language-level async → phase15 |
| Node event loop phases, libuv, threadpool, nextTick | phase22/nodejs-runtime-internals | |
| TLS handshake, cipher suites, certificates | phase16/tls-and-https-internals | |
| Symmetric/asymmetric/hybrid encryption | phase16/cryptography-fundamentals | |
| Password hashing (bcrypt/argon2), digital signatures | phase16/hashing-and-digital-signatures | |
| Sessions, cookies flags, CSRF/SameSite, JWT basics | phase16/authentication-and-authorization | OAuth token lifecycles stay in oauth2 chapter |
| IDOR, injection, SSRF (incl. the Capital One story — tell it once) | phase16/owasp-top-ten | |
| Cache-aside / write-through / invalidation / TTL / stampede / eviction | phase7/caching-and-search-stores | phase8/caching-and-cdn keeps CDN + HTTP edge caching only |
| HTTP Cache-Control, ETag, cookies, CORS | phase17/http-caching-cookies-cors | |
| CDN architecture | phase8/caching-and-cdn | |
| CAP, PACELC, consistency levels | phase14/consistency-models | |
| Replication (leader/follower, lag, quorums), sharding/partitioning | phase14/replication-and-partitioning | |
| Raft/Paxos/leader election | phase14/consensus-raft-paxos | |
| Isolation levels, anomalies, MVCC | phase7/transaction-isolation-levels | |
| B-tree/B+tree, LSM, WAL, buffer pool | phase7/database-storage-internals | phase3/balanced-search-trees keeps the data-structure view |
| Garbage collection algorithms | phase2/garbage-collection | V8/Ruby specifics stay in phase22/phase23 |
| Stack vs heap, call frames | phase2/memory-stack-heap | |
| Compiler/interpreter/JIT pipeline | phase13/interpreters-and-compilers | |
| Lexing, parsing, grammars, CST vs AST | phase13/lexing-and-parsing, phase12/context-free-grammars, phase13/abstract-syntax-trees | each keeps its own angle; no re-teaching between them |
| DFA/NFA, closure properties | phase12/finite-automata | regex chapter keeps regex engines/ReDoS |
| Processes vs threads, context switch | phase5/processes-threads | |
| Mutex, deadlock, CAS basics | phase5/concurrency-deadlocks | lock-free details stay in phase15/lock-free-and-atomics |
| TCP handshake, congestion control | phase6/tcp-udp | |
| IP, routing, NAT | phase6/ip-routing | |
| DNS resolution | phase6/http-dns | |
| Load balancing algorithms, health checks, draining | phase8/load-balancing | |
| Rate limiting algorithms | phase8/rate-limiting | |
| Queues, idempotency, DLQ, backpressure in messaging | phase8/message-queues-and-streaming | design chapters keep their own idempotency-key specifics |
| Critical rendering path, defer/async, layout/paint/composite | phase17/dom-and-rendering-pipeline | |
| Union-Find | phase3/union-find-disjoint-set | |
| Dijkstra / Bellman-Ford | phase4/shortest-path-algorithms | |
| Kruskal / Prim | phase4/minimum-spanning-tree | |
| Topological sort | phase4/topological-sort | |
| Graph representations | phase3/graphs | |
| Puma workers × threads, GVL, connection-pool math | phase23/ruby-concurrency-gvl-threads-fibers | |
| Canary/blue-green/rolling | phase19/deployment-strategies | |
| Golden signals / RED / USE | phase19/monitoring-and-metrics | |
| Containers, Docker | phase18/docker-and-containers | |
| Serverless | phase18/serverless-computing | |

## Survey chapters

Chapters that open a part and pre-teach its siblings (audit calls them out: program-execution,
osi-tcp-ip, processes-threads' event-loop part, concurrency-vs-parallelism,
distributed-systems-fundamentals, scalability, architecture-patterns, cloud-computing-fundamentals,
compute-storage-networking, system-design-interview-framework, design-patterns-in-the-wild,
anti-patterns-and-tradeoffs, how-browsers-work, graph-theory-basics, programming-paradigms, …):
keep them as a **map** — for each subtopic a tight paragraph (what it is, why it matters, the key
trade-off) plus a link to the owner. Keep everything that is genuinely the survey's own content
(e.g. how the pieces fit together, comparisons across them).

## Also allowed in this pass

- The ~10 chapters where prose next to a **walkthrough** re-narrates the same steps: shorten that
  prose to what the figure doesn't show (the "why", numbers, edge cases). Do not edit the walkthrough.

## Not in this pass

TANGENT depth cuts (pass 3), code, diagrams, walkthroughs, quiz answers. If a quiz question's support
moves to another chapter, keep the supporting sentence in this chapter.

## Lockstep, hashes, checks — same as pass 1

Edit EN + `src/content/vi/<same path>` together (same section indexes; Vietnamese recap + same link;
inline `code` identical). Then refresh the vi `sourceHash` and EN `readTime` exactly as in
`pass-1-scaffolding-trim-brief.md`. Validate each file **one at a time** (quote args; under zsh an
unquoted multi-word variable becomes one argument and checks 0 topics):
`node scripts/validate-content.mjs phaseN/file.json` and `node scripts/validate-translations.mjs vi phaseN/file.json`
— confirm the output says "1 topics checked" / "1/178", 0 errors, 0 warnings.

Use a private scratch subfolder for any helper scripts (other agents share the scratchpad root).
Do not commit.

## Report

`reports/pass-2-<batch>.md`: per chapter words before → after, what was condensed and its owner link,
and a "facts for other owners" list. Final reply under 200 words: totals, and that list.
