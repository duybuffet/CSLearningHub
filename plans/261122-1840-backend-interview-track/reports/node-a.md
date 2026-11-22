# node-a — Node.js runtime, streams, concurrency (phase 22, week 64)

Files (EN + VI overlay each):
- `src/content/phase22/nodejs-runtime-internals.json`: 23 sections, 4 diagrams, 4 code, answers CAACBDBBDC
- `src/content/phase22/nodejs-streams-buffers-backpressure.json`: 23 sections, 4 diagrams, 4 code, answers BCBDCAADCB
- `src/content/phase22/nodejs-concurrency-and-scaling.json`: 23 sections, 4 diagrams, 4 code, answers BCBADDCADC
- `src/content/vi/phase22/` with the same three slugs

Validators: `validate-content` 0 errors / 0 warnings, `validate-mermaid-diagrams` 4/4 parsed for each file, `validate-translations` 0 errors for each file. The only warning is "curriculum-titles out of sync", which goes away when the lead runs `sync-translated-titles`.

I ran every code block with `node` (v23.11.1), extracted straight from the final JSON. Each output comment matches what the run printed. Where the output depends on timing, the comment says so (pbkdf2 waves, the plain-`++` count, ms values).

## 1. Node.js Runtime Internals
- Covers: the V8 / libuv / bindings layers; what "single-threaded" really means (thread count); kernel readiness vs threadpool (fs, dns.lookup vs dns.resolve/c-ares, crypto, zlib); exact loop order with the libuv 1.45 change; poll timeout; ref/unref; when nextTick and microtasks drain (after every callback) and why nextTick exists; setImmediate vs setTimeout nondeterminism, including from inside setImmediate; threadpool sizing and the DNS trap; detecting a blocked loop (monitorEventLoopDelay, ELU, --cpu-prof, --trace-sync-io); the V8 generational GC, off-heap Buffers and heap limits in containers; CJS vs ESM table, require(esm), dual package hazard, type stripping; LTS table; interview Q&A.
- Code: phase ordering inside an I/O callback (deterministic, checked over 30 runs), threadpool saturation with pbkdf2 at 4 vs 16 threads, a loop-delay histogram plus ELU, and a CJS/ESM interop listing (all five files run).
- Verified:
  - Release schedule: `github.com/nodejs/Release/schedule.json`. v26 Lithium is Active LTS from 2026-10-28 to EOL 2029-04-30. v24 Krypton has been in maintenance since 2026-10-20 (EOL 2028-04-30). v22 Jod reaches EOL 2027-04-30. v20 reached EOL 2026-04-30.
  - New annual schedule from Node 27: nodejs.org blog post "Evolving the Node.js Release Schedule", plus InfoQ.
  - require(esm): nodejs.org/api/modules.html (v26 docs). Unflagged in 23.0/22.12/20.19, no warning since 23.5/22.13/20.19, stable in 25.4. Throws ERR_REQUIRE_ASYNC_MODULE for top-level await.
  - UV_THREADPOOL_SIZE default 4 and the list of APIs that use the pool: nodejs.org/api/cli.html.
  - Type stripping on by default in 23.6/22.18, stable in 25.2/24.12. `--max-old-space-size-percentage` exists. `--heapsnapshot-near-heap-limit` is no longer experimental. Source: same cli page.
  - libuv 1.45 (Node 20) runs timers after poll, plus once before the loop: Node "event loop, timers and nextTick" guide.
  - Default heap is cgroup-aware, roughly 50% of the container limit, capped: Red Hat developer article "Node.js 20+ memory management in containers". I worded this loosely as "roughly half, version-dependent cap".
- Unsure / hedged: the 1024 pool maximum (libuv source, from memory); the io_uring default-off status (described as "experimental, disabled by default", with no version given); the V8 tier names (Sparkplug/Maglev/TurboFan).

## 2. Streams, Buffers & Backpressure
- Covers: Buffer rules (byte vs character length, encodings, split multi-byte characters, subarray views, alloc vs allocUnsafe, MAX_STRING_LENGTH); the four stream types; Readable modes and what highWaterMark means; the write()/'drain' contract and end-to-end TCP backpressure; pipe vs pipeline; three ways to write a Transform and object mode; async iteration; Web Streams interop; three designs (CSV import, presigned URL vs streaming S3 proxy with lib-storage, NDJSON export from a DB cursor); memory blow-up patterns; interview Q&A.
- Code: Buffer pitfalls, backpressure ignored vs respected (10000 KiB vs 4 KiB), a 100k-row CSV import pipeline of async generators with error propagation, and a runnable upload proxy (fetch with `duplex: 'half'`) plus NDJSON export.
- Verified:
  - Default highWaterMark is 64 KiB for byte streams since v22.0.0 (16 KiB on Windows) and 16 in object mode: nodejs.org/api/stream.html, and confirmed locally.
  - Readable.fromWeb/toWeb and Writable.toWeb were marked stable in 24.0/22.17. pipeline accepts web streams since 19.7/18.16. readable.map/filter/toArray are still experimental. stream.compose was marked stable in v26.2.0. Source: stream docs.
  - MAX_STRING_LENGTH = 536,870,888: checked locally.
- Unsure: the S3 facts (5 MiB minimum part size; lib-storage `partSize` / `queueSize`) come from memory. I left out the default values and the maximum object size.

## 3. Concurrency & Scaling in Node.js
- Covers: the CPU-ceiling math (1000 / CPU-ms) and diagnosing with ELU; a tool decision diagram; worker_threads (costs, structured clone, transfer, errors, resourceLimits, when they don't help, e.g. sharp/bcrypt); SharedArrayBuffer and Atomics; the child_process API table and the injection risk; cluster/PM2 vs one process per pod in Kubernetes; bounding outgoing concurrency; a Promise combinator table with the cancellation caveat; single-thread races (check-then-act, lost update, duplicate init, stampede) and fixes from in-process up to the DB; pg pool facts and fleet-level sizing math; graceful shutdown basics (points to the "Debugging Node.js in Production" chapter for depth); interview Q&A.
- Code: a minimal worker pool vs work on the main thread, a SharedArrayBuffer race vs Atomics, a p-limit-style limiter with allSettled/all/race/any, and check-then-act race / mutex / atomic update. I also ran the SIGTERM shutdown snippet with a live request and kill -TERM: the request completed, the pool closed, exit code 0.
- Verified:
  - npm registry (`npm view`): piscina 5.3.2, p-limit 7.3.3 (`type: module`, ESM-only), pg 8.23.1.
  - From memory and widely documented: pg Pool `max` default 10, Postgres max_connections default 100, cluster round-robin default except on Windows, http.Agent maxSockets Infinity, global agent keep-alive since Node 19, server.closeIdleConnections since 18.2, K8s grace period 30 s.

## VI terms glossed
"cooperative (hợp tác)", "bump (chỉ tăng con trỏ)", "generational → phân thế hệ", "preempt → ngắt". Everything else is kept in English per the brief: event loop, threadpool, backpressure, stream, chunk, pipeline, worker, pool, race condition, fan-out, replica, drain. EN titles became "Bên trong runtime Node.js (Node.js Runtime Internals)", "Stream, Buffer và Backpressure" and "Concurrency và scaling trong Node.js". Code-block labels use "Ví dụ" / "Khái niệm", matching the existing VI files.
