# Batch 12 — phase21 (Interview Preparation) + phase22 (Node.js Backend)

## Coverage
- 151 coding-interview-patterns — ĐÃ ĐỌC ĐỦ
- 152 system-design-interview-framework — ĐÃ ĐỌC ĐỦ
- 153 back-of-the-envelope-estimation — ĐÃ ĐỌC ĐỦ (đã tính lại mọi phép tính trong prose + code)
- 154 low-level-design-interview — ĐÃ ĐỌC ĐỦ (đã trace tay demo parking lot, race demo, Splitwise)
- 155 behavioral-interviews-star — ĐÃ ĐỌC ĐỦ
- 156 big-o-cheatsheet-review — ĐÃ ĐỌC ĐỦ
- 157 mock-interview-strategy — ĐÃ ĐỌC ĐỦ (đọc 2 lượt vì file dài)
- 158 nodejs-runtime-internals — ĐÃ ĐỌC ĐỦ (đã trace tay thứ tự nextTick/promise/immediate/timeout)
- 159 nodejs-streams-buffers-backpressure — ĐÃ ĐỌC ĐỦ (đã kiểm byte/hex/backpressure output)
- 160 nodejs-concurrency-and-scaling — ĐÃ ĐỌC ĐỦ
- 161 nodejs-production-debugging — ĐÃ ĐỌC ĐỦ
- 162 nodejs-backend-frameworks-and-patterns — ĐÃ ĐỌC ĐỦ

Nhận xét chung: phase22 rất chắc về kỹ thuật (các output code mình trace đều khớp). Vấn đề lớn nhất nằm ở **mâu thuẫn xuyên bài** (thứ tự phase event loop, lời khuyên im lặng), **quy ước số** lẫn lộn trong phase21, và vài chỗ "quy tắc" phát biểu sai/không chặt trong bài Big-O và bài Patterns.

## Findings

### F1. Thứ tự phase event loop mâu thuẫn với 2 bài trước (timers đầu vòng vs cuối vòng)
- Mức độ: Cao
- Loại: 7, 5
- Bài/route: Bên trong runtime Node.js — /phase/phase22/nodejs-runtime-internals
- Vị trí: src/content/vi/phase22/nodejs-runtime-internals.json:L32 (danh sách phase), L36 (caption sơ đồ), L143 (mục interview), L150 (key takeaway); đối chiếu src/content/vi/phase15/async-and-event-loop.json (dump 119 dòng 337, 386–387, 540, quiz L244) và phase17/javascript-event-loop (dump 132 dòng 332).
- Người đọc mắc ở đâu: Bài 119 và 132 dạy "timers → pending → poll → check → close" và nói `setTimeout` trong callback I/O chạy ở "phase timers **của vòng lặp kế tiếp**". Bài 158 dạy "pending → … → poll → check → close → **timers** (cuối cùng vòng)", nên timeout chạy **cuối chính vòng này**. Câu "Trước đó timer chạy ở đầu vòng" không nói rõ rằng *hai bài trước của chính khóa học* vẽ theo mô hình cũ, và trang nodejs.org vẫn vẽ timers ở đầu sơ đồ. Tệ hơn, mục interview của chính 158 (L143) lại liệt kê "timers, pending, poll, check và close" — theo thứ tự cũ — ngay sau khi key takeaway (L150) liệt kê timers cuối. Người tự học sẽ không biết nên trả lời phỏng vấn theo thứ tự nào.
- Đề xuất sửa: Thêm 1 đoạn hòa giải ở §5 của 158, và sửa comment code/quiz 119 cho khỏi khẳng định "vòng kế tiếp". Ví dụ: "Lưu ý: chương Async & Event Loop và sơ đồ trên nodejs.org vẽ **timers ở đầu vòng** — đó là mô hình khái niệm, đúng với libuv < 1.45. Từ libuv 1.45 (Node 20), timer chạy **sau close** trong mỗi vòng, cộng một lần chạy timer trước khi vào loop. Hai cách vẽ cho cùng kết quả quan sát được trong hầu hết trường hợp (ví dụ `setImmediate` vẫn thắng trong callback I/O); khi phỏng vấn, kể theo thứ tự tài liệu Node rồi nói thêm chi tiết 1.45 là điểm cộng." Đồng thời đổi L143 thành cùng một thứ tự với L150 (hoặc ghi rõ "theo sơ đồ tài liệu").
- Xác minh kỹ thuật: đã đối chiếu docs.libuv.org/en/v1.x/design.html (timers chạy trước loop và sau close callbacks) và nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick (diagram vẫn để timers đầu; có ghi chú "Starting with libuv 1.45.0 (Node.js 20), timers are run after the poll phase").

### F2. Lời khuyên về im lặng mâu thuẫn giữa hai bài interview (5–10 giây vs một phút)
- Mức độ: Trung bình
- Loại: 7
- Bài/route: Framework cho system design interview — /phase/phase21/system-design-interview-framework; Chiến lược mock interview — /phase/phase21/mock-interview-strategy
- Vị trí: src/content/vi/phase21/system-design-interview-framework.json:L91 ("Đừng bao giờ ngừng nói quá 5–10 giây") vs src/content/vi/phase21/mock-interview-strategy.json:L50, L54, L79, L111 ("đừng để quá khoảng một phút", "give me 20 seconds").
- Người đọc hiểu sai gì: Hai bài liền nhau trong cùng tuần đưa hai quy tắc chênh nhau 6–12 lần; người luyện không biết nên ngắt suy nghĩ ở mốc nào.
- Đề xuất sửa: Thống nhất một quy tắc: "Im lặng *không báo trước* quá ~10 giây là tín hiệu xấu; nếu cần nghĩ, báo trước ('give me 30 seconds') và không để quá ~1 phút." Sửa 152 L91 theo câu này.
- Xác minh kỹ thuật: không áp dụng (lời khuyên thực hành).

### F3. Quy ước dấu thập phân/nghìn lẫn lộn giữa các bài (và trong cùng một đoạn) — nguy hiểm trong bài ước lượng
- Mức độ: Trung bình
- Loại: 6
- Bài/route: 152, 153, 156 (phase21)
- Vị trí: 152 L27 "86.400 giây", L22 "8,7 giờ", L50 "~0,5–1 ms" (kiểu Việt); 153 toàn bài "86,400", "1,160/s", "~1.5 PB/năm", "0.4 Gbps", "~1.26 EB" (kiểu Anh); 156 L17 cùng một đoạn: "`n = 1,000,000` … khoảng 4.500 km"; 156 L31 "n = 10.000", L91 "n = 1.000.000" nhưng L22 "log₂(1,000,000,000)".
- Người đọc hiểu sai gì: Người Việt đọc "1,5 PB" là 1.5 và "1.160/s" là một nghìn một trăm sáu mươi. Ở bài 153, "1.5 PB" đọc theo thói quen tiếng Việt thành "một nghìn năm trăm PB" hoặc ngược lại "1,160/s" thành 1.16/s — sai 1000× đúng loại lỗi mà bài đang dạy tránh. Trong cùng một đoạn dùng cả hai quy ước càng khó hiểu.
- Đề xuất sửa: Chọn một quy ước cho toàn bộ bản vi (khuyên: dấu cách mỏng hoặc dấu chấm cho nghìn, dấu phẩy cho thập phân, giữ nguyên số trong code/mermaid) và áp dụng cho 153 + 156; hoặc nếu giữ kiểu Anh thì thêm một câu ở đầu 153: "Bài này dùng dấu phẩy ngăn nghìn và dấu chấm thập phân như trong code (1,000 = một nghìn; 1.5 = một rưỡi)."
- Xác minh kỹ thuật: không áp dụng.

### F4. Prefix sum: đổi quy ước chỉ số giữa hai đoạn liền nhau mà không báo
- Mức độ: Trung bình
- Loại: 3, 4
- Bài/route: Các pattern trong coding interview — /phase/phase21/coding-interview-patterns
- Vị trí: src/content/vi/phase21/coding-interview-patterns.json:L50 (EN cùng dòng)
- Người đọc mắc ở đâu: Đoạn "Nó là gì" định nghĩa `prefix[i]` = tổng `arr[0..i-1]` (lệch 1, prefix[0]=0). Ngay đoạn "Mẹo hash map" lại nói "prefix sum chạy `ps` tại chỉ số i nghĩa là `arr[0..i]` có tổng `ps`" (bao gồm i) và "`arr[j+1..i]` có tổng k". Người mới so hai câu sẽ thấy lệch 1 và nghi một trong hai sai; quiz q9 lại kiểm đúng quy ước đầu.
- Đề xuất sửa: Thêm câu chuyển: "Trong mẹo hash map ta không dựng mảng `prefix` mà dùng một biến chạy `ps` = tổng *từ đầu tới và bao gồm* phần tử i (tức `prefix[i+1]` theo định nghĩa ở trên)."
- Xác minh kỹ thuật: đã kiểm tay với code `subarraySum` (L78 code) — code đúng, chỉ prose lệch quy ước.

### F5. Binary search template: "khoảng nửa mở [lo, hi)" nhưng invariant viết "[lo, hi]"
- Mức độ: Thấp
- Loại: 5
- Bài/route: /phase/phase21/coding-interview-patterns
- Vị trí: src/content/vi/phase21/coding-interview-patterns.json:L93 (EN giống hệt)
- Người đọc mắc ở đâu: Một câu dùng hai ký hiệu khoảng khác nhau cho cùng một thứ; người đang học chính vấn đề off-by-one sẽ bối rối "[lo, hi) hay [lo, hi]?". Thực ra: miền tìm kiếm là [lo, hi), còn đáp án (có thể là hi = "không có") nằm trong [lo, hi].
- Đề xuất sửa: "Tìm trên `[lo, hi)`; đáp án luôn nằm trong `[lo, hi]` (giá trị `hi` nghĩa là 'không có chỉ số nào thỏa')."
- Xác minh kỹ thuật: đã đối chiếu với code `firstTrue` cùng bài.

### F6. Sơ đồ quyết định "9 pattern" chỉ có 7 nhánh; sơ đồ backtracking không khớp thứ tự push của code
- Mức độ: Thấp
- Loại: 5
- Bài/route: /phase/phase21/coding-interview-patterns
- Vị trí: caption L12 + mermaid §1 (thiếu Monotonic Stack và Binary Search); caption L73 + mermaid §14 (node "choose 3 → push [1,2,3]" rồi mới "push [1,2]") so với code `subsets` (push `current` *khi vào* hàm, tức [1,2] được push trước [1,2,3]; tập rỗng [] được push đầu tiên nhưng sơ đồ không có).
- Người đọc mắc ở đâu: Dùng sơ đồ làm "bảng tra tín hiệu" sẽ không thấy 2 pattern có tín hiệu riêng ("next greater", "minimum X such that"). Người trace subsets theo sơ đồ sẽ ra thứ tự kết quả khác với khi chạy code.
- Đề xuất sửa: Thêm 2 nhánh ("Next greater/smaller?" → Monotonic Stack; "Sorted / min X such that?" → Binary Search). Vẽ lại cây subsets với "push []" ở gốc và push tại lúc vào mỗi node.
- Xác minh kỹ thuật: đã trace code.

### F7. Ước lượng (152): ngưỡng QPS → "cần sharding" trộn request QPS với DB write QPS
- Mức độ: Trung bình
- Loại: 4
- Bài/route: Framework cho system design interview — /phase/phase21/system-design-interview-framework
- Vị trí: src/content/vi/phase21/system-design-interview-framework.json:L27 ("Ở 100.000 QPS, bạn cần sharding ngang"), L116 (giải thích q1: 116K QPS → "cần sharding ngang"), L97 key takeaway; so với 153 L36 (tách đọc/ghi; "~100k+ QPS: cache là đường đọc chính") và 153 URL shortener (58k read QPS chỉ cần cache).
- Người đọc hiểu sai gì: Q1 lấy *tổng request QPS* rồi kết luận phải shard DB. Người mới sẽ học quy tắc "QPS lớn ⇒ shard", trong khi bài 153 dạy đúng: đọc giải bằng cache/replica, sharding là do write throughput/kích thước dữ liệu. Hai bài liền nhau cho hai mô hình.
- Đề xuất sửa: Sửa L27 thành "Ở ~100.000 QPS *ghi* (hoặc dữ liệu vượt một máy), bạn cần sharding; còn 100.000 QPS *đọc* thường giải được bằng cache + replica." Và sửa giải thích q1: "…nếu phần lớn là đọc, cache và replica gánh được; cần biết tỉ lệ ghi trước khi nói tới sharding."
- Xác minh kỹ thuật: đối chiếu nội bộ với bài 153 (§6, §15).

### F8. Ví dụ cursor pagination: comment nói "chèn ở đầu" nhưng query sắp xếp tăng dần
- Mức độ: Thấp
- Loại: 5
- Bài/route: /phase/phase21/system-design-interview-framework
- Vị trí: code §11 (code từ EN, [L?]) — comment "if a new row is inserted at the top … page 2 repeats the last row" trong khi SQL là `WHERE id > $1 ORDER BY id ASC`.
- Người đọc mắc ở đâu: Với `ORDER BY id ASC`, row mới (id lớn hơn) nằm ở *cuối*, không làm trang 2 bị lặp; kịch bản trôi chỉ đúng với feed mới-nhất-trước (`ORDER BY id DESC`, `WHERE id < $1`). Người đọc sẽ không tái hiện được lỗi mà comment mô tả.
- Đề xuất sửa: Đổi ví dụ sang `WHERE id < $1 ORDER BY id DESC LIMIT $2` (feed mới nhất trước), khớp với comment.
- Xác minh kỹ thuật: suy luận trực tiếp từ SQL.

### F9. Sơ đồ kiến trúc tổng quan vẽ Cache → DB (kiểu proxy) trong khi bài dạy cache-aside
- Mức độ: Thấp
- Loại: 5
- Bài/route: /phase/phase21/system-design-interview-framework
- Vị trí: mermaid §10 (`CA --> DB`), caption L54 ("replica cho durability") vs prose L50 ("replica phục vụ các lượt đọc chịu được lag") và code `getUser` (app tự đọc cache rồi tự đọc DB).
- Người đọc mắc ở đâu: Mũi tên từ Redis tới DB gợi ý cache tự đi lấy DB (read-through); code cache-aside cho thấy API server mới là bên gọi DB. Caption cũng đổi vai trò replica.
- Đề xuất sửa: Vẽ W1/W2 → Redis và W1/W2 → Primary DB riêng; caption: "replica phục vụ đọc và làm dự phòng".
- Xác minh kỹ thuật: không cần.

### F10. Bài 153: "2³² ≈ 4,3 tỉ là giới hạn int32 — lý do id `INT` bị cạn" (sai 2×)
- Mức độ: Trung bình
- Loại: 4
- Bài/route: Ước lượng nhanh — /phase/phase21/back-of-the-envelope-estimation
- Vị trí: src/content/vi/phase21/back-of-the-envelope-estimation.json:L31
- Người đọc hiểu sai gì: `INT`/`integer` của Postgres/MySQL (signed) chỉ tới 2³¹−1 ≈ 2,1 tỉ — chính con số làm id cạn trên thực tế. Cùng dòng lại dùng 2⁶³ cho `BIGINT` (signed), nên hai phép so sánh không nhất quán.
- Đề xuất sửa: "2³¹ ≈ 2,1 tỉ (giới hạn của `INT` có dấu — lý do id auto-increment bị cạn), 2³² ≈ 4,3 tỉ (số địa chỉ IPv4 / `INT UNSIGNED`), 2⁶³ ≈ 9,2 × 10¹⁸ (`BIGINT`)."
- Xác minh kỹ thuật: theo tài liệu kiểu số của PostgreSQL (integer: −2147483648 … +2147483647) — kiến thức chuẩn, không fetch lại.

### F11. Bài 153: giả định đồng thời và sanity check không khớp với ví dụ
- Mức độ: Thấp
- Loại: 5
- Bài/route: /phase/phase21/back-of-the-envelope-estimation
- Vị trí: L36 ("giả định khoảng 10–25% DAU online lúc cao điểm") vs L60 + code §12 (dùng 30%); L90 ("4 PB/năm ÷ 500 triệu = 8 MB text mỗi người") — 4,4 PB là con số *đã ×3 replica*; text thật mỗi người là 40 × 200 B × 365 ≈ 2,9 MB.
- Người đọc mắc ở đâu: Người tự kiểm "theo từng người dùng" ra 2,9 MB, không khớp 8 MB, và tưởng mình sai; còn 30% vượt khỏi khoảng vừa dạy mà không giải thích.
- Đề xuất sửa: L90: "1,46 PB dữ liệu thô/năm ÷ 500 triệu ≈ 3 MB mỗi người (≈ 9 MB nếu tính 3 replica)". L60: nói "giả định 30% — cao hơn mức 10–25% thường thấy vì app chat giữ kết nối nền".
- Xác minh kỹ thuật: đã tính lại.

### F12. Bài Big-O: "Hiểu lầm 1" phát biểu quy tắc sai — vòng trong "giảm dần" vẫn là O(n²)
- Mức độ: Trung bình
- Loại: 4, 5
- Bài/route: Big-O cheatsheet và ôn tập độ phức tạp — /phase/phase21/big-o-cheatsheet-review
- Vị trí: src/content/vi/phase21/big-o-cheatsheet-review.json:L77 (EN L91 "inner loop's bound decreases as the outer loop progresses")
- Người đọc hiểu sai gì: Câu nói nếu giới hạn vòng trong giảm dần khi vòng ngoài tiến lên thì tổng có thể O(n). Nhưng chính `countPairs` trong bài (j chạy từ i+1, giới hạn giảm dần) là O(n²) = n(n−1)/2. Điều làm two-pointer/sliding window thành O(n) là **con trỏ trong không bao giờ lùi lại / không reset** (tổng số bước của nó ≤ n), không phải "giới hạn giảm dần".
- Đề xuất sửa: "Tương tự, nếu biến của vòng trong **không reset về đầu** mỗi lần vòng ngoài chạy (như con trỏ phải trong sliding window chỉ tiến lên), tổng số bước của nó trên toàn bộ thuật toán ≤ n, nên tổng là O(n). Còn nếu nó reset (như `j = i + 1` trong countPairs) thì vẫn là O(n²) dù mỗi lượt ngắn dần."
- Xác minh kỹ thuật: đối chiếu với code `countPairs` cùng bài.

### F13. Bài Big-O: cây quyết định đưa mọi code "không lặp, không chia đôi" về O(n); quiz q8 dựa vào sort in-place O(1) space trái với cheatsheet
- Mức độ: Thấp
- Loại: 5
- Bài/route: /phase/phase21/big-o-cheatsheet-review
- Vị trí: mermaid §4 (nhánh "No → O(n) single pass"); quiz q8 L191–198 vs L50/L104 ("built-in sort … O(n) extra space", Timsort O(n) space).
- Người đọc mắc ở đâu: Theo sơ đồ, `getFirst(arr)` sẽ ra O(n). Quiz q8 coi "sort rồi quét O(n log n) / O(1) space" là đúng, trong khi chính bài dạy sort có sẵn của JS/Python là O(n) space (chỉ heap sort mới O(1)), và cách này chưa từng được dạy trong phần trade-off (phần dạy dùng brute force O(n²)/O(1)).
- Đề xuất sửa: Thêm nhánh "Không có vòng lặp nào phụ thuộc n → O(1)". Trong q8 ghi "O(n log n) thời gian / O(1) không gian *nếu dùng sort in-place như heap sort* (sort có sẵn của JS cần O(n))" và thêm 1 câu ở §12 nhắc phương án sort-rồi-quét.
- Xác minh kỹ thuật: đối chiếu nội bộ.

### F14. Bậc thang "khi bị kẹt": prose, sơ đồ và quiz đi theo ba thứ tự khác nhau
- Mức độ: Thấp
- Loại: 5
- Bài/route: Chiến lược mock interview — /phase/phase21/mock-interview-strategy
- Vị trí: L50 (Mức 1 ví dụ nhỏ → Mức 2 brute force → Mức 3 thu nhỏ n=2/3 → Mức 4 xin gợi ý sau >10 phút); mermaid §10 (đọc lại → ví dụ n=2/3 → brute force → gợi ý); quiz q4 L154 (phút 10, chưa có cả brute force → đáp án "ví dụ n=2/3", trong khi prose nói >10 phút thì xin gợi ý). Thêm: caption L40 nói "Bước 3 và 4 hay bị bỏ qua nhất", nhưng L31 nói bước 2 là "chỗ hầu hết ứng viên thất bại".
- Người đọc mắc ở đâu: Không biết "n=2/3" là bước trước hay sau brute force, và ở phút 10 nên xin gợi ý hay tiếp tục tự làm.
- Đề xuất sửa: Gộp thành một thứ tự duy nhất (khớp key takeaway L111): đọc lại ràng buộc → ví dụ nhỏ n=2/3 → nêu brute force → xin gợi ý; sửa Mức 2/3 trong prose cho khớp, và đổi q4 thành "phút 6".
- Xác minh kỹ thuật: không áp dụng.

### F15. Bài 158: bảng CJS/ESM — hàng "File là ESM khi" nhưng cột CJS lại mô tả khi nào file là CJS; "export copy lúc require" gây hiểu sai
- Mức độ: Trung bình
- Loại: 5, 4
- Bài/route: Bên trong runtime Node.js — /phase/phase22/nodejs-runtime-internals
- Vị trí: src/content/vi/phase22/nodejs-runtime-internals.json:L124 (EN cùng lỗi: "File is ESM when | `.cjs`, or `.js` without type module | …"; "a plain object (module.exports), copied at require time").
- Người đọc hiểu sai gì: (1) Đọc theo hàng sẽ hiểu ".cjs là ESM" — ngược hoàn toàn. (2) "copy lúc require" khiến người mới nghĩ `require` trả về bản sao; thực tế `require` trả về **cùng object** `module.exports` (được cache), sửa thuộc tính thì mọi nơi đều thấy; chỉ khi destructure giá trị nguyên thủy (`const { count } = require(...)`) mới "đông cứng" giá trị.
- Đề xuất sửa: Đổi tên hàng thành "File thuộc loại này khi". Ô Export CJS: "object `module.exports` (cùng một object được cache cho mọi `require`); destructure ra biến thì giá trị nguyên thủy không tự cập nhật".
- Xác minh kỹ thuật: hành vi module cache của CommonJS (tài liệu Node `modules`: "Modules are cached after the first time they are loaded") — kiến thức chuẩn, không fetch lại.

### F16. Bài 158: "Nhắc lại từ chương trước" trỏ mơ hồ
- Mức độ: Thấp
- Loại: 7, 6
- Bài/route: /phase/phase22/nodejs-runtime-internals
- Vị trí: L41 ("Nhắc lại từ chương trước: ở top level của một ES module…")
- Người đọc mắc ở đâu: Trong pager, "chương trước" là Mock Interview (157). Nội dung thật nằm ở Async & Event Loop (119). EN là "the earlier chapter" — bản vi dịch thành "chương trước" (= chương liền trước).
- Đề xuất sửa: "Nhắc lại từ chương [Async & Event Loop](/phase/phase15/async-and-event-loop): …"
- Xác minh kỹ thuật: đã grep dump 119 dòng 339.

### F17. Bài 159: sơ đồ "bốn loại stream" vẽ Writable chảy tiếp vào Writable
- Mức độ: Thấp
- Loại: 5
- Bài/route: Stream, Buffer và Backpressure — /phase/phase22/nodejs-streams-buffers-backpressure
- Vị trí: mermaid §5 (`DB["batch inserter Writable"] --> RES["http response Writable"]`), caption L32.
- Người đọc mắc ở đâu: Vừa học "Writable là đích tiêu thụ", sơ đồ lại cho dữ liệu đi tiếp từ một Writable sang Writable khác — không thể `pipe` như vậy. Thực tế response chỉ được ghi *sau khi* inserter xong (luồng điều khiển, không phải luồng dữ liệu).
- Đề xuất sửa: Vẽ nét đứt `DB -.->|"done → res.end(summary)"| RES`, hoặc nói trong caption "mũi tên cuối là luồng điều khiển".
- Xác minh kỹ thuật: không cần.

### F18. Bài 162: mục "Sai lầm phổ biến" nói "chưa nhắc ở trên" nhưng §16 vừa nhắc; link N+1 "trình bày đầy đủ" trỏ tới bài sau
- Mức độ: Thấp
- Loại: 7
- Bài/route: Framework Node.js và pattern backend — /phase/phase22/nodejs-backend-frameworks-and-patterns
- Vị trí: L99 vs L85 (hash sync chặn event loop đã nói); L75 link `/phase/phase23/activerecord-querying-and-n-plus-one` (thứ tự 167 > 162).
- Người đọc mắc ở đâu: Mục chỉ có 1 gạch đầu dòng lặp lại; link "đầy đủ" đưa người đọc nhảy tới phase Rails chưa học.
- Đề xuất sửa: Xóa §19 hoặc gộp vào §16. Đổi chữ dẫn link thành "Sẽ học kỹ hơn (góc nhìn Rails) ở …" để rõ đây là forward reference.
- Xác minh kỹ thuật: đã kiểm order.tsv.

### F19. Các khẳng định phiên bản/ngày tháng 2025–2026 cần rà khi cập nhật
- Mức độ: Thấp
- Loại: 4
- Bài/route: 158, 159, 162
- Vị trí: 158 L124 (`require(esm)` stable từ 25.4; type stripping stable 25.2/24.12), L134 (codename "Lithium", Node 27 chuyển sang 1 major/năm); 159 L37 ("Windows vẫn là 16 KiB"), L96 (`stream.compose` stable từ 26.2), L111 (`Readable.fromWeb` stable từ 24.0/22.17); 161 L70 (Clinic.js không còn bảo trì); 162 L22/L94 (NestJS 12, Vitest mặc định), L70 (`--experimental-transform-types` bị gỡ ở Node 26), L75 (TypeORM 1.0 tháng 5/2026, Drizzle 1.0 RC).
- Người đọc mắc ở đâu: Không ảnh hưởng hiểu cơ chế, nhưng là những câu dễ trả lời sai trong phỏng vấn nếu lệch.
- Đề xuất sửa: Rà lại với changelog chính thức trước lần cập nhật tới; với ngày quá chi tiết, có thể ghi "khoảng đầu 2026".
- Xác minh kỹ thuật: CHƯA XÁC MINH (vượt khả năng fetch hợp lý trong lượt này). Các mốc đã chắc: Node 15 unhandled-rejections=throw, Node 19 keepAlive global agent + server.close đóng idle, Node 24 AsyncContextFrame, Express 5.1 latest 31/03/2025, NestJS 11 dùng Express 5 — khớp hiểu biết của mình.

### F20. Vài chỗ nhỏ khác đáng sửa (gộp)
- Mức độ: Thấp
- Loại: 2, 5
- 151 L60: "0/1 BFS trên lưới có trọng số" xuất hiện lần đầu và duy nhất trong toàn khóa, không giải thích — bỏ hoặc thêm nửa câu ("cạnh trọng số 0 hoặc 1, dùng deque").
- 151 L60: "DFS lặp … hành xử giống hệt, dù thứ tự duyệt có thể khác" — tự mâu thuẫn; nên nói "cho cùng kết quả (cùng tập node), thứ tự có thể khác".
- 152 q4 L142: đáp án "O(k/n)" dùng k chưa định nghĩa (prose dùng "khoảng 1/n") — viết "khoảng K/n key (K = tổng số key)".
- 154 §7 mermaid: dùng ký hiệu `o--` (aggregation) cho Ticket nhưng caption chỉ giải thích hình thoi đặc; §13 SQL dùng hai schema khác nhau (`parking_spots.ticket_id` vs `tickets.spot_id/exit_at`) mà không nói — thêm 1 câu mô tả hai bảng.
- 154 code parking lot: vòng retry 3 lần trong `park` đồng bộ không bao giờ kích hoạt (không có await giữa pick và tryOccupy); nên ghi chú "retry chỉ có tác dụng khi bước chiếm chỗ là async/DB, xem ví dụ concurrency bên dưới".
- 156 L17: "mười triệu cái tên" xuất hiện không có tiền đề (EN cũng vậy) — đổi thành "với n = 10 triệu".

## Recurring patterns in this batch
- **Mâu thuẫn xuyên bài không được hòa giải** — 158 vs 119/132 (phase event loop), 152 vs 157 (im lặng), 152 vs 153 (QPS → sharding). Bài sau sửa/khác mô hình bài trước nhưng không nói "bài trước dùng mô hình đơn giản hóa".
- **Quy ước số Anh/Việt lẫn lộn** — 152 (Việt), 153 & 156 (Anh, có đoạn trộn cả hai); đặc biệt rủi ro ở bài ước lượng.
- **Sơ đồ/caption lệch với code hoặc prose** — 151 (cây 7/9 pattern, subsets), 152 (cache-aside, cursor), 156 (cây quyết định), 157 (bậc thang), 159 (Writable→Writable).
- **"Quy tắc ngón tay cái" phát biểu không chặt** — 151 binary search invariant, 153 int32, 156 Hiểu lầm 1, 158 "copy lúc require".
- Phase22 nhìn chung: định nghĩa thuật ngữ tốt, code chạy đúng, output khớp; lỗi chủ yếu ở mức nhất quán chứ không ở mức cơ chế.

## Cross-batch notes
- **Bài 119 (Async & Event Loop) và 132 (JavaScript Event Loop)** cần sửa cùng lúc với F1: comment code 119 "timers phase (next iteration)", key takeaway 119 L151 và quiz 119 L244 đều khẳng định timer chạy ở "vòng kế tiếp" — sai với Node 20+ (timer chạy cuối *chính vòng đó*). Batch nào phụ trách phase15/17 nên kiểm.
- Thuật ngữ phase21–22 dựa vào đã được dạy sớm (đã grep): Master Theorem (010), Kadane (027), Tarjan/Kosaraju (018), NP-hard (028), Zipf (058), erasure coding (069), Little's law (096), p99 (041), AZ (050), liveness/readiness (057/139), LRU (024), isolation levels (051), design patterns (088), SOLID (090), Docker/K8s (138/139). Chỉ "0/1 BFS" là không được dạy ở đâu.
- Graceful shutdown được dạy hai lần (160 §19 và 161 §18) — nhất quán với nhau (160 dùng `closeIdleConnections()`, 161 nói Node 19+ `server.close()` đã tự làm việc đó); có thể rút gọn 160 thành con trỏ sang 161.
- Bài 154 (LLD) dạy race check-then-act trong Node, bài 160 dạy lại cùng ví dụ (số dư) — nhất quán; có thể liên kết chéo.
- "p99" trong bài 155 (behavioral) dùng "P95" viết hoa; bài khác "p99" — nhỏ, chỉ để thống nhất.

## Tóm tắt 3 dòng
1. Lỗi nặng nhất: 158 dạy thứ tự phase event loop kiểu libuv ≥ 1.45 (timers cuối vòng) mâu thuẫn với 119/132 (timers đầu, "vòng kế tiếp") mà không hòa giải, và mục interview của chính 158 lại liệt kê theo thứ tự cũ.
2. Phase21 trộn quy ước số Anh/Việt (đặc biệt ở bài ước lượng 153 — dễ đọc sai 1000×) và có các mâu thuẫn xuyên bài (im lặng 5–10 giây vs 1 phút; "100k QPS ⇒ shard" vs tách đọc/ghi).
3. Một số "quy tắc" phát biểu sai/không chặt: Big-O Hiểu lầm 1 (vòng trong giảm dần ≠ O(n)), int32 = 2³², CJS "copy lúc require" và hàng "File là ESM khi" bị ngược; còn lại phase22 rất chắc về kỹ thuật.
