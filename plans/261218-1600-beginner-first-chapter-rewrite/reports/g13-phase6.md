# Báo cáo g13-phase6 (bài 43–46)

Cả 4 bài viết lại EN + VI theo khuôn bài 1.3. Build script nằm ở scratchpad (`g13/c43…c46/build.mjs`), code ví dụ đều đã chạy bằng `node`, output thật được dán vào phần giải thích.

Validator (cả 4 bài): `validate-content` 0 lỗi 0 cảnh báo · `validate-mermaid-diagrams` 842 sơ đồ, 0 lỗi · `validate-translations vi` 0 lỗi 0 cảnh báo. Đã refresh sourceHash.

## 43 osi-tcp-ip — Mô hình OSI & TCP/IP
- **Ví dụ xuyên suốt**: `curl http://example.com/hi` (HTTP thuần, port 80), laptop `198.51.100.7` → 1 router → server `203.0.113.10`. Walkthrough 8 bước (hình chữ U: bọc xuống ở laptop, router đổi MAC + TTL 64→63, bóc lên ở server); bảng kích thước 39 → 59 → 79 → 97 byte; code `encap.js` chạy đúng ví dụ (2 dòng hop cho thấy MAC đổi, IP giữ nguyên).
- **Đọc thêm**: lịch sử OSI/TCP-IP (DoD, RFC 1122, X.25, BGP/L3 switch), MTU/phân mảnh/PMTUD + code tính overhead, TIME_WAIT.
- **Audit đã sửa**: F23 (bỏ "HTTP handshake"); F24 (ví dụ dùng HTTP port 80 và có mục riêng "HTTPS thêm một lớp bọc TLS"); F25 (định nghĩa NAT trước khi dùng, MSL, Nagle; caption ghi rõ 14 + 4 = 18 byte; lời giải q10 thêm DNS/`dig`). Bỏ sơ đồ handshake và sơ đồ routing (trùng bài 45/44, chỉ giữ đoạn tóm tắt + link).
- **Chưa xác minh**: tỉ lệ IPv6 của Google (đã làm mềm: "gần một nửa, số liệu 2025").
- **Số từ (prose EN)**: 3801 → 3871 (+2%); quiz 1051 → 885, tổng bài giảm. readTime ~17 min.

## 44 ip-routing — Địa chỉ IP & routing
- **Ví dụ xuyên suốt**: laptop `192.168.1.50/24`, máy in `.20`, router nhà `192.168.1.1`/`203.0.113.5`, server `198.51.100.20:443` (đổi từ 93.184.216.34 sang dải tài liệu; nối tiếp sang bài 46). Walkthrough 7 bước có sẵn được đưa lên đầu (trước là §14), bảng "cả hành trình", code `subnet.js` chạy đúng hai quyết định của laptop + bảng router 10.x (báo rõ khi chuyển ví dụ).
- **Đọc thêm**: địa chỉ theo lớp (lịch sử), RIB/FIB + administrative distance + TCAM, thứ tự chọn route BGP + sự cố hijack/RPKI, IPv6 thực tế (Happy Eyeballs, cloud, K8s).
- **Audit đã sửa**: F26 (khoảng chừa VPC: AZ-A 10.0.0–2, trống 10.0.3–9, AZ-B từ 10.0.10 — prose, caption và sơ đồ khớp nhau); F27 (bỏ "IP duy nhất"; default route = "độ dài prefix 0, ngắn nhất nên luôn thua", tách bạch với administrative distance "càng thấp càng tốt"); TCAM/LC-trie chuyển vào Đọc thêm; Dijkstra có định nghĩa một dòng + link bài shortest-path.
- **Chưa xác minh**: số AS (~75.000–80.000, 2025), tỉ lệ prefix có ROA (~một nửa, 2025) — đều ghi mốc năm.
- **Số từ**: 4579 → 3787. readTime ~16 min.

## 45 tcp-udp — TCP vs UDP
- **Ví dụ xuyên suốt**: ISN client 1000 / server 5000, gửi 500 byte thành 5 segment 100 byte, router làm rơi `seq=1101` → 3 ACK trùng `ack=1101` → fast retransmit → `ack=1501` → đóng 4 bước (FIN 1501/ACK 1502/FIN 5001/ACK 5002) → TIME_WAIT. Walkthrough 7 bước, bảng 15 dòng, sơ đồ sequence, code mô phỏng `trace.js` cùng các con số; thêm code TCP (`net`) và UDP (`dgram`) thật đã chạy.
- **Đọc thêm**: RACK-TLP, CUBIC, BBR, ECN/L4S; lịch sử tách TCP/UDP (1978).
- **Audit đã sửa**: F28 (bỏ sơ đồ "Speed needed → UDP"; misconception viết lại "chọn UDP vì chấp nhận mất gói để có độ trễ thấp"); F29 (QUIC: định nghĩa TLS 1.3 + link bài kế, session ticket, idempotent; ví dụ half-close sửa thành client `shutdown(SHUT_WR)` rồi vẫn đọc response; lời giải q5 phân biệt timeout → cwnd về 1, dup ACK → chỉ giảm). Định nghĩa head-of-line blocking, state machine (nghĩa "máy trạng thái của giao thức"), FEC, bufferbloat. Bỏ sơ đồ "TCP mechanisms" (trùng).
- **Chưa xác minh**: tỉ lệ request HTTP/3 ("một phần năm tới một phần ba, tùy ai đo", đã ghi "tính đến 2025").
- **Số từ**: 5304 → 4495. readTime ~20 min.

## 46 http-dns — HTTP, HTTPS & DNS
- **Ví dụ xuyên suốt**: `GET https://api.example.com/users/42`, DNS trả `198.51.100.20` TTL 300, RTT 30 ms. Walkthrough DNS 7 bước (giữ cấu trúc cũ, đổi IP), rồi mục "Bước 2–4" (TCP 1 RTT, TLS 1 RTT, HTTP 1 RTT + 20 ms), bảng tổng ≈ 120 ms (70 ms là thiết lập), code `raw-http.js` chạy thật in raw response (`Content-Length: 24`, `{"id":42,"name":"Alice"}`).
- **Đọc thêm**: DNS transport/EDNS/DoH/DoT/DNSSEC/bẫy `dns.lookup` của Node; ECH, hậu lượng tử X25519MLKEM768, thời hạn certificate 2026–2029, certificate pinning.
- **Audit đã sửa**: F30 (giải thích recursive vs iterative ngay trong walkthrough và mục "DNS: ai làm việc gì"; thống nhất "13 định danh, ~2.000 instance anycast", có định nghĩa anycast); F31 (trực giác Diffie-Hellman ở lần dùng đầu: mỗi bên gửi một "nửa khóa" công khai, tự tính ra cùng bí mật, kẻ nghe lén không tính được; ephemeral/forward secrecy; link bài Cryptography Fundamentals; ECH/PQ chuyển sang Đọc thêm); F32 (sơ đồ tổng quan chỉ còn 3 participant Browser/Resolver/Server, TCP/TLS là `Note over`, có đủ ACK của client và client Finished). Định nghĩa origin trước CORS, token Bearer, jitter, idempotency key.
- **Chưa xác minh**: lịch giảm thời hạn certificate của CA/Browser Forum và việc ECH/PQ bật mặc định (giữ như bản cũ, ghi "tính đến 2025, xem tài liệu").
- **Số từ**: 4785 → 4661. readTime ~20 min.

## Ghi chú
- Không sửa file nào ngoài 8 file EN/VI của 4 bài. Không chạy lệnh git thay đổi trạng thái.
- Các số IP đã nối tiếp nhau: server `198.51.100.20` dùng chung cho bài 44 và 46; bài 43 dùng dải tài liệu và ghi rõ là bỏ qua NAT.
- Code fetch wrapper và WebSocket client (bài 46) giữ nguyên, không chạy được offline nên ghi rõ "code thư viện, không có output".
