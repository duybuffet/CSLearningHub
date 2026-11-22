# node-b report: Node production debugging, frameworks & patterns

Files (EN + VI):
- `src/content/phase22/nodejs-production-debugging.json` and `src/content/vi/phase22/nodejs-production-debugging.json`
- `src/content/phase22/nodejs-backend-frameworks-and-patterns.json` and `src/content/vi/phase22/nodejs-backend-frameworks-and-patterns.json`

Validators: `validate-content` 0 errors, 0 warnings. `validate-mermaid-diagrams` 9/9 diagrams parse. `validate-translations vi` 0 errors for both. The only warning is "curriculum-titles out of sync", which the lead's sync step clears.

## 1. Debugging Node.js in Production (26 sections, 5 diagrams, 4 code, 1 callout, 10 quiz)
- Covers: the operational vs programmer error model; current uncaughtException/unhandledRejection behavior and crash-and-restart; exit codes 1/137/143; async stack traces and AsyncLocalStorage; leak causes (caches, listeners, closures, timers, off-heap Buffers); the three-snapshot heap workflow and capture flags; CPU profiling, flame graph reading and tool status; event loop delay and ELU; a p99 playbook (pools, libuv, GC, downstream, CFS throttling); graceful shutdown on k8s (preStop, PID 1, keepAliveTimeout vs ALB); pino and liveness/readiness/startup probes; mid vs senior interview answers.
- It runs 26 sections, a bit over the ~23 target. Every section covers a topic from the task, so I didn't cut any.
- Verified:
  - Node 15+ `--unhandled-rejections=throw` and exit code 1, run on Node 23.
  - Under ESM top-level await, a rejection right after `await` reached `uncaughtException` (origin `unhandledRejection`), not the `unhandledRejection` listener. I worked around it by triggering the demo rejection in a timer. This edge case is not discussed in the text.
  - `server.close()` closes idle connections since v19, and `closeAllConnections` is 18.2+ (nodejs.org/api/http).
  - `keepAliveTimeout` defaults to 5000 ms (checked locally).
  - AsyncLocalStorage defaults to AsyncContextFrame in Node 24 (v24.0.0 release notes).
  - The Clinic.js README says "not being actively maintained" (gh API on clinicjs/node-clinic). 0x was last pushed in Sep 2025.
  - Node 26 enters LTS in Oct 2026 and the release schedule changes from 27 (nodejs.org blog).
  - All 5 JS snippets were run and their outputs match the explanations: error model, ALS, leaks (195.3 MB arrayBuffers, MaxListeners warning), event loop lag (p99 ~155–160 ms, ELU 30%), and graceful shutdown (tested with curl and SIGTERM).
- Unsure, so I stated these without a version: the k8s native `sleep` preStop action ("newer Kubernetes versions"), and the containers default for `--max-old-space-size`. I gave the 75%-of-limit advice instead.

## 2. Node.js Frameworks & Backend Patterns (23 sections, 4 diagrams, 3 code, 1 callout, 10 quiz)
- Covers: an Express/Fastify/NestJS/Hono comparison table; Express 5 changes; the middleware, Fastify hook and Nest lifecycle order; "parse, don't validate" with zod 4, JSON Schema and Standard Schema; controller/service/repository layering; Nest DI (scopes bubbling up, tokens) vs factory functions and a composition root; erased types and native type stripping; ORM table and N+1; sessions vs JWT; config/secrets; testing; versioning; interview answers.
- Verified:
  - Express 5.1 became npm `latest` on 2025-03-31, v4 is in maintenance, Node 18+ required (expressjs.com blog). npm now shows express 5.3.0 and latest-4 4.22.3.
  - I ran these against Express 5.3.0: async throw reaches the error middleware, `/*splat` gives an array, `{/:id}`, an unnamed `/old/*` throws "Missing parameter name", and assigning `req.query` throws in ESM.
  - Fastify benchmark numbers (79k/54k GET, 47k/28k POST, labelled "illustrative") come from fastify.dev/benchmarks.
  - Type stripping: default-on in 23.6/22.18, stable in 25.2/24.12, `--experimental-transform-types` removed in v26, decorators unsupported, tsconfig ignored (nodejs.org/api/typescript.md). The parameter-property failure (`ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX`) was reproduced locally.
  - Prisma 7 (2025-11-19) is Rust-free and needs driver adapters (prisma.io changelog).
  - TypeORM 1.0 shipped 2026-05-19 and Drizzle 1.0 is still RC with 0.45.x stable (npm time / dist-tags).
  - NestJS 12 (ESM, Standard Schema, Vitest default for ESM projects) comes from InfoQ Oct 2026. NestJS 11 made Express 5 the default (Nest migration guide). npm @nestjs/core latest is 12.6.0.
  - The zod 4 messages in the explanation ("Invalid UUID", "Too small: expected number to be >=1") are real output.
  - The node:test TS file and the N+1 demo were run (51 vs 2 queries).
- Unsure: Prisma's npm `latest` tag shows 8.0.0-rc.34, which is odd, so I didn't name a Prisma version beyond 7. Vitest versions are not stated.

## VI terms / glosses
- Kept in English: operational/programmer error, uncaught exception, unhandled rejection, heap snapshot, flame graph, event loop delay/utilization, graceful shutdown, drain, readiness/liveness, guard/pipe/interceptor, composition root, eager loading, type stripping, erasable syntax.
- Phrasing choices: "crash rồi restart"; "hình răng cưa / bậc thang" for the heap shapes; "cao nguyên rộng" for wide flame-graph plateaus; "parse, don't validate" kept in English as a slogan; "lan ngược lên" for Nest scope bubbling.
- Numbers kept with English separators (20,000; 2,000) per the brief.
