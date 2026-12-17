# Báo cáo nhóm g16-phase8 (bài 55–59)

Phạm vi: chỉ sửa EN + VI của 5 bài dưới. Mỗi bài được dựng bằng một build script trong scratchpad, đọc bản gốc từ `git HEAD`, nên chạy lại được nhiều lần. Đã refresh `sourceHash` cho cả 5 bài.

Validator, chạy sau bài cuối:
- `validate-content`: 0 lỗi, 0 cảnh báo cho cả 5 bài.
- `validate-translations vi`: 0 lỗi, 0 cảnh báo cho cả 5 bài.
- `validate-mermaid-diagrams`: 0 failed.

Đã đổi số tiếng Việt trong prose sang dạng 1.000 và 0,5 (code giữ nguyên). Các trường hợp: 1,000, 11,000, 50,000, 10,000, 0.5, 0.01, 0.71.

## 55 · 8.1 Architecture Patterns

- **Ví dụ xuyên suốt:** đơn 99 của user 42.
  - Trước tiên đi qua một monolith phân tầng (bảng controller → service → repository).
  - Sau đó qua microservices, bằng **walkthrough mới 8 bước**: client → gateway (rate limit, tự verify chữ ký token) → order service ghi đơn + dòng outbox `evt-1` trong một transaction → trả 201 → relay publish → consumer gửi email và ack → `evt-1` tới lần hai thì bị bỏ qua → consumer sập thì message nằm chờ trong queue.
- **Code mới chạy được** (`node`): outbox + relay crash + consumer idempotent. Output thật: 2 message, 1 email.
- **Chuyển xuống "Đọc thêm":** danh sách sản phẩm gateway, Istio ambient mode, công cụ CQRS, case study Netflix.
- **Rút gọn circuit breaker:** chỉ còn một đoạn kèm state diagram và link sang 8.9 (bài owner). Bỏ class CircuitBreaker vì 8.9 đã có code đầy đủ. Giữ lại hai ý chính: luôn đặt timeout, và `fetch` không throw khi gặp 5xx.
- **Audit đã sửa:**
  - F2: sequence diagram nay vẽ gateway tự verify token, và lưu đơn + sự kiện qua outbox thay vì "trả 201 rồi mới publish" (dual write).
  - F3: gloss tại chỗ cho saga, contract test, mTLS, zero-trust, gRPC, CI/CD, on-call, JWT, BFF, DLQ, TLS termination, canary. Bỏ hẳn SLA khỏi bài. Định nghĩa exponential backoff và jitter, để quiz q8 trả lời được từ nội dung bài.
- **Chưa xác minh:** con số Prime Video 2023 (~90%) và mốc Istio ambient GA cuối 2024, cả hai giữ nguyên từ bản cũ.
- **Số từ:** 4603 → 4404. readTime ~15 min.

## 56 · 8.2 Scalability

- **Ví dụ xuyên suốt:** giữ walkthrough "một server lớn dần" và viết lại lời cho từng bước để định nghĩa thuật ngữ ngay lúc gặp. Thêm **bước 8 "cái bẫy cache + replica"**.
- **Phần mới "lần theo cái bẫy"** (audit #9 / F1, mức Cao):
  - Có bảng mốc thời gian: user 7 đổi email, replica trễ 500 ms, TTL 5 phút, và cache giữ `old@x.com` suốt 5 phút.
  - Nêu hai cách sửa: nạp lại cache từ primary, hoặc xóa key lần hai sau một khoảng trễ (delayed double delete, ghi rõ đây là cách làm phổ biến, không phải chuẩn chính thức).
  - Mermaid cache-aside vẽ lại: miss đọc primary; replica chỉ phục vụ những lượt đọc chấp nhận được độ trễ.
  - Code mô phỏng chạy được (A/B/C), output thật nằm trong bài.
  - Code ioredis: bước 2 đọc primary.
  - Giải thích quiz q3 thêm lưu ý về replica.
- **Rút gọn circuit breaker:** chỉ còn một đoạn, link 8.9. Bỏ state diagram trùng lặp (8.1 và 8.9 đều có).
- **Rút gọn stampede:** bỏ code lock vì đã có ở 7.8 và 8.4; giữ link.
- **Audit đã sửa:**
  - F21: trong bài, 202 dùng khi việc user yêu cầu chưa xong, còn ví dụ đăng ký trả 201 vì user đã được tạo.
  - F3: gloss Lua script (Redis chạy trọn script, không lệnh nào chen vào giữa), sorted set, CDC.
  - p99 nay có định nghĩa. Thêm gloss cho anycast và N+1.
- **Chuyển xuống "Đọc thêm":** fallacies of distributed computing, chi tiết PgBouncer transaction mode, framework và dịch vụ AWS.
- **Chưa xác minh:** PgBouncer 1.21 `max_prepared_statements` và Solid Queue là mặc định của Rails 8, cả hai giữ nguyên từ bản cũ, có thêm câu "kiểm tra tài liệu hiện hành".
- **Số từ:** 4885 → 4906 (+0,4%, do thêm phần bẫy cache bắt buộc). readTime ~17 min.

## 57 · 8.3 Load Balancing

Bài này chỉ sửa có chủ đích và sắp xếp lại, vì nó đã có walkthrough tốt (pool 3 server) và mô phỏng chạy được. Đã chạy lại cả 3 đoạn code; output khớp với comment.

- **Intro viết lại:** mở bằng tình huống thực, rút gọn danh sách 4 vấn đề, có link tới Scalability và OSI.
- **Audit đã sửa:**
  - F4: hệ số ×27 nay được định nghĩa rõ: ba chặng, mỗi chặng tối đa 3 lần thử (1 lần gốc + 2 retry). Chỗ ×4 ghi rõ "3 retry = 4 lần thử", kèm câu nói vì sao hai cách đếm khác nhau.
  - Gloss: p99, VRRP, WAF, north-south, gratuitous ARP, 5-tuple, JIT/GC, Poisson, PRNG.
- **Đổi tên các mục:** "Common mistakes" thành callout thực hành ("What this means for your code and interviews"), viết gọn.
- **Chuyển xuống "Đọc thêm":** reverse proxy và cloud LB, client-side LB và service mesh, chống SPOF (VRRP/ECMP).
- **Chưa xác minh:** ingress-nginx ngừng bảo trì tháng 3/2026, mặc định của AWS ALB, Istio 1.24. Giữ nguyên từ bản cũ.
- **Số từ:** 7254 → 7261. readTime ~27 min.

## 58 · 8.4 Caching và CDN

- **Ví dụ xuyên suốt:** walkthrough "ảnh `/images/hero.jpg` từ Virginia tới Nhật" (miss, hit, mỗi PoP miss một lần, origin shield, cache key quá cụ thể, stale-while-revalidate, đổi URL khi deploy). Đã chuyển lên ngay sau phần kiến trúc CDN.
- **Cache tầng ứng dụng thành phần ôn tập:** strategy, TTL, stampede và eviction được dời xuống sau, ghi rõ bài owner là 7.8.
- **Audit đã sửa:**
  - F8: vẽ lại sơ đồ phân cấp, mỗi số là "thời gian của một chặng"; caption giải thích. Intro bỏ ý "chờ ổ đĩa".
  - F6: tiêu đề đổi thành "Caching Strategies: A Recap". Thêm write-around cho khớp danh sách ở 7.8. Caption diagram ghi "ba trong số các chiến lược". Takeaway sửa theo.
  - F5: caption, mermaid và comment code mutex nay nói "chờ rồi đọc lại cache, không có giá trị cũ để phục vụ", kèm cách giữ giá trị cũ (hạn mềm trong value, như XFetch).
  - F7: VI dịch LRU là "lâu nhất chưa được dùng tới" ở §eviction và quiz q9.
  - Định nghĩa CDN ngay từ intro. Callout sửa "DNS hoặc anycast".
- **Chuyển xuống "Đọc thêm":** những gì khác CDN làm (cache API, edge computing, DSA, termination, DDoS).
- **Chưa xác minh:** không có claim mới.
- **Số từ:** 5035 → 5067 (+0,6%). readTime ~17 min.

## 59 · 8.5 Message Queue và Streaming

- **Ví dụ xuyên suốt:** walkthrough work queue (worker cạnh tranh, crash và visibility timeout, poison message, DLQ, lag, thêm worker). Đã chuyển lên ngay sau analogy và hình, trước phần định nghĩa point-to-point.
- **Audit đã sửa:**
  - F9: SQS chỉ tự mở rộng phần queue. Số worker do bạn hoặc một autoscaler (KEDA) quyết định. Kafka bị chặn ở số partition. Sửa ở §3, bước 7 và §lag.
  - F10: ví dụ schema đổi thành "producer bỏ hoặc đổi tên `customerEmail`, consumer cũ gọi `.toLowerCase()` trên undefined".
  - F21: mermaid và caption tổng quan ghi rõ đây là trường hợp topic (fan-out); queue thường chỉ giao cho một consumer.
  - Gloss: AMQP, Raft (link Consensus), consumer group ở bước 7, JMX, event sourcing (link 8.1).
- **Chuyển xuống "Đọc thêm":** KRaft và các phiên bản Kafka (4.0, KIP-848, share groups 4.2), Kafka Streams và stream processing.
- **Rút gọn:** caption, và bỏ mục checklist bị trùng (kế hoạch số partition đã có ở phần lag).
- **Chưa xác minh:** Kafka 4.2 tháng 2/2026 (share groups production-ready) và KafkaJS ngừng bảo trì. Giữ nguyên từ bản cũ.
- **Số từ:** 6110 → 6163 (+0,9%, chủ yếu do gloss). readTime ~22 min.

## Ghi chú

- 57, 58 và 59 không viết lại toàn bộ như 55 và 56. Các bài này đã có walkthrough làm ví dụ xuyên suốt, nên chỉ sửa có chủ đích, sắp lại thứ tự cho ví dụ lên trước và tách phần "Đọc thêm". Vẫn giữ bản dịch VI cũ cho các đoạn không đổi.
- Quiz giữ nguyên id, 10 câu mỗi bài. Đã sửa giải thích ở 8.1 và 8.2. Chỉ số đáp án đúng vẫn phân bố như cũ.
- Build script nằm trong scratchpad của phiên, không ghi vào repo.
