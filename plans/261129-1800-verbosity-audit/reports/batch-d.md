# Verbosity audit — batch-d (phase8, phase20, phase21)

Word counts are prose only (code blocks and mermaid excluded; walkthrough step text, callouts, takeaways, and code-example explanations included). Section indexes are `sections[]` positions.

## phase8

### phase8/architecture-patterns.json — HEAVY  (total ~3,970 words, est. removable ~850)
- #10 "Load Balancing: Horizontal Scalability and Failover" — DUP-X — 290w re-explains the algorithms, health checks and L4/L7 (owner: phase8/load-balancing). It already says "covered in depth in the Load Balancing chapter". Cut to ~80w.
- #12 "Message Queues and Event-Driven Architecture" — DUP-X — 500w covering core concepts, a broker list, idempotency and the outbox (owners: phase8/message-queues-and-streaming #3–#12, phase8/microservice-patterns #12). Keep a ~150w overview plus a pointer.
- #16 "Service Mesh" — DUP-X — the circuit-breaker paragraph, together with the #17 diagram and #18 code explanation, re-teaches the breaker state machine (owner: phase8/microservice-patterns #3). Cut ~150w.
- #19 callout (Netflix Zuul/Eureka/Hystrix history) — TANGENT — cut the vendor-history half (~60w).
- #20 callout "When NOT to use microservices" — DUP-IN — repeats #6's "start monolith" and the Shopify point (~60w).
- #0 intro — PADDING — the "this chapter covers…" paragraph and the pattern list repeat the subtitle (~80w).

### phase8/scalability.json — HEAVY  (total ~4,555, est. removable ~1,350)
This is a survey chapter, and almost every section is a full re-teach of an owned topic.
- #4 "Vertical vs. Horizontal Scaling" + #6 "Statelessness" — DUP-IN — both repeat the #2 analogy and walkthrough #3 steps 2–4 almost point for point (sticky sessions, Redis sessions, uploads to S3). Cut ~180w across the two.
- #7 "Caching — The Highest-Leverage Scalability Tool" — DUP-X — 460w on the cache hierarchy and five invalidation strategies (owners: phase8/caching-and-cdn #3/#4/#8, phase7/caching-and-search-stores #10/#22). Keep ~150w.
- #10 "Database Scaling — Read Replicas and Sharding" — DUP-X — 619w (owners: phase7/sql-nosql-cap #12/#14, phase14/replication-and-partitioning). Keep the PgBouncer part, which is unique, and cut ~300w.
- #12 "Asynchronous Work" — DUP-X — the broker list duplicates architecture-patterns #12 and message-queues #3 (~150w).
- #14 "CDN Architecture" — DUP-X — 315w (owner: phase8/caching-and-cdn #10/#14). Cut to ~80w.
- #17 "Rate Limiting and Graceful Degradation" — DUP-X — the four algorithms (owner: phase8/rate-limiting) and the circuit breaker (owner: microservice-patterns #3) are re-taught. Keep only the graceful-degradation examples (cut ~250w).
- #22 key_takeaways — DUP-IN — 285w re-summarising re-taught content (~60w).

### phase8/load-balancing.json — TRIM  (total ~6,280, est. removable ~1,000)
- #0 intro — PADDING — the closing table-of-contents paragraph (~80w).
- #2 "The Restaurant Host" — DUP-IN — 255w that walkthrough #3 then repeats step by step (round robin, least connections, health checks, draining, redundant LB). Cut ~120w.
- #6 "Static Algorithms" — TANGENT — the Maglev and bounded-load detail (also in consistent-hashing #14). Cut ~80w.
- #17 "Reverse Proxies and Cloud Load Balancers" — TANGENT — 378w product catalogue (NGINX Plus features, GWLB, Azure products, ingress-nginx retirement). Cut ~220w.
- #19 "Keeping the Load Balancer from Being a SPOF" — TANGENT — VRRP, gratuitous ARP, split-brain fencing and ECMP rehash are network-engineer depth. Cut ~170w.
- #22 "Common Mistakes" + #23 cheat-sheet callout + #24 key_takeaways — DUP-IN — ~700w that each re-list the same sections. #23 duplicates #7 "Choosing in practice". Cut ~330w.

### phase8/caching-and-cdn.json — HEAVY  (total ~5,330, est. removable ~1,650)
This chapter re-teaches the Redis application-caching material that phase7 owns. It should keep CDN and HTTP caching and point to phase7 for the rest.
- #0 intro — PADDING — the "cache = French hiding place" etymology and a layer list that #3 repeats (~180w).
- #3 "The Cache Hierarchy" — TANGENT — the CPU L1/L2/L3 rows (owner: phase1 memory-hierarchy) (~80w).
- #4 "Caching Strategies: The Three Patterns" — DUP-X — 353w (owner: phase7/caching-and-search-stores #10). Cut to ~120w.
- #6 "TTL" — DUP-X — 337w (owner: phase7/caching-and-search-stores #5) (~220w).
- #8 "Cache Invalidation" — DUP-X — 429w (owner: phase7/caching-and-search-stores #22). Keep CDN tag purge and cut ~200w.
- #14 "HTTP Cache Headers" — DUP-X — 359w directive-by-directive (owner: phase17/http-caching-cookies-cors #3). Keep the recipes and cut ~150w.
- #16 "The Thundering Herd" — DUP-X — 458w covering five mitigations (owner: phase7/caching-and-search-stores #12). Keep SWR plus a pointer (~330w).
- #19 "Cache Eviction Policies" — DUP-X — 340w (owner: phase7/caching-and-search-stores #6) (~250w).
- #20 "Historical context" callout — TANGENT — IBM 1968, Akamai, Memcached at LiveJournal. Cut all 117w.
- #21 "Common mistakes and interview insights" + #22 key_takeaways — DUP-IN — ~600w restating sections (~150w).

### phase8/message-queues-and-streaming.json — TRIM  (total ~4,660, est. removable ~500)
- #7 "Apache Kafka" — TANGENT — the KRaft / KIP-848 / KIP-932 / Kafka 4.2 version history (~100w).
- #17 "Kafka Streams and Stream Processing" — TANGENT — 308w on Java Streams ops, windowing, ksqlDB and Flink. This is beyond what a Node/Rails backend interview needs. Keep ~100w.
- #18 "When NOT to use Kafka" — TANGENT — the Redpanda / WarpStream / tiered-storage tail (~50w).
- #19 "Production checklist" + #20 key_takeaways — DUP-IN — both re-list DLQ, lag, idempotency and partition-count advice (~150w).

### phase8/rate-limiting.json — TRIM  (total ~3,995, est. removable ~650)
- #0 intro — PADDING — the "engineering challenge" paragraph previews the chapter (~60w).
- #2 "The Freeway On-Ramp Meter" — DUP-IN — previews all four algorithms in the same order as #3–#8 (~120w).
- #3 "Token Bucket" vs #4 walkthrough — DUP-IN — the walkthrough's steps 1–4 repeat #3's burst and lazy-refill text with the same numbers (~80w).
- #11 "Distributed Rate Limiting" — DUP-IN — walkthrough steps 5–7 already make the 10-servers/1,000-req and fail-open points almost verbatim (~150w).
- #16 "Real-World Implementations" — TANGENT — library and vendor lists. The X-Forwarded-For pitfall duplicates load-balancing #12 (~150w).
- #18 "Practical checklist" callout — DUP-IN — restates #12/#15 (~90w).

### phase8/consistent-hashing.json — HEAVY  (total ~4,600, est. removable ~1,450)
- #0 intro + #18 "Historical context" — TANGENT/DUP-IN — the Karger 1997 paper and Akamai story appear twice (~120w).
- #2 analogy, #3 "Naive Modulo", #4 "How the Hash Ring Works", #5 walkthrough — DUP-IN — the ring mechanics are explained four times. The walkthrough covers #4 entirely (route, wrap, add, remove, % N comparison). Cut ~350w from #3 and #4.
- #7 "Hot-Spot Problem and Virtual Nodes" — PADDING — 499w, and the walkthrough's last step makes the same point. The memory and weights paragraphs can shrink (~150w).
- #10 "Replication with Consistent Hashing" — DUP-X — Dynamo N/R/W quorums (owner: phase14/replication-and-partitioning #8) (~150w).
- #12 "Real-World Systems" — TANGENT — 483w covering Chord finger tables, Kademlia XOR, Twemproxy and the CDN note (~220w).
- #15 "Failure Modes" — PADDING — hash-function choice and concurrent-topology paragraphs (~120w).
- #17 "Implementing … Language Patterns" — TANGENT — Java TreeMap, Go RWMutex, copy-on-write and per-language library list. Not needed for a Node/Rails interview (~220w).
- #19 callout "Common pitfall" — DUP-IN — the hot-key point repeats #15 (~60w).

### phase8/api-design-styles.json — TRIM  (total ~4,420, est. removable ~580)
- #0 intro — PADDING — origin stories, a "you will make decisions for decades" paragraph and a numbered chapter map (~180w).
- #3 "REST" — TANGENT — the enumeration of Fielding's six constraints, and the statelessness paragraph repeats scalability #6 (~100w).
- #10 "gRPC" — DUP-X — the HTTP/2 feature list (owner: phase6/http-dns) (~80w).
- #17 "Caching: Where Each Style Wins" — DUP-X — the Cache-Control header list (owner: phase17/http-caching-cookies-cors #3) (~120w).
- #20 "Interview and design review traps" — DUP-IN — six of the seven bullets restate #3/#8/#10/#14 (~100w).

### phase8/microservice-patterns.json — TRIM  (total ~4,430, est. removable ~770)
- #0 intro — PADDING — the 3 AM pager paragraph and "textbook depth" outline (~100w).
- #3 "Circuit Breaker" — DUP-IN — walkthrough #5 retells the same story (50 threads, 30 s timeout, fallback, half-open). Trim the three-states list and the library paragraph (~150w).
- #18 "API Gateway and Service Discovery" — DUP-X — the gateway responsibilities and vendor list are near-identical to architecture-patterns #9, and client- vs server-side discovery is in load-balancing #18 (~200w).
- #20 + #21 callouts — DUP-IN — #21 re-lists "when to use" for each pattern already stated in its section. #20 repeats architecture-patterns #20 (~220w).
- #22 key_takeaways — DUP-IN — 336w (~80w).

### phase8/observability-basics.json — TRIM  (total ~4,850, est. removable ~790)
- #0 intro — PADDING — the control-theory origin and an outline paragraph (~80w).
- #2 "Hospital Monitoring Room" — PADDING — 279w, and the SLO part repeats #9 (~100w).
- #6 "Distributed Traces" — DUP-IN — the OpenTelemetry paragraph (~130w) is repeated by #14.
- #14 "OpenTelemetry in Practice" — TANGENT — semantic-convention renames, profiles alpha date, per-language SDK list (~200w).
- #15 "Dashboards and the On-Call Workflow" — DUP-IN — walkthrough #16 (alert → triage → logs → trace → cause → fix) covers it (~150w).
- #17 misconceptions callout — DUP-IN — restates #3/#12 (~80w).
- #9 "SLIs, SLOs" — PADDING — the Google SRE book aside (~50w).

### phase8/system-design-case-studies.json — HEAVY  (total ~4,340, est. removable ~1,150)
- #0 intro — DUP-X — the interview scaffold sentence and an outline (owner: phase21/system-design-interview-framework) (~80w).
- #2 "Restaurant Kitchen Analogy" — PADDING — a generic metaphor that maps to no case study (~100w).
- #6 "Social News Feed" — DUP-IN — walkthrough #8 retells push/pull/hybrid with the same numbers (~150w).
- #10 "Real-Time Chat" + #16 callout — DUP-IN — the Discord Cassandra → ScyllaDB story appears in both (~80w).
- #13 "Cross-Cutting Concerns" — DUP-X — generic rate limiting, statelessness, sharding and observability (owners: rate-limiting, scalability, observability-basics) (~200w).
- #15 "Interview Strategy" — DUP-X — the step-by-step scaffold with timings (owner: phase21/system-design-interview-framework #17) (~230w).
- #18 "Back-of-envelope cheat sheet" — DUP-X — (owner: phase21/back-of-the-envelope-estimation #5) (~90w).
- #19 key_takeaways — DUP-IN — 382w, and the first two bullets restate the scaffold (~120w).

### phase8/notification-system-design.json — TRIM  (total ~5,030, est. removable ~700)
- #14 "Providers" — TANGENT — the APNs/FCM header and legacy-API detail (~100w). The full-jitter formula is owned by load-balancing #20 (~40w).
- #18 "Delivery Tracking … Compliance" — TANGENT — the Gmail/Yahoo 5,000-message rule and US 8am–9pm telemarketing detail (~100w).
- #20 "Common Mistakes" + #21 "How This Comes Up" + #22/#23 callouts + #24 key_takeaways — DUP-IN — about 1,050w of end matter. Each part re-lists priority queues, dedup leases, retries, push failover and compliance. Collapse it into one interview section plus takeaways (~460w).

### phase8/payment-and-ledger-system-design.json — TRIM  (total ~5,230, est. removable ~780)
- #10, #11 walkthrough, #12 code explanation, #23 callout — DUP-IN — the "PSP timeout ⇒ unknown, retry with derived key" story is told four times (~200w).
- #8 "High-Level Design" — TANGENT — the Visa 2024 authorization-window detail (~40w).
- #18 "Outbox, Reconciliation" — DUP-IN — the "exactly-once is an illusion" paragraph repeats #10. The same idea is owned by message-queues #10 (~60w).
- #20 "PCI Scope Reduction" — TANGENT — the PCI DSS v4.0 → v4.0.1 dates and SAQ 2025-revision detail (~80w).
- #22 "How This Comes Up" + #23 + #24 callouts + #25 key_takeaways — DUP-IN — about 920w restating the body (~400w).

### phase8/ticket-booking-system-design.json — TRIM  (total ~4,870, est. removable ~560)
- #0 intro — PADDING — lists every tool the chapter will cover (~80w).
- #10 "Temporary Holds and Expiry" — DUP-IN — walkthrough #12 steps 3–8 repeat the lease, lazy expiry, extend and void points (~80w).
- #20 "How This Comes Up" + #21/#22 callouts + #23 key_takeaways — DUP-IN — about 880w of end matter. The senior-answer list mirrors the deep-dive headings (~400w).

### phase8/file-storage-and-sync-system-design.json — TRIM  (total ~5,280, est. removable ~500)
- #0 intro — PADDING — the deep-dive table-of-contents sentence (~60w).
- #12 "Presigned, Multipart and Resumable Uploads" + #24 callout — TANGENT/DUP-IN — S3 limits (50 TB since Dec 2025, 10,000 parts, SigV4 7 days) are stated twice (~80w).
- #21 "Common mistakes" sub-list + #22 "How This Comes Up" + #23/#24 callouts + #25 key_takeaways — DUP-IN — about 840w restating the deep dives (~360w).

### phase8/web-crawler-system-design.json — TRIM  (total ~4,235, est. removable ~600)
- #0 intro — PADDING — the deep-dive list (~60w).
- #9 "URL Frontier" / #17 "Prioritization" — TANGENT — academic citations (Manning et al. textbook, Cho & Garcia-Molina) (~50w).
- #12 "robots.txt and DNS" — TANGENT — RFC 9309 minutiae (500 KiB parse minimum, per-port scope) beyond interview need (~80w).
- #14 "Dedup" — TANGENT — the SimHash permutation-table/pigeonhole construction and MinHash aside (~80w).
- #20 mistakes sub-list + #21 "How This Comes Up" + #22/#23 callouts + #24 key_takeaways — DUP-IN — about 750w (~330w).

### phase8/proximity-service-geospatial-design.json — TRIM  (total ~4,205, est. removable ~400)
- #11 "S2 and H3" — TANGENT — the 12 pentagons, the gridDisk/kRing v3 naming and per-resolution areas (~70w).
- #19 mistakes sub-list + #20 "How This Comes Up" + #21/#22 callouts + #23 key_takeaways — DUP-IN — about 770w. The precision table appears three times (#7, #22, #23) (~330w).

### phase8/distributed-job-scheduler-design.json — TRIM  (total ~4,925, est. removable ~630)
- #0 intro — PADDING — the "three ideas" list plus a full deep-dive outline (~100w).
- #11 "Timing Wheels" — TANGENT — Varghese & Lauck, hierarchical wheels, Kafka/Netty internals (~80w).
- #16 "At-Least-Once, Idempotency, Retries and DLQs" — DUP-X — the idempotency patterns (owner: message-queues #12) and the full-jitter formula (owner: load-balancing #20) (~100w).
- #21 mistakes sub-list + #22 "How This Comes Up" + #23/#24 callouts + #25 key_takeaways — DUP-IN — about 800w (~350w).

## phase20

### phase20/machine-learning-basics.json — TRIM  (total ~3,585, est. removable ~690)
- #0 intro — PADDING — "deceptively simple … underlies every trend" and an outline paragraph (~120w).
- #2 "Teaching a Child to Recognise Cats" — DUP-IN — re-explains the three paradigms from #0, including AlphaGo/RLHF (~100w).
- #6 "Overfitting and Underfitting" — TANGENT — the regularisation-maths paragraph (λΣw², biases unpenalised), also repeated in neural-networks #15 (~110w).
- #9 "Gradient Descent" — TANGENT — the non-convex loss landscape and saddle points, plus the AdamW/cosine schedule aside (~90w).
- #12 "A Tour of Common Algorithms" — TANGENT — SVM kernel trick, PCA, and the universal approximation theorem, which neural-networks owns (~150w).
- #17 "A brief history" callout — TANGENT — Samuel 1959 and AlexNet, which neural-networks #0/#17 repeats (99w).
- #18 mistakes callout — DUP-IN — "evaluate on training data" is the third telling of the same point (~40w).

### phase20/neural-networks-intro.json — HEAVY  (total ~4,055, est. removable ~1,000)
- #0 intro — TANGENT/PADDING — the AlexNet 2012 story, then a "this chapter will…" paragraph (~150w).
- #5 "Activation Functions" — TANGENT — the tanh/GELU/Swish/SwiGLU detail (~100w).
- #8 "The Training Loop" — DUP-IN/DUP-X — Step 2's loss list is re-taught in #13. Step 4 (gradient descent, learning rate) is owned by machine-learning-basics #9 (~150w).
- #11 "Why Backpropagation Works" — PADDING — the symbolic vs finite-difference complexity paragraph and initialisation names (~100w).
- #13 "Loss Functions" — DUP-X — MSE/BCE (owner: machine-learning-basics #8). The information-theory paragraph is TANGENT (~180w).
- #15 "Regularisation" — DUP-X — dropout, L2 and early stopping (owner: machine-learning-basics #6). The BatchNorm/LayerNorm/RMSNorm detail is TANGENT (~150w).
- #17 "Architecture Zoo" — TANGENT/DUP-X — the 1943–2017 history paragraph (~90w). Transformers are owned by how-llms-work #6 (~50w).

### phase20/how-llms-work.json — HEAVY  (total ~5,310, est. removable ~1,500)
For a backend engineer, the useful parts are tokens and cost, context limits, the KV cache, prompt caching, sampling and hallucination/RAG. Model-architecture internals are the main TANGENT.
- #0 intro — PADDING — the "late 2022 chatbot" opening and a six-concept outline (~130w).
- #2 "Well-Read Autocomplete" — DUP-IN — the attention paragraph pre-explains #6 (~80w).
- #5 "Embeddings" — TANGENT — the sinusoidal / learned / RoPE history (~80w).
- #6 "The Transformer" — TANGENT — the SwiGLU widths, pre- vs post-norm, GPT-3 dimensions, and an MoE paragraph that #13 repeats (DUP-IN) (~260w).
- #9 "Multi-Head Attention" — TANGENT — the head-count numbers for Llama 3 and GPT-3 (~100w).
- #11 "Training" — TANGENT — the 6·N·D FLOPs, the DPO/RLAIF/verifiable-rewards catalogue and the emergent-abilities debate (~150w).
- #16 "The Context Window" — TANGENT — FlashAttention SRAM tiling, sliding window, GQA factors, NTK/YaRN RoPE scaling. Keep the working-memory and prompt-caching paragraph (~180w).
- #19 "Model Size, Scaling Laws, Parameter Counts" + #20 code explanation — TANGENT — 12·d² parameter maths and the Chinchilla ratio. Keep one sentence (~300w).
- #21 "A brief history" callout — TANGENT — 135w.
- #22 misconceptions + #23 key_takeaways — DUP-IN — the "bigger model" and "looking things up" points repeat #17/#19, and the takeaways re-explain sqrt(dk) (~90w).

### phase20/ml-systems-in-production.json — HEAVY  (total ~4,595, est. removable ~1,000)
- #0 intro — PADDING — two consecutive outline paragraphs, one prose and one numbered map (~200w).
- #2 "A Commercial Airline" — DUP-IN — the silent-failure point repeats #0 (~80w).
- #3 "Data Pipelines" — TANGENT — the Airflow vs Prefect vs Dagster comparison (~70w).
- #5 / #7 — TANGENT — vendor lists (Feast/Tecton/Vertex/Databricks; MLflow/W&B/Neptune) (~80w).
- #9 "Serving Infrastructure" — TANGENT — the model-server catalogue including the TorchServe archival note, and A100 hardware (~150w).
- #10 "Model Drift" — TANGENT — the KL/KS/Wasserstein list. PSI is enough (~60w).
- #13 "Safe Deployment Patterns" — DUP-X — generic canary/blue-green explanation (owner: a phase18 deployment chapter) (~100w).
- #15 "Production Evaluation" — TANGENT — the ECE, Platt/isotonic, TFMA and model-card citation (~80w).
- #16 "Organizational Patterns and MLOps Maturity" — PADDING — 343w of maturity levels and platform-team prose (~130w).
- #18 tech-debt callout — TANGENT — paper titles and taxonomy (~50w).

## phase21

### phase21/coding-interview-patterns.json — TRIM  (total ~3,845, est. removable ~470)
- #0 intro — DUP-IN — paragraph 2 (~220w) describes all nine patterns, which the subtitle and sections #3–#18 repeat. Cut ~200w.
- #2 "Patterns as Lenses" — DUP-IN — re-describes two pointers, fast/slow and backtracking before their sections (~100w).
- #20 "A brief history" callout — TANGENT — Floyd/Knuth, Zuse, Moore, Lee, Lehmer (105w).
- #21 execution callout — DUP-IN — the five mistakes are each section's "Common pitfall" (~60w).

### phase21/system-design-interview-framework.json — HEAVY  (total ~4,330, est. removable ~1,400)
This is the owner of the scaffold, but its steps re-teach the underlying topics.
- #0 intro — PADDING — paragraphs 3–4 preview the seven steps and "by the end" (~150w).
- #2 "Architect Before Builder" — DUP-IN — walks all seven steps again via building metaphors (~150w).
- #4 "Estimation" — DUP-X — the anchors list (owner: phase21/back-of-the-envelope-estimation #5/#6) (~120w).
- #7 "Data Model" — DUP-X — the seven-store selection list (owner: phase7/sql-nosql-cap, plus system-design-case-studies #17) (~120w).
- #9 "High-Level Design" — DUP-X — explains what a CDN, LB, cache and queue each are (owners: phase8 chapters). Keep the narration tip (~200w).
- #12 "Deep Dive" + #13 code explanation — DUP-X — re-teaches fan-out (case-studies #6), consistent hashing (consistent-hashing), WAL replication (phase7 database-storage-internals #11), token bucket / sliding window (rate-limiting) and Snowflake IDs. Replace with a list of targets and pointers (~380w).
- #15 "Bottlenecks and Trade-offs" — DUP-X — the cache-invalidation strategies (owner: caching-and-cdn #8) and the three pillars (owner: observability-basics) (~180w).
- #18 "Historical context" callout — TANGENT — 109w.

### phase21/back-of-the-envelope-estimation.json — TRIM  (total ~3,995, est. removable ~470)
- #0 intro — PADDING — the outline sentence listing every section (~60w).
- #3 "Latency Numbers" + #22 callout — DUP-IN/TANGENT — the Norvig → Dean → Colin Scott provenance is told twice (~120w).
- #19 "Common Mistakes" + #20 "How This Comes Up" + #21 callout + #23 key_takeaways — DUP-IN — about 760w restating #5–#8 (~290w).

### phase21/low-level-design-interview.json — TRIM  (total ~3,830, est. removable ~400)
- #3 "What LLD Rounds Look Like" — TANGENT — the Node 23.6 erasable-syntax / TS 5.8 flag aside (~60w).
- #21 "Common Mistakes" + #22 "How This Comes Up" + #23 callout + #25 key_takeaways — DUP-IN — about 800w. #23 restates #11 nearly verbatim (~340w).

### phase21/behavioral-interviews-star.json — TRIM  (total ~4,770, est. removable ~750)
- #0 intro — PADDING — the outline paragraph (~100w).
- #2 "Movie Trailer and Film Library" — DUP-IN — the film-library half pre-explains #16 "Story Bank" (~150w).
- #3 "Origins and Psychology" — TANGENT — Flanagan 1954, Janz PBDI 1982, Schmidt & Hunter meta-analyses. Keep the rubric paragraph (~200w).
- #8 "Ten Questions" — DUP-IN — Q1 duplicates #18 "Tell Me About Yourself", and Q3/Q4 are expanded again in #13/#11 (~150w).
- #19 pre-interview checklist — DUP-IN — restates the #16 steps (~100w).
- #20 key_takeaways — DUP-IN — (~50w).

### phase21/big-o-cheatsheet-review.json — HEAVY  (total ~4,865, est. removable ~1,300)
- #0 intro — PADDING — the outline paragraph (~100w).
- #2 "Growth Rate as Distance" + #5 "Complexity Hierarchy" — DUP-IN — the same tiers are explained twice, plus the #1 diagram (~180w).
- #7 "Data Structure Operation Cheatsheet" vs #11 tables callout — DUP-IN — 531w of prose that the table gives in full. Keep only the non-obvious notes (build-heap O(n), shift() trap) (~330w).
- #9 "Sorting Algorithm Cheatsheet" vs #11 table — DUP-IN/TANGENT — 662w. Bubble/selection detail and IntroSort/minrun internals are beyond interview need (~350w).
- #16 "Amortised Analysis" — TANGENT — the banker's-method proof, splay trees and inverse Ackermann (~100w).
- #18 "Real-World Application" — DUP-IN — the small-n insertion-sort point is a third telling (#9, #15) (~80w).
- #19 "Historical context" callout — TANGENT — Bachmann/Landau/Knuth (117w).
- #20 interview checklist — DUP-IN — restates #12 (~50w).

### phase21/mock-interview-strategy.json — HEAVY  (total ~5,310, est. removable ~1,550)
- #0 intro — PADDING — paragraph 3 is a ten-item table of contents (~150w). Paragraph 2 duplicates the analogy (~80w).
- #2 "The Concert Pianist Analogy" — PADDING — 259w for one point ("practise under observation") (~150w).
- #5 "The Five-Step Ritual" — PADDING — long justifications per step. Repeated by the #7 diagram and #11 timings (~150w).
- #6 "The Think-Aloud Technique" — PADDING — the "why it matters" paragraph (~100w).
- #15 "Common Anti-Patterns" — DUP-IN — anti-patterns 1, 2 and 4 restate #9 (silence), #5 step 4 and #5 step 5 (~200w).
- #17 "The Psychology of Nerves" — TANGENT — the prefrontal-cortex/cortisol explainer and the sleep blood-alcohol study (~150w).
- #19 "Real-World Relevance" — PADDING — 258w arguing interview skills transfer to the job (~200w).
- #20 history callout — TANGENT — Microsoft/Google brainteasers (112w). It also echoes system-design-framework #18.
- #21 callout — DUP-IN — the solo think-aloud habit repeats #6 "How to practice" (~60w).
- #22 key_takeaways — DUP-IN — (~50w).

## Batch summary
- Worst 3 by share: **phase8/caching-and-cdn** (~31%, ~1,650 words: re-teaches phase7's Redis caching patterns, TTL, eviction and stampede), **phase21/system-design-interview-framework** (~32%, ~1,400 words: its steps re-teach phase8/phase7 topics), **phase8/consistent-hashing** (~32%, ~1,450 words: ring mechanics explained 4×, plus DHT and language-library tangents). Close behind: scalability (~30%), mock-interview-strategy (~29%), how-llms-work (~28%), big-o-cheatsheet (~27%).
- Pattern 1, survey chapters: scalability, architecture-patterns and the system-design framework each spend 300–600 words per subtopic re-teaching material owned elsewhere (LB, queues, CDN, caching, rate limiting, circuit breaker). A 2–3 sentence recap plus a pointer would remove roughly 1,000+ words per chapter.
- Pattern 2, design-case tail: all seven phase8 "Design: X" chapters end with the same block of Common Mistakes, How This Comes Up (mid vs senior), two callouts and 250–300 words of takeaways. That is roughly 750–1,050 words each that restate the body. Merging it into one interview section plus short takeaways saves about 300–450 words per chapter, or about 2,700 words across the batch.
- Pattern 3, recurring filler: about 12 chapters carry a "brief history / historical context" callout (all TANGENT, about 100–135 words each). Most intros end with a table-of-contents paragraph that repeats the subtitle and section titles.
- Pattern 4, walkthroughs: the new walkthrough figures now duplicate an adjacent prose section almost step for step in rate-limiting, consistent-hashing, microservice-patterns, observability, system-design-case-studies and scalability. Shorten that prose rather than the figure. Separately, phase20 goes into model-internals depth (RoPE, SwiGLU, Chinchilla, FlashAttention) that a backend interviewee does not need.
