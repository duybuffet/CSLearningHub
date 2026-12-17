# Báo cáo g17-phase8 (bài 60–64)

Đã viết lại cả 5 bài, EN + VI, theo khuôn bài 1.3. Mỗi bài được dựng bằng một build script, lưu ở scratchpad của phiên này: `g17/build-*.mjs`, dùng chung `g17/lib.mjs`. Code chạy được thì đã chạy bằng `node`, và output in trong bài là output thật. Đã chạy refresh hash cho cả 5 overlay.

Kết quả validator cho cả 5 bài: `validate-content` 0 lỗi, 0 cảnh báo; `validate-translations vi` 0 lỗi, 0 cảnh báo; `validate-mermaid-diagrams` 0 failed.

## 60 Rate Limiting
- **Ví dụ xuyên suốt:** một client, token bucket với capacity 5, nạp 1 token/giây. Client gửi 3 + 3 request lúc 0 s, 1 request lúc 2 s và 1 request lúc 10 s. Kết quả: 200×5, 429×1, rồi nạp lại thành 2, sau đó chặn trần ở 5.
  - Walkthrough (bước 1–4) và bảng trace đi theo đúng ví dụ này. Code mô phỏng mới chạy đúng ví dụ, output thật.
  - Bước 5–7 có câu báo rõ là đổi sang ví dụ nhiều server.
- **Chuyển sang "Đọc thêm":** GCRA/NGINX, code sliding window counter trong Redis, thư viện và các bẫy khi chạy production (X-Forwarded-For, TTL, lệch đồng hồ).
- **Đã sửa:**
  - F11: burst ở ranh giới thống nhất thành 60 + 60 = 120 trong 2 ms, ở cả prose, mermaid và q2. q4 viết lại: hậu quả là key rò bộ nhớ chứ không phải client bị chặn mãi; có nêu trường hợp key không chứa windowIndex.
  - F12: code chính sách dùng 10/phút; giới hạn IP chỉ áp khi `!req.user`; diagram khớp code.
  - F13: ATM được giải nghĩa là Asynchronous Transfer Mode.
  - F21: bỏ câu "nhân đôi latency", thay bằng "thêm một vòng Redis 0,1–0,5 ms".
  - Đã định nghĩa NAT, Lua/atomic, TTL, jitter, thundering herd, DDoS, 503 và throttle.
- **Chưa xác minh:** con số 0,003%/400 triệu của Cloudflare (giữ như cũ). Trạng thái draft của header RateLimit đã viết mềm thành "tính đến 2026 vẫn là draft, hãy kiểm tra".
- **Số từ EN prose:** 4046 → 3978. readTime ~17 min.

## 61 Consistent Hashing
- **Ví dụ xuyên suốt:** ring thu nhỏ 0–359, có câu báo rõ là thay cho 0–2³²−1. Các server A80, B200, C330 và sáu key ở 10, 35, 100, 120, 200, 250.
  - Bảng `% 3` so với `% 4`: 5/6 key bị chuyển. Bảng ring trước và sau khi thêm D150: 2/6 key bị chuyển, đều lấy từ B.
  - Code ring sửa phần usage để đo thật trên 10.000 key: ring chuyển 2397 key (24%, tất cả sang cache-4), `hash % N` chuyển 7482 key (75%).
- **Chuyển sang "Đọc thêm":** hệ thống thật (Cassandra, DynamoDB, Redis Cluster, …), các phương án thay thế (rendezvous, jump, Maglev, bounded loads), cài đặt cho production.
- **Đã sửa:**
  - F14: caption sơ đồ đầu và mermaid ghi rõ ring 0–359; sơ đồ vnode dùng 58% / 1,4% / 40%.
  - F15: sơ đồ replication vẽ lại theo kiểu Cassandra. Coordinator A không giữ bản sao; key 120 có replica D, B, C (khớp với walkthrough); xác nhận khi đủ 2/3 ack. Sửa giải thích của q6.
  - F16: bảng V = 1/10/150/256 dùng số đo thật: 1,58×, 1,34×, 1,09×, 1,05×.
  - Circuit breaker được link sang 8.9.
- **Chưa xác minh:** chi tiết mặc định num_tokens 256 → 16 ở Cassandra 4.0 (giữ như bản cũ).
- **Số từ EN prose:** 4415 → 3486. readTime ~15 min.

## 62 API Design Styles
- **Ví dụ xuyên suốt:** màn hình profile của user 42, làm theo cả ba kiểu.
  - Bảng so sánh REST (3 request, 15 field nhưng chỉ dùng 2), GraphQL (1 query) và gRPC.
  - Sơ đồ REST, sơ đồ GraphQL và code fetch cùng dùng đường dẫn `/v1/...` (trước đây sơ đồ và code lệch nhau).
  - Thêm bảng byte Protobuf tính tay: `{id:42,name:"Ana"}` = 7 byte, JSON = 22 byte (đã kiểm bằng node). Code idempotency-key đã chạy, output in kèm.
- **Chuyển sang "Đọc thêm":** Relay connection spec, media type của GraphQL over HTTP, gRPC-Web/Connect/HPACK.
- **Đã sửa:**
  - F17: idempotent định nghĩa theo trạng thái server, kèm bảng các method.
  - F18: chèn thì bị trùng, xóa thì bị sót (prose và giải thích q5). Bỏ cụm "N+1 ở tầng API" và nói rõ N+1 là query database.
  - Đã định nghĩa RPC, stub, trailer, enum, introspection, RFC 9110 và BFF.
- **Chưa xác minh:** không có claim mới nào.
- **Số từ EN prose:** 4251 → 3567. readTime ~16 min.

## 63 Microservice Patterns (bài owner của circuit breaker)
- **Ví dụ xuyên suốt:** Checkout → Pricing qua breaker. Timeout 2 s cho mỗi lời gọi, mở khi có 3 lỗi trong 5 lời gọi gần nhất, sleep window 10 s, cần 2 probe thành công.
  - Có bảng trace 8 lời gọi. Code breaker viết mới, chạy được: có `callTimeoutMs` (timeout bọc lời gọi được bảo vệ, dùng Promise.race; có ghi chú dùng `AbortSignal.timeout` với fetch) tách riêng khỏi `openMs` (sleep window).
  - Demo thu nhỏ thời gian (50 ms / 200 ms), có câu báo rõ. Output thật khớp bảng.
- **Phần "quy tắc chung"** ghi rõ đây là bài dạy đầy đủ; các biến thể (đếm lỗi liên tiếp như 055, tỉ lệ lỗi, tỉ lệ lời gọi chậm) có cùng ý tưởng. Thêm định nghĩa bulkhead.
- **Chuyển sang "Đọc thêm":** thư viện và công cụ (Hystrix/Resilience4j/…, Temporal, EventStoreDB và vì sao Kafka yếu khi làm event store chính, discovery của K8s).
- **Đã sửa:**
  - F19: option `timeout` mơ hồ được đổi tên, lời gọi được bảo vệ giờ có timeout.
  - F20: lag CQRS thống nhất thành "vài ms tới vài trăm ms, lâu hơn khi consumer tụt lại" ở prose, takeaway và q5.
  - Đã định nghĩa ACID và 2PC (link về bài 7.x), write-ahead log, normalised/denormalised, upcasting và expected version. Link K8s sang 18.x.
  - Code saga và event sourcing được ghi rõ là "bản phác, không chạy". Code outbox đã chạy, output in kèm.
- **Chưa xác minh:** không có claim mới nào.
- **Số từ EN prose:** 4142 → 3815. readTime ~17 min.

## 64 Observability Basics (định nghĩa percentile)
- **Ví dụ xuyên suốt:** 10 request checkout (40…900 ms), dạy trước tiên.
  - Trung bình 147,2 ms. Tính theo nearest-rank: p50 = 55, p90 = 120, p95 = p99 = 900. Định nghĩa tail latency.
  - Bẫy lấy trung bình percentile: trung bình hai p50 là 110, p50 thật là 40. Bảng bucket histogram làm trên cùng 10 request, và histogram_quantile ước lượng p90 = 200 so với giá trị thật 120.
  - Thêm code percentiles.js chạy được, output thật. Code trace cũng đã chạy, output mô tả đúng.
- **Chuyển sang "Đọc thêm":** chi tiết OpenTelemetry/Prometheus (semantic conventions, Collector, OTLP push, native histogram, các stack). Phần dashboard và on-call được gộp gọn vào phần Alerting.
- **Đã sửa:**
  - F1: percentile được định nghĩa trước khi dùng.
  - F2: đáp án đúng của q3 viết lại (ứng dụng chỉ đếm bucket, Prometheus tính quantile).
  - F3: cardinality thống nhất 500 → 500 triệu ở prose và q8.
  - F4: budget tính theo thời gian và theo request được nối với nhau. Burn rate ví dụ: 4% lỗi = 40×, hết budget trong 18 giờ. Walkthrough bước 2: hết "trong chưa tới một ngày". Bước 7: lỗi về 0,02%, dưới mức 0,1%.
  - F5: đã định nghĩa scrape, `rate(...[5m])`, OOM, recording rule và `le`. Bỏ sidecar/daemonset ở phần chính; K8s link sang 18.x.
- **Chưa xác minh:** trạng thái alpha của OTel profiles chỉ được viết mềm ("đầu 2026 vẫn alpha, hãy kiểm tra"); bỏ mốc ngày cụ thể "March 2026".
- **Số từ EN prose:** 4687 → 3775. readTime ~16 min.

## Ghi chú
- Quiz: giữ nguyên id và đáp án đúng cho mọi câu; phần sửa nằm ở text. Riêng q4 của 60 viết lại cả câu hỏi lẫn các lựa chọn, đáp án vẫn ở index 1.
- Overlay VI cũ có một số câu quiz viết số kiểu EN (0.25; 16,384). Đã sửa ở các câu chỉ ra được: 60 q3/q5/q6/q8/q10, 61 q4/q8, 64 q1/q5/q10.
- Không chạm file nào ngoài 10 file của nhóm (5 EN + 5 VI).
