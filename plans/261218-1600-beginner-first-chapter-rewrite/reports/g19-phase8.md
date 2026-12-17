# Báo cáo g19-phase8 (chương 70–72)

Script dựng EN + VI nằm trong scratchpad của session (không commit): `build-crawler.mjs`, `build-prox.mjs`, `build-sched.mjs` cùng `lib.mjs`. Mọi code đã được chạy thật, output đưa vào phần giải thích hoặc comment. Câu hỏi quiz giữ nguyên `id` và đáp án đúng. Phần VI của quiz lấy lại từ bản cũ, có sửa định dạng số (1.000; 0,5).

## 70 · Thiết kế: Web crawler (`phase8/web-crawler-system-design.json`)

- **Ví dụ xuyên suốt:** crawl hai site `a.example` và `b.example`, khoảng chờ lịch sự 1 s cho mỗi host, 4 trang. Có hai cái bẫy: `https://A.example/news#top` (cùng URL nhưng viết khác) và `/news/print` (khác URL nhưng trùng nội dung). Phần này gồm walkthrough 8 bước và một bảng tổng kết: 5 link, 4 lần tải, 3 trang được lưu.
  - Code frontier chạy lại đúng ví dụ này. Khi viết lại code, tôi phát hiện code gốc có lỗi: khi queue của một host rỗng thì đồng hồ chờ cũng mất theo. Đã sửa bằng map `nextAllowed`, và bài giải thích lý do.
  - Code normalize có thêm dòng `#top` → `https://a.example/news`.
- **Chuyển sang "Đọc thêm":** Mercator gốc và gợi ý dùng gấp 3 số back queue; Crawl-delay ở Bing và Google; `dns.lookup`/libuv; nguồn gốc SimHash (Charikar, Manku 2007); MinHash/Jaccard/LSH (có định nghĩa); Cho và Garcia-Molina; IndexNow; Common Crawl.
- **Gộp lại:** bỏ phần "High-level walkthrough" vì trùng với walkthrough; các luật an toàn của nó (timeout, redirect, lọc link, queue/log) được chuyển vào phần mô tả crawl loop và mục chống bẫy. Callout "Numbers to have ready" và phần mid/senior được gộp vào một callout phỏng vấn.
- **Audit:**
  - **F24 đã sửa.** Có định nghĩa "registered domain". Partition theo registered domain, còn robots.txt và back queue vẫn tách theo host. Sơ đồ, quiz q7 và takeaway đã thống nhất.
  - **F25 đã sửa.** Định nghĩa Hamming distance, shingle, PageRank; MinHash/Jaccard/LSH chuyển sang "Đọc thêm" kèm định nghĩa.
  - **Định nghĩa thêm ở lần dùng đầu:** RFC, TTL, Little's law, WARC, wide-column store, User-Agent, ETag, soft 404, headless browser, WHATWG URL.
- **Chưa kiểm chứng được:** chuyện Bing/Google có tôn trọng Crawl-delay hay không. Đã viết mềm lại thành "tính tới 2026; hãy kiểm tra tài liệu".
- **Số từ EN:** 5455 → 5510 (+1%, vì thêm ví dụ xuyên suốt; phần khác đã cắt bớt). readTime ~24 min (con số cũ ~21 min tính thiếu).
- **Validator:** content 0/0, mermaid 0 failed, translations 0/0.

## 71 · Thiết kế: Dịch vụ tìm quanh đây (`phase8/proximity-service-geospatial-design.json`)

- **Ví dụ xuyên suốt:** bạn đứng ở Greenwich (51,4779, −0,0001) và tìm cà phê trong bán kính 500 m. Có 4 quán:
  - B cách 21 m, ở bên kia kinh tuyến (hash `u10hb5`).
  - C cùng ô nhưng cách 824 m.
  - D cách 2 km.
  - E cách 288 m.

  Walkthrough 6 bước đi từ việc tính tay 5 bit đầu (`01111` → `g`) đến khối 3 × 3 và bước lọc haversine; kết quả là B, E. Code geohash chạy đúng ví dụ này: có mảng `cafes` và lọc haversine thật.
- **Chuyển sang "Đọc thêm":** S2 cấp 30 / MongoDB `2dsphere`; các lưu ý của H3 (ngũ giác, không lồng khít, `kRing` ở v3, mã nguồn mở 2018); `GEORADIUS` lỗi thời; batch matching (bài toán phân công); map matching.
- **Audit:**
  - **F26 đã sửa.** Định nghĩa SRID/WGS84, `geometry` và `geography`, R-tree/GiST, haversine, Z-order/Morton, Hilbert, ETA ở lần dùng đầu. Quiz q7 giờ trả lời được từ nội dung bài.
  - **F27 đã sửa.** Code giờ thật sự lọc bằng haversine.
  - **Định nghĩa thêm:** DAU, QPS, p99, MQTT, TLS, soft state, compare-and-set, Lua script, k-nearest.
- **Chưa kiểm chứng (giữ từ bản cũ):** số liệu diện tích của H3 và mức ~100k ops/s cho mỗi Redis primary.
- **Số từ EN:** 5656 → 5719 (+1%).
- **Validator:** 0/0, mermaid ok, translations 0/0.

## 72 · Thiết kế: Distributed job scheduler (`phase8/distributed-job-scheduler-design.json`)

- **Ví dụ xuyên suốt:** job 42 hủy đơn 9001 lúc 10:15. Diễn biến:
  - Worker A claim với token 1 rồi bị GC pause.
  - Reaper trả job về hàng đợi.
  - Worker B claim với token 2 và hủy đơn (1 dòng).
  - A tỉnh lại: tác động của A thay đổi 0 dòng (idempotent), lệnh complete với token 1 cũng thay đổi 0 dòng (bị fencing chặn).
  - B complete: job thành `done`.

  Phần này có walkthrough 8 bước và một bảng trạng thái theo thời gian. **Đoạn SQL đã chạy thật trên PostgreSQL 14** (DB tạm, đã xóa sau khi chạy); các comment `UPDATE 0/1` là kết quả thật. Đã kiểm thêm SKIP LOCKED với hai session: session thứ hai nhận ngay các dòng kế tiếp.
- **Yêu cầu 8.18:**
  - **Schema đã có `lease_token bigint NOT NULL DEFAULT 0`.** Lệnh claim tăng `lease_token + 1`, còn complete/fail kiểm tra `AND lease_token = …`. `lease_owner` chỉ còn dùng để debug; bài giải thích vì sao kiểm tra bằng tên worker sẽ thủng.
  - **Hai mô hình claim được gọi tên rõ.** Mô hình A (DB là queue, lease thuộc worker) được dùng cho walkthrough, SQL, sơ đồ tổng thể và vòng lặp worker. Mô hình B (scheduler + broker, đánh dấu `enqueued`, worker lấy lease khi nhận job) được dùng cho timing wheel/hai tầng. Bài nêu rõ cái bẫy "bắt đầu lease ngay lúc enqueue". Sơ đồ tổng thể vẽ lại theo mô hình A; sơ đồ hai tầng đổi "mark claimed" thành "mark enqueued"; sơ đồ fencing đổi thành token 1/2, do kho job cấp.
- **Audit:**
  - **F28 và F29 đã sửa** như mô tả ở trên.
  - **F30 đã sửa.** Định nghĩa tenant, NTP, leader election; etcd/ZooKeeper được giải thích là "dịch vụ điều phối có đồng thuận" kèm link [Consensus](/phase/phase14/consensus-raft-paxos); bỏ `zxid` (chỉ nhắc ZooKeeper ở phần "Đọc thêm").
  - **Định nghĩa thêm:** DST, SLO, đồng hồ đơn điệu, dead tuple, Lua script, visibility timeout.
- **Chuyển sang "Đọc thêm":** phiên bản PostgreSQL/MySQL hỗ trợ SKIP LOCKED; Solid Queue là mặc định của Rails 8; Varghese và Lauck; Kafka/Netty; các dịch vụ managed (SQS 15 phút / 30 s / 12 h, EventBridge, Cloud Tasks; ghi "tính tới 2026"); Sidekiq 25 lần retry; cú pháp `H` của Jenkins; Quartz/K8s `startingDeadlineSeconds` (100 lượt lỡ).
- **Chưa kiểm chứng:** các giới hạn của SQS, mặc định retry của Sidekiq và ngưỡng 100 lượt của K8s, đều giữ từ bản cũ và đã ghi "check the docs".
- **Số từ EN:** 6300 → 6372 (+1%; phần SQL nằm trong code nên không tính).
- **Validator:** 0/0, mermaid ok, translations 0/0.

## Ghi chú

- Cả ba bài vượt độ dài cũ khoảng 1%, vì thêm ví dụ xuyên suốt. Tôi đã cắt phần lặp (mục phỏng vấn, callout con số, high-level walkthrough) chứ không bỏ kiến thức.
- Sơ đồ mermaid giờ dùng `\n` thay cho `<br/>`.
