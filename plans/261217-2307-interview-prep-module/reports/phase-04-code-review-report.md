# Phase 04 code review (2026-12-18)

Scope: phase-04 files per implementation report (uncommitted). Code + content + licences + security. No code/content modified.
Verification run: `yarn build` green (precache 492), `yarn validate:content` 0 errors / 0 warnings (23 interview files), `yarn test:interview` 40/40.

## Score: 8.5 / 10
No blocker. Code is tight (pure timer math, strict/lenient validators, lazy chunks, licences verified). Content is high quality: 40+ of 83 Q&As read in full, only 3 technically outdated/imprecise statements. One real data-loss UX bug (summary wiped on save).

## Licence hygiene (verified with `gh api` at pinned SHAs)
- front-end-interview-handbook c3aa908b: MIT, (c) 2017-Present Yangshun Tay. OK
- vietnamese-frontend-interview-questions 48ee71c4: MIT, (c) 2015 Contributors to duyetdev/phong-van-frontend-toan-tap. OK
- tech-interview-handbook 96e46e72: MIT. OK
- system-design-primer ae9bbd7b `LICENSE.txt`: CC BY 4.0 (repo-wide). OK. Registry `attribution` has copyright holder, licence name, "Converted from Anki HTML to markdown; images removed" (changes note). UI `fcAttribution` (EN/VI) on prompts list + deck browse repeats licence + change note. `licenseUrl` blob-pinned. Importers refuse to run if LICENSE text is not MIT / CC BY 4.0 (`isMitLicense`, `isCcBy4License` reject NC/ND/SA).
- Grep of imported JSON: no raw HTML, no images, no `javascript:`/`data:` links. No GPL/ND/SA text. Link-out repos not referenced.
- Low: attribution line has no clickable licence link in the UI (CC BY asks for a link to the licence). Registry `licenseUrl` has it and the Sources page shows it, so compliant in substance; optional to add link to `fcAttribution`. Flashcards surfaced in Today queue carry no inline attribution (only list/browse pages + Sources) - acceptable.

## Critical / High
None.

## Medium

### M1 (code) Saving an attempt silently deletes the AI-grading summary
`src/store/interview/system-design-practice-slice.ts` `saveSdAttempt`: builds attempt from `checkedSteps` + `notesMd`, then removes the whole draft. `summaryMd` (textarea in "Grade with AI" section) is neither stored in the attempt nor kept. User writes a design summary, grades, clicks Save attempt -> summary is gone and cannot be re-graded. Four-questions Q2 (round trip). Fix: keep summary on the draft (`sdDrafts[promptId] = { accumulatedMs: 0, checkedSteps: [], notesMd: '', summaryMd: d.summaryMd }` when summary non-empty) or add optional `summaryMd` to `SdAttempt` (+ `cleanAttempt`, cap `MAX_SD_NOTES`).

### M2 (content) `qa-vn-nodejs-streams-backpressure`, seniorAddsMd bullet 3
Current: "`highWaterMark` mặc định 16KB cho byte stream, 16 object cho object mode; ..."
Wrong on Node 22+ (default raised to 64 KiB in v22.0.0).
Replace with: "`highWaterMark` mặc định 16 KiB cho byte stream ở Node 20 trở xuống và 64 KiB từ Node 22; object mode là 16 object. Chỉnh khi throughput quan trọng nhưng nhớ nhân với số kết nối đồng thời."

### M3 (content) `qa-vn-nodejs-graceful-shutdown`, seniorAddsMd bullet 1
Current: "`server.close()` không đóng keep-alive connection đang rảnh; gọi thêm `server.closeIdleConnections()` (Node 18.2+)."
Outdated: since Node 19 `server.close()` already closes idle connections.
Replace with: "Từ Node 19, `server.close()` tự đóng các keep-alive connection đang rảnh; ở Node 18 phải gọi thêm `server.closeIdleConnections()` (18.2+). Connection đang có request vẫn phải chờ xong; khi quá hạn dùng `server.closeAllConnections()` rồi mới thoát."

### M4 (content) `qa-vn-database-online-migration`, seniorAddsMd bullet 3
Current: "Thêm ràng buộc NOT NULL hoặc foreign key lên bảng lớn: thêm dạng NOT VALID rồi VALIDATE riêng (PostgreSQL) ..."
Imprecise: `NOT NULL` has no `NOT VALID` form; it is the CHECK constraint trick.
Replace with: "Foreign key và CHECK: thêm bằng `NOT VALID` rồi `VALIDATE CONSTRAINT` riêng (PostgreSQL) để tránh khoá lâu. Với NOT NULL: thêm `CHECK (col IS NOT NULL) NOT VALID`, `VALIDATE`, rồi `SET NOT NULL` (PG 12+ dùng lại CHECK đã validate nên không quét lại bảng), sau đó bỏ CHECK. Gem strong_migrations (Rails) bắt sẵn các mẫu nguy hiểm."
Related, `qa-vn-rails-zero-downtime-migrations` answer step (4) "thêm NOT NULL sau khi dữ liệu sạch" has the same table-scan-under-lock caveat; append "(trên bảng lớn dùng CHECK ... NOT VALID rồi VALIDATE như trên)".

## Low

Content:
- L1 `qa-vn-database-deadlock` S bullet 3: "Bật log deadlock (PostgreSQL log_lock_waits ...)". PostgreSQL always logs deadlocks; `log_lock_waits` logs waits longer than `deadlock_timeout`. Replace: "PostgreSQL luôn ghi deadlock vào log; bật thêm `log_lock_waits` để thấy các lần chờ khoá dài. MySQL: `SHOW ENGINE INNODB STATUS` (deadlock gần nhất) hoặc `innodb_print_all_deadlocks` để ghi mọi deadlock."
- L2 `qa-vn-security-jwt-pitfalls` A: "payload chỉ được mã hoá base64" -> "payload chỉ được mã hoá dạng base64url (encode, không phải encrypt) nên ai cũng đọc được".
- L3 `qa-vn-rails-active-job-vs-sidekiq` snippet: `wait: :polynomially_longer` is Rails 7.1+ (7.0 uses `:exponentially_longer`). Add "(Rails 7.1+; bản cũ dùng `:exponentially_longer`)" or use `wait: 5.seconds`.
- L4 `qa-vn-nodejs-buffer-basics` S bullet 3: "nên `slice`/`subarray` chia sẻ bộ nhớ" - sharing is independent of the pool; `Buffer.slice` is deprecated. Replace: "`subarray` (và `slice` đã deprecated) trả view **chia sẻ** bộ nhớ chứ không copy; muốn bản sao dùng `Buffer.from(buf)`."
- Sampled and found correct (no change): event loop phases + nextTick/Promise order + ESM caveat, unhandledRejection (Node 15), cluster vs worker_threads, GVL, block/proc/lambda, include/extend/prepend, lazy, includes/preload/eager_load, transactions/Rollback/requires_new, optimistic/pessimistic locking, callbacks (`throw :abort`, after_commit), Sidekiq 25 retries, Rack, strong params, STI/polymorphic/delegated_type, Russian doll, isolation levels (PG RR = snapshot, write skew), MVCC, keyset pagination row-value, PgBouncer caveats, Redis eviction/RDB/AOF, cache stampede/penetration, HTTP/1.1-3, TIME_WAIT 60 s + tcp_tw_recycle removal, TLS 1.3 1-RTT, 137 OOM, FD limits/systemd, zombies/tini, SQLi/XSS/CSRF/SSRF/IMDSv2, bcrypt 72 bytes, argon2id, Kafka ordering/consumer groups/rebalance/DLQ, outbox, exactly-once. Snippets that would not run as-is: only deliberate sketches (`transform` undefined in the pipeline example; `register`/`logger` helpers). Fine for interview prose.
- Vietnamese: natural, consistent "mình/bạn" register; technical terms left in English appropriately. No fixes needed.

System design prompts (12): arithmetic checked and correct (URL: 100M/mo ~ 38/s, 10B reads/mo ~ 3.9k/s, 600 GB/yr; chat 20Mx40/86400 ~ 9.3k/s; notifications 115/s avg, 50x ~ 5.8k/s; flash sale 1M/60 s ~ 17k/s; ride 40k/4 s = 10k/s; food 500k/day ~ 6/s, 5x ~ 29/s so "30-50/s" slightly high but labelled peak with burst; payments 5M/day ~ 58/s vs 1,000/s peak OK). Guidance not misleading; Vietnam regulator/telco rules hedged ("check current State Bank rules", "check current telco requirements"). Minor: `sd-food-delivery` "lunch peak around 30-50 orders/s" vs brief "five times average" (~30). Say "~30 orders/s (up to ~50 on bad days)". Nit.

Code:
- L5 Spread due times keep the time of day (`now + k*DAY`), so card k becomes due tomorrow at enrol time-of-day, not at start of tomorrow. Enrolled at 23:00 -> "day 1" cards not visible until 23:00 next day. Harmless but "3 per day" appears one-day late in practice. Optional: normalise offset days to local midnight (`i>0`).
- L6 `enrollMany` aligns `dates[i]` to the re-filtered `fresh.filter(!s.srs[id])` list; only misaligns if srs changes between `get()` and `set` (not possible in sync JS). Fine; could simplify by dropping the second filter.
- L7 Timer: `pauseSdTimer` after the system clock moved backwards drops the running segment (`max(0, now - since)` = 0). Forward jump inflates. Edge, accepted. Backup export carries `runningSince`; restoring an old backup counts the whole gap as running time (capped 24 h). Could pause drafts on import. Edge.
- L8 `qa:`/`fc:` card ids are derived from question-text slugs (`qa-feh-<topic>-<slug>`); upstream re-wording -> new id -> old SRS record orphaned (Today silently skips cards whose content is missing, record stays in store forever). Same pattern as P1 importers. Suggest follow-up: Settings "remove orphan cards" or keep a stable id map.
- L9 `scripts/tests/interview-state-migrate-and-backup.test.mjs` is 242 lines (>200 rule). Tests only; split later.
- L10 Review/Today card titles for `qa:` render raw backticks (title is plain text; known, listed in implementation report). 37 of 125 FE questions affected.
- L11 Draft textarea `maxLength={MAX_SD_NOTES}` vs summary `maxLength 6000` while store clip uses 20,000 for summary: harmless inconsistency.

## Correctness checklist (focus 1)
- v3->v4 migration: missing fields -> `{}`; same-version data validated in `merge`/rehydrate; strict backup import throws on bad key, >100 prompts, >10 attempts/prompt, malformed attempt/draft; lenient clips. Unsafe keys (`__proto__` etc.) and non-ID keys rejected. Round trip export/restore covers `sdAttempts`/`sdDrafts` (checked in store lines 34-55). OK.
- Timer: elapsed = accumulated + max(0, now - runningSince); interval only re-renders; `visibilitychange` re-ticks; reload and 10-min background shift covered by tests + headless smoke; overtime shows `+mm:ss`; accumulated clamped to 24 h. OK (edges in L7).
- enrollMany: dedups, skips existing, first card due now, spread over 14 days. 42-card deck = 3/day, 56 cards = 4/day, well under the 50/day cap; two decks at once adds up to 3 due-now cards. OK.
- Review sources qa/fc registered lazily; unknown ids skipped. OK.
- Importers: pinned 40-hex SHA required, licence gate before write, fail-loud on 0 items/duplicate ids, local-dir mode for tests, `unzip`/`sqlite3 -readonly` in temp dir cleaned in `finally` via execFile (no shell), hand-edit fields preserved on re-import. Robust.
- Validator: topics/levels/deck/step-minutes sum 45/learn hrefs/Vietnamese checks; raw-HTML warning for flashcards. Missing check (nit): FE/Q&A items are not scanned for raw HTML like flashcards are (currently 0 present).
- Lazy chunking: `cs-hub-interview` appears only in `interview-store-with-persist`, `interview-settings-page`, `ai-error-notice` chunks; `index-*.js` (Learn entry) clean; content JSON per-file chunks; 225 KB flashcard chunk loads only on `/interview/system-design` routes (and Today when `fc:` cards due). Matches invariants.
- Files <200 lines (all code). DRY: shared importer helpers good.

## Security (focus 3)
- All user/model/upstream text goes through `ProseMarkdownRenderer untrusted` (images disallowed, links `rel=noopener noreferrer`, react-markdown default URL sanitising, no raw HTML plugin). Titles rendered as React text (backticks only cosmetic). Attempt notes/summary untrusted. No `dangerouslySetInnerHTML` in phase-04 files. No new XSS path.
- "Mock with AI" passes prompt title via `URLSearchParams` (encoded). P3 topic-delimiter follow-up (M2 in P3 review) unchanged; static titles only here.
- Importers: execFile with fixed args, no upstream code executed.

## Recommended actions
1. Fix M1 (keep summary on save).
2. Apply content corrections M2-M4 (and L1-L4) in the JSON; run `yarn validate:content`.
3. Optional: L5 midnight-normalised spread, L8 orphan-card cleanup follow-up, link in `fcAttribution`.

## Metrics
- Build/validate/tests: green. Linting issues: not run separately (no new warnings in build). Test coverage: 10 new node tests (v3->v4, sd validation, backup, spread, timer, importer helpers, Anki HTML).

## Unresolved questions
1. Keep 225 KB flashcard JSON eager on the system-design list? Recommendation: keep (PWA-precached, only on that route); split a counts index only if the page feels slow on mobile.
2. Persist Q&A practice text? Recommendation: no (YAGNI); P3 grade store already keeps the grade.
3. Should an attempt keep the AI summary (M1)? Needs owner call; recommended yes.
