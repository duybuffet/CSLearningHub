# sd-cases-a — Notification, Payments & Ledger, Ticket Booking

Files (EN + VI overlay each, phase 8, week 63, icon `architecture`):
- `src/content/phase8/notification-system-design.json` (24 sections, 4 diagrams, 3 code, 2 callouts, 10 takeaways, quiz BCBDCACBCD)
- `src/content/phase8/payment-and-ledger-system-design.json` (25 sections, 4 diagrams, 3 code + 3 fenced SQL/JS blocks in prose, 2 callouts, 10 takeaways, quiz CACDBCACBD)
- `src/content/phase8/ticket-booking-system-design.json` (23 sections, 4 diagrams, 3 code, 2 callouts, 9 takeaways, quiz BDCACBDBDC)
- `src/content/vi/phase8/<same three>.json`

Validators: `validate-content` 3 topics, 0 errors / 0 warnings; `validate-mermaid-diagrams` 12 diagrams, 0 failed;
`validate-translations vi` 0 errors (only the expected "curriculum-titles out of sync" warning — lead runs sync).

All three follow: requirements → estimation → API → data model → HLD → deep dives → bottlenecks → "How this
comes up in interviews" (prompts, answer shape, mid vs senior, follow-ups). Existing chapters are linked, not
repeated (Rate Limiting, Microservice Patterns for outbox/saga/circuit breaker, Transaction Isolation Levels,
System Design Interview Framework, chat case study).

## Notification system
- Covers: channels and notification types, 1B/day estimation (12K/s avg, 50–100K/s peak, 500 GB/day log →
  wide-column), SMS cost as a design input, 202 + Idempotency-Key API, prefs by category × channel, suppressions,
  per-channel × per-priority queues with dedicated workers, batch fan-out, FCM topics, rate shaping (providers,
  own backend, users), dedup lease (`SET NX EX`) + why exactly-once to the device is impossible + collapse ids,
  retry classification, full jitter, retry queues/DLQ, circuit-breaker failover for SMS/email and *channel*
  fallback for push, sent vs delivered per channel, monotonic status updates, templates, scheduling/quiet hours
  (IANA zones), compliance.
- Code: SQL schema (ran in local Postgres), TS send-worker pipeline (ran with fakes on Node 23; all branches
  checked), TS retry + full jitter + circuit breaker failover (ran; output in comment matches). `tsc --strict` clean.
- Verified: FCM legacy APIs shut down 2024 / HTTP v1 (firebase.google.com migrate-v1); FCM 4096-byte payload
  (Firebase message types doc); APNs 4 KB (5 KB VoIP), HTTP/2, `.p8` token auth, `apns-collapse-id`,
  `apns-expiration`, priority 10/5 (Apple docs); SMS segments 160/153 GSM-7, 70/67 UCS-2 (twilio.com/docs/glossary/what-sms-character-limit);
  Gmail/Yahoo 2024 bulk-sender rules: ~5,000/day, RFC 8058 one-click, 2 days, 0.3% spam (Google support 14229414, AWS messaging blog).
- Unsure / stated without precise numbers: SMS price ("on the order of a cent per segment in the US"), SES
  price (~$0.10/1,000 — long-standing list price), SES bounce/complaint thresholds (stated qualitatively),
  US 8 a.m.–9 p.m. telemarketing window (TCPA rule, from memory).

## Payments & Ledger
- Covers: PSP flow (authorize/capture/void/refund, 3DS), 10M/day estimation (116 TPS, ~1K peak, ~7 TB/yr ledger)
  and "correctness not scale", money as integer minor units (ISO 4217 exponents 0/2/3, allocation of remainders),
  idempotency on every hop with a *derived* downstream key, the `unknown` state on PSP timeout, payment state
  machine with conditional updates, double-entry ledger with a worked $100 example table, reversing/adjusting
  entries, webhooks (raw-body HMAC, timestamp tolerance, store-then-ack, out of order, re-fetch), outbox,
  "exactly-once effect", three-way reconciliation with a breaks queue, PCI scope (hosted fields → SAQ A), CP
  choice, hot accounts, sharding.
- Code: SQL ledger schema + deferred constraint trigger + idempotent single-statement posting (ran in Postgres:
  balanced post OK, re-post inserts 0 rows, unknown account code errors instead of writing an empty header — I
  fixed an initial JOIN version that silently wrote an empty header; unbalanced txn rejected at COMMIT;
  reversal nets to 0). TS idempotency-key handler (ran: one card charge across timeout+retry, replay, 422, 409).
  TS webhook verification (ran: 200, duplicate, tampered 400, replay 400). JS float/allocate snippet ran.
- Verified: Stripe idempotency keys kept ≥24 h (docs.stripe.com/api/idempotent_requests); auth window ~7 days,
  Visa MIT 5 days since Apr 2024, extended auth up to 30 days (docs.stripe.com/payments/place-a-hold-on-a-payment-method);
  webhook 300 s default tolerance in Stripe SDKs, raw body requirement (Stripe SDK sources / support);
  PCI DSS v4.0.1 current, v4.0 retired 31 Dec 2024, future-dated reqs mandatory 31 Mar 2025, SAQ A 2025
  eligibility change about script attacks (PCI SSC blog).
- Unsure: "Stripe retries webhooks up to three days in live mode" and "order not guaranteed" are from memory of
  Stripe docs (search didn't surface the page); both are long-standing documented behaviour.

## Ticket booking
- Covers: reserved vs GA, flash-sale math (2M users / 60K seats / ~15K orders, 130K req/s if unthrottled,
  admission-rate sizing, 7.5 KB availability bitmap, 67K/s queue polls), hold/book API, seat-row data model,
  four oversell strategies with when-each-wins (FOR UPDATE + NOWAIT/SKIP LOCKED, optimistic version, conditional
  update, Redis holds) and why Redis isn't the source of truth, hold lifecycle (lazy expiry + sweeper, extend
  during payment), waiting room (randomized pre-queue, admission pointer, signed tokens at the gateway, bots),
  payment saga with pivot (authorize → confirm → capture; void vs refund), seat-map caching (immutable layout +
  bitmap, 1–2 s edge TTL), CP/AP per component, hot shard/rows/GA counter buckets.
- Code: SQL hold/confirm/FOR UPDATE/GA counter (ran in Postgres incl. a real two-session race: the waiting
  UPDATE re-evaluated WHERE and got only the free seat; lazy expiry reclaim; stale-hold confirm = 0 rows;
  NOWAIT path). Redis Lua hold/release scripts ran via `redis-cli EVAL` (all-or-nothing, compare-and-delete);
  the TS wrapper uses the ioredis `eval(script, numKeys, ...)` signature (ioredis not installed, wrapper not
  executed). TS saga with pivot/compensation ran (3 scenarios).
- Verified: Ticketmaster Eras Tour 2022 — 3.5 billion system requests, 4× previous peak, bots + users without
  codes (business.ticketmaster.com statement).
- Unsure: "Queue-it randomizes early arrivals" — from memory of their documented pre-queue behaviour.

## VI terms glossed / choices
- Kept in English: fan-out, preference, priority queue, dedup key, lease, collapse id, at-least-once, provider,
  failover, circuit breaker, PSP, authorize/capture/void, ledger (glossed "sổ cái"), state machine, outbox,
  webhook, pivot, saga, hold (mostly translated "giữ chỗ"), waiting room (glossed "phòng chờ ảo").
- Glossed once: bút toán kép (double-entry bookkeeping), ghi nợ/ghi có (debit/credit), đối soát
  (reconciliation), bút toán đảo (reversal), bán lố (oversell), tranh chấp (contention), lazy expiry (hết hạn lười).
- Numbers in VI prose use Vietnamese separators (86.400, 7,5 KB, $0,10); code, inline code and fenced blocks
  are byte-identical (validator-checked).
- Section counts are 24/25 for notification/payments (slightly over ~23) because the interview scaffold plus
  four deep dives needed the room; I already folded "Money" into the API step and "Common mistakes" into the
  warning callout for payments.
