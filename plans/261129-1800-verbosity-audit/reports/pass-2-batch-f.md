# Pass 2 (one owner per concept): batch-f (phase16, phase17, phase18)

Words are prose only (section content, explanations and items, without code), counted against HEAD.
I edited EN and vi together, refreshed the vi `sourceHash` and the EN `readTime`, and validated each file on its own: 1 topic checked, 0 errors, 0 warnings in both validators.
This run resumed an earlier one. Its crypto-fundamentals work (#12, #14, #15) and the facts it added to the hashing owner (#3, #5, #14) were correct, so I kept them and refreshed their hashes.

**Total: 63,136 → 57,625 words (−5,511)** across 15 chapters. Three owner chapters grew because they received facts.

## Per chapter

| Chapter | Before → after | What was condensed → owner |
|---|---|---|
| phase16/cryptography-fundamentals | 4,550 → 3,948 | (earlier run) #12 signatures → recap + [Hashing & Digital Signatures]. #14 TLS 1.3 handshake bullets → paragraph + [TLS & HTTPS Internals]; hybrid steps and HKDF kept. #15 hashing → recap + hashing link |
| phase16/hashing-and-digital-signatures (owner) | 4,009 → 4,151 | Received Merkle trees and commitments, Flame/MD5, Git SHA-1→SHA-256, BLAKE2/3, RFC 6979, Ed25519 constant-time |
| phase16/tls-and-https-internals | 4,427 → 4,164 | #3 symmetric vs asymmetric → recap + [Cryptography Fundamentals]; AEAD kept. #4 6-step ECDH math → recap; key_share, PQ hybrid, HelloRetryRequest, HKDF and forward secrecy kept |
| phase16/authentication-and-authorization | 4,314 → 3,953 | #6 OAuth → one paragraph + [OAuth 2.0 & OpenID Connect]. #4 localStorage/BFF → short + oauth2 link. #11 password hashing → recap + hashing link; NIST 800-63B-4 and dummy-hash kept. #17 grant-type callout shortened. **Owner of CSRF:** #16 received SOP read-vs-write, CSRF token details (256-bit, constant-time), Origin and Sec-Fetch-Site checks, and server-side logout |
| phase16/owasp-top-ten | 3,873 → 3,452 | #8 CSRF → attack + 3 defences recap + [Authentication & Authorization]. #13 A07: password storage, sessions and MFA → one paragraph with links; credential stuffing, HIBP and the ranking history kept. **Owner of Capital One:** #10 received the WAF/over-permissive-role/IMDSv2 details |
| phase16/secure-coding-practices | 4,861 → 4,045 | #11 dependency security (825w) → 4-bullet recap + [Threat Modeling & Supply-Chain Security]. #15 SDL STRIDE example → link. #9 AuthN/AuthZ/IDOR → short + [OWASP Top 10]. #13 IDOR and timing → short + links. #16 OWASP list dropped and mapping kept. #7 OIDC federation and push protection condensed |
| phase16/threat-modeling-and-supply-chain-security (owner) | 6,438 → 6,469 | #16 received the package-vetting heuristics (downloads, last publish, install scripts, small packages) |
| phase17/how-browsers-work (survey → map) | 3,937 → 2,484 | #3 DNS → [HTTP, HTTPS & DNS]; dns-prefetch and the HTTPS/SVCB record kept. #5 TCP/TLS → [TCP / UDP] and TLS links; RTT numbers, 0-RTT, preconnect and QUIC kept. #6 HTTP versions condensed; TTFB, 103 and domain sharding kept. #8 parsing and #10 defer/async → recap + [DOM & Rendering Pipeline]. V8 tiers → [Interpreters and Compilers]. #12/#13/#14 render tree, layout and paint → recaps; code block kept. #17 CRP fixes → link; resource hints and FCP/LCP kept |
| phase17/dom-and-rendering-pipeline (owner) | 3,827 → 4,016 | Received the LayoutObject/no-literal-render-tree note (#6), Skia/WebRender (#9), filter/mask/clip-path promotion and layers ≠ stacking contexts (#10), 120 Hz = 8.33 ms (#13), and defer document order, async order, `type="module"`, modulepreload and document.write (#16) |
| phase17/javascript-event-loop | 3,335 → 2,707 | #3 call stack, #8 async/await → recaps + [Async & Event Loop]. #6 microtasks: sources and why condensed; starvation and the render angle kept. #10 layout thrashing → DOM link. #15 Node phases → 3 sentences + [Node.js Runtime Internals] |
| phase17/http-caching-cookies-cors | 3,647 → 3,628 | #9 the CSRF explanation inside SameSite → clause + auth link |
| phase17/web-performance-optimization | 4,124 → 3,497 | #7 CRP → recap + DOM link. #14 caching → recap of directives and per-asset strategy + [HTTP Caching, Cookies & CORS]. #16 CDN → recap + [Caching & CDN]. #18 INP: main thread, Web Workers and thrashing condensed; INP 3 parts, LoAF, scheduler.yield/postTask, TBT and debounce kept |
| phase18/cloud-computing-fundamentals (survey) | 4,078 → 3,589 | #9 Capital One → one sentence + OWASP link; Equifax kept. #13 core services → bullet map + [Compute, Storage & Networking]; eleven nines and IAM kept. #17 serverless → 2 paragraphs + [Serverless Computing] |
| phase18/compute-storage-networking | 3,881 → 3,708 | #4 containers → recap + [Docker & Containers]; managed K8s (EKS/GKE/AKS, Autopilot) and statelessness kept. #14 LB intro and health checks → recap + [Load Balancing]; ALB/NLB/GWLB mapping kept |
| phase18/serverless-computing | 3,835 → 3,814 | #7 queue decoupling and #11 idempotency → shorter + [Message Queues & Streaming]. #13 structured logging → [Logging & Distributed Tracing] |

I made no DUP-X changes to oauth2, websockets, docker, kubernetes or IaC. The only k8s dockershim mention is a node-component sentence (~40 words), so I kept it.

## Facts for other owners (kept in batch-f, missing from the out-of-batch owner)

- **phase6/http-dns**: lacks **domain sharding**, which is harmful under HTTP/2 and asked in a quiz; it stays in how-browsers #6. It also lacks **103 Early Hints** and **TTFB**, which how-browsers keeps on purpose.
- **phase6/tcp-udp**: lacks the RTT scale table (LAN <1 ms, region 10–30 ms, intercontinental 100–200 ms, satellite 500 ms+); it stays in how-browsers #5.
- **phase8/caching-and-cdn**: lacks the CDN extras: TLS termination at the edge, HTTP/2 and HTTP/3 toward an HTTP/1.1 origin, and Brotli/gzip at the edge. They stay in web-performance-optimization #16.
- **phase15/async-and-event-loop**: lacks **`MutationObserver`** as a microtask source (asked in a quiz). It stays in javascript-event-loop #6, which is its browser-specific home anyway.

## Owner facts applied

These were added to the owner chapters in EN and vi. The vi `sourceHash` was refreshed, and the EN `readTime` was recomputed (only owasp changed, ~17 → ~18 min).

- **phase15/async-and-event-loop #6**: `MutationObserver` callbacks (browsers) added to the list of microtask sources.
- **phase16/owasp-top-ten #3**: added tagged-template SQL libraries (postgres.js, Slonik, Drizzle `sql`), `format('%I')`/`quote_ident` for identifiers built inside Postgres, and escaping `%`/`_` in `LIKE`.
- **phase16/tls-and-https-internals #19**: new "Mixed content" item covering blocked active content, auto-upgraded media, and `upgrade-insecure-requests`.
- **phase17/http-caching-cookies-cors #3**: `CDN-Cache-Control` (RFC 9213) and `Surrogate-Control` added to the `s-maxage` bullet.
- **phase17/websockets-and-sse #15**: in the sticky-sessions item, Socket.IO's long-polling fallback needs stickiness, and load is uneven after a deploy or scale-out.
- **phase22/nodejs-runtime-internals**:
  - #4: added the `eventfd`/pipe wake-up, and replaced the io_uring sentence (libuv 1.45; off by default since early 2024; `UV_USE_IO_URING=1`).
  - #16: added a `--expose-gc` line to the flags block.
  - Skipped: `dns.resolve*()` via c-ares (#4) and the ESM top-level exception (#7) were already present.
- **phase23/activerecord-querying-and-n-plus-one #8**: added a paragraph on N+1 fixes in other ORMs (Django, Hibernate/JPA, Prisma, SQLAlchemy, DataLoader, nplusone/django-debug-toolbar).
