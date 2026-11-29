# Verbosity audit — batch-g (phase19, phase22, phase23)

Word counts are prose only (intro/analogy/explanation/callout content, diagram captions, code
explanations, walkthrough steps, key takeaways; code blocks excluded). "End-matter" below = the
Common Mistakes + callout + "How This Comes Up in Interviews" + Key Takeaways block that closes
almost every chapter in this batch.

## phase19

### phase19/ci-cd-pipelines.json — TRIM  (total ~4470 words, est. removable ~480)
- #0 intro — DUP-IN — paragraphs 3–4 define CI / Continuous Delivery / Continuous Deployment, which #2 (analogy) and #3 then define again; keep the integration-hell hook, cut ~120.
- #17 "Rolling Back: The Other Half of Deployment" — DUP-X — the blue/green, canary and feature-flag paragraphs (~220w) re-teach phase19/deployment-strategies; keep the "redeploy previous SHA" paragraph plus a one-line pointer, cut ~180.
- #18 callout (history: Booch, CruiseControl, Hudson/Jenkins, Travis) — TANGENT — nothing interview-relevant; drop (~98). (It also says "Hudson was forked as Jenkins" twice, with conflicting years.)
- #20 callout "Common mistakes" — DUP-IN — rebuild-per-environment, long branches and config-in-image repeat #9/#11 almost word for word; cut ~80.

### phase19/deployment-strategies.json — TRIM  (total ~4716 words, est. removable ~850)
- #0 intro — PADDING — the last paragraph is a table of contents for the four strategies the diagram already lists; cut ~100.
- #2 "Roads, Lanes, and Tollgates" — PADDING — a 373w four-part analogy where each part replays its section; halve it (~150).
- #5 "Canary Deployment" — DUP-IN — the "How the percentage works" and "Rollback" paragraphs are replayed step by step in the #8 walkthrough (10–30 min gates, Argo/Flagger, scale to zero); condense (~120). #6 callout repeats the Gateway API note from #5 "Limitations" (~40).
- #3 "Blue-Green" — DUP-IN — the "database challenge" paragraph explains expand-contract in full before #14 covers it again; replace it with a pointer (~90).
- #16 "Observability: What Makes Deployment Strategies Actually Work" — DUP-X — error/latency/business metrics, p99, SLO error budgets and structured logs re-teach phase19/monitoring-and-metrics, sre-and-reliability and logging-and-distributed-tracing; keep 2–3 sentences tying metrics gates to canary promotion (~180).
- #18 callout (history: Kayenta, Strangler Fig, Flickr 2009) — TANGENT — cut ~110.
- #20 callout "Common mistakes" — DUP-IN — the stale-flags bullet and the "it depends / combine all four" bullet restate #11 and #21; cut ~80.

### phase19/monitoring-and-metrics.json — TRIM  (total ~3843 words, est. removable ~430)
- #0 intro — PADDING — the last paragraph is a ~80w list of the chapter's sections; cut.
- #18 callout "Histograms vs. averages" — DUP-IN — a second worked example of "averages hide the tail" right after #6 Duration made the same point with numbers; cut ~100.
- #13 "How Prometheus Works Internally" — TANGENT — TSDB encoding details (delta-of-delta, XOR floats, head block, 2-hour compaction) and the Thanos/Cortex/Mimir split, said twice (TSDB and Retention paragraphs), go beyond what a backend engineer needs; cut ~140.
- #19 callout "Common mistakes" — DUP-IN — points 2–4 (sum by(le), cardinality, `for:`) repeat #11/#5/#17; cut ~60.
- #17 "Alerting" — DUP-X — the last paragraph on SLO burn-rate alerting is owned by sre-and-reliability #7; shrink it to a pointer (~50).

### phase19/logging-and-distributed-tracing.json — TRIM  (total ~4677 words, est. removable ~870)
- #0 intro — DUP-IN — 379w that preview structured logging, correlation IDs, tracing and OTel in detail before #3/#5/#7/#10 teach them; cut ~180.
- #2 "International Package Tracking" — PADDING — paragraphs 3–4 re-explain structured logs (with a full JSON example) and OTel inside the analogy; cut ~130.
- #10 OTel + #16 callout (history) — TANGENT — the OpenCensus/OpenTracing merger and "second-most-active CNCF project" in #10, plus the Dapper/Zipkin/Jaeger timeline in #16; cut ~130.
- #10 / #15 / #17 — DUP-IN — head- vs tail-based sampling is explained three times (#10 bullets, the #15 "Sampling strategy" paragraph, a #17 bullet); keep #10 (~100).
- #15 "Common Mistakes, Edge Cases" — PADDING/TANGENT — at 608w it is the longest section; the clock-skew paragraph (chrony/PTP) and the Lambda flushing paragraph can each shrink to one sentence, and the PII paragraph repeats the #6 `redact` note; cut ~150.
- #17 callout "Interview and production insights" — DUP-IN — six Q&As that restate #7/#3/#10/#15 one by one; cut ~120.
- #13 "Connecting Logs and Traces" — DUP-IN — the "three pillars" recap repeats intro #0; cut ~60.

### phase19/sre-and-reliability.json — TRIM  (total ~5021 words, est. removable ~1000)
- #0 intro + #21 callout — DUP-IN/TANGENT — the 2003 Treynor Sloss origin story appears in both; the intro's last paragraph is a "this chapter builds…" wind-up; cut ~150 from #0 and ~60 from #21.
- #2 "The Airline On-Time Budget" — PADDING — 398w analogy that covers SLA, SLO, budget, toil and postmortems in turn; keep the SLA/SLO/budget part (~180 removable).
- #18 "Monitoring, Alerting, and the Four Golden Signals" — DUP-X — re-teaches the four golden signals and symptom-vs-cause alerting owned by phase19/monitoring-and-metrics #16/#17; keep only the "alert on burn rate, not thresholds" point (~220).
- #10 + #14 code explanations — DUP-IN/TANGENT — both spend ~60w on floating-point rounding of `burnRate`, an artefact of the demo code; cut ~120 (the #15 explanation also repeats the multi-window rule from #7, ~40).
- #20 "SRE Organisational Patterns and Common Pitfalls" — DUP-IN — the pitfalls (SLOs without data, 100% targets, toil, blameful postmortems, alert fatigue) restate #4/#11/#16/#18; cut ~120.
- #3 "SLIs" — DUP-X — the "averages hide the long tail" example is owned by monitoring-and-metrics #6; ~40.
- #22 callout "Interview traps" — DUP-IN — restates #23 takeaways; ~60.

## phase22

### phase22/nodejs-runtime-internals.json — TRIM  (total ~4439 words, est. removable ~280)
- Tight overall. It points to the phase15/17 event-loop chapters instead of re-teaching them, and its depth (phases, threadpool, nextTick placement) is senior-level.
- #21 callout "Runtime mistakes" + #22 "How This Comes Up in Interviews" — DUP-IN — every bullet and Q&A restates #4/#9/#10/#14/#16; keep the interview Q&A, drop the callout (~140) and trim the Q&A (~60).
- #20 "Node.js Versions in Late 2026" — TANGENT — codenames and the future release-model change go beyond what an interview needs; keep the LTS line + EOL rule (~80).

### phase22/nodejs-streams-buffers-backpressure.json — OK  (total ~3638 words, est. removable ~150)
- #21 callout "Rules of thumb" + #22 interview Q&A — DUP-IN — mild overlap with #11/#17/#20; the callout (~60) can go, and the Q&A could lose ~90. Otherwise a model chapter: dense, Node-specific, every section earns its place.

### phase22/nodejs-concurrency-and-scaling.json — TRIM  (total ~3781 words, est. removable ~300)
- #20 callout + #21 "How This Comes Up in Interviews" — DUP-IN — seven mistake bullets and six Q&As restate #4/#8/#9/#11/#14/#17; cut ~200.
- #6 "SharedArrayBuffer and Atomics" — TANGENT (mild) — futex/`waitAsync` details beyond what a Node API engineer needs; the section itself says "justify with measurements"; cut ~100.
- (#19 Graceful Shutdown Basics is a correct 98w recap with a pointer, so it is not flagged.)

### phase22/nodejs-production-debugging.json — TRIM  (total ~5696 words, est. removable ~930)
- #0 intro — PADDING — a five-bullet table of contents plus two scoping paragraphs; cut ~150.
- #14 "Event Loop Delay and Event Loop Utilization" — DUP-X — `monitorEventLoopDelay` and ELU are already taught in phase22/nodejs-runtime-internals #14/#15; keep the delay-vs-ELU table and the "nanoseconds / export p99+max" note (~180).
- #11 "Finding a Leak" (last paragraph) — DUP-X — the `--max-old-space-size` ≈ 75% advice is owned by nodejs-runtime-internals #16; ~70.
- #21 "Structured Logging with pino" — DUP-X — child loggers, `err` serialisation and `redact` are owned by phase19/logging-and-distributed-tracing #3/#6; keep the health-check half (~120).
- #22 "Common Mistakes" + #23 callout + #24 interview Q&A (384w) — DUP-IN — three end sections that re-walk the whole chapter; cut ~350.
- #13 "CPU Profiling" — TANGENT — the tool roll-call (Clinic.js status, `perf --perf-basic-prof`, three continuous-profiling vendors); cut ~60.

### phase22/nodejs-backend-frameworks-and-patterns.json — TRIM  (total ~4952 words, est. removable ~900)
- #0 intro — PADDING — a six-bullet table of contents plus a version line; cut ~120.
- #3 "Framework Landscape" — DUP-IN/TANGENT — the "how to choose" list restates the table's "Best for" row, and the Koa aside is off topic; cut ~115.
- #13 "TypeScript on the Backend" — TANGENT (partial) — type-stripping minutiae (node_modules refusal, the removed transform flag, tsconfig paths) are more than the "types are erased, validate at runtime" point needs; cut ~100.
- #14 "ORMs and Query Builders, and the N+1 Problem" — TANGENT/DUP-X — release trivia in the ORM table (Prisma 7 engine, Drizzle RC, TypeORM 1.0 date) ~60; the N+1 explanation is owned by phase23/activerecord-querying-and-n-plus-one #5, keep the Node fixes (~60).
- #16 "Auth Middleware: Sessions and JWTs" — DUP-X — algorithm pinning, JWKS, refresh-token rotation and session cookies are owned by phase16/authentication-and-authorization and oauth2-and-openid-connect; keep the "authN in middleware, authZ in the service, 401 vs 403" shape (~180).
- #18 "Config, Secrets and Testing" — TANGENT (mild) — the test-runner comparison (node:test vs Vitest vs Jest v30 ESM status); ~80.
- #19 Common Mistakes + #20 callout + #21 interview Q&A — DUP-IN — together they restate nearly every section, and the takeaways (331w) do it again; cut ~300.

## phase23

### phase23/ruby-core-idioms.json — TRIM  (total ~4394 words, est. removable ~310)
- Prose is tight and interview-relevant. The waste is in the end-matter.
- #23 "How This Comes Up in Interviews" (333w) + #21 Common Mistakes + #24 callout — DUP-IN — eight Q&As that each restate a section (proc/lambda, `||=`, equality, symbols, kwargs, pass-by-reference); keep about four, merge the mistakes in, drop #24 (~250).
- #0 intro — PADDING — the third paragraph (version status plus pointers to the next two chapters); ~60.

### phase23/ruby-object-model-and-metaprogramming.json — TRIM  (total ~4160 words, est. removable ~330)
- #21 interview Q&A + #19 Common Mistakes + #22 callout + #23 takeaways (336w) — DUP-IN — four closing blocks restate the ancestors chain, `method_missing` rules and `send` vs `public_send`; cut ~220.
- #15 "Open Classes, Monkey Patching and Refinements" — TANGENT — the refinements version history (2.4/2.6 indirect calls) and the experimental Ruby::Box; ~70.
- #0 intro — PADDING — the scoping paragraph; ~40.

### phase23/ruby-concurrency-gvl-threads-fibers.json — TRIM  (total ~4262 words, est. removable ~580)
- #16 "YJIT, ZJIT and the Garbage Collector" — TANGENT — the GC feature timeline (RGenGC 2.1, incremental 2.2, VWA 3.2, modular GC 3.4) is release-note depth; keep "GC runs under the GVL, so allocate less" plus the levers (~150).
- #15 "Other Rubies: JRuby and TruffleRuby" — TANGENT — version and Java details (JRuby 10 / Java 21, TruffleRuby 34); the point needs one paragraph (~100).
- #14 "Ractors" — TANGENT — the 4.0 Port API change list (`Ractor::Port`, removed `yield`/`take`) for a feature the chapter says is not used in Rails; ~80.
- #18 Common Mistakes + #19 version callout + #20 interview Q&A + #21 callout + #22 takeaways (377w) — DUP-IN — five closing blocks; the version callout repeats the version facts already given in #14/#16; cut ~250.

### phase23/rails-request-lifecycle-and-rack.json — TRIM  (total ~4680 words, est. removable ~770)
- #0 intro — PADDING — a six-bullet table of contents plus a versions paragraph; ~110.
- #5 "Puma: Workers, Threads and the Connection Pool" — DUP-X — workers × threads, the GVL, `preload_app!` copy-on-write and pool ≥ threads are owned by phase23/ruby-concurrency-gvl-threads-fibers #8/#9; keep the Thruster/proxy paragraph and a 2-line recap (~200).
- #17 "Concerns" — DUP-X — `ActiveSupport::Concern` is owned by phase23/ruby-object-model-and-metaprogramming #8 (it even repeats the "cohesive roles, not junk drawers" advice); ~100.
- #16 "Rendering and the Way Back Out" — DUP-IN — the response unwinding through the middleware is told in #7, in walkthrough #9 step 5, and here; ~80.
- #22 "Request IDs, Logging and Tracing" — DUP-X — the propagation / structured-logs bullets are owned by phase19/logging-and-distributed-tracing #5; keep the Rails config keys (~60).
- #23 Common Mistakes + #24 callout + #25 interview Q&A — DUP-IN — "middleware is a singleton" is said in #4, #23, #24 and the takeaways; cut ~220.

### phase23/activerecord-querying-and-n-plus-one.json — TRIM  (total ~4656 words, est. removable ~390)
- #0 intro — PADDING — a six-bullet table of contents; ~90.
- #5 "N+1: How It Happens" — DUP-IN — the "51 queries, 0.3 ms each, 50+ ms, grows with page size" paragraph is repeated almost verbatim in walkthrough #7 steps 3–4; ~60.
- #22 Common Mistakes + #23 callout + #24 interview Q&A — DUP-IN — restate #5/#8/#11/#13/#15; cut ~200.
- #15 "Batches" — DUP-X (mild) — the keyset-vs-OFFSET pagination aside belongs to the API/SQL chapters; ~40.

### phase23/activerecord-transactions-locking-callbacks.json — TRIM  (total ~4621 words, est. removable ~350)
- Strong chapter. This is where after_commit/enqueue and zero-downtime migrations should be owned (see the Rails-wide pattern below).
- #0 intro — PADDING — a seven-bullet table of contents; ~100.
- #20 Common Mistakes + #21 callout + #22 interview Q&A + #23 takeaways (338w) — DUP-IN — four closing blocks restate the transaction rules, locking choices and migrations; cut ~250.

### phase23/rails-background-jobs-sidekiq.json — TRIM  (total ~4444 words, est. removable ~690)
- #0 intro — PADDING — the second paragraph previews the production failures and the third is a five-bullet table of contents; ~130.
- #14 "Pass IDs, Not Objects, and Enqueue After Commit" — DUP-X/DUP-IN — enqueue-before-commit is owned by phase23/activerecord-transactions-locking-callbacks #9 and is already shown in this chapter's walkthrough #7 (last step) and diagram #15; keep the pass-IDs half plus `transactional_push!` (~150).
- #8 "Concurrency, Threads and Connection-Pool Math" — DUP-X — pool ≥ threads and fleet connection math is owned by ruby-concurrency #8 (and repeated in request-lifecycle #5 and performance #4–#6); keep the "Sidekiq reads the same database.yml" bug and the table (~150).
- #5 "Inside Sidekiq" — DUP-X — the GVL bullet re-explains ruby-concurrency #3; ~60.
- #20 callout + #21 interview Q&A + #22 takeaways — DUP-IN — cut ~200.

### phase23/rails-performance-caching-scaling.json — TRIM  (total ~3605 words, est. removable ~680)
- #0 intro — PADDING — an eight-bullet table of contents; ~100.
- #4 "Puma: Workers × Threads and the GVL" — DUP-X — the third full explanation of the Puma model in phase23 (owner: ruby-concurrency #9); keep the Little's Law sizing paragraph only (~150).
- #5 diagram caption + #6 code explanation — DUP-X — pool math again (owner: ruby-concurrency #8); ~60.
- #7 "YJIT" — DUP-X — owned by ruby-concurrency #16 (ZJIT status repeated too); ~70.
- #18 "Memory: jemalloc, Arenas and Copy-on-Write" — DUP-X — jemalloc/`MALLOC_ARENA_MAX`/CoW are already in ruby-concurrency #16 and background-jobs #19; ~100.
- #19 "Kamal and Thruster" — TANGENT (mild) — deploy tooling in a performance chapter; ~50.
- #20 callout + #21 interview Q&A + #22 takeaways — DUP-IN — the optimisation order is given in #3 step 4, #20 and #21; cut ~150.

### phase23/rails-security-and-testing.json — TRIM  (total ~3969 words, est. removable ~520)
- #0 intro — PADDING — a five-bullet table of contents; ~90.
- #6 "SQL Injection and Mass Assignment" — DUP-X — the SQL-injection bullets (interpolated `where`/`order`, `Arel.sql`, `sanitize_sql_like`, Rails 6 raw-order check) are owned by phase23/activerecord-querying-and-n-plus-one #19; the `params.expect` / `permit!` / unpermitted-params bullets are owned by phase23/rails-request-lifecycle-and-rack #15; keep IDOR plus a 2-line recap (~220).
- #8 "Secrets" — DUP-X — the `filter_parameters` default list is repeated from request-lifecycle #22; ~30.
- #20 callout + #21 interview Q&A + #22 takeaways — DUP-IN — cut ~180.

## Batch summary
- Worst 3 by share: phase19/sre-and-reliability (~20%, golden signals re-taught from monitoring, plus a long analogy), phase19/logging-and-distributed-tracing (~19%, intro previews everything and sampling is explained 3×), and phase23/rails-performance-caching-scaling (~19%, mostly re-teaching Puma/YJIT/jemalloc from ruby-concurrency). Largest absolute: sre (~1000w), production-debugging (~930w), frameworks (~900w).
- Cross-chapter pattern 1 (Rails): the Puma workers × threads + GVL + "pool ≥ threads, fleet total < max_connections" explanation appears in full in FOUR phase23 chapters (ruby-concurrency #8/#9, request-lifecycle #5, background-jobs #8, performance #4–#6). Pick ruby-concurrency as owner and leave 2-line recaps elsewhere. Enqueue-after-commit (transactions #9 vs background-jobs #14) and SQL injection / strong params (querying #19, request-lifecycle #15, security #6) have the same issue.
- Cross-chapter pattern 2 (everywhere): nearly every chapter ends with 3–5 recap blocks (Common Mistakes, callout, "How This Comes Up in Interviews", sometimes a version or rules-of-thumb callout, then 250–380w Key Takeaways). Together they are 700–1100w per chapter and restate the body. Merging Mistakes into the Interview section and dropping the extra callout would cut ~150–250w per chapter with no loss.
- Cross-chapter pattern 3: intros end with a bullet "table of contents" of the chapter (~80–150w each, in 12 of 19 chapters), which the section titles already provide on the page.
- Phase 22 Node chapters are the tightest in the batch (streams is OK); phase 19 wastes the most on analogies, history callouts and re-teaching sibling chapters.
