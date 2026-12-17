# Batch 06 — phase8 (System Design), bài 10–18

## Coverage
- 064 observability-basics — ĐÃ ĐỌC ĐỦ
- 065 system-design-case-studies — ĐÃ ĐỌC ĐỦ
- 066 notification-system-design — ĐÃ ĐỌC ĐỦ
- 067 payment-and-ledger-system-design — ĐÃ ĐỌC ĐỦ
- 068 ticket-booking-system-design — ĐÃ ĐỌC ĐỦ (đọc 2 lượt, hết 555 dòng)
- 069 file-storage-and-sync-system-design — ĐÃ ĐỌC ĐỦ (đọc 2 lượt, hết 534 dòng)
- 070 web-crawler-system-design — ĐÃ ĐỌC ĐỦ
- 071 proximity-service-geospatial-design — ĐÃ ĐỌC ĐỦ
- 072 distributed-job-scheduler-design — ĐÃ ĐỌC ĐỦ (đọc 2 lượt, hết 496 dòng)

Kiểm tra kỹ thuật đã làm: tính lại mọi phép ước lượng (QPS, storage, Bloom 12 GB, 62^6/62^7, burn rate 2%/5%/10%, bút toán sổ cái, bitmap 7,5 KB…) — đều đúng. Đã **chạy thật** (Node 23.11) các code: CDC của 069 (in đúng `fixed: 129… / cdc: 90 chunks, 89 reused`), frontier + SimHash + Bloom của 070 (đúng từng dòng output), geohash của 071 (`u4pruydqqvj`, `gcpuzg u10hb5 21 m`, `true`). Đã đối chiếu EN cho các chỗ nghi ngờ (lỗi đều nằm cả ở EN, không phải lỗi dịch).

## Findings

### F1. Percentile (p50/p95/p99) chưa bao giờ được định nghĩa, nhưng 064 xây cả phần Metric quanh nó
- Mức độ: Trung bình
- Loại: 2, 7
- Bài/route: Observability cơ bản — /phase/phase8/observability-basics
- Vị trí: src/content/vi/phase8/observability-basics.json:L27 (Histogram, RED "Duration: p50, p95, p99"), L50 (SLO "latency p99 < 500ms"), quiz L161
- Người đọc mắc ở đâu: "p99" đã xuất hiện ở 041, 054, 056 mà chưa bài nào nói p99 là gì; 064 dùng nó làm nền cho Histogram, `histogram_quantile(0.99, …)`, SLO latency và quiz q3. Người mới không hiểu vì sao "cộng hai p99 không ra p99 của fleet", nên không hiểu luôn vì sao Summary không gộp được.
- Đề xuất sửa: thêm 2–3 câu trước đoạn Histogram ở L27, ví dụ: "**p99** (phân vị 99) là mức latency mà 99% request nhanh hơn. Ví dụ có 100 request, sắp từ nhanh đến chậm, thì p99 là request thứ 99. Trung bình che mất vài request rất chậm, còn p99 thì không. Vì p99 là một thứ hạng, không phải một tổng, nên không lấy p99 của 5 máy đem cộng hay lấy trung bình được."
- Xác minh kỹ thuật: kiến thức chuẩn (Prometheus docs về histogram/summary).

### F2. Đáp án đúng của quiz q3 mô tả sai nơi chia bucket
- Mức độ: Trung bình
- Loại: 5
- Bài/route: Observability cơ bản — /phase/phase8/observability-basics
- Vị trí: vi L161–168 (q3, phương án [x]); EN observability-basics.json:536
- Người đọc mắc ở đâu: phần giải thích ở L27 nói đúng: ứng dụng đếm theo bucket, còn quantile được tính **ở Prometheus server**. Nhưng đáp án [x] lại viết "chia bucket các lần quan sát phía server", trong khi Summary bị mô tả là tính "phía client (trong ứng dụng)". Người học vừa mới gắn "phía client = trong ứng dụng" giờ sẽ hiểu là Histogram không chia bucket trong ứng dụng.
- Đề xuất sửa: "Histogram — ứng dụng chỉ đếm số lần rơi vào mỗi bucket. Số đếm cộng được qua các replica, rồi Prometheus mới tính quantile từ tổng đó."
- Xác minh kỹ thuật: đã đối chiếu tài liệu Prometheus "Histograms and summaries" (bucket do client library đếm, quantile do `histogram_quantile` tính ở server).

### F3. Số liệu cardinality tự mâu thuẫn
- Mức độ: Thấp
- Loại: 5
- Bài/route: Observability cơ bản
- Vị trí: vi L27 (đoạn "Cardinality"), quiz q8 giải thích L223; lỗi có sẵn ở EN L32
- Người đọc mắc ở đâu: bài vừa tính 5 method × 20 endpoint × 5 status = **500** tổ hợp, câu sau lại viết "1 triệu × **100** tổ hợp = 100 triệu". Quiz q8 dùng tiếp một con số thứ ba: "× 5 endpoint × 3 method = 15 triệu". Người đang tập phép nhân cardinality sẽ không biết con số nào đúng.
- Đề xuất sửa: thống nhất thành "1 triệu × 500 = 500 triệu time series", và cho quiz q8 dùng cùng ví dụ đó.

### F4. Error budget theo phút và burn rate theo tỉ lệ request bị trộn, không ai nối hai cách nhìn lại
- Mức độ: Thấp–Trung bình
- Loại: 3, 5
- Bài/route: Observability cơ bản
- Vị trí: vi L50 (công thức 43.2 phút, burn rate), walkthrough step 1 L90, step 6 L110
- Người đọc mắc ở đâu: budget được định nghĩa là "43.2 phút downtime", còn burn rate và walkthrough lại tính bằng % request lỗi ("4% lỗi đốt hết 43.2 phút… trong vài giờ"). Thực ra 4% lỗi là burn rate 40×, tức hết budget sau khoảng 18 giờ. Step 6 nói "lỗi giảm còn 0.1%, dưới SLO", trong khi 0.1% chính là ngưỡng (burn rate 1×).
- Đề xuất sửa: thêm một câu ở L50: "Budget có thể tính theo thời gian (43.2 phút sập hoàn toàn) hoặc theo request (0.1% số request được phép lỗi). Cảnh báo burn rate dùng cách tính theo request." Ở step 1 đổi thành "hết budget cả tháng trong chưa tới một ngày". Ở step 6 đổi thành "về mức nền khoảng 0.02%" hoặc "về đúng ngưỡng".

### F5. Thuật ngữ Prometheus/K8s xuất hiện trong code và giải thích mà không có định nghĩa
- Mức độ: Thấp
- Loại: 2, 7
- Bài/route: Observability cơ bản
- Vị trí: L27 ("scrape", `rate(...[5m])`, "OOM"), L59/§11 phần giải thích ("recording rule", label `le`), L73 ("sidecar hoặc daemonset trong Kubernetes" — Kubernetes đến bài 139 mới dạy)
- Đề xuất sửa: mỗi từ thêm một mệnh đề ngắn: "recording rule = câu query được Prometheus tính trước định kỳ rồi lưu thành series mới"; "`le` = 'less or equal', cận trên của bucket"; "OOM = hết bộ nhớ". Riêng sidecar/daemonset có thể bỏ, hoặc ghi "(xem bài Kubernetes)".

### F6. Các case study dựa vào bộ khung interview và phương pháp ước lượng mà gần 90 bài sau mới dạy
- Mức độ: Trung bình
- Loại: 7
- Bài/route: Case study thiết kế hệ thống — /phase/phase8/system-design-case-studies (và ảnh hưởng 066–072)
- Vị trí: vi system-design-case-studies.json:L8 ("Bộ khung từng bước được trình bày trong [System Design Interview Framework](/phase/phase21/...)"), L107, L119 (link back-of-the-envelope phase21)
- Người đọc mắc ở đâu: framework là bài 152 và estimation là bài 153, trong khi 065 là case study đầu tiên (thứ tự 065) và cả 8 bài sau đều đi theo "Bước 1 Requirements → Bước 2 Estimation → …". Người học theo thứ tự chưa từng thấy framework đó. Ngoài ra số bước còn lệch nhau: caption L12 nói "bảy giai đoạn", takeaway L124 liệt kê 6, §15 L107 liệt kê 5.
- Đề xuất sửa: trong 065, tóm framework thành một đoạn tự đủ dùng (dùng đúng 7 giai đoạn trong sơ đồ, mỗi giai đoạn một câu "làm gì / ra kết quả gì"), kèm 3 mốc ước lượng (86.400 s/ngày, 1M/ngày ≈ 12/s, đỉnh 2–3×). Đổi link phase21 thành "đọc thêm sau", và cho takeaway cùng §15 dùng đúng 7 bước đó.

### F7. "DAU" được dùng mà không ai giải thích
- Mức độ: Thấp
- Loại: 2
- Bài/route: Case study — /phase/phase8/system-design-case-studies
- Vị trí: vi L36 ("500 triệu DAU"); grep cho thấy 065 là lần xuất hiện đầu tiên trong toàn bộ dumps, rồi được dùng lại ở 066/068/069/071
- Đề xuất sửa: ở lần đầu viết "500 triệu DAU (daily active users — số user hoạt động ít nhất một lần mỗi ngày)".

### F8. News feed: ngưỡng "user bình thường" mâu thuẫn (10.000 hay 1 triệu follower?)
- Mức độ: Trung bình
- Loại: 5
- Bài/route: Case study — news feed
- Vị trí: vi L36 ("lý tưởng cho user có số follower bình thường (< 10,000 follower)") so với cùng đoạn "ngưỡng, ví dụ 1 triệu", sơ đồ §7 (`< 1M followers`), code `CELEBRITY_THRESHOLD = 1_000_000`
- Người đọc mắc ở đâu: một tài khoản 50.000 follower thì dùng push hay pull? Văn bản cho cả hai câu trả lời.
- Đề xuất sửa: dùng một ngưỡng duy nhất, hoặc nói rõ: "push rẻ nhất khi dưới khoảng 10k; giữa 10k và 1M vẫn push nhưng tốn dần lên; từ 1M trở lên thì chuyển sang pull."

### F9. Chat: Kafka đóng ba vai khác nhau giữa văn bản và hai sơ đồ
- Mức độ: Trung bình
- Loại: 5
- Bài/route: Case study — chat
- Vị trí: vi L85 (đoạn "Các lựa chọn relay": Server 1 produce vào **partition dành cho Server 7**, "Kafka được ưu tiên" làm relay); cùng L85 đoạn nhóm (Kafka topic **chia partition theo conversation ID**); sơ đồ §11 (EN mermaid: `S1->>S2: relay message` gửi thẳng, còn Kafka chỉ dùng để persist sang Cassandra); caption L89, L93
- Người đọc mắc ở đâu: văn bản kết luận "dùng Kafka làm relay giữa các chat server", nhưng sơ đồ cho thấy relay đi thẳng S1→S2 và Kafka chỉ dùng để lưu. Partition lúc thì theo server đích, lúc thì theo conversation. Người học không dựng lại được luồng tin nhắn.
- Đề xuất sửa: chọn một mô hình rồi vẽ đúng mô hình đó. Ví dụ: "S1 produce vào topic `messages` (partition theo conversation_id) → consumer persist vào Cassandra; đồng thời S1 relay sang S7 qua Redis Pub/Sub để có độ trễ thấp; nếu S7 lỡ tin thì client bù bằng `since=seqNum`." Sau đó sửa sơ đồ và quiz q10 cho khớp.

### F10. URL shortener: "CDN phục vụ phần lớn redirect" mâu thuẫn với chọn 302 để có analytics; sơ đồ có một "ID Generator" mà code không có
- Mức độ: Thấp–Trung bình
- Loại: 5
- Bài/route: Case study — URL shortener
- Vị trí: caption vi L26 + mermaid §4; văn bản L22 ("302 Found không được cache — mọi lần click đều đi qua server")
- Người đọc mắc ở đâu: nếu CDN trả phần lớn redirect thì server không đếm được click, tức là mất đúng thứ 302 được chọn để có. Sơ đồ có node "ID Generator (auto-increment)" riêng, còn code lấy id bằng `INSERT … RETURNING id` của Postgres.
- Đề xuất sửa: caption ghi "CDN chỉ cache khi dùng 301 (không cần analytics); với 302, mọi click đi tới web server → Redis". Bỏ node ID Generator, hoặc ghi "(DB sequence)".

### F11. Lệnh Redis và thuật ngữ trong quiz 065 lệch với phần đã dạy
- Mức độ: Thấp
- Loại: 5
- Bài/route: Case study
- Vị trí: q9 L226–233 (đáp án [x] là `ZREVRANGE`, trong khi bài dạy `ZRANGE … REV` và nói `ZREVRANGE` đã deprecated); q6 giải thích L200 ("SLA 200ms", "ZREVRANGE O(log N)" so với takeaway L128 "O(log N + M)")
- Đề xuất sửa: đáp án q9 dùng `ZRANGE feed:{userId} 10 19 REV`, ghi chú `ZREVRANGE` là dạng cũ. Ở q6 đổi "SLA" thành "mục tiêu latency/SLO" (064 vừa phân biệt hai từ này) và dùng O(log N + M).

### F12. 066: tên viết tắt của provider và giao thức không được giải nghĩa ở lần dùng đầu
- Mức độ: Trung bình
- Loại: 2
- Bài/route: Thiết kế: Hệ thống thông báo — /phase/phase8/notification-system-design
- Vị trí: vi L8 (intro: "APNs, FCM, SES", "OTP"), L27 (GSM-7/UCS-2), L37/L47 (SNS), L124 (SPF, DKIM, DMARC)
- Người đọc mắc ở đâu: người tự học không biết SES là dịch vụ email của Amazon, APNs/FCM là cổng push bắt buộc của Apple/Google, OTP là mã dùng một lần. Lý do "push không failover được" (L75) dựa hoàn toàn vào việc hiểu APNs là con đường duy nhất vào iPhone.
- Đề xuất sửa: thêm vào intro một dòng chú giải: "APNs (Apple Push Notification service) và FCM (Firebase Cloud Messaging) là cổng push duy nhất của iOS/Android; SES (Amazon Simple Email Service) và Twilio là nhà cung cấp email/SMS; OTP = mã xác thực dùng một lần."

### F13. 066: dedup key trong code không có device, trái với văn bản, và sẽ chặn nhầm push tới thiết bị thứ hai
- Mức độ: Trung bình
- Loại: 5
- Bài/route: Hệ thống thông báo
- Vị trí: vi L61 ("`producer_event_id + user_id + channel` (thêm device token với push)"), code §13 (`const key = \`${job.eventId}:${job.userId}:${job.channel}\``, `Job` không có device); câu hỏi nối tiếp L139 ("User có 5 thiết bị — push mỗi thiết bị một tin")
- Người đọc mắc ở đâu: nếu chạy theo code, push tới thiết bị thứ hai của cùng user sẽ bị trả về `'duplicate'`, trái với câu trả lời "mỗi thiết bị một tin".
- Đề xuất sửa: thêm `deviceId?: string` vào `Job` và đưa vào key khi `channel === 'push'`, hoặc ghi chú ngay trong code "đơn giản hóa: một job = một thiết bị".

### F14. 066: đề quiz q5 tự mâu thuẫn
- Mức độ: Trung bình
- Loại: 5
- Bài/route: Hệ thống thông báo
- Vị trí: vi L210–217; EN notification-system-design.json:548 (lỗi có sẵn ở EN)
- Người đọc mắc ở đâu: đề mở đầu bằng "Provider SMS chính của bạn đang sập", nhưng câu hỏi lại là về APNs, và đáp án đúng bảo chuyển tin critical **sang SMS**. Người đọc kỹ sẽ cho rằng đáp án sai.
- Đề xuất sửa: bỏ câu đầu, viết lại thành "APNs đang suy giảm (iOS push chậm hoặc lỗi). Thiết kế đúng cho push là gì?"

### F15. 067: PSP, PCI, 3-D Secure, authorize/capture/void được dùng trước khi giải thích; 3-D Secure thì không bao giờ được giải thích
- Mức độ: Trung bình
- Loại: 2
- Bài/route: Thiết kế: Thanh toán và sổ cái — /phase/phase8/payment-and-ledger-system-design
- Vị trí: tagline L4 và intro L8 ("PSP", "phạm vi PCI"); PSP đến L22 mới được định nghĩa, PCI đến §20 L134; "3-D Secure" ở L22, L27, L32, L47 không có lời giải thích; "authorize trước, capture sau" ở L22, còn nghĩa "khoản giữ tiền" đến L47 mới xuất hiện
- Người đọc mắc ở đâu: toàn bộ state machine (`requires_action`, `authorized → captured`, `voided`) dựa trên mô hình thẻ mà người mới chưa có.
- Đề xuất sửa: thêm vào intro một đoạn "mô hình thẻ trong 4 câu": "PSP (Stripe, Adyen) là bên trung gian nói chuyện với ngân hàng. **Authorize** = ngân hàng giữ (hold) tiền trên thẻ, chưa trừ. **Capture** = trừ thật số tiền đã giữ. **Void** = nhả khoản giữ trước khi capture, miễn phí. **3-D Secure** = bước ngân hàng bắt khách xác minh thêm (OTP/app), nên payment có thể dừng ở `requires_action`. PCI DSS = bộ quy chuẩn bảo mật bắt buộc với ai chạm vào số thẻ."

### F16. 067: "ghi nợ / ghi có" dễ bị hiểu thành "mắc nợ / có tiền"
- Mức độ: Trung bình
- Loại: 6
- Bài/route: Thanh toán và sổ cái
- Vị trí: vi L37 (quy ước nợ/có, bảng bút toán "Ghi nợ PSP clearing (tài sản) 100,00"), analogy L17 (dùng +100/−100)
- Người đọc mắc ở đâu: trong tiếng Việt thường ngày, "nợ" nghĩa là phải trả. Câu "ghi nợ tài khoản tài sản làm nó tăng" nghe ngược tai nếu chưa học kế toán, mà analogy lại dùng dấu +/−. Người đọc sẽ đọc bảng bút toán sai chiều.
- Đề xuất sửa: thêm ngay trước bảng: "Lưu ý: *ghi nợ* (debit) và *ghi có* (credit) chỉ là **cột trái / cột phải** của sổ, không có nghĩa 'mắc nợ' hay 'có tiền'. Với tài khoản tài sản, ghi nợ = tăng; với tài khoản nợ phải trả/doanh thu, ghi có = tăng."
- Xác minh kỹ thuật: bảng bút toán và số dư cuối (ngân hàng 6,80 = doanh thu 10 − phí 3,20) đã tính lại, đều đúng.

### F17. 067: idempotency key dẫn xuất — văn bản nói lấy từ id của mình, code lại lấy từ key của client
- Mức độ: Thấp–Trung bình
- Loại: 5
- Bài/route: Thanh toán và sổ cái
- Vị trí: văn bản L56 và quiz q2 L182 ("dẫn xuất từ id của chính bạn (`pay_123:authorize`)"); code §12 (`pspCharge(\`pay:${merchantId}:${key}\`…)`, với `key` là Idempotency-Key của client)
- Người đọc mắc ở đâu: L32 vừa cảnh báo trường hợp "client bị bug sinh key mới mỗi lần retry". Với code này, key gửi tới PSP cũng sẽ mới, nên PSP trừ tiền lần nữa, đúng cái lỗi bài muốn tránh. Ngoài ra dòng output `cards charged: 2` dễ bị đọc thành "trừ tiền hai lần", trong khi thật ra đó là hai checkout khác nhau (k1, k2).
- Đề xuất sửa: trong code, sinh `paymentId` (hoặc dùng `orderId`) rồi derive `${paymentId}:authorize`; hoặc ghi chú rằng ví dụ dẫn xuất từ key upstream cho gọn. Đổi output thành `distinct checkouts charged: 2 (k1, k2)`.

### F18. 068: trạng thái `payment_pending` không tồn tại trong schema, và câu xác nhận ghế sẽ thất bại nếu làm theo văn bản
- Mức độ: Cao
- Loại: 5
- Bài/route: Thiết kế: Hệ thống đặt vé — /phase/phase8/ticket-booking-system-design
- Vị trí: vi L57 ("chuyển sang `payment_pending` với +5 phút"), sơ đồ vòng đời **của ghế** §11 (Held → PaymentPending → Sold), walkthrough step 5 L89; code §7: `CHECK (status IN ('available','held','sold'))`, và Câu lệnh 2 `WHERE … status = 'held' AND hold_id = $3`; EN có cùng lỗi (EN L66, L270, L298)
- Người đọc mắc ở đâu: nếu làm đúng như văn bản (đổi status ghế sang `payment_pending`), CHECK sẽ từ chối update. Nếu bỏ CHECK đi thì câu xác nhận khớp 0 dòng, nên mọi booking đều bị void. Người học không biết `payment_pending` là trạng thái của ghế, của hold hay của booking.
- Đề xuất sửa (ví dụ viết lại L57): "**Gia hạn giữ chỗ một lần khi bắt đầu thanh toán**: ghế vẫn ở trạng thái `held`, chỉ `hold_expires_at` được đẩy thêm 5 phút (`UPDATE seats SET hold_expires_at = now() + interval '5 minutes' WHERE hold_id = $3 AND status = 'held'`). Còn `payment_pending` là trạng thái của dòng **booking**, không phải của ghế." Sau đó bỏ node PaymentPending khỏi sơ đồ vòng đời ghế (hoặc đổi caption thành vòng đời booking) và sửa tag ở walkthrough step 5.

### F19. 068: hai nơi cùng lưu hold (`holds` table và cột trên `seats`) mà không nói bên nào là nguồn sự thật
- Mức độ: Thấp–Trung bình
- Loại: 5
- Bài/route: Hệ thống đặt vé
- Vị trí: vi L37 (data model có `holds(hold_id, …, seat_ids, expires_at, status)` và `seats(…, hold_id, hold_expires_at, …)`; đoạn "Vì sao trạng thái ghế nằm ngay trên dòng ghế… Giữ chỗ nằm ở một bảng còn trạng thái ghế nằm ở bảng khác sẽ biến mỗi lần giữ chỗ thành bài toán nhất quán giữa nhiều bảng")
- Người đọc mắc ở đâu: bài vừa nói không nên tách hold ra bảng khác, nhưng data model lại có đúng một bảng `holds` như vậy.
- Đề xuất sửa: một câu: "`seats.hold_id/hold_expires_at` là nguồn sự thật cho việc ghế có bị giữ hay không; bảng `holds` chỉ là chỉ mục tiện tra 'user này đang giữ gì', được ghi trong cùng transaction và có thể dựng lại từ `seats`."

### F20. 068: phép ước lượng "2M × 4 / 60" không nói số 4 từ đâu ra
- Mức độ: Thấp
- Loại: 3
- Bài/route: Hệ thống đặt vé
- Vị trí: vi L27
- Đề xuất sửa: "mỗi người tải sơ đồ 1 lần + thử giữ chỗ ~3 lần = ~4 request trong phút đầu: 2M × 4 / 60 ≈ 130.000 req/s".

### F21. 069: "CDC" mang hai nghĩa trong cùng một bài (và trong cùng chuỗi bài)
- Mức độ: Trung bình
- Loại: 2, 6
- Bài/route: Thiết kế: Lưu trữ & đồng bộ file — /phase/phase8/file-storage-and-sync-system-design
- Vị trí: vi L81 ("Content-defined chunking (CDC)"), L86 (label "Gear-hash CDC"); sơ đồ §6 (EN mermaid "journal events / CDC" = change data capture). 067 L125 và 068 L124 vừa dùng CDC theo nghĩa change data capture.
- Người đọc mắc ở đâu: đọc "journal events / CDC" trong sơ đồ thì hiểu theo nghĩa change data capture vừa học ở 067/068, rồi vài đoạn sau CDC lại thành chunking. Người đọc dễ cho rằng hai việc này liên quan đến nhau.
- Đề xuất sửa: trong 069 viết đầy đủ "content-defined chunking", không viết tắt; sơ đồ ghi "change data capture (CDC)".

### F22. 069: presigned URL được dùng từ sơ đồ đầu và API nhưng đến Deep dive 3 mới được định nghĩa
- Mức độ: Thấp
- Loại: 2
- Bài/route: Lưu trữ & đồng bộ file
- Vị trí: sơ đồ §1, vi L32 (API "Metadata API phát **presigned URL**"); định nghĩa ở L96
- Đề xuất sửa: ở L32 thêm một mệnh đề: "presigned URL = URL có chữ ký và hạn dùng, cho phép client PUT/GET đúng một object mà không cần credential của dịch vụ".

### F23. 069: SQL commit chỉ có nhánh sửa file đã tồn tại
- Mức độ: Thấp
- Loại: 3
- Bài/route: Lưu trữ & đồng bộ file
- Vị trí: code §16 (`UPDATE files SET rev = rev + 1 WHERE … AND rev = 7`, "0 rows = someone committed first → 409")
- Người đọc mắc ở đâu: file mới chưa có dòng nên cũng trả 0 dòng, mà theo code thì đó là 409. Quiz q3 lại có distractor "File không tồn tại, nên server nên tạo nó", làm người học càng không chắc.
- Đề xuất sửa: thêm comment "file mới: `INSERT … ON CONFLICT DO NOTHING` với `parent_rev = 0`; 0 dòng ở đây mới là conflict".

### F24. 070: "host" và "registered domain" bị dùng lẫn cho khóa partition và politeness
- Mức độ: Thấp–Trung bình
- Loại: 2, 5
- Bài/route: Thiết kế: Web crawler — /phase/phase8/web-crawler-system-design
- Vị trí: vi L32 ("Chia partition… **theo host** (hash của registered domain)"), L133 ("Hash registered domain (hoặc host)"); trong khi robots.txt áp dụng theo scheme+host+port (L95) và politeness là theo host/IP
- Người đọc mắc ở đâu: "registered domain" (`example.co.uk`, eTLD+1) không được giải thích. Người học không biết `blog.example.com` và `shop.example.com` là một hay hai đơn vị politeness, một hay hai file robots.
- Đề xuất sửa: "registered domain = phần tên miền mua được (ví dụ `example.com` cho cả `blog.example.com` và `shop.example.com`). Partition theo registered domain để mọi subdomain của một chủ về cùng một node, còn robots.txt và back queue vẫn tách theo từng host."

### F25. 070: Hamming distance, shingle, Jaccard/MinHash/LSH, PageRank được dùng không kèm định nghĩa
- Mức độ: Thấp
- Loại: 2
- Bài/route: Web crawler
- Vị trí: vi L104 (SimHash "Hamming distance tối đa 3", "MinHash… Jaccard… tập shingle"), L81 ("điểm kiểu PageRank"); "shingle" chỉ được giải thích trong phần explanation của code (L114)
- Đề xuất sửa: thêm vào L104: "Hamming distance = số bit khác nhau giữa hai fingerprint; shingle = cụm k từ liên tiếp (ở đây k = 3)". MinHash/Jaccard có thể ghi rõ là "đọc thêm".
- Xác minh kỹ thuật: đã chạy code SimHash; output đúng (1 và 36).

### F26. 071: SRID/WGS84, geometry và geography, R-tree/GiST, haversine, Z-order/Hilbert, ETA chưa được giải thích, trong khi quiz q7 dựa vào chúng
- Mức độ: Trung bình
- Loại: 2
- Bài/route: Thiết kế: Dịch vụ tìm quanh đây — /phase/phase8/proximity-service-geospatial-design
- Vị trí: vi L42 (Z-order/Morton, "haversine"), L61 (Hilbert), L66 ("GiST (một index kiểu R-tree)"), code §13 + explanation ("SRID 4326", `geography` và `geometry`), quiz q7 L197–204; "ETA" xuất hiện từ L18 mà không được mở rộng
- Người đọc mắc ở đâu: quiz q7 phân biệt `geometry` ở SRID 4326 (đơn vị độ) với `geography` (đơn vị mét), nhưng bài không nói SRID là gì. R-tree là lần đầu xuất hiện trong toàn chương trình.
- Đề xuất sửa: ở §12 thêm: "SRID 4326 = hệ tọa độ WGS84 (kinh độ/vĩ độ của GPS). Kiểu `geometry` tính trên mặt phẳng nên đơn vị là *độ*; kiểu `geography` tính trên mặt cầu nên đơn vị là *mét*. R-tree = cây gom các điểm gần nhau vào những hình chữ nhật lồng nhau; GiST là khung index của Postgres dùng để cài R-tree." Ở L42 thêm: "haversine = công thức khoảng cách đường tròn lớn trên mặt cầu". Ở lần đầu viết ETA thì ghi "ETA (thời gian dự kiến tới nơi)".

### F27. 071: phần giải thích code nói có bước lọc haversine nhưng code không làm
- Mức độ: Thấp
- Loại: 5
- Bài/route: Dịch vụ tìm quanh đây
- Vị trí: explanation code §9 ("sau đó kiểm tra haversine loại bỏ các ứng viên ở góc khối 3 × 3"); code chỉ in `cells.includes(...)`
- Đề xuất sửa: thêm 2 dòng vào code: một mảng `places` nhỏ, rồi `.filter(p => cells.includes(encode(p.lat,p.lng,6)) && haversine(...) <= 1000)`; hoặc sửa câu giải thích.
- Xác minh kỹ thuật: đã chạy code; ba dòng output khớp comment.

### F28. 072: fencing token được dạy bằng một cột không có trong schema; SQL lại guard bằng tên worker
- Mức độ: Trung bình
- Loại: 5
- Bài/route: Thiết kế: Distributed job scheduler — /phase/phase8/distributed-job-scheduler-design
- Vị trí: schema + SQL §10 (`lease_owner text`, `WHERE … lease_owner = 'worker-7'`); walkthrough step 2/4/5 (token 33/34), sơ đồ §15, văn bản L105 (`UPDATE … WHERE lease_token = $mine`), code §17 (`job.leaseToken`)
- Người đọc mắc ở đâu: bảng `jobs` không có `lease_token`. Guard bằng tên worker sẽ thủng khi chính `worker-7` claim lại job sau khi bị reap: lần ghi cũ mang cùng tên vẫn lọt qua. Explanation chỉ nhắc chuyện này trong ngoặc ("Để bảo vệ mạnh hơn…").
- Đề xuất sửa: thêm `lease_token bigint NOT NULL DEFAULT 0` vào schema, `lease_token = lease_token + 1 … RETURNING lease_token` trong câu claim, và guard COMPLETE/FAIL bằng `AND lease_token = $token`. Như vậy SQL khớp với walkthrough (33 → 34).

### F29. 072: hai kiến trúc "ai claim job" bị trộn lẫn (scheduler claim rồi enqueue, hay worker claim thẳng từ DB)
- Mức độ: Trung bình
- Loại: 4, 5
- Bài/route: Distributed job scheduler
- Vị trí: vi L37 bước 2 (scheduler nhận dòng đến hạn, "đánh dấu `running` kèm thời hạn lease, và publish vào ready queue"); SQL §10 (câu claim set `lease_owner = 'worker-7'`, comment "each scheduler/worker grabs"); walkthrough step 1–2 (scheduler claim, rồi "Worker A nhận nó với token 33"); code §17 (worker gọi `store.claim` trực tiếp)
- Người đọc mắc ở đâu: không rõ lease thuộc scheduler hay worker. Theo mô hình ở L37, lease 30 s bắt đầu chạy từ lúc scheduler enqueue, nên trong đợt bùng nổ (167k job/s, bài cũng nhấn mạnh) job có thể hết lease khi vẫn còn nằm trong ready queue. Reaper đưa job về `scheduled`, và job bị chạy trùng.
- Đề xuất sửa: tách thành hai mô hình có tên rõ ràng. "**Mô hình A — DB là queue** (Solid Queue/GoodJob): worker tự claim bằng SKIP LOCKED, lease thuộc worker. **Mô hình B — scheduler + broker**: scheduler chỉ đánh dấu `enqueued` và publish; worker nhận message rồi mới lấy lease (hoặc dùng visibility timeout của broker)." Sau đó cho walkthrough và SQL theo đúng một mô hình.

### F30. 072: leader election, etcd/ZooKeeper/zxid, NTP, tenant dùng trước khi dạy
- Mức độ: Thấp
- Loại: 2, 7
- Bài/route: Distributed job scheduler
- Vị trí: tiêu đề Deep dive 3 L104 ("Leader election…"; consensus/leader election thuộc phase14, bài 114–115, dạy sau); L105 (`zxid`, "sequential node"); L134 ("NTP"); L18 ("tenant")
- Đề xuất sửa: thêm một câu cho mỗi từ: "tenant = một khách hàng/team dùng chung hệ thống", "NTP = giao thức đồng bộ đồng hồ qua mạng". Với etcd/ZooKeeper thì nói "dịch vụ lưu cấu hình nhỏ có đồng thuận, sẽ học ở phase14" và bỏ `zxid`.

## Recurring patterns in this batch
- **Viết tắt và tên sản phẩm không được mở nghĩa ở lần dùng đầu**: DAU, OTP, APNs/FCM/SES/SNS, PSP/PCI/3-D Secure/RPO/TPS/EOS, SRID/GiST/R-tree/ETA, registered domain, tenant/NTP — affected lessons: 065, 066, 067, 070, 071, 072. Các bài này viết cho người đã đi interview; người tự học bị kẹt ở từ vựng chứ không phải ở ý tưởng.
- **Code/schema và văn bản/walkthrough mô tả hai mô hình khác nhau** (lỗi có sẵn ở EN, không phải lỗi dịch): 065 (Kafka relay, CDN + 302), 066 (dedup key thiếu device), 067 (key dẫn xuất), 068 (`payment_pending` không có trong schema), 072 (`lease_token` và `lease_owner`, ai claim job) — affected lessons: 065–068, 072.
- **Quiz mâu thuẫn với chính bài**: 064 q3 (bucket "phía server"), 064 q8 (số cardinality), 065 q6/q9, 066 q5 — affected lessons: 064, 065, 066.
- **Phần ước lượng chất lượng tốt**: mọi phép tính đều đúng, và code đã chạy cho ra đúng output được in (069, 070, 071). Đây là điểm mạnh nên giữ.

## Cross-batch notes
- **Prerequisite dạy sau**: framework interview và back-of-the-envelope estimation (phase21, bài 152–153) là khung của cả 8 bài 065–072. Leader election, consensus và replication (phase14, 114–115) được dùng ở 072 và được link từ 065. Kubernetes (139) được nhắc ở 064. Nên cân nhắc đưa bài 152/153 lên trước 065, hoặc nhúng bản tóm tắt vào 065.
- **Trùng nội dung với phase19**: 064 (log/metric/trace/SLO/burn rate/alerting) trùng mạnh với 144 monitoring-and-metrics, 145 logging-and-distributed-tracing, 146 sre-and-reliability. Batch khác cần kiểm tra xem các con số (43.2 phút, burn rate 14.4×/6×/1×, cửa sổ 1/12) và tên gọi (error budget, burn rate) có khớp với 064 không, và chọn một bài làm "owner".
- **"Percentile/p99"** dùng từ 041/054/056 nhưng chưa bài nào định nghĩa (xem F1). Nếu phase19 hoặc 135 định nghĩa thì cũng là quá muộn.
- **"CDC"**: 055/063/067/068 dùng theo nghĩa change data capture, 069 lại dùng cho content-defined chunking (F21).
- **Exactly-once / at-least-once + idempotency** được nhắc lại nhất quán ở 059, 063, 066, 067, 072 (không thấy mâu thuẫn). Batch phase8a/059 nên là bài owner.
- **SKIP LOCKED, full jitter, circuit breaker, outbox, saga** đều đã dạy ở 055–063 trước batch này, nên dùng lại là hợp lệ.

## Tóm tắt 3 dòng
1. Lỗi nặng nhất: code/schema mâu thuẫn với văn bản ở các bài case study. Ở 068, `payment_pending` không có trong schema nên câu confirm sẽ fail. Ở 072, fencing token dựa trên một cột không tồn tại, và mô hình "ai claim job" bị trộn. Ở 065, Kafka đóng ba vai khác nhau trong chat.
2. Từ vựng là rào cản chính cho người tự học: DAU, OTP/APNs/FCM/SES, PSP/PCI/3-D Secure/authorize-capture, SRID/GiST/R-tree, percentile p99 đều được dùng mà không định nghĩa. Riêng "ghi nợ/ghi có" dễ đọc sai chiều trong tiếng Việt.
3. Cả chuỗi 065–072 dựa vào framework và estimation của phase21 (bài 152–153, dạy sau khoảng 90 bài); 064 trùng mạnh với phase19. Ngược lại, mọi phép tính và các code đã chạy thử đều đúng.
