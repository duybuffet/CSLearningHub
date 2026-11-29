# Verbosity audit: batch-f (phase16, phase17, phase18)

These word counts are for prose only: section content, code-block explanations, captions and walkthrough step text. Code and mermaid are not counted. Each chapter's prose was read in full, and owner chapters outside the batch were checked by section title.

## phase16

### phase16/cryptography-fundamentals.json — HEAVY  (total ~5,080 words, est. removable ~1,270 words)
- #15 "Cryptographic Hashing: Integrity Without Secrecy" — DUP-X — re-teaches the hash properties, MD5/SHA-1 breaks, password hashing, HMAC and Merkle trees. Keep 3 sentences and a pointer. Owner: phase16/hashing-and-digital-signatures (#3, #5, #6, #10). ~250
- #12 "Digital Signatures: Authentication and Non-repudiation" — DUP-X — the ECDSA nonce/PS3 story, the "RSA vs ECDSA vs Ed25519" paragraph and the PKI chain are all covered in full in the owner. Owner: hashing-and-digital-signatures (#12, #14, #17). ~300
- #14 "Hybrid Encryption and TLS" — DUP-X — the bullet-by-bullet TLS 1.3 handshake and the list of removed suites/attacks. Keep the hybrid-encryption steps and HKDF, then point to the owner. Owner: phase16/tls-and-https-internals (#10, #13). ~200
- #5 "AES: How Symmetric Encryption Works" — TANGENT — round internals (SubBytes, ShiftRows, MixColumns, GF(2⁸), key schedule) are more than a backend engineer needs. Keep block size, modes and the GCM nonce limits. ~120
- #10 "ECC: Better Security with Smaller Keys" — TANGENT — curve-group math, double-and-add, and the history of NIST curve seeds and Dual_EC. ~130
- #3 "Hardness Problems" — DUP-IN — the "one-wayness (hashing)" paragraph repeats #15. ~60
- #16 code_concept — DUP-X — the password-hashing explanation is repeated in the hashing and auth chapters. ~60
- #19 callout "High-yield … interviews" — DUP-IN — a 7-bullet list that restates #20 key takeaways almost point for point. ~100
- #0 intro — PADDING — the last paragraph previews the chapter. ~50

### phase16/hashing-and-digital-signatures.json — TRIM  (total ~4,800 words, est. removable ~500 words)
- #19 "Common Misconceptions and Edge Cases" — DUP-IN — the bcrypt 72-byte limit (#6), ECDSA nonce reuse/PS3 (#14), "SHA-256 is not HMAC" (#10) and `===` timing (#9, #16) are each told a second time. Keep only "encryption vs hashing" and the blind index. ~200
- #20 callout "Historical context — the SHA family" — TANGENT — SHA-0 withdrawal and the history of the SHA-3 competition. ~100
- #5 "The Broken Algorithms: MD5 and SHA-1" — PADDING — the dated history and the "algorithms have lifespans" moral could be half the length. ~80
- #21 callout "Interview and production gotchas" — DUP-IN — repeats #10, #14 and #16. ~60
- #0 intro — PADDING — the closing roadmap paragraph. ~60

### phase16/tls-and-https-internals.json — TRIM  (total ~5,610 words, est. removable ~1,000 words)
- #4 "The Diffie-Hellman Key Exchange" — DUP-X — the six-step ECDH math repeats crypto-fundamentals #8. Keep the TLS-specific parts: key_share, the PQ hybrid, HelloRetryRequest and forward secrecy. Owner: phase16/cryptography-fundamentals #8. ~200
- #3 "The Two Cryptographic Worlds TLS Bridges" — DUP-X — symmetric vs asymmetric and AEAD are re-explained. Owner: cryptography-fundamentals (#0, #5). ~150
- #10 "The TLS 1.3 Handshake: Step by Step" — DUP-IN — the #12 walkthrough now shows the same six steps. Condense #10 to the details the walkthrough lacks: transcript-bound HKDF, 0-RTT and 425. ~150
- #14 "OCSP, Revocation, and Certificate Lifetime" — TANGENT — CRL vs OCSP vs stapling vs Must-Staple mechanics for a scheme the chapter itself says is being retired. Keep the "where revocation stands in 2026" and short-lifetime paragraphs. ~180
- #6 / #8 / #14 — DUP-IN — Certificate Transparency and revocation are each explained in all three sections. ~120
- #8 "The PKI Trust Hierarchy" — TANGENT — the DV/OV/EV validation tiers. ~80
- #20 callout "Historical context" — TANGENT — the SSL 2.0 → TLS 1.3 timeline and the IETF/ETSI politics. ~120

### phase16/authentication-and-authorization.json — TRIM  (total ~4,750 words, est. removable ~930 words)
- #6 "OAuth 2.0: Delegated Authorization" — DUP-X — 560 words of roles, the code flow, state, PKCE, RFC 9700 rules and ID vs access token. The OAuth chapter's own intro calls this the "one-paragraph version", so make it one paragraph with a pointer. Owner: phase16/oauth2-and-openid-connect (#3–#11). ~400
- #17 callout "OAuth 2.0 grant type selection guide" — DUP-X — owner: oauth2-and-openid-connect #5. ~110
- #11 "Password Storage" — DUP-X — bcrypt/scrypt/Argon2, salts, rainbow tables and timingSafeEqual. Keep the NIST 800-63B-4 policy and the dummy-hash compare. Owner: hashing-and-digital-signatures (#6, #7). ~200
- #4 "JSON Web Tokens" — DUP-X — the closing localStorage/HttpOnly/BFF paragraph. Owner: oauth2-and-openid-connect #16. ~100
- #16 "Session Security: Cookies, CSRF" — DUP-X — the SameSite Lax/Strict/None rules, Chromium defaults, sibling subdomains and Sec-Fetch-Site match owasp-top-ten #8 almost word for word. Keep fixation and timeouts. Owner: phase16/owasp-top-ten #8 (cookie flags: phase17/http-caching-cookies-cors #9). ~120

### phase16/oauth2-and-openid-connect.json — TRIM  (total ~7,400 words, est. removable ~1,000 words)
- #23 "How This Comes Up in Interviews" — DUP-IN — the "senior answer adds" bullets restate #4, #12, #14, #16 and #21. Keep the question list and the 90-second "Login with Google" outline. ~250
- #22 "Common Vulnerabilities and Mistakes" — DUP-IN — about 8 of its 13 bullets restate earlier sections (aud, state, redirect URI, mix-up, alg/jku, email linking, BFF/localStorage). ~200
- #26 key_takeaways — DUP-IN — 459 words, each item re-explaining its section. It could be half the length. ~150
- #7 "Authorization Code + PKCE, Request by Request" — DUP-IN — steps 1–8 now duplicate the #9 walkthrough. Keep the code blocks and the "why PKCE with a client secret" paragraph. ~120
- #25 callout "Spec status (late 2026)" — DUP-IN — repeats the RFC 9700 / OAuth 2.1 status from #0 and #5. ~80
- #24 callout "HttpOnly is not an XSS fix" — DUP-IN — repeats #16. ~60
- #0 intro — PADDING — the final roadmap paragraph. ~80
- #5 "Grant Types in 2026" — TANGENT — the device-flow polling details (`slow_down`, interval) and the JWT-bearer/SAML row. ~60

### phase16/owasp-top-ten.json — TRIM  (total ~4,700 words, est. removable ~840 words)
- #13 "A07:2025 Authentication Failures" — DUP-X — re-teaches password hashing, session fixation and regeneration, and TOTP vs passkey phishability. Keep credential stuffing and HIBP, and point to the owners for the rest. Owners: phase16/authentication-and-authorization (#3, #11, #12, #16) and hashing-and-digital-signatures #6. ~300
- #2 analogy "The Trusted Stranger, the Bulletin Board…" — PADDING — four analogies at about 90 words each. One or two would do. ~150
- #17 callout "Historical context — SSRF's rise and merge" — DUP-IN — retells Capital One and IMDS from #10. Capital One is also told in phase18/cloud-computing-fundamentals #9. ~110
- #18 callout "Common mistakes and interview gotchas" — DUP-IN — six points, each already made in its section. ~100
- #19 key_takeaways — DUP-IN — 415 words that re-explain each section. ~100
- #0 intro — PADDING — the final paragraph previews the five deep dives. ~80

### phase16/secure-coding-practices.json — HEAVY  (total ~5,230 words, est. removable ~1,450 words)
- #11 "Dependency Security: The Hidden Attack Surface" — DUP-X — 825 words on SCA, lockfiles/`npm ci`, event-stream, xz, chalk, Shai-Hulud, typosquatting, dependency confusion and install-script hardening. The threat-modeling chapter covers all of it in more depth. Keep about 150 words and a pointer. Owner: phase16/threat-modeling-and-supply-chain-security (#12, #14, #16, #19). ~600
- #15 "Secure Development Lifecycle" — DUP-X/PADDING — the STRIDE payment-API paragraph belongs to threat-modeling #6, and the per-phase lists are generic. ~200
- #9 "Defense in Depth" — DUP-IN/DUP-X — the WAF → validation → parameterized → privilege chain repeats intro #0, and the AuthN vs AuthZ/IDOR paragraph is owned by the auth chapter. ~180
- #13 "Common Misconceptions" — DUP-X — the IDOR paragraph (owner: owasp-top-ten #14) and the timing-attack/dummy-bcrypt paragraph (owner: authentication-and-authorization #11). ~180
- #16 callout "The OWASP Top Ten" — DUP-X — re-lists all ten 2025 categories. Owner: owasp-top-ten #0. ~120
- #2 analogy — PADDING — three analogies, one per practice. ~100
- #7 "Secrets Management" — DUP-X — the OIDC workload-federation and push-protection material. Owner: threat-modeling #20. ~70

### phase16/threat-modeling-and-supply-chain-security.json — TRIM  (total ~6,900 words, est. removable ~1,060 words)
- #12 "Part 2: The Software Supply Chain and What Went Wrong" — TANGENT — the 1,170-word table has 15 incidents, and 4–5 of them (ChainDrop, tensorlake/@subql, strutil-core, wfx-loot, agent-framework) arrive at lessons already taught by earlier rows. Keep about 7 archetypes, for example event-stream, dependency confusion, xz, tj-actions, chalk, Shai-Hulud and one 2026 CI case. These rows were added on purpose recently, so this cut is the user's call. ~550
- #23 "How This Comes Up in Interviews" — DUP-IN — the npm-worm, CI and SBOM answers restate #16, #19 and #20. ~200
- #24 key_takeaways — DUP-IN — the "Incidents" item re-lists the table. ~80
- #14 "Attack Types and Where They Enter" — DUP-IN — the incident examples repeat the lessons in #12. ~60
- #9 "Rating and Prioritizing Threats" — TANGENT — the DREAD history paragraph. ~60
- #19 "Provenance, Signing, SBOMs and SLSA" — TANGENT — the EO 14028 and EU CRA regulatory dates. ~60
- #0 intro — PADDING — the incident list duplicates the table. ~50

## phase17

### phase17/how-browsers-work.json — HEAVY  (total ~4,600 words, est. removable ~1,500 words)
- #5 "Step 2–3: TCP Handshake and TLS Negotiation" — DUP-X — the 3-way handshake, the TLS 1.3 handshake steps, 0-RTT replay and QUIC. Keep the RTT numbers and preconnect. Owners: phase6/tcp-udp #5, phase16/tls-and-https-internals #10. ~220
- #6 "Step 4–5: HTTP Request and the Server Response" — DUP-X — the HTTP/1.1 vs 2 vs 3 bullets and domain sharding. Keep TTFB and 103 Early Hints. Owner: phase6/http-dns #10. ~170
- #3 "Step 1: DNS Resolution" — DUP-X — the recursive resolution walk, root servers and DoH/DoT. Keep dns-prefetch and the HTTPS record. Owner: phase6/http-dns (#3, #7). ~180
- #13 + #14 "Layout" / "Paint and Compositing" — DUP-X — layout thrashing, layer-promotion triggers, the compositor thread and the 16.67 ms budget. Owner: phase17/dom-and-rendering-pipeline (#7, #9, #10, #13). ~280
- #12 "Step 9: Building the Render Tree" — DUP-X — display:none vs visibility, pseudo-elements and the LayoutObject note. Owner: dom-and-rendering-pipeline #6. ~180
- #8 "Step 6–8: Parsing HTML, CSS, and JavaScript" — DUP-X/TANGENT — the preload scanner and render-blocking rules repeat dom #3–#4, and the V8 tier list (Ignition → Sparkplug → Maglev → Turbofan) goes too deep. ~200
- #19 callout "A brief history of browser engines" — TANGENT — Trident, Gecko, KHTML, Blink lineage, market share and the DMA. ~150
- #2 analogy "Construction Crew" — PADDING — 8 stages at one paragraph each, which re-narrates the #1 diagram. ~120

### phase17/dom-and-rendering-pipeline.json — TRIM  (total ~4,540 words, est. removable ~860 words)
- #16 "Critical Rendering Path and Performance Optimisation" — DUP-X — inline critical CSS and defer/async again. Keep content-visibility, DOM size and right-to-left selectors. Owner: phase17/how-browsers-work (#10, #17). ~250
- #17 "Common Misconceptions" — DUP-IN — the opacity/display/visibility items repeat #6 and #18, and the will-change item repeats #10. ~130
- #2 analogy "Newspaper Printing Press" — PADDING — six stations that mirror the stage list. ~130
- #19 callout "Historical context" — TANGENT — the WebKit and Chrome compositor history. ~110
- #3 / #4 — DUP-X — parser-blocking scripts, the preload scanner and "script after stylesheet waits for CSSOM". Owner: how-browsers-work #8. ~100
- #20 callout — DUP-IN — the three-question jank diagnostic restates #13. ~60
- #0 intro — PADDING — the third paragraph previews the optimisations. ~80

### phase17/javascript-event-loop.json — HEAVY  (total ~4,050 words, est. removable ~1,130 words)
- #15 "Node.js Event Loop: The Same Idea, More Phases" — DUP-X — the six libuv phases, nextTick priority and setImmediate vs setTimeout. Owners: phase22/nodejs-runtime-internals (#5, #7, #9) and phase15/async-and-event-loop #15. Keep 2 sentences. ~230
- #8 "async/await: Syntax Sugar Over Promises" — DUP-X — the desugaring, Promise.all/allSettled and try/catch. Owner: phase15/async-and-event-loop #13. ~180
- #3 "The Call Stack" — DUP-X — LIFO frames, stack overflow and the "never while the stack is non-empty" rule. Owner: phase15/async-and-event-loop #3. ~150
- #6 "The Microtask Queue" — DUP-X — the sources and full-drain rule. Keep the starvation and render-blocking angle. Owner: phase15/async-and-event-loop #6. ~130
- #16 "Common Misconceptions" — DUP-IN — misconceptions 1–3 restate #4, #6 and #8. ~130
- #18 callout "Historical context" — TANGENT — the Windows message pump, the Dahl/Node origin story and HostEnqueuePromiseJob spec plumbing. ~150
- #10 "Rendering and requestAnimationFrame" — DUP-X — the layout-thrashing paragraph. Owner: phase17/dom-and-rendering-pipeline #7. ~80
- #19 callout "Interview insights" — DUP-IN — repeats #7, #8 and #10. ~80

### phase17/http-caching-cookies-cors.json — TRIM  (total ~4,970 words, est. removable ~830 words)
- #18 "Edge Cases and Common Misconceptions" — DUP-IN — "CORS is browser-side" (#12), "no-cache ≠ don't cache" (#3), "SameSite=Strict breaks email links" (#9) and "CORS doesn't stop CSRF" (#12) are all a second telling. Keep the ETag-not-hash and third-party-cookie items. ~150
- #20 callout "Interview and production traps" — DUP-IN — six bullets, each a recap. ~150
- #2 analogy "A Library, a Library Card, and a Door Policy" — PADDING — it walks through every Cache-Control directive and cookie flag before they are taught. ~130
- (several) no-cache vs no-store — DUP-IN — stated in #2, #3 (twice), #18, #20 and the takeaways. ~120
- #17 / #19 / #21 — DUP-IN — Vary: Origin is explained three times. Keep one. ~100
- #0 intro — PADDING — three paragraphs pitching each topic, plus a roadmap. ~100
- #9 "Cookies" — DUP-X — the CSRF attack explanation inside the SameSite bullet. Owner: phase16/owasp-top-ten #8. ~80

### phase17/websockets-and-sse.json — TRIM  (total ~5,080 words, est. removable ~1,000 words)
- #13 "WebSocket Frame Anatomy and ReadyState" — TANGENT/DUP-IN — the bit-level frame layout repeats #6 at greater depth than needed, and the 11-entry close-code list could be 4. Keep the readyState and `send()` gotchas. ~250
- #15 "Scaling WebSockets and SSE" — DUP-IN — sticky sessions vs pub/sub and backoff with jitter duplicate #9, #11 and the #16 walkthrough. The SSE HTTP/2 paragraph repeats #4 and #18. ~200
- #2 analogy "Delivery Services" — PADDING — four analogies at about 80 words each. ~150
- #9 "Authentication, Security, and Proxy Compatibility" — DUP-IN — the sticky-session paragraph repeats #15. ~100
- #17 "Real-World Architecture Patterns" — TANGENT — the "Brief history" paragraph (Comet, Bayeux, Opera, Flash sockets). ~100
- #19 callout — DUP-IN — six mistakes already made in #4, #6 and #9. ~80
- #18 callout — TANGENT — RFC 8441/9220 and WebTransport. ~60
- #6 "WebSockets: Full-Duplex Over TCP" — TANGENT — the Sec-WebSocket-Accept GUID/SHA-1 mechanics, which #7 repeats. ~60

### phase17/web-performance-optimization.json — HEAVY  (total ~4,710 words, est. removable ~1,150 words)
- #16 "CDN Architecture" — DUP-X — PoPs, anycast, the Tokyo↔NY RTT math, origin shield, purge and edge compute. Owner: phase8/caching-and-cdn #10 (also phase8/scalability #14). ~250
- #7 "The Critical Rendering Path" — DUP-X — this is the 4th telling of the DOM → CSSOM → render tree steps and defer/async. Owners: phase17/how-browsers-work (#10, #17), dom-and-rendering-pipeline #16. ~230
- #14 "HTTP Caching: Making Repeat Visits Free" — DUP-X — max-age, immutable, no-cache vs no-store and the hashed-asset strategy. Owner: phase17/http-caching-cookies-cors (#3, #5). ~230
- #18 "INP and Main Thread Management" — DUP-X — long tasks, scheduler.yield, Web Workers and layout thrashing. Keep the 3-part INP breakdown and LoAF. Owners: dom-and-rendering-pipeline #13, javascript-event-loop #12. ~180
- #19 callout "A brief history of web performance metrics" — DUP-IN — FID → INP is already in #3. ~100
- #2 analogy "Restaurant Kitchen" — PADDING. ~100
- #0 intro — PADDING — the conversion-stat wind-up. ~60

## phase18

### phase18/cloud-computing-fundamentals.json — HEAVY  (total ~4,610 words, est. removable ~1,030 words)
- #17 "Serverless Computing — The Logical Endpoint" — DUP-X — Lambda runtimes, per-invocation pricing math, cold starts, SnapStart and INIT billing. Owner: phase18/serverless-computing (#3, #5, #10). Keep 2–3 sentences. ~330
- #13 "Core Cloud Services — The Building Blocks" — DUP-X — the object-storage durability and pricing, VPC/SG/NAT/ALB and CDN tours. Owner: phase18/compute-storage-networking (#6, #11, #12, #14). ~220
- #9 "The Shared Responsibility Model" — DUP-X — the Capital One SSRF/IMDS retelling (owner: phase16/owasp-top-ten #10) and the Equifax paragraph. ~80
- #3 / #4 / #5 — PADDING — the triple vendor naming (AWS, GCP, Azure each time), Heroku/Beanstalk, and the "blurring of models" paragraph. ~160
- #18 callout "A brief history of cloud" — TANGENT. ~100
- #0 intro — PADDING — the 2006 EC2 wind-up and a roadmap. ~80
- #19 callout — DUP-IN — repeats #7, #9 and #11. ~60

### phase18/compute-storage-networking.json — HEAVY  (total ~4,650 words, est. removable ~1,100 words)
- #4 "Compute: Containers" — DUP-X — namespaces/cgroups, density, isolation depth, the Docker/containerd/K8s/EKS paragraph. Owner: phase18/docker-and-containers (#5, #7, #8). ~200
- #14 "Networking: Load Balancers" — DUP-X — L4 vs L7 and health checks. Keep the ALB/NLB/GWLB product mapping. Owner: phase8/load-balancing (#4, #9). ~180
- #0 intro — PADDING — four paragraphs before any content, with "three pillars are intertwined" filler. ~150
- #2 analogy "Corporate Office Campus" — PADDING — it maps 10 concepts one by one. ~150
- #17 callout "A brief history of cloud infrastructure abstractions" — TANGENT. ~136
- #3 "Compute: Virtual Machines" — TANGENT — the Type 1/2 hypervisor detail, VT-x, and the instance-family list down to GPU SKUs. ~120
- #18 callout — DUP-IN — five traps already stated in #7, #11, #12 and #14. ~100
- #6 / #7 — TANGENT — the pre-2020 S3 consistency history and the before/after history of gp3 ceilings. ~60

### phase18/docker-and-containers.json — TRIM  (total ~3,880 words, est. removable ~380 words)
- #0 intro — PADDING — the 2 AM-deploy anecdote, the 2013 PyCon history and the roadmap paragraph. ~120
- #2 analogy "Standardized Shipping Container" — PADDING — 1956 McLean history before the mapping. ~100
- #9 / #18 / #19 / #20 — DUP-IN — PID 1, exec form and the no-default-SIGTERM point are explained four times. ~100
- #13 / #17 — DUP-IN — the node_modules anonymous-volume trick is explained twice. ~40
- (#19 is otherwise tight and useful.)

### phase18/kubernetes-orchestration.json — TRIM  (total ~6,200 words, est. removable ~800 words)
- #23 callout "Kubernetes was not invented from scratch" — TANGENT — Borg, the founders and CNCF governance. The #0 intro also repeats the Borg/CNCF history. ~180
- #7 "Deployments, ReplicaSets, and Rolling Updates" — DUP-IN — the maxSurge/maxUnavailable mechanics now duplicate the #9 walkthrough. ~120
- #25 callout "Common production mistakes" — DUP-IN — the :latest, two-replica, readiness ≠ liveness and zero-downtime points restate #6, #14, #15 and #17. ~100
- #24 callout "What changed recently" — DUP-IN — dockershim, PSP, Gateway API and ingress-nginx are already in #4, #11 and #22, and in docker #8. ~90
- #2 analogy "Air Traffic Control" — PADDING. ~100
- #11 "Services" — TANGENT — the ingress-nginx retirement announcement details. ~60
- #4 / #26 — DUP-IN/DUP-X — the dockershim explanation repeats here and in docker-and-containers #8. ~60
- #0 intro — PADDING — a 4-paragraph wind-up. ~90

### phase18/infrastructure-as-code.json — TRIM  (total ~4,500 words, est. removable ~750 words)
- #16 "The IaC Ecosystem" — TANGENT — the BSL licence and IBM acquisition narrative and the CloudFormation error-message aside. Keep a one-line OpenTofu note. ~150
- #0 intro — DUP-IN — snowflake servers and pets → cattle, which #10 then teaches in full. ~120
- #18 callout "A brief history of IaC" — TANGENT. ~117
- #2 analogy "Baking Recipe" — PADDING. ~100
- #17 "Common Pitfalls" — DUP-IN — drift (#5), monolithic state (#6) and version pinning (#8) are re-explained. ~150
- #14 "CI/CD Integration" — TANGENT — the HCP Terraform tiers and pricing, plus a vendor list. ~60
- #20 key_takeaways — DUP-IN — the OpenTofu licence item. ~50

### phase18/serverless-computing.json — TRIM  (total ~4,440 words, est. removable ~760 words)
- #13 "Observability: The Hardest Part of Serverless" — DUP-X — the generic structured-logging and tracing advice. Keep EMF, DLQ alarms and concurrency quotas. Owner: phase19/logging-and-distributed-tracing, monitoring-and-metrics. ~100
- #5 "Cold Starts" — DUP-IN/TANGENT — the mitigation checklist repeats the paragraphs above it and #3, and the 2019 Hyperplane VPC-ENI history is dated. ~140
- #2 analogy "Taxi vs Car Ownership vs a Bus Line" — PADDING. ~100
- #18 callout "Historical context" — TANGENT — Hook.io, Iron.io and Ken Fromm. ~93
- #11 "Statelessness" — DUP-X — the generic idempotency pattern. Owner: phase8/message-queues-and-streaming #12, phase14/distributed-systems-fundamentals #8. ~80
- #14 "Vendor Lock-In" — DUP-IN — the Fargate/Batch/ECS alternatives repeat #15 and #17, and the "multi-cloud myth" is an opinion paragraph. ~120
- #19 callout — DUP-IN — VisibilityTimeout ≥ 6× repeats #12, and init-outside-handler repeats #3 and #9. ~60
- #7 "Event-Driven Architecture" — DUP-X — the generic SQS decoupling paragraph. Owner: phase8/message-queues-and-streaming. ~70

## Batch summary
1. Worst 3: phase17/how-browsers-work (~33%), phase16/secure-coding-practices (~28%), phase17/javascript-event-loop (~28%). web-performance-optimization, cryptography-fundamentals, compute-storage-networking and cloud-computing-fundamentals are also HEAVY (22–25%).
2. Phase 17 chapters re-teach each other. The critical rendering path with defer/async is taught 4 times (how-browsers #10/#17, dom #16, web-perf #7). Layout, compositing and the 16 ms budget are taught 3 times, and long tasks/yield 3 times. javascript-event-loop is largely a second copy of phase15/async-and-event-loop.
3. Phase 16 has the same problem. Password hashing (slow hash + salt + Argon2id) appears in 5 chapters, SameSite/CSRF in 4, IDOR in 4, timingSafeEqual in 4, and supply-chain incidents in 2. Each one needs a single owner and a pointer elsewhere.
4. Phase 18 overview chapters (cloud-fundamentals, compute-storage-networking) pre-teach whole sibling chapters: serverless, Docker and load balancing.
5. Almost every chapter adds the same three extras: a multi-part analogy, a history callout and an interview/mistakes callout that restates the takeaways. Together they are about 250–400 words per chapter and are the cheapest safe cuts (about 6–7k words across this batch). The Capital One SSRF story is told in 3 places.
