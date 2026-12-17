# Báo cáo g18-phase8 (bài 65–69)

Cách làm: mỗi bài có một build script (lưu ở scratchpad, không nằm trong repo) đọc bản gốc ở HEAD, viết lại EN, viết overlay VI, rồi refresh hash. Code chạy được đều đã được chạy thật và output in vào bài là output thật. SQL mới (8.14, 8.15) đã chạy thử trên Postgres local trong một schema tạm, rồi xóa schema đó.

Validator cho cả 5 bài: `validate-content` 0 lỗi, 0 cảnh báo · `validate-translations vi` 0 lỗi, 0 cảnh báo · `validate-mermaid-diagrams` 0 failed.

---

## 65 — 8.11 System Design Case Studies (viết lại nhiều nhất)

- **Ví dụ làm từ đầu đến cuối:** link thứ 1.000.000. id → Base62 `aaaemjc` → lưu row và đặt key cache → click 1 trúng cache → sau 2 ngày miss, đọc DB rồi nạp bù (backfill) → click 3 lại trúng cache → code lạ thì 404. Có một bảng theo dõi từng bước và một file code chạy được đúng ví dụ đó (`Map` thay cho Postgres/Redis, comment ghi câu SQL/lệnh Redis thật).
- **Thêm mới (yêu cầu của lead và audit F6):**
  - bản ngắn tự đủ của **phương pháp 7 bước**: một bảng "làm gì / ra được gì" kèm cách chia thời gian;
  - phần **ước lượng cơ bản**: DAU, 86.400 s, 1M/ngày ≈ 12/s, đỉnh 2–3×, DAU ≠ số người dùng đồng thời, dung lượng = số phần tử × kích thước, tỉ lệ đọc:ghi.
  - Link phase21 vẫn giữ, ghi là "học kỹ hơn ở phía sau". Sơ đồ, takeaway và callout interview giờ dùng cùng 7 bước.
  - URL shortener có thêm data model và API (trước đây không có).
- **Chuyển sang "Đọc thêm":** Twitter retrofit, WhatsApp/Erlang, Discord → ScyllaDB, việc `ZREVRANGE` bị deprecated.
- **Đã bỏ:** phần analogy nhà hàng, để không làm bài dài thêm.
- **Lỗi audit đã sửa:**
  - F6: framework và estimation đã có trong bài, cùng 7 bước ở mọi chỗ.
  - F7: định nghĩa DAU.
  - F8: chỉ còn một ngưỡng (rẻ nhất khi dưới ~10k; chấp nhận được tới ~1M; từ 1M chuyển sang pull).
  - F9: chat chỉ còn một mô hình. Produce vào Kafka topic `messages` (key = conversation_id) để lưu bền và có dấu "đã gửi". Redis Pub/Sub lo chặng chuyển trực tiếp `server:2`. Consumer ghi Cassandra. Client bù tin bằng `since=seqNum`. Văn bản, hai sơ đồ và q10 đã viết lại cho khớp; alias trong sequence diagram bỏ dấu ngoặc kép.
  - F10: bỏ node ID Generator; caption nói rõ vì sao không có CDN khi dùng 302.
  - F11: q9 đổi đáp án sang `ZRANGE … 10 19 REV`; q6 dùng "latency target" và O(log N + M).
- **Định nghĩa ngay ở lần đầu:** APNs/FCM, WebSocket, JWT, p99, Snowflake id, LSM-tree (kèm link), sorted set, birthday problem, keyset pagination, pipeline, hydrate, scatter-gather.
- **Chưa kiểm chứng:** WhatsApp ~900M user, Discord chuyển sang ScyllaDB năm 2022. Cả hai giữ nguyên như bản cũ và đã nằm trong phần "Đọc thêm".
- **Số chữ EN:** 5.496 → 5.944 (+8%). Phần tăng đến từ framework, ước lượng, bảng theo dõi, data model và API. Đã cắt bớt analogy, phần lặp và giải thích quiz để bù lại một phần.

## 66 — 8.12 Notification System

- **Ví dụ làm từ đầu đến cuối:** OTP của user `u_123` đi qua bước 5 (thiết kế tổng quan). Walkthrough OTP được dời lên ngay sau bước 5, trước các deep dive.
- **Chuyển sang "Đọc thêm":**
  - chi tiết giao thức APNs/FCM/SES/Twilio;
  - luật tuân thủ theo kênh: Mỹ 8h–21h, Gmail/Yahoo 2024, RFC 8058, SPF/DKIM/DMARC (đã thêm định nghĩa), ghi chú "tính đến 2026".
- **Đã bỏ:** mục "Common Mistakes", vì lặp lại nội dung các deep dive.
- **Thứ tự bước:** đổi sang data model (bước 3) rồi mới API (bước 4) cho khớp 8.11. Bước 7 đổi tên thành "Vận hành". Khung câu trả lời interview viết theo 7 bước.
- **Lỗi audit đã sửa:**
  - F12: intro định nghĩa OTP, APNs, FCM, SES, Twilio. Định nghĩa thêm SNS, GSM-7/UCS-2, full jitter, circuit breaker (trong walkthrough), lease.
  - F13: `Job` có thêm `deviceId?`, và key gồm cả device khi là push. Văn bản và takeaway khớp với code.
  - F14: viết lại câu hỏi q5.
- **Code:** đã chạy code failover TS (Node 23). Output khớp comment. Code concept cũng chạy được, không lỗi.
- **Số chữ EN:** 6.388 → 6.611 (+3,5%).

## 67 — 8.13 Payments & Ledger

- **Ví dụ làm từ đầu đến cuối (section mới):** một đơn $100 đi qua authorize → capture → settlement → payout. Có bảng "ngoài đời / sổ ghi gì", rồi bảng bút toán (chuyển lên từ phần data model).
- **Chuyển sang "Đọc thêm":**
  - mốc thời gian của PCI DSS v4.0.1, SAQ A-EP, quy định script trong SAQ A 2025, PSD2;
  - scale-out ra nhiều shard và multi-region.
- **Đã bỏ:** analogy và danh sách "senior adds" (lặp lại takeaway).
- **Thứ tự bước:** phần "tiền là số nguyên" tách thành bước 3, phần 1; data model là bước 3, phần 2; API là bước 4.
- **Lỗi audit đã sửa:**
  - F15: intro có "mô hình thẻ" gồm PSP, issuer, authorize, capture, void, refund, 3-D Secure, PCI DSS. Định nghĩa thêm HMAC (link 16.x), CDC, RPO, SAQ, TPS.
  - F16: debit/credit, ghi nợ/ghi có giải thích là cột trái/cột phải và nói rõ không có nghĩa "mắc nợ / có tiền". Takeaway cũng ghi lại điều này.
  - F17: code dẫn xuất key gửi PSP từ **payment id của mình** (`pay_1:authorize`, `order_id` unique). Thêm lần gọi thứ 5: client lỗi gửi key mới, PSP vẫn chỉ trừ một lần. Output đổi thành "charges at the PSP: 2 (one per order)".
- **Đã làm mềm:** câu Visa 2024 rút thời hạn authorize xuống 5 ngày (không kiểm chứng được) đổi thành "thường ~7 ngày; kiểm tra quy định PSP (2026)".
- **Code:** đã chạy cả hai file TS. Webhook ra 200 / 200 1 / 400 / 400, đúng như comment.
- **Số tiền VI:** đã sửa "$1,204,331.18" (khi viết lại intro, đổi thành chênh lệch $3,16).
- **Số chữ EN:** 6.914 → 7.268 (+5%).

## 68 — 8.14 Ticket Booking (lỗi mức Cao #10)

- **Ví dụ làm từ đầu đến cuối:** walkthrough "một ghế, hai người mua", dời lên làm bước 5, trước các deep dive. Thêm định nghĩa saga/pivot/void ngay trong các step.
- **Lỗi mức Cao F18 (`payment_pending`), đã sửa đồng bộ ở mọi chỗ:**
  - Ghế chỉ có 3 trạng thái available/held/sold (giữ nguyên CHECK).
  - Thêm **câu lệnh 1b**: gia hạn `hold_expires_at` một lần, ghế vẫn ở `held`.
  - Thêm bảng `bookings` có `CHECK status IN ('payment_pending','authorized','confirmed','captured','failed')`.
  - Sơ đồ vòng đời ghế bỏ trạng thái PaymentPending, thay bằng `Held --> Held`. Caption nói `payment_pending` thuộc về booking.
  - Walkthrough bước 5: tag đổi thành "held, +5 min".
  - Văn bản deep dive 2, saga (`pending_payment` → `payment_pending`), code saga (thêm bước "start payment") và takeaway đều nói cùng một điều.
  - Đã chạy thử hold → extend → confirm trên Postgres: confirm cập nhật đủ 2 dòng.
- **Các lỗi audit khác:**
  - F19: `seats.hold_id/hold_expires_at` là nguồn sự thật; bảng `holds` chỉ là chỉ mục dựng lại được, ghi trong cùng transaction.
  - F20: ghi rõ "1 lần tải sơ đồ + ~3 lần giữ chỗ = ~4 request".
  - Thêm định nghĩa JWT ký bằng secret, link SSE, CDC.
- **Thứ tự bước:** data model là bước 3, API là bước 4.
- **Chuyển sang "Đọc thêm":** số liệu Taylor Swift / Ticketmaster 3,5 tỷ request, multi-region + Spanner/CockroachDB.
- **Code saga:** chạy bằng `.mts` vì có top-level await. Output thật đã đưa vào phần giải thích.
- **Chưa kiểm chứng:** con số 3,5 tỷ request của Ticketmaster (giữ như bản cũ, nằm trong "Đọc thêm").
- **Số chữ EN:** 6.479 → 6.847 (+5,7%, trong đó ~90 chữ là output code).

## 69 — 8.15 File Storage & Sync

- **Ví dụ làm từ đầu đến cuối:** walkthrough "một lần sửa được đồng bộ" đã nằm ở bước 5, giữ nguyên.
- **Lỗi audit đã sửa:**
  - F21: không viết tắt "CDC" cho chunking nữa. Code đổi nhãn thành `content-defined` và đã chạy lại: 129/0/129 và 90/89/1. Sơ đồ ghi "change data capture". Label code và bảng senior cũng đã đổi.
  - F22: định nghĩa presigned URL ngay ở caption sơ đồ đầu và trong API.
  - F23: thêm nhánh file mới `INSERT … ON CONFLICT DO NOTHING` với `parent_rev = 0`, đã chạy thử trên Postgres. q3 có thêm giải thích.
- **Định nghĩa thêm:** object store, content-addressed, SHA-256, thundering herd. Thêm link CRDT, Bloom filter, Rate Limiting, WebSocket & SSE.
- **Thứ tự bước:** trong section bước 3–4, data model đứng trước API.
- **Chuyển sang "Đọc thêm":** giới hạn S3 (multipart, PUT 5 GB, SigV4 7 ngày), Magic Pocket, Dropship, LAN sync.
- **Đã làm mềm:** câu "từ 12/2025 object S3 tối đa 50 TB" (không kiểm chứng được) đổi thành "từng là 5 TB nhiều năm; AWS công bố giới hạn lớn hơn (50 TB) cuối 2025; kiểm tra docs".
- **Số VI:** đã sửa định dạng số (4.600, 86.400, 50.000, 3,7, 99,999999999%).
- **Số chữ EN:** 6.492 → 6.711 (+3,4%).

---

## Ghi chú chung

- Cả 5 bài đều dài hơn bản cũ một ít (+3% đến +8%). Phần tăng chủ yếu đến từ các định nghĩa mà audit yêu cầu, ví dụ làm từ đầu đến cuối, framework của 8.11 và output code thật. Bù lại, tôi đã bỏ analogy (8.11, 8.13), mục mistakes lặp lại (8.12), các danh sách "senior adds" lặp lại takeaway, và rút gọn giải thích quiz ở 8.11.
- Id quiz, số câu, số lựa chọn và vị trí đáp án đúng không đổi. Riêng q10 của 8.11 được viết lại hoàn toàn vì đổi mô hình chat.
- Sự cố: ban đầu tôi ghi đè nhầm `scratchpad/lib.mjs` của một session khác. File đó đã được khôi phục, và tôi chuyển toàn bộ file của mình sang `scratchpad/g18/`. Không file nào trong repo ngoài 10 file được giao bị chạm tới.
