# Concept overlap map (same idea explained in several chapters)

Generated from section titles. Words = prose words in that section.

## TLS handshake — 5 chapters, 3029 words
- 534w phase6/http-dns.json #14 TLS: How HTTPS Actually Secures Traffic
- 323w phase6/http-dns.json #16 HTTPS in Production: The Practical Checklist
- 336w phase8/load-balancing.json #12 TLS Termination and Preserving Client Identity
- 421w phase16/cryptography-fundamentals.json #14 Hybrid Encryption and TLS: How It All Fits Together
- 254w phase16/tls-and-https-internals.json #3 The Two Cryptographic Worlds TLS Bridges
- 482w phase16/tls-and-https-internals.json #10 The TLS 1.3 Handshake: Step by Step
- 310w phase16/tls-and-https-internals.json #13 Cipher Suites: What Changed from TLS 1.2 to TLS 1.3
- 369w phase17/how-browsers-work.json #5 Step 2–3: TCP Handshake and TLS Negotiation

## event loop / microtasks / libuv — 7 chapters, 3809 words
- 304w phase5/processes-threads.json #19 The Event Loop: Single-Threaded Concurrency
- 419w phase5/system-calls-and-interrupts.json #20 How Node.js and libuv Use All of This
- 523w phase15/concurrency-vs-parallelism.json #5 Concurrency Mechanisms: Threads, Event Loops, Coroutines, and Actors
- 392w phase15/concurrency-vs-parallelism.json #14 The Event Loop in Depth: How Node.js Handles Concurrency
- 245w phase15/async-and-event-loop.json #6 Microtasks vs Macrotasks: The Two Queues
- 309w phase15/async-and-event-loop.json #15 The Node.js libuv Event Loop Phases
- 264w phase17/javascript-event-loop.json #6 The Microtask Queue: Priority Callbacks That Run to Completion
- 285w phase17/javascript-event-loop.json #15 Node.js Event Loop: The Same Idea, More Phases
- 268w phase22/nodejs-runtime-internals.json #7 Where process.nextTick and Microtasks Actually Run
- 238w phase22/nodejs-runtime-internals.json #10 The libuv Threadpool in Practice
- 268w phase22/nodejs-runtime-internals.json #14 Blocking the Event Loop: Causes, Symptoms, Detection
- 294w phase22/nodejs-production-debugging.json #14 Event Loop Delay and Event Loop Utilization

## cache stampede / thundering herd — 4 chapters, 1673 words
- 488w phase7/caching-and-search-stores.json #12 Cache Stampede and How to Prevent It
- 496w phase8/load-balancing.json #20 Retries, Timeouts and the Thundering Herd
- 458w phase8/caching-and-cdn.json #16 The Thundering Herd: Cache Stampedes and How to Prevent Them
- 231w phase23/rails-performance-caching-scaling.json #12 Low-Level Caching and Cache Stampedes

## idempotency — 7 chapters, 2967 words
- 473w phase8/message-queues-and-streaming.json #12 Idempotency Patterns for At-Least-Once Systems
- 192w phase8/notification-system-design.json #5 Step 3 — API: A Small, Idempotent Contract
- 378w phase8/notification-system-design.json #11 Deep Dive 2 — Idempotency, Dedup Keys and At-Least-Once Delivery
- 475w phase8/payment-and-ledger-system-design.json #5 Step 3 — API and Money: Every Write Carries an Idempotency Key
- 361w phase8/payment-and-ledger-system-design.json #10 Deep Dive 1 — Idempotency End to End, and the "Unknown" Outcome
- 193w phase8/ticket-booking-system-design.json #5 Step 3 — API: Hold, Then Book, Both Idempotent
- 359w phase8/distributed-job-scheduler-design.json #16 Deep Dive 4 — At-Least-Once, Idempotency, Retries and DLQs
- 301w phase14/distributed-systems-fundamentals.json #8 Idempotency: The Key to Safe Retries
- 235w phase23/rails-background-jobs-sidekiq.json #12 Idempotency: Every Job Runs At Least Once

## graceful shutdown / draining — 3 chapters, 909 words
- 296w phase8/load-balancing.json #13 Connection Draining and Graceful Shutdown
- 156w phase22/nodejs-concurrency-and-scaling.json #19 Graceful Shutdown Basics
- 457w phase22/nodejs-production-debugging.json #18 Graceful Shutdown in Kubernetes

## JWT / access tokens — 2 chapters, 1882 words
- 440w phase16/authentication-and-authorization.json #4 JSON Web Tokens (JWT): Stateless Authentication
- 441w phase16/authentication-and-authorization.json #15 Common JWT Attacks and Defenses
- 488w phase16/oauth2-and-openid-connect.json #12 Access Tokens vs Refresh Tokens: Lifetimes, Rotation, Revocation
- 513w phase16/oauth2-and-openid-connect.json #14 JWT vs Opaque Access Tokens and How an API Validates Them

## CAP / PACELC — 3 chapters, 1371 words
- 426w phase7/sql-nosql-cap.json #8 The CAP Theorem — What It Actually Says
- 302w phase14/distributed-systems-fundamentals.json #10 The CAP Theorem: Consistency, Availability, Partition Tolerance
- 305w phase14/distributed-systems-fundamentals.json #12 PACELC, System Models, and the FLP Impossibility Result
- 338w phase14/consistency-models.json #12 The CAP Theorem: Why You Cannot Have Everything

## B-tree / LSM / WAL — 3 chapters, 3236 words
- 478w phase3/balanced-search-trees.json #12 B-Trees: Balancing on Disk
- 431w phase3/balanced-search-trees.json #14 B+ Trees: Range Queries and the Linked Leaf Layer
- 365w phase7/acid-indexes.json #7 Durability — Surviving Crashes with the Write-Ahead Log
- 384w phase7/acid-indexes.json #12 B-Trees — The Index Structure Behind 99% of Database Indexes
- 447w phase7/database-storage-internals.json #6 B+ Trees: The Dominant Index Structure
- 336w phase7/database-storage-internals.json #8 LSM Trees: Optimizing for Writes
- 438w phase7/database-storage-internals.json #11 Write-Ahead Logging: The Universal Crash-Recovery Mechanism
- 357w phase7/database-storage-internals.json #19 Comparing B+ Trees and LSM Trees: The Full Picture

## isolation / MVCC — 5 chapters, 3168 words
- 434w phase7/acid-indexes.json #5 Isolation — Concurrent Transactions and Their Anomalies
- 264w phase7/acid-indexes.json #10 MVCC — How Modern Databases Achieve High Concurrency
- 523w phase7/transaction-isolation-levels.json #7 The Four Isolation Levels in Detail
- 435w phase7/transaction-isolation-levels.json #9 MVCC: How PostgreSQL Implements Isolation Without Locking
- 414w phase7/transaction-isolation-levels.json #14 Serializable Snapshot Isolation: How PostgreSQL Detects Cycles
- 299w phase7/transaction-isolation-levels.json #18 Isolation Levels Across Different Databases
- 292w phase7/database-storage-internals.json #16 MVCC: Multi-Version Concurrency Control
- 279w phase9/strategy.json #14 Testing Strategies in Isolation and Testing the Context
- 228w phase22/nodejs-concurrency-and-scaling.json #8 child_process: Other Programs, Full Isolation

## N+1 — 4 chapters, 1465 words
- 437w phase7/sql-queries-and-joins.json #18 From Application Code: N+1 Queries and SQL Injection
- 275w phase8/api-design-styles.json #8 GraphQL Resolvers, N+1, and DataLoader
- 445w phase22/nodejs-backend-frameworks-and-patterns.json #14 ORMs and Query Builders, and the N+1 Problem
- 308w phase23/activerecord-querying-and-n-plus-one.json #5 N+1: How It Happens and How to Catch It

## rate limiting — 4 chapters, 1851 words
- 355w phase8/scalability.json #17 Rate Limiting and Graceful Degradation
- 335w phase8/rate-limiting.json #3 Algorithm 1: Token Bucket — The Industry Standard
- 300w phase8/rate-limiting.json #11 Distributed Rate Limiting: Why Redis Is Non-Negotiable
- 292w phase8/rate-limiting.json #12 Multi-Dimensional Rate Limiting: Stacking Policies
- 335w phase8/ticket-booking-system-design.json #13 Deep Dive 3 — Flash Sales: Virtual Waiting Room, Rate Limits and Bots
- 234w phase23/rails-security-and-testing.json #9 Secure Headers, Rate Limits and Security Tooling

## CDN — 4 chapters, 1703 words
- 315w phase8/scalability.json #14 CDN Architecture — Pushing Content to the Edge
- 455w phase8/caching-and-cdn.json #10 CDN Architecture: Edge Nodes and PoPs
- 315w phase8/caching-and-cdn.json #13 CDN Cache Keys, Vary, and Cache Poisoning
- 237w phase9/proxy.json #2 The Bank Teller, the Spokesperson, and the CDN
- 381w phase17/web-performance-optimization.json #16 CDN Architecture: Bringing Content Closer to Users

## cookies / CORS — 3 chapters, 2379 words
- 413w phase16/authentication-and-authorization.json #16 Session Security: Cookies, CSRF, and Secure Defaults
- 382w phase16/oauth2-and-openid-connect.json #16 Where Tokens Live in a Browser: localStorage, Memory, Cookies, BFF
- 655w phase17/http-caching-cookies-cors.json #9 Cookies: How They Work and Why Security Flags Exist
- 277w phase17/http-caching-cookies-cors.json #12 CORS: The Same-Origin Policy and Why It Exists
- 303w phase17/http-caching-cookies-cors.json #13 CORS: Simple Requests vs. Preflight Requests
- 349w phase17/http-caching-cookies-cors.json #15 CORS Headers Reference and Credentials

## replication — 5 chapters, 3312 words
- 370w phase7/sql-nosql-cap.json #14 Replication: Scaling Reads and Surviving Failures
- 336w phase8/consistent-hashing.json #10 Replication with Consistent Hashing
- 370w phase14/distributed-systems-fundamentals.json #15 Replication: How Data Stays Alive Across Node Failures
- 407w phase14/consensus-raft-paxos.json #7 Raft: Log Replication in Detail
- 442w phase14/replication-and-partitioning.json #3 Leader-Follower Replication: The Dominant Model
- 316w phase14/replication-and-partitioning.json #5 Replication Lag and Consistency Models
- 292w phase14/replication-and-partitioning.json #7 Multi-Leader Replication: Writing Across Data Centers
- 468w phase14/replication-and-partitioning.json #8 Leaderless Replication: Dynamo-Style Quorums
- 311w phase14/replication-and-partitioning.json #19 Combining Replication and Partitioning in Production

## sharding — 4 chapters, 1561 words
- 436w phase7/sql-nosql-cap.json #12 Sharding: Scaling Writes Horizontally
- 298w phase7/caching-and-search-stores.json #19 Elasticsearch Architecture: Shards, Replicas, and the Distributed Index
- 619w phase8/scalability.json #10 Database Scaling — Read Replicas and Sharding
- 208w phase23/rails-performance-caching-scaling.json #17 Horizontal Sharding in Rails

## cache patterns / invalidation / TTL / eviction — 16 chapters, 7474 words
- 268w phase4/math-for-algorithms.json #10 Fermat's Little Theorem and Why 10^9+7 Is Special
- 369w phase5/virtual-memory.json #13 Swap Space and Page Eviction
- 308w phase7/caching-and-search-stores.json #5 TTL and Cache Expiry: The Art of Staleness
- 395w phase7/caching-and-search-stores.json #6 Eviction Policies: What Happens When Redis Runs Out of Memory
- 389w phase7/caching-and-search-stores.json #10 Cache Patterns: Cache-Aside, Write-Through, and Write-Behind
- 431w phase7/caching-and-search-stores.json #22 Cache Invalidation: The Hardest Problem in Caching
- 353w phase8/caching-and-cdn.json #4 Caching Strategies: The Three Patterns
- 337w phase8/caching-and-cdn.json #6 TTL: Time-to-Live and the Staleness Tradeoff
- 429w phase8/caching-and-cdn.json #8 Cache Invalidation: The Hardest Problem
- 340w phase8/caching-and-cdn.json #19 Cache Eviction Policies: What Gets Dropped When the Cache is Full
- 315w phase8/notification-system-design.json #19 Step 7 — Bottlenecks, Failure Modes and Scaling
- 388w phase8/payment-and-ledger-system-design.json #21 Step 7 — Consistency Choices, Bottlenecks and Scaling
- 390w phase8/ticket-booking-system-design.json #19 Step 7 — Consistency vs Availability, Bottlenecks and Scaling
- 381w phase8/file-storage-and-sync-system-design.json #21 Step 7 — Bottlenecks, Failure Modes and Common Mistakes
- 339w phase8/web-crawler-system-design.json #20 Step 7 — Scaling, Bottlenecks and Common Mistakes
- 268w phase8/proximity-service-geospatial-design.json #19 Step 7 — Bottlenecks, Failure Modes and Common Mistakes
- 280w phase8/distributed-job-scheduler-design.json #21 Step 7 — Bottlenecks, Failure Modes and Common Mistakes
- 364w phase18/infrastructure-as-code.json #10 Immutable Infrastructure: Cattle, Not Pets
- 469w phase21/system-design-interview-framework.json #15 Step 7 — Bottlenecks and Trade-offs: The Honest Review
- 163w phase22/nodejs-streams-buffers-backpressure.json #1 A Bottling Line With Sensors
- 220w phase22/nodejs-concurrency-and-scaling.json #12 Promise.all, allSettled, race, any: Picking the Right Combinator
- 278w phase23/rails-performance-caching-scaling.json #3 Find the Bottleneck Before You Fix Anything

## HTTP caching headers — 3 chapters, 877 words
- 392w phase17/http-caching-cookies-cors.json #3 HTTP Caching: The Cache-Control Header in Depth
- 301w phase17/web-performance-optimization.json #14 HTTP Caching: Making Repeat Visits Free
- 184w phase23/rails-performance-caching-scaling.json #8 HTTP Caching: ETags and Conditional GET

## garbage collection — 4 chapters, 2086 words
- 278w phase1/week3-data-representation-program-execution.json #19 Garbage Collection: Automatic Memory Management
- 360w phase2/memory-stack-heap.json #5 The Heap: Flexible, Long-Lived, and GC-Managed
- 350w phase2/memory-stack-heap.json #13 Garbage Collection: How the Heap Cleans Itself
- 314w phase2/garbage-collection.json #3 Reachability and GC Roots
- 358w phase2/garbage-collection.json #7 Tracing GC: Mark-Sweep, Mark-Compact, and Copying
- 426w phase22/nodejs-runtime-internals.json #16 V8 Heap and Garbage Collection

## circuit breaker / retries / backoff — 5 chapters, 2454 words
- 496w phase8/load-balancing.json #20 Retries, Timeouts and the Thundering Herd
- 452w phase8/microservice-patterns.json #3 Pattern 1 — Circuit Breaker: Stopping Cascades Before They Happen
- 453w phase8/notification-system-design.json #14 Deep Dive 3 — Providers: Retries, Backoff and Failover
- 359w phase8/distributed-job-scheduler-design.json #16 Deep Dive 4 — At-Least-Once, Idempotency, Retries and DLQs
- 301w phase14/distributed-systems-fundamentals.json #8 Idempotency: The Key to Safe Retries
- 393w phase14/distributed-systems-fundamentals.json #17 Practical Patterns: Retries, Circuit Breakers, and Backpressure
