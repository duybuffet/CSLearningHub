# Batch 05 — phase8a (System Design, 9 bài đầu)

## Coverage
- 055 architecture-patterns — ĐÃ ĐỌC ĐỦ
- 056 scalability — ĐÃ ĐỌC ĐỦ
- 057 load-balancing — ĐÃ ĐỌC ĐỦ (đã chạy lại 2 đoạn code mô phỏng; output khớp comment)
- 058 caching-and-cdn — ĐÃ ĐỌC ĐỦ
- 059 message-queues-and-streaming — ĐÃ ĐỌC ĐỦ
- 060 rate-limiting — ĐÃ ĐỌC ĐỦ
- 061 consistent-hashing — ĐÃ ĐỌC ĐỦ (đã chạy code ring + replica; output khớp, nhưng các con số V=1/V=256 trong prose không khớp — xem F12)
- 062 api-design-styles — ĐÃ ĐỌC ĐỦ
- 063 microservice-patterns — ĐÃ ĐỌC ĐỦ (đọc 2 lần nối tiếp, đủ 791 dòng)

Mọi in-text link trong 9 bài đều trỏ tới slug có thật (đã đối chiếu order.tsv).

## Findings

### F1. Cache-aside đọc từ read replica + "xóa key khi ghi" vẫn nạp lại dữ liệu cũ vào cache
- Mức độ: Cao
- Loại: 4, 5
- Bài/route: Scalability — /phase/phase8/scalability
- Vị trí: src/content/vi/phase8/scalability.json:L75 (caption diagram cache-aside), code §9 (`// Step 2: Cache MISS — query the read replica`), L85 (replication lag), quiz q3 L176–L183
- Người đọc mắc ở đâu / hiểu sai gì: Bài dạy cùng lúc (a) miss thì đọc **read replica**, (b) ghi vào primary rồi `DEL` key, và (c) q3 nói "xóa tránh được race". Nhưng ghép (a)+(b) lại sinh đúng một race kinh điển: ghi primary → DEL → request đọc tiếp theo miss → đọc replica **chưa kịp nhận lần ghi** (lag) → SET giá trị cũ vào cache với TTL 300 s. User vừa sửa email sẽ thấy email cũ suốt 5 phút dù đã "invalidate đúng". Chính bài đã nói "route các đường read-your-writes tới primary" ở L85 nhưng diagram/code cache-aside lại làm ngược lại mà không cảnh báo. Người mới chép pattern này sẽ có bug khó tìm.
- Đề xuất sửa: thêm 1 câu cảnh báo ở caption L75 và ở explanation code, hoặc cho lần nạp lại cache sau một lần ghi đọc từ primary. Ví dụ: "Lưu ý: nếu lần nạp lại cache đọc từ read replica, replica có thể còn chậm hơn primary vài mili giây tới vài giây; khi đó bạn sẽ nạp lại *giá trị cũ* vào cache ngay sau khi vừa xóa key. Hãy đọc từ primary khi nạp lại một key vừa bị ghi, hoặc xóa key thêm một lần nữa sau một khoảng trễ ngắn (delayed double delete)."
- Xác minh kỹ thuật: lập luận trực tiếp từ mô hình async replication mà chính bài mô tả (L45, L85); pattern "delayed double delete" là cách xử lý phổ biến — CHƯA XÁC MINH bằng nguồn chính thức.

### F2. Sequence diagram của Architecture Patterns mâu thuẫn với code gateway và với bài học outbox ngay sau đó
- Mức độ: Trung bình
- Loại: 5
- Bài/route: Các pattern kiến trúc — /phase/phase8/architecture-patterns
- Vị trí: architecture-patterns.json:L59 (caption) + mermaid §11; code §8; L64 (dual write)
- Người đọc mắc ở đâu / hiểu sai gì: (1) Diagram vẽ `GW->>Auth: Verify JWT` (gateway gọi Auth Service qua mạng) trong khi code §8 ngay trên verify JWT **cục bộ** (`verifyJWT(...)`), không gọi service nào — người đọc không biết cách nào là "đúng". (2) Caption: "Order service trả 201 ngay lập tức, rồi publish một event" — đúng là kịch bản **dual write** mà §12 vài đoạn sau gọi là lỗi và sửa bằng outbox. Không có câu nào nói diagram là phiên bản đơn giản hóa.
- Đề xuất sửa: caption thêm: "Ở đây gateway hỏi Auth Service cho dễ hình dung; thực tế (như code ở trên) gateway thường tự verify chữ ký JWT. Bước 'publish sau khi trả 201' chính là dual write — phần Message queue bên dưới chỉ cách làm an toàn bằng transactional outbox."
- Xác minh kỹ thuật: không cần (nhất quán nội bộ).

### F3. Saga, contract test, CDC, mTLS/zero-trust, Lua… dùng trước khi giải thích (bài mở đầu phase 8 quá dày thuật ngữ)
- Mức độ: Thấp
- Loại: 2
- Bài/route: Các pattern kiến trúc — /phase/phase8/architecture-patterns; Scalability — /phase/phase8/scalability
- Vị trí: architecture-patterns.json:L36 ("cần saga hoặc two-phase commit"), L8 ("cam kết SLA"), code §8 explanation (mTLS, zero-trust), code §13 (Debezium/CDC, dead-letter exchange, `nack`); scalability.json code §19 explanation (Lua script, sorted set), L71 (invalidation theo CDC)
- Người đọc mắc ở đâu / hiểu sai gì: "saga" xuất hiện lần đầu ở 055 (chỉ dạy ở 063) mà không có nửa câu định nghĩa; SLA không được định nghĩa ở đâu trước đó; "Lua script atomic" (056, 060) chưa bao giờ nói Lua chạy *bên trong* Redis và Redis không xen lệnh khác vào giữa. Không chặn hiểu nội dung chính, nhưng dồn nhiều thuật ngữ trong bài nhập môn phase.
- Đề xuất sửa: gloss nhanh tại chỗ: "saga (chuỗi transaction cục bộ, lỗi thì chạy bước bù trừ — xem Microservice Patterns)", "SLA (cam kết về uptime/latency với khách hàng)", "Lua script: một đoạn script Redis chạy trọn vẹn trên server, không lệnh nào khác chen vào giữa, nên đọc-sửa-ghi là atomic".
- Xác minh kỹ thuật: Redis EVAL atomic — đúng theo tài liệu Redis (kiến thức chung, không fetch).

### F4. Khuếch đại retry: "retry 3 lần" ra ×27 ở một chỗ, ra ×4 ở chỗ khác trong cùng bài
- Mức độ: Trung bình
- Loại: 5
- Bài/route: Load Balancing — /phase/phase8/load-balancing
- Vị trí: load-balancing.json:L138 ("mỗi tầng trong ba tầng (browser → gateway → service → database client) retry 3 lần … 3 × 3 × 3 = 27"); code §21 explanation + output ("chính sách cố định 3 lần retry … gấp 4 lần (2,000 request)"); EN cùng nội dung (phase8/load-balancing.json L428)
- Người đọc mắc ở đâu / hiểu sai gì: Ở L138, "retry 3 lần" được hiểu là **3 lần thử** (×3 mỗi tầng); ở code, "3 lần retry" là **1 lần gốc + 3 retry = 4 lần thử** (×4). Thêm nữa câu liệt kê 4 thành phần nhưng gọi là "ba tầng". Người đọc tự tính sẽ ra 64 và nghĩ mình sai.
- Đề xuất sửa: thống nhất định nghĩa: "Nếu mỗi tầng trong ba tầng gọi (browser→gateway, gateway→service, service→database) thử tối đa 3 lần (1 lần gốc + 2 retry), một lỗi ở dưới cùng có thể thành 3 × 3 × 3 = 27 lần thử." Và ở code ghi rõ "3 retry = 4 lần thử".
- Xác minh kỹ thuật: đã chạy lại code — output "50 of 500 … x1.1, not x4" đúng.

### F5. Mutex chống stampede: caption/tiêu đề hứa "phục vụ giá trị cũ" nhưng code không có giá trị cũ nào để phục vụ
- Mức độ: Trung bình
- Loại: 5
- Bài/route: Caching và CDN — /phase/phase8/caching-and-cdn
- Vị trí: caching-and-cdn.json:L122 (caption: "Mọi request khác phục vụ ngay giá trị cũ trước đó"), mermaid §17 ("Serve stale value or wait for lock"), code §18 header comment "mutex with stale-value fallback"
- Người đọc mắc ở đâu / hiểu sai gì: Với `SETEX` key đã **hết hạn và bị Redis xóa**, không còn "giá trị cũ" nào; code thực tế chỉ poll 10×50 ms rồi gọi thẳng `fetchFn()`. Người mới sẽ thắc mắc giá trị stale lấy từ đâu, hoặc tưởng Redis giữ lại bản cũ.
- Đề xuất sửa: sửa caption: "Mọi request khác chờ một chút rồi đọc lại cache (code bên dưới). Muốn phục vụ được giá trị cũ, bạn phải tự giữ nó: ví dụ lưu kèm một 'hạn mềm' trong value và để TTL thật của Redis dài hơn — đó là ý tưởng của XFetch/stale-while-revalidate." Đổi comment code thành "mutex with bounded wait".
- Xác minh kỹ thuật: hành vi SETEX/EX của Redis (key bị xóa khi hết TTL) — kiến thức chuẩn.

### F6. "Ba pattern" nhưng liệt kê bốn; danh sách pattern cache khác nhau giữa 054/056/058
- Mức độ: Thấp
- Loại: 5, 7
- Bài/route: Caching và CDN — /phase/phase8/caching-and-cdn; Scalability — /phase/phase8/scalability
- Vị trí: caching-and-cdn.json:L26 (tiêu đề "ba pattern"), L27 (liệt kê cache-aside, write-through, write-back, read-through), L31 ("Ba chiến lược"); scalability.json:L71 liệt kê **write-around**; bài owner 054 chỉ dạy cache-aside/write-through/write-behind/read-through
- Người đọc mắc ở đâu / hiểu sai gì: Đếm ra 4 trong mục tên "ba"; còn "write-around" xuất hiện ở 056 nhưng không bài owner nào giải thích. Người đọc khó biết danh sách "chuẩn" là gì.
- Đề xuất sửa: đổi tiêu đề 058 thành "Các chiến lược caching" (hoặc "ba pattern ghi + read-through"); thêm write-around vào 054 hoặc bỏ khỏi 056.
- Xác minh kỹ thuật: không cần.

### F7. LRU dịch thành "key được dùng lâu nhất trước đây" — khác cách gọi đã thống nhất ở các bài trước
- Mức độ: Thấp
- Loại: 6
- Bài/route: Caching và CDN — /phase/phase8/caching-and-cdn
- Vị trí: caching-and-cdn.json:L132; quiz q9 L243 (phương án "Key được truy cập lâu nhất trước đây")
- Người đọc mắc ở đâu / hiểu sai gì: "dùng lâu nhất" dễ đọc thành "được dùng trong thời gian dài nhất" (gần nghĩa LFU). 004/028/054 đều dịch là "lâu nhất chưa được dùng".
- Đề xuất sửa: "`allkeys-lru` (loại key lâu nhất chưa được dùng tới)"; quiz: "Key lâu nhất chưa được truy cập".
- Xác minh kỹ thuật: không cần.

### F8. Sơ đồ phân cấp cache: con số latency không đơn điệu, dễ hiểu nhầm thứ tự
- Mức độ: Thấp
- Loại: 5
- Bài/route: Caching và CDN — /phase/phase8/caching-and-cdn
- Vị trí: caching-and-cdn.json:L12 + mermaid §1 (Browser ~0ms → CDN ~5-20ms → Reverse Proxy ~1ms → Redis ~1ms → DB)
- Người đọc mắc ở đâu / hiểu sai gì: Đọc từ trên xuống thì reverse proxy "nhanh hơn" CDN, nên người mới thấy vô lý vì sao nó đứng sau. Thật ra con số là RTT *từ tầng trước tới tầng đó* (CDN ở xa user, proxy ở cạnh origin), nhưng caption không nói vậy. Intro (L8) còn nói server "chỉ ngồi chờ ổ đĩa" trong 20 ms, trong khi §3 nói query trúng buffer pool chỉ 1–5 ms (không đụng đĩa).
- Đề xuất sửa: caption thêm: "Mỗi con số là thời gian đi về từ tầng ngay trên tới tầng đó, không phải tổng tính từ user." Sửa intro thành "chờ mạng và database".
- Xác minh kỹ thuật: không cần.

### F9. "BullMQ và SQS tự động mở rộng" — dễ hiểu là worker tự scale
- Mức độ: Thấp
- Loại: 4
- Bài/route: Message Queue và Streaming — /phase/phase8/message-queues-and-streaming
- Vị trí: message-queues-and-streaming.json:L108 (EN L377 cùng nội dung)
- Người đọc mắc ở đâu / hiểu sai gì: SQS tự scale *phía queue*, còn BullMQ không scale gì cả; số consumer luôn do bạn (hoặc autoscaler như KEDA/ECS) thêm vào. Người mới dễ nghĩ chỉ cần dùng BullMQ là lag tự hết. Walkthrough step 7 (L58) đã nói đúng hơn ("mở rộng ngang thoải mái").
- Đề xuất sửa: "Với SQS và BullMQ bạn thêm worker bao nhiêu cũng được (thường để autoscaler dựa trên độ sâu queue lo việc này); với Kafka, số consumer chạy song song bị chặn ở số partition."
- Xác minh kỹ thuật: CHƯA XÁC MINH bằng tài liệu (kiến thức chung về SQS/BullMQ).

### F10. Ví dụ poison message do schema: "producer thêm field bắt buộc → consumer cũ crash khi truy cập null" không khớp logic
- Mức độ: Thấp
- Loại: 3, 6
- Bài/route: Message Queue và Streaming — /phase/phase8/message-queues-and-streaming
- Vị trí: message-queues-and-streaming.json:L113 (EN L399 giống hệt)
- Người đọc mắc ở đâu / hiểu sai gì: Consumer cũ không biết field mới nên không truy cập nó; thứ hay gây crash là producer **bỏ/đổi tên/đổi kiểu** một field mà consumer cũ đang đọc. Ngay sau đó bài giải thích BACKWARD/FORWARD; ví dụ sai hướng khiến người đọc khó map sang chế độ tương thích nào.
- Đề xuất sửa: "Producer bỏ (hoặc đổi tên) field `customerEmail`; code consumer cũ vẫn đọc `event.customerEmail.toLowerCase()` và crash vì giá trị là undefined."
- Xác minh kỹ thuật: không cần.

### F11. Boundary burst của fixed window: bốn con số khác nhau cho cùng một ví dụ, và đáp án q4 sai với thiết kế key mà bài dạy
- Mức độ: Trung bình
- Loại: 5
- Bài/route: Rate Limiting — /phase/phase8/rate-limiting
- Vị trí: rate-limiting.json:L67 ("trong khoảng 0.002 giây" rồi "120 request trong chưa tới một mili giây"), L71 + mermaid §7 (50 + 60 = "110 requests in 2 seconds"), quiz q2 L158 ("120 request trong 2 giây"); quiz q4 L173–L180; EN L83 cùng lỗi
- Người đọc mắc ở đâu / hiểu sai gì: (1) 0.002 s là 2 ms, không phải "dưới 1 ms"; diagram dùng 50 thay vì 60 mà không giải thích; quiz lại nói 2 giây. Người mới không biết điểm cần nhớ là "≈2× limit trong thời gian rất ngắn". (2) q4 khẳng định nếu crash giữa INCR và EXPIRE thì "counter không bao giờ reset, client bị chặn mãi mãi". Nhưng ở L67 bài dạy key dạng `ratelimit:{id}:{windowIndex}`: sang cửa sổ mới là **key mới**, nên client không bị chặn. Hậu quả thật chỉ là rò bộ nhớ (key không bao giờ hết hạn). Đáp án chỉ đúng với thiết kế key không có windowIndex, thứ bài không dạy.
- Đề xuất sửa: thống nhất ví dụ thành "60 request lúc 0:59.999 + 60 request lúc 1:00.001 = 120 request trong 2 ms"; diagram dùng 60+60. Sửa q4: "…nếu crash giữa hai lệnh, key không có TTL và tồn tại mãi (rò bộ nhớ); với thiết kế key không chứa windowIndex thì tệ hơn: counter không bao giờ reset và client bị chặn vĩnh viễn."
- Xác minh kỹ thuật: suy ra trực tiếp từ thiết kế key ở L67.

### F12. Code chính sách nhiều tầng không khớp diagram, và áp giới hạn IP cho cả request đã xác thực
- Mức độ: Thấp
- Loại: 5
- Bài/route: Rate Limiting — /phase/phase8/rate-limiting
- Vị trí: rate-limiting.json:L95 (đoạn code `policies`, endpoint `limit: 10, window: 60`), L99 + mermaid §13 ("Endpoint limit 10/hour?")
- Người đọc mắc ở đâu / hiểu sai gì: Code là 10/phút, diagram là 10/giờ. Prose vừa dặn "chỉ dùng giới hạn IP cho endpoint chưa xác thực" thì code lại kiểm IP trước cho mọi request và dùng `req.user.id` (sẽ lỗi nếu chưa đăng nhập).
- Đề xuất sửa: đồng bộ 10/min; thêm comment "chỉ thêm policy IP khi `!req.user`".
- Xác minh kỹ thuật: không cần.

### F13. "GCRA từ mạng ATM" — người Việt dễ đọc ATM là máy rút tiền
- Mức độ: Thấp
- Loại: 2, 6
- Bài/route: Rate Limiting — /phase/phase8/rate-limiting
- Vị trí: rate-limiting.json:L62
- Đề xuất sửa: "từ mạng ATM (Asynchronous Transfer Mode — một công nghệ mạng viễn thông cũ, không phải máy rút tiền)".
- Xác minh kỹ thuật: không cần.

### F14. Consistent hashing: lặng lẽ đổi từ không gian 0..2³² sang vòng 0..359, và số liệu diagram không khớp ví dụ trong text
- Mức độ: Trung bình
- Loại: 3, 5
- Bài/route: Consistent Hashing — /phase/phase8/consistent-hashing
- Vị trí: consistent-hashing.json:L12 + mermaid §1 (ring "0..2^32" nhưng server ở pos 80/200/330); L71 (ví dụ vị trí 50/55/200 → 58% / 1.4% / 40%) vs L75 + mermaid §8 ("58%/30%/12%")
- Người đọc mắc ở đâu / hiểu sai gì: Diagram đầu tiên vừa nói ring 0..2³²−1 vừa đặt server ở 80, 200, 330, mà không nói đây là vòng thu nhỏ 0..359 (tới analogy mới nói). Sau đó text tính ví dụ 58/40/1.4 thì diagram minh họa lại ghi 58/30/12, và người đọc vừa làm phép tính sẽ nghĩ mình tính sai.
- Đề xuất sửa: caption §1: "Để dễ nhìn, bài dùng vòng thu nhỏ 0–359 thay cho 0–2³²−1; nguyên tắc giống hệt." Diagram §8 dùng đúng 58% / 40% / 1.4%.
- Xác minh kỹ thuật: tự tính lại: 56–200 = 145/360 ≈ 40%, đúng như text.

### F15. Diagram replication R=3 tự mâu thuẫn (vị trí server, coordinator, số ack) và mâu thuẫn với quiz
- Mức độ: Trung bình
- Loại: 5, 4
- Bài/route: Consistent Hashing — /phase/phase8/consistent-hashing
- Vị trí: consistent-hashing.json:L89 (caption) + mermaid §11; L85 (Dynamo vs Cassandra); quiz q6 L202
- Người đọc mắc ở đâu / hiểu sai gì: Key hash ra 173. Theo luật đã dạy, replica phải là 3 server đầu tiên theo chiều kim đồng hồ: B@200, D@280, rồi server kế tiếp. Nhưng caption gọi Node A là "coordinator và replica đầu tiên", A không có vị trí nào và cũng không nằm sau 173. D lại ở 280, khác walkthrough ngay trước đó (D@150). Caption nói "A xác nhận ngay sau ack đầu tiên" nhưng diagram chờ cả hai ack. Đáp án q6 giải thích "server đầu tiên là primary… đó là cách Cassandra cài đặt", trái với L85 ("Cassandra coi cả R server là replica ngang hàng").
- Đề xuất sửa: vẽ lại: client → coordinator (bất kỳ node nào, mô hình Cassandra) → ghi tới B@200, D@280, C@330; xác nhận khi đủ 2/3 ack. Caption: "Coordinator không nhất thiết là replica; nó chỉ tính 3 server đầu tiên theo chiều kim đồng hồ từ 173 và chuyển tiếp lần ghi." Sửa q6 bỏ câu "đó là cách Cassandra cài đặt" hoặc nói rõ "kiểu Dynamo".
- Xác minh kỹ thuật: mô hình coordinator của Cassandra — kiến thức chung, khớp với chính L85; CHƯA fetch tài liệu.

### F16. Con số mất cân bằng vnode "chạy đoạn code bên dưới" không khớp khi chạy thật
- Mức độ: Thấp
- Loại: 5
- Bài/route: Consistent Hashing — /phase/phase8/consistent-hashing
- Vị trí: consistent-hashing.json:L71 ("một vị trí … khoảng gấp đôi … V=256 vượt khoảng 8%")
- Người đọc mắc ở đâu / hiểu sai gì: Chạy đúng `_hash` MD5 của bài với 4 server, 10k key: V=1 → server bận nhất ×1.58 (không phải ×2); V=10 → +34% (khớp); V=150 → +9.5% (khớp); V=256 → +4.6% (không phải 8%). Người tò mò chạy thử sẽ thấy lệch.
- Đề xuất sửa: bỏ cụm "chạy đoạn code bên dưới", hoặc ghi đúng số: "≈1.6×, +34%, +10%, +5%".
- Xác minh kỹ thuật: đã chạy script trong scratchpad/runs/ch2.mjs.

### F17. Định nghĩa idempotent cho GET ("lần nào cũng cùng kết quả") mâu thuẫn với câu ngay sau
- Mức độ: Thấp
- Loại: 5
- Bài/route: Các phong cách thiết kế API — /phase/phase8/api-design-styles
- Vị trí: api-design-styles.json:L22 (bullet GET) vs đoạn "Idempotency nói về tác động lên trạng thái server, không phải về response" cùng L22; EN L37 cùng lỗi
- Người đọc mắc ở đâu / hiểu sai gì: Câu đầu gắn idempotent với "cùng kết quả (response)", câu sau phủ định điều đó. Đây đúng là chỗ người mới hay nhầm (GET /users/42 có thể trả dữ liệu khác nhau theo thời gian nhưng vẫn idempotent).
- Đề xuất sửa: "**safe và idempotent** (không làm thay đổi trạng thái server; gọi bao nhiêu lần thì trạng thái server vẫn như vậy, dù dữ liệu trả về có thể thay đổi theo thời gian)".
- Xác minh kỹ thuật: RFC 9110 §9.2.1–9.2.2 (kiến thức chuẩn).

### F18. Offset pagination: chèn bản ghi không làm "bỏ sót"; và "N+1" dùng cho hai nghĩa khác nhau
- Mức độ: Thấp
- Loại: 4, 6
- Bài/route: Các phong cách thiết kế API — /phase/phase8/api-design-styles
- Vị trí: api-design-styles.json:L74 ("…hoặc bỏ sót bản ghi 21"); L32 ("Under-fetching (còn gọi là vấn đề N+1 ở tầng API)") vs L46 (N+1 query DB); EN L340 cùng lỗi
- Người đọc mắc ở đâu / hiểu sai gì: Khi chèn (sort mới nhất trước), các bản ghi bị đẩy xuống nên trang sau thấy **trùng**; bị **sót** xảy ra khi có bản ghi bị xóa. Viết "trùng hoặc sót" cho cùng một lần chèn làm người đọc không dựng lại được cơ chế. Ngoài ra "N+1" được dùng cho under-fetching (nhiều round-trip HTTP) rồi ngay sau dùng cho N+1 query DB trong resolver, nên dễ lẫn hai nghĩa.
- Đề xuất sửa: "Chèn thêm bản ghi → trang sau lặp lại bản ghi cuối của trang trước (trùng); xóa bản ghi → một bản ghi bị nhảy qua (sót)." Bỏ cụm "còn gọi là vấn đề N+1 ở tầng API", hoặc ghi rõ "(khác với N+1 query database ở phần GraphQL)".
- Xác minh kỹ thuật: tự suy ra từ LIMIT/OFFSET.

### F19. Code circuit breaker của 063: option `timeout` thực ra là sleep window, và lời gọi được bảo vệ không có timeout, trái với điều §3 vừa nhấn mạnh
- Mức độ: Trung bình
- Loại: 5
- Bài/route: Các pattern microservice — /phase/phase8/microservice-patterns
- Vị trí: microservice-patterns.json:L22 ("mọi lời gọi được bảo vệ đều cần timeout riêng… nếu không một dependency bị treo sẽ không bao giờ được ghi nhận là lỗi"); code §6 (`this.timeout = options.timeout ?? 10_000; // ms before HALF_OPEN probe`, `timeout: 15_000`, `callPaymentService` không có `AbortSignal.timeout`)
- Người đọc mắc ở đâu / hiểu sai gì: Người mới đọc `timeout: 15_000` sẽ hiểu là "lời gọi payment timeout sau 15 s", trong khi nó là thời gian mạch nằm ở OPEN. Lời gọi `fetch` không có timeout nên đúng kịch bản treo 30 s ở walkthrough step 1 sẽ không bao giờ bị đếm là lỗi. Bài 055 thì có làm đúng (`AbortSignal.timeout(2_000)`), nên hai bài dạy lệch nhau.
- Đề xuất sửa: đổi tên option thành `openMs`/`sleepWindowMs`; thêm `signal: AbortSignal.timeout(2_000)` vào `callPaymentService` kèm comment "lời gọi treo phải được tính là lỗi (xem phần Cơ chế)".
- Xác minh kỹ thuật: không cần (nhất quán nội bộ).

### F20. Độ trễ read model CQRS: "vài trăm mili giây" ở bài, "vài mili giây" ở quiz
- Mức độ: Thấp
- Loại: 5
- Bài/route: Các pattern microservice — /phase/phase8/microservice-patterns
- Vị trí: microservice-patterns.json:L85 vs quiz q5 L203
- Đề xuất sửa: thống nhất "từ vài mili giây tới vài trăm mili giây (hoặc lâu hơn khi consumer bị lag)".
- Xác minh kỹ thuật: không cần.

### F21. Lặt vặt nhưng gây khựng
- Mức độ: Thấp
- Loại: 5
- Vị trí và đề xuất:
  - scalability.json:L94: prose nói handler trả `202 Accepted`, nhưng code ngay sau trả `201`. Nên thêm nửa câu: "ở đây user đã được tạo nên trả 201; 202 dùng khi chính tài nguyên chưa được tạo".
  - rate-limiting.json:L118: câu "thêm rate limiting ở tầng ứng dụng … nhân đôi latency của mỗi request (hai lần gọi Redis)" phóng đại. Thứ tăng gấp đôi chỉ là overhead kiểm tra rate (cỡ 0.1–0.5 ms), không phải toàn bộ latency của request, và rate limit ở Cloudflare cũng không gọi Redis của bạn. Câu này có cùng lỗi ở EN L391.
  - message-queues-and-streaming.json mermaid §1: broker được ghi nhãn "Queue / Topic" nhưng giao cho cả 3 consumer, trong khi §3 vừa định nghĩa queue là mỗi message chỉ tới 1 consumer. Nên ghi chú trong caption rằng đây là trường hợp topic (fan-out).

## Recurring patterns in this batch
- Số liệu trong prose, diagram và quiz lệch nhau trong cùng một bài: ví dụ được tính một kiểu rồi minh họa bằng số khác. Bài bị ảnh hưởng: 057 (×27 vs ×4), 060 (0.002 s / <1 ms / 2 s; 10/min vs 10/hour), 061 (58/40/1.4 vs 58/30/12; số vnode), 063 (vài ms vs vài trăm ms), 058 (latency không đơn điệu).
- Diagram/caption kể một cơ chế mà code bên cạnh không làm, hoặc làm ngược lại: 055 (gateway gọi Auth vs verify cục bộ; publish-sau-201 = dual write), 058 (serve stale không có trong code), 061 (replication R=3), 063 (timeout).
- Cùng một pattern được dạy lại ở nhiều bài, mỗi bài một quy tắc khác nhau, mà không chỉ ra đâu là bản "đầy đủ":
  - Circuit breaker có ở 055 (đủ code, ngắt theo số lỗi liên tiếp, 1 probe), 056 (theo tỉ lệ lỗi) và 063 (theo số lỗi trong sliding window, nhiều probe).
  - Outbox/idempotent consumer có ở 055, 056 và 063.
  - Mô hình L4/L7 có ở 055, 056 và 057.
  - 055 đã tự ghi chú khác biệt, nhưng code ở 055 chiếm hẳn vai trò của bài owner 063.
- Thuật ngữ hạ tầng dùng không gloss: Lua script (056, 060), north–south traffic (057, 063; chỉ east–west có gloss), saga trước 063, SLA, VRRP/ECMP/gratuitous ARP (057). Hầu hết có link hoặc là chi tiết phụ, nên chỉ ở mức Thấp.

## Cross-batch notes
- JWT dùng nặng từ 055 (gateway, stateless) nhưng chỉ được dạy ở phase16 (authentication-and-authorization). 046 chỉ có link. 055/056 có gloss "token có chữ ký" là tạm đủ.
- Header HTTP caching (`no-cache`, `s-maxage`, ETag/304) được dùng sâu ở 056, 058, 062 nhưng bài "owner" là phase17 http-caching-cookies-cors (NNN 133, học sau rất xa). Cần kiểm tra 133 có mâu thuẫn với 058 không, ví dụ công thức `public, max-age=0, s-maxage=300`.
- Raft (quorum queue, KRaft), quorum R+W>N, sloppy quorum, hinted handoff, read repair, gossip được nhắc ở 059 và 061 và đều đẩy sang phase14 (112–117). Batch phase14 nên kiểm tra định nghĩa có khớp 061 không, nhất là vai trò coordinator trong Dynamo và Cassandra (F15).
- Thuật ngữ cache pattern không thống nhất giữa 054 (write-behind, read-through), 056 (write-around) và 058 (write-back, "ba pattern"). Nên chốt một danh sách ở 054.
- LRU: 004, 028 và 054 dịch là "lâu nhất chưa được dùng", riêng 058 dịch khác (F7).
- 2PC được dạy ở 050, và 055/063 dùng nhất quán với 050. Sharding và scatter-gather ở 050 cũng nhất quán với 056.

## Tóm tắt 3 dòng
1. Lỗi đúng/sai nặng nhất (F1, Cao): 056 dạy cache-aside nạp lại từ read replica kèm "xóa key khi ghi". Ghép hai thứ này lại sẽ âm thầm cache giá trị cũ suốt TTL, mà bài không hề cảnh báo.
2. Nhiều diagram và quiz không khớp với code hoặc ví dụ trong cùng bài: replication R=3 ở 061, mutex "serve stale" ở 058, dual write ở 055, timeout của circuit breaker ở 063. Quiz q4 của 060 có đáp án sai so với thiết kế key mà bài dạy.
3. Số liệu tự mâu thuẫn trong cùng bài (057 ×27 vs ×4; 060 boundary burst có bốn con số; 061 có tỉ lệ cung và số vnode lệch). Ngoài ra circuit breaker được dạy ba lần với ba quy tắc ngắt mạch khác nhau.
