# sd-cases-b — File Storage & Sync, Web Crawler, Proximity, Job Scheduler

All four chapters: phase 8, week 63, icon `architecture`, interview-first scaffold
(requirements → estimation → API/interfaces + data model → HLD diagram + walkthrough → deep dives →
bottlenecks/failure modes/common mistakes → "How this comes up in interviews" with mid vs senior answer
and a sample sound bite), 2 callouts (warning + "numbers to have ready" tip), 10 takeaways, 10 quiz
questions with answers spread over A–D. 24–25 sections each. This is slightly over the ~18–23 target
because the scaffold steps plus 6–7 deep dives each needed their own section. I merged sections where
I could (API + data model, notification into sync, mistakes into bottlenecks).

Validators (all 0 errors): `validate-content` 4 topics 0 errors / 0 warnings; `validate-mermaid-diagrams`
17 diagrams 0 failed; `validate-translations vi` 4/4 0 errors (only the expected
"curriculum-titles out of sync" warning, which the lead handles with sync-translated-titles).

## 1. `phase8/file-storage-and-sync-system-design.json` — Design: File Storage & Sync
- Covers the two-plane split (content-addressed blocks in an object store, metadata sharded by namespace); fixed 4 MB chunks vs content-defined chunking (Rabin/Gear/FastCDC); dedup and the hash-as-proof trap (Dropbox "Dropship", 2011); mark-and-sweep GC with a grace period; presigned, multipart and resumable (tus/GCS) uploads; commit ordering with a revision CAS; the per-namespace journal + cursor sync protocol; notifications as a doorbell (short poll, long poll, WebSocket, APNs/FCM); conflicted copies; versioning; shared folders as mounted namespaces; cost levers (erasure coding, tiering, egress, LAN sync).
- Code: a Gear-hash CDC vs fixed chunking demo. I ran it on Node 23 and the output in the comments is real: fixed 0/129 chunks reused, CDC 89/90 reused. A client sync loop (concept; TypeScript syntax checked). A PostgreSQL schema + commit + delta, run on local PG 14 with seed data (CAS returned rev 8, journal 1001, delta returned the row).
- Verified: S3 max object size went from 5 TB to 50 TB in Dec 2025; multipart parts are 5 MiB–5 GiB, max 10,000 parts; single PUT ≤ 5 GB (AWS docs and the What's New post). SigV4 presigned URLs max out at 7 days, from memory (a long-standing limit). Dropbox 4 MB blocks, Magic Pocket (~2016) and the longpoll API are well known. I did not re-verify them on the web.
- Unsure: the cost line ("~$20/TB-month list") is rounded from S3 Standard's long-standing ~$0.023/GB. It is framed as approximate.

## 2. `phase8/web-crawler-system-design.json` — Design: Web Crawler
- Covers the Mercator front/back-queue frontier with a ready-time heap; partitioning by host; adaptive politeness, per-IP politeness, 429/503 + Retry-After; RFC 9309; DNS caching (Node `dns.lookup` uses the thread pool, `dns.resolve*` does not); URL normalization; Bloom filter sizing; SimHash near-dups (Manku et al. 2007: 64-bit, k=3, 8B pages) with the pigeonhole table trick; adaptive recrawl with conditional GET and IndexNow; traps, soft-404s, a JS rendering tier; WARC storage.
- Code: a per-host politeness min-heap, a URL normalization + Bloom filter demo and a SimHash demo. All three ran on Node 23 and the outputs in the comments are real. While testing I fixed a signed-int bug in my Bloom double hashing (`>>> 0`); the measured FPR is now 1.00%.
- Verified: RFC 9309 rules (Sept 2022). The 24 h cache limit, ≥ 500 KiB parse limit, 4xx = allow and 5xx = disallow are confirmed by search results that quote Google's docs. Google ignores crawl-delay and Bing honours it. I dropped Yandex because I recall it stopped honouring crawl-delay in 2018.
- Unsure: "~30% duplicates" is hedged as "figures around 30% are often quoted". "3 back queues per fetcher thread" is attributed to the Manning/Raghavan/Schütze description of Mercator.

## 3. `phase8/proximity-service-geospatial-design.json` — Design: Proximity Service (Geospatial)
- Covers read-heavy places vs write-heavy drivers. For places: the index estimate (~6.4 GB, so replicate rather than shard). For drivers: 500k updates/s, so an in-memory Redis store sharded by city plus a Kafka log.
- Index options: geohash (precision table, choosing a precision, the edge problem and the 8 neighbours, widening the search), quadtree sizing (~2 GB), S2 vs H3 plus a comparison table, PostGIS / Redis GEO / Elasticsearch.
- Matching: rank by ETA, atomic reservation with `SET NX PX`, offer with a timeout, durable assignment, batch matching. Caching is keyed by cell.
- Code: geohash encode/neighbours/haversine. It ran on Node 23, reproduces the standard vector `u4pruydqqvj`, and its Greenwich edge-case output (`gcpuzg` / `u10hb5`, 21 m) is real. PostGIS radius + KNN SQL. A matching-with-reservation concept (TypeScript syntax checked). Redis GEO commands sit in a bash fence in the prose.
- Verified: H3 res 7 ≈ 5.2 km² (Esri guide; matches the h3geo table). Res 8 ≈ 0.74 km² and res 9 ≈ 0.105 km² come from my memory of the official table and are written as "~". Redis `GEOSEARCH` is 6.2+ (with GEORADIUS deprecated), and the 6.2 `ZRANGE … BYSCORE` form is used. The geohash precision table is the standard one.
- Unsure: PostGIS isn't installed locally, so I could not run that SQL. It uses standard `ST_SetSRID(ST_MakePoint(lng, lat), 4326)::geography`, `ST_DWithin`, GiST and `<->`.

## 4. `phase8/distributed-job-scheduler-design.json` — Design: Distributed Job Scheduler
- Covers the due-time partial index; polling with `FOR UPDATE SKIP LOCKED` (Solid Queue/GoodJob/Que) vs a Redis sorted set (Sidekiq); a hashed timing wheel (Varghese & Lauck 1987), hierarchical wheels (Kafka, Netty) and the two-tier design; managed options (SQS delays ≤ 15 min, EventBridge Scheduler, Cloud Tasks).
- Leases and fencing: no-leader vs partition leases vs single leader; SQS visibility timeout (30 s default, 12 h max); fencing tokens for paused processes.
- Delivery: at-least-once plus idempotency (keys, unique constraints, state-guarded updates, same-transaction effects); full-jitter backoff; DLQ and poison messages.
- Cron semantics: time zones, DST, misfire policies (Quartz, K8s `startingDeadlineSeconds` and the 100-missed rule), K8s `concurrencyPolicy`, hashed minutes (Jenkins `H`).
- Operations: tenant fairness; schedule lag; dead man's switch; clock skew (the DB's `now()` as the one clock, monotonic clocks for local timeouts).
- Code: the PostgreSQL schema + claim/complete/fail/reaper SQL ran on PG 14. I also tested real concurrency: session A held a claim open while session B got the next rows without blocking. The timing wheel ran on Node 23 and the output in the comments is real. A worker-loop concept (TypeScript syntax checked).
- Verified from memory, not re-checked on the web: SKIP LOCKED (PG 9.5+, MySQL 8.0+), Solid Queue as the Rails 8 default, Sidekiq's 25 retries over about 3 weeks, the SQS limits, and the K8s CronJob rules.

## VI overlays
All four were created with `extract-translation-skeleton.mjs`, then fully translated. Code, inline code and the Redis fence are byte-identical (the validator checks this).
- Titles follow sd-cases-a's pattern: "Thiết kế: Lưu trữ & đồng bộ file (File Storage & Sync)", "Thiết kế: Web crawler", "Thiết kế: Dịch vụ tìm quanh đây (Proximity Service)", "Thiết kế: Distributed job scheduler".
- Terms kept in English: chunking, dedup, journal, cursor, lease, fencing token, visibility timeout, timing wheel, frontier, politeness, Bloom filter, SimHash, geohash, quadtree, soft state, misfire, DLQ, jitter, idempotent.
- Vietnamese renderings: "chuông cửa" (the doorbell metaphor), "giữ chỗ atomic" (reservation), "ghép chuyến" (matching), "lệch đồng hồ" (clock skew), "chạy chồng" (overlap), "đồng hồ đơn điệu (monotonic clock)" (glossed once).
- Unsure how to phrase: "soft state" (left in English); "misfire" (kept as the Quartz term); "dead man's switch" (kept in English).

## Notes for the lead
- Another agent shares the scratchpad and had a `sd/build.mjs`. I moved my work to `scratchpad/sd-cases-b/` and did not touch theirs.
- No files outside the 8 assigned content files and this report were modified.
