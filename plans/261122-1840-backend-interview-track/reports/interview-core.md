# Report — interview-core (phase 21, week 62)

Files created:
- `src/content/phase21/back-of-the-envelope-estimation.json` + `src/content/vi/phase21/back-of-the-envelope-estimation.json`
- `src/content/phase21/low-level-design-interview.json` + `src/content/vi/phase21/low-level-design-interview.json`

Validators: `validate-content` 0 errors / 0 warnings; `validate-mermaid-diagrams` 9/9 parsed; `validate-translations vi` 0 errors
(only warning: "curriculum-titles out of sync" — lead runs sync-translated-titles; I did not touch curriculum files).

## Back-of-the-Envelope Estimation (24 sections, 4 diagrams, 4 code, 10 quiz BCADBCDCAD)
- Covers: 2026 latency table (orders of magnitude) + lessons (N+1 round trips, fibre ≈ 1 ms RTT/100 km), powers of two,
  data-size table, seconds/day shortcuts, availability nines, avg vs peak QPS (peak factor sources, read/write split,
  thresholds), storage over N years (replication vs erasure coding, indexes, blob vs metadata, retention), bandwidth
  (bits vs bytes, ingress/egress), cache RAM (working set, Redis per-key overhead, headroom), server count + Little's law
  (pool sizing, PgBouncer), worked examples: chat (connections are the binding constraint), photo storage (EB-scale blobs,
  ~1 Tbps egress → CDN), URL shortener (cache, key space, servers — complements, not repeats, phase8 case study),
  sanity checks, narration script + sequence diagram, common mistakes, "How this comes up in interviews" (mid vs senior).
- All JS run with node 23.11; printed outputs match comments.
- Sources: Norvig "Teach Yourself Programming in Ten Years" (2001), Jeff Dean talks (~2009), Colin Scott interactive
  latency page (checked: SSD random read held at 16 µs, same-DC RTT 500 µs, CA↔NL 150 ms), AWS Fault Isolation Boundaries
  whitepaper (AZs up to ~100 km, "single-digit millisecond" latency). Discord → ScyllaDB (2023 blog), WhatsApp ~100B msgs/day
  (2020) used as sanity anchors.
- Unsure / hedged: per-server capacities (Node/Puma, Redis ~100k ops/s, Postgres) are presented as planning numbers to be
  measured; NVMe random read given as a 20–100 µs range; Instagram volume phrased as "on the order of 100M/day".

## Low-Level Design (OOD) Interview (26 sections, 5 diagrams incl. 2 classDiagram, 4 code, 10 quiz BCDACDBCDB)
- Covers: round formats (OOD discussion / machine coding / take-home), 8-step approach, SOLID + pattern table in context
  (links phase9/phase10 instead of re-teaching), Singleton trap, parking lot (requirements, type-as-data decision,
  classDiagram, sequence flow, runnable TS with Strategy + injected Clock), double-booking race (runnable TS demo of
  check-then-await-write bug and conditional-write fix), PostgreSQL code_concept (conditional UPDATE, FOR UPDATE SKIP LOCKED,
  partial unique indexes, Rails `update_all` equivalent), ticket lifecycle stateDiagram, extension drill table,
  testability, Splitwise (integer money, deterministic remainder, net balances, greedy settle ≤ n−1, NP-hard note),
  other prompts table (elevator, vending, rate limiter, LRU+TTL, seat booking, KV store, logger), scoring rubric,
  common mistakes, "How this comes up in interviews", 90-min time plan.
- TS runs with `node file.ts` on Node 23.11 (type stripping, no flag) — code uses erasable syntax only (no enum, no
  parameter properties). TS 5.8 `--erasableSyntaxOnly` mentioned.
- Section count (26) is slightly above the ~23 target because scoring rubric and "other prompts" were explicitly requested.

## Vietnamese overlays
- Built via skeleton + merge script; structure, inline code and quiz order preserved.
- Numbers kept in English format (1,000 / 0.5) per translation brief.
- Glosses: "back-of-the-envelope estimation" → "Ước lượng nhanh"; "order of magnitude" → "bậc độ lớn"; "working set"
  (tập dữ liệu đang được dùng nóng); "test seam" (điểm nối để thay thế khi test). Kept in English: peak factor (with
  "hệ số đỉnh"), utilisation, fleet, ingress/egress, erasure coding, check-then-act, god class.
- VI titles: "Ước lượng nhanh (Back-of-the-Envelope Estimation)"; LLD title kept in English (term).
