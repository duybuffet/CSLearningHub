# Pass 1 (scaffolding trim): batch-f (phase16, phase17, phase18)

Prose words: section content, explanation and items, with code removed. Every chapter also has its EN `readTime` and vi `sourceHash` updated. Validators report 0 errors and 0 warnings for phase16/17/18.

**Batch total: 93,849 → 85,579 words (−8,270, ~9%).** phase16 42,149 → 38,590 · phase17 25,010 → 22,895 · phase18 26,690 → 24,094.

## phase16
- cryptography-fundamentals: 4944 → 4550. Cut the intro roadmap and shortened the two-part analogy. Deleted the interview tip (it repeated the takeaways). Takeaways went from 9 to 8 shorter items, with the post-quantum item merged in.
- hashing-and-digital-signatures: 4619 → 4009. Cut the intro roadmap, shortened the analogy and deleted the SHA-family history callout (sponge/SHA-3 stays in #5). Cut 3 restating misconceptions: bcrypt's 72 bytes, ECDSA nonce, SHA-256 vs HMAC. The tip keeps three new points: the PIN brute-force, bcrypt cost numbers and the Ed25519 nonce derivation. Takeaways went from 9 to 8.
- tls-and-https-internals: 4924 → 4427. Cut the intro roadmap, shortened the analogy and deleted the SSL→TLS history callout. The tip is down to the `UNABLE_TO_VERIFY_LEAF_SIGNATURE` gotcha. Takeaways went from 9 to 8 (PKI merged into X.509).
- authentication-and-authorization: 4595 → 4314. Cut the intro roadmap and shortened the analogy. The tip keeps two points not in the body: the `iss`/`aud` dev→prod gotcha and refresh-token rotation.
- oauth2-and-openid-connect: 6741 → 6118. Cut the intro roadmap and shortened the analogy. Removed 6 restating vulnerability bullets and 5 restating "senior adds" bullets; the question list, mid-level answer, revocation/microservices bullets and the 90-second outline stay. The HttpOnly warning is cut to its one new point. The spec-status callout is shortened but keeps the RFC list. Takeaways went from 10 to 8.
- owasp-top-ten: 4538 → 3873. Cut the intro roadmap and shortened the four analogies to about 120 words in total. The SSRF history callout is down to the IMDS/A01 facts. The tip keeps only the client-side-validation point. Takeaways are shortened.
- secure-coding-practices: 5100 → 4861. Cut the roadmap sentence and shortened the three analogies. Three takeaways are shorter.
- threat-modeling-and-supply-chain-security: 6688 → 6438. In the intro, cut the roadmap, the incident list and the bullet list that mirrors the sections. Shortened the analogy. Takeaways went from 10 to 8: the "Incidents" item is dropped, and CI and secrets/images are merged. The incident table (#12) is untouched.

## phase17
- how-browsers-work: 4474 → 3937. Cut the intro roadmap, shortened the construction-crew analogy and deleted the browser-engine history callout. The tip keeps DOMContentLoaded vs load (quiz Q0) and "TTFB/FCP are not CWV".
- dom-and-rendering-pipeline: 4371 → 3827. Cut the intro preview and roadmap, shortened the analogy and deleted the history callout. Dropped the will-change misconception and cut the opacity/visibility one to its pointer-events point. The tip keeps the four-cause jank answer.
- javascript-event-loop: 3893 → 3335. Cut the roadmap, shortened the analogy and dropped misconceptions 1 and 3. The history callout is down to one sentence (HTML Living Standard). The tip keeps the await answer and the async stack traces point.
- http-caching-cookies-cors: 4268 → 3647. Cut the roadmap, shortened the analogy and dropped 3 restating misconceptions. The Vary callout is cut to the general rule, and the tip to two new points.
- websockets-and-sse: 4431 → 4025. Cut the roadmap sentence, shortened the analogy and removed the "Brief history" paragraph. The tip keeps `wss://` and the polling/SSE/WS answer.
- web-performance-optimization: 4573 → 4124. Cut the toolkit preview and roadmap, shortened the analogy and deleted the metrics history callout. The tip keeps the top-3 fixes and the lazy-loaded LCP trap.

## phase18
- cloud-computing-fundamentals: 4440 → 4078. Cut the roadmap, deleted the history callout and shortened the analogy. The tip is down to the OF/IN distinction, failover timing and egress $0.09/GB. Two takeaways are shorter.
- compute-storage-networking: 4508 → 3881. Cut the intro filler and roadmap, deleted the history callout and shortened the analogy from 329 to about 115 words. The traps callout is down to "EBS is single-AZ".
- docker-and-containers: 3707 → 3376. Cut the roadmap and the PyCon story, and removed the 1956 shipping history from the analogy. Dropped the `latest` mistake. Three takeaways are shorter.
- kubernetes-orchestration: 5391 → 4934. Borg history is now one intro sentence, and the roadmap is gone. Deleted the history and "what changed" callouts, shortened the analogy and dropped one mistake bullet. Takeaways went from 9 to 8.
- infrastructure-as-code: 4356 → 3990. Cut the roadmap and the pets/cattle pre-teach, and shortened the analogy. The pitfalls on drift, state and pinning keep only their new details. The history callout is down to 2 sentences.
- serverless-computing: 4288 → 3835. Cut the roadmap, deleted the history callout and shortened the analogy. Deleted the pitfalls tip, since all its points are in the body or quiz.

## Deliberate keeps
- The Terraform interview-traps tip in infrastructure-as-code stays whole, because quiz Q8–Q9 depend on it and its points are not taught elsewhere.
- Two kubernetes mistakes bullets stay: readiness on the same endpoint as liveness, and the CrashLoopBackOff answer.
- The crisp interview sections stay: threat-modeling #23, and the oauth question list and 90-second outline.
- The secure-coding "three actionable wins" tip stays because its commands are new.
- Numeric hooks in the intros of web-perf and http-caching stay.
- All audit DUP-X/TANGENT findings, including the secure-coding OWASP-list callout and its IDOR/timing misconceptions, are left for later passes.
