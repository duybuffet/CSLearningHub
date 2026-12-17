# Rà soát khả năng tự học — CS Learning Hub (bản tiếng Việt)

Ngày rà: 2026-12-18. Không sửa file nào trong repo.
Báo cáo chi tiết theo từng bài (332 finding): thư mục `reports/` cạnh file này (13 file `batch-*.md`).

## 1. Phạm vi và cách rà

- Nguồn danh sách bài: `src/content/curriculum.json`, gồm 24 phase và 178 bài. Route là `/phase/<phaseId>/<slug>`. Thứ tự đọc và nút Trước/Sau đi theo `adjacentTopics()` trong `src/lib/content-loader.ts:105`, chạy tuyến tính qua cả 24 phase.
- Cơ chế bản Việt: overlay `src/content/vi/<file>` phủ lên JSON tiếng Anh (`src/lib/translation-overlay.ts:27`). Mermaid, code và nhãn node/tag của walkthrough lấy từ file EN, nên trên trang vi chúng vẫn là tiếng Anh. Đáp án đúng (`correct`) của quiz cũng lấy từ EN. `validate-translations vi` báo 178/178 bài khớp cấu trúc, 0 lỗi.
- Mỗi bài được dump ra text: toàn bộ intro, analogy, explanation, diagram (mermaid và caption), các bước walkthrough cùng scene, code và lời giải thích, callout, key takeaways, quiz có đánh dấu đáp án đúng. Mỗi dòng gắn số dòng của file vi. 13 agent đọc song song, mỗi agent một lô, đọc hết từng bài và đối chiếu bản EN khi nghi ngờ.

### Bảng độ phủ (đã đọc đủ / tổng)

| Phase | Bài | Đã đọc đủ | | Phase | Bài | Đã đọc đủ |
|---|---|---|---|---|---|---|
| 1 Nền tảng máy tính | 7 | 7 | | 13 Compiler & ngôn ngữ | 5 | 5 |
| 2 Nền tảng lập trình | 6 | 6 | | 14 Hệ phân tán | 6 | 6 |
| 3 Cấu trúc dữ liệu | 11 | 11 | | 15 Concurrency nâng cao | 4 | 4 |
| 4 Thuật toán | 12 | 12 | | 16 Bảo mật & mật mã | 8 | 8 |
| 5 Hệ điều hành | 6 | 6 | | 17 Nền tảng Web | 6 | 6 |
| 6 Mạng máy tính | 4 | 4 | | 18 Cloud & hạ tầng | 6 | 6 |
| 7 Cơ sở dữ liệu | 8 | 8 | | 19 DevOps & Observability | 5 | 5 |
| 8 System Design | 18 | 18 | | 20 AI/ML | 4 | 4 |
| 9 Design Patterns | 17 | 17 | | 21 Phỏng vấn | 7 | 7 |
| 10 Kỹ nghệ phần mềm | 7 | 7 | | 22 Node.js | 5 | 5 |
| 11 Toán rời rạc & XS | 5 | 5 | | 23 Ruby on Rails | 9 | 9 |
| 12 Lý thuyết tính toán | 5 | 5 | | 24 Senior & Leadership | 7 | 7 |

**Tổng: đã đọc đủ nội dung 178/178 bài.**

- **Đã mở trên UI** (dev server, Chrome, chế độ tiếng Việt): trang chủ (mục lục), bài 1.3 CPU (header, sơ đồ, walkthrough).
- **Chưa làm:**
  - Chưa xem trên UI 177 bài còn lại.
  - Chưa tương tác các visualizer (binary, logic-gate, VisualGo embed).
  - Chưa kiểm tra chế độ "Quick review" ẩn đi những section nào.
  - Chưa kiểm tra hiển thị trên điện thoại.
- **Lưu ý về số dòng:** dump gắn nhãn `[L?]` nhầm cho một số section (006 §9–13, 122 và 142 phần explanation). Ở những chỗ đó, agent đã tra lại số dòng thật bằng grep.

Số finding: **332**, gồm 20 Cao, ~158 Trung bình và phần còn lại Thấp. Phần lớn lỗi đã được đối chiếu và **có sẵn trong bản EN**, nên khi sửa phải sửa cả hai file. Riêng mermaid thì chỉ có trong EN.

## 2. Năm vấn đề ảnh hưởng nhất

1. **Kiến thức tiên quyết bị dạy sau hoặc không bao giờ được dạy, và UI không có chỗ nào nói "cần biết trước".** Lỗi này xuất hiện ở cả cấp curriculum lẫn cấp bài:
   - **Cấp curriculum:**
     - Phase 4 dùng kỳ vọng, phản chứng, Stirling, C(n,k) và modulo, trong khi Phase 11 (cách hơn 60 bài) mới dạy những thứ đó.
     - Recursion (2.2) dùng Big-O, kể cả trong quiz, trước bài Big-O (2.3).
     - Phase 9 dùng SOLID/DIP làm đáp án quiz, trong khi SOLID ở Phase 10 mới dạy.
     - Các case study 8.11–8.18 đi theo framework và cách ước lượng của 21.2–21.3.
     - Phase 16 dùng XSS, CSRF, SOP và site/origin của Phase 17.
     - 14.2–14.4 dùng vector clock, trong khi 14.5 mới dạy.
     - Phase 23 giả định người đọc đã viết Ruby hằng ngày.
     - Phase 20 cần đạo hàm và chain rule, nhưng không bài nào dạy.
   - **Cấp bài:** có 145 link "Trình bày đầy đủ" trỏ tới bài sau. Ví dụ bài 1.7 giải thích hidden class và deopt của V8 rồi link sang 22.1, cách 151 bài.
2. **Quiz, takeaway hoặc sơ đồ nói ngược với chính bài.** Đây là loại lỗi nặng phổ biến nhất: người học thuộc bài vẫn bị chấm sai, hoặc nhớ hình sai. Ví dụ:
   - DFA ở 12.1 vẽ sai cạnh.
   - Quiz "W+R>N = strong consistency" xuất hiện ở 3 bài.
   - Sơ đồ chữ ký số ở 16.1 và 16.2 vẽ "giải mã hash".
   - Sơ đồ ML ở 20.1 lấy test set để train lại.
   - PromQL ở 19.3 thiếu `sum()`.
   - 2.3 q6 ghi O thay vì Ω.
   - 9.1 q7 chấm DIP là đúng.
   - 10.5 tự mâu thuẫn trong ví dụ debug.
   - 4.1 q10 đưa ra cách chặn độ sâu stack sai.
3. **Thuật ngữ và tên riêng được dùng trước khi định nghĩa, ngay trong đoạn mở bài, kèm những đoạn chi tiết production không gắn nhãn "đọc thêm".** Ví dụ:
   - Bài CPU: ISA, RISC, micro-op, cache, pipeline.
   - Bài 5.4 xây cả bài quanh fd và libc nhưng không định nghĩa.
   - p99 được dùng từ 5.5, đến 8.10 mới định nghĩa.
   - DAU, PSP, 3-D Secure, SRID.
   - Hệ quả: người mới gặp 5–10 tên lạ mỗi đoạn và không phân biệt được đâu là kiến thức lõi.
4. **Đổi mô hình, ký hiệu hoặc ví dụ mà không báo.** Ví dụ:
   - Bài CPU trộn MIPS, ARM, x86 và một cú pháp tự chế; bảng field là I-type nhưng ví dụ ADD là R-type.
   - Ba bài liền nhau dùng ba kiểu AST khác nhau.
   - Index lúc đếm từ 0, lúc đếm từ 1; tên biến z/y bị đổi thành y/x.
   - Kafka đóng ba vai khác nhau trong cùng một case study.
   - Mô hình sách giáo khoa và V8 bị trộn ("primitive nằm trên stack").
   - Fetch lệnh và đọc dữ liệu không được phân biệt.
5. **Một thuật ngữ mang nhiều nghĩa, hoặc các bài giải thích mâu thuẫn nhau; tiếng Việt có chỗ gây đọc sai.**
   - Thuật ngữ nhiều nghĩa: heap (3 nghĩa), page (4 nghĩa), CDC, flame graph, SGD, consistent hashing, dark launch và shadow.
   - Mâu thuẫn giữa các bài: thứ tự các phase của event loop (15.2/17.3 so với 22.1), IDOR trả 403 hay 404.
   - Tiếng Việt: "song song" dùng cho concurrency, "sự kiện" dùng cho cả fact lẫn event, "chia hết cả hai", hoán vị/chỉnh hợp, dấu thập phân Anh/Việt lẫn lộn trong bài ước lượng.

## 3. Thứ tự sửa đề xuất

1. **Sửa 20 lỗi mức Cao và các quiz/sơ đồ sai** (mục 4 và nhóm R2). Mỗi chỗ chỉ cần sửa 1–3 dòng, nhưng giá trị cao nhất vì đang dạy sai. Nhớ sửa cả EN; mermaid chỉ có trong EN.
2. **Thêm định nghĩa ngắn tại lần dùng đầu** cho khoảng 20 thuật ngữ lặp lại nhiều nhất (nhóm R3). Rẻ, không phải đổi cấu trúc.
3. **Sắp lại thứ tự curriculum và thêm khung "Cần biết trước".** Progress được lưu theo key `phaseId_slug`, nên đổi thứ tự trong `curriculum.json` không làm mất tiến độ; chỉ số chương hiển thị sẽ thay đổi.
   - Đổi chỗ 2.2 và 2.3.
   - Đưa 14.5 (logical clocks) lên trước 14.2.
   - Đưa Divide & Conquer và Greedy lên trước DP.
   - Đưa phần toán của Phase 11 lên trước Phase 4, hoặc thêm khung cần biết trước.
   - Đưa 21.2–21.3 lên trước 8.11, hoặc tóm tắt framework ngay trong 8.11.
   - Đưa 16.6 (OWASP) lên trước 16.4.
   - Thêm phần nhập môn Ruby và phần toán tối thiểu cho ML.
4. **Gắn nhãn "Đọc thêm"** cho các đoạn chi tiết production và các link tiến tới bài xa.
5. **Thống nhất bảng thuật ngữ tiếng Việt và quy ước số** (nhóm R5).
6. **Sửa lỗi hiển thị:** tên participant của sequence diagram hiện cả dấu ngoặc kép; nhãn sơ đồ vẫn tiếng Anh (mục 6).

## 4. Danh sách 20 lỗi mức Cao

| # | Bài / route | Vị trí | Người đọc hiểu sai gì | Sửa |
|---|---|---|---|---|
| 1 | 1.3 CPU `/phase/phase1/cpu-fetch-decode-execute` | vi `phase1/week1-how-computers-work-cpu-fetch-decode-execute.json:18` (Register, ALU, Bus), `:32`, `:37`; ISA đến `:101` mới định nghĩa; RISC không bao giờ được viết đầy đủ, nhưng q7 (`:208`) hỏi về RISC | Đoạn Register nhắc "ISA load/store (ARM, RISC-V, MIPS)", micro-op, cache line và pipeline trước khi giải thích bất kỳ thứ nào | Rút gọn đoạn Register, chuyển phần ISA xuống mục ISA, thêm "RISC = Reduced Instruction Set Computer" (ví dụ viết lại ở mục 5) |
| 2 | 1.3 CPU | `:32` (fetch), `:46` (load), walkthrough step 5 `:74`; callout Von Neumann `:119` nằm cuối bài | Lấy lệnh (địa chỉ từ PC, kết quả vào IR) và đọc dữ liệu (địa chỉ do lệnh tính, kết quả vào R1) cùng đi qua MAR/MDR nhưng không được phân biệt. Walkthrough chỉ minh họa ADD | Thêm đoạn so sánh, đưa Von Neumann lên trước, thêm một walkthrough LOAD |
| 3 | 1.3 CPU | analogy `:13` ("ngón tay chỉ vào bước hiện tại"); EN cũng vậy | Mâu thuẫn với định nghĩa "PC chứa lệnh *tiếp theo*" và với q1/q10 | "sổ ghi số dòng của bước sẽ làm tiếp theo; vừa đọc xong là sửa ngay" |
| 4 | 2.2 Đệ quy `/phase/phase2/recursion` | vi `phase2/recursion.json:27,55`, q4 `:151`, q5 `:162` | Dùng O(n), O(2ⁿ), Θ và có cả quiz trước bài Big-O | Đổi thứ tự 2.2 và 2.3, hoặc thêm một hộp mồi 3 câu về O(n) |
| 5 | 4.1 Sorting `/phase/phase4/sorting-algorithms` | q10 `:214–221` | Dạy rằng "gọi nửa nhỏ trước" là chặn được độ sâu stack; chính code của bài nói chỉ vòng `while` mới chặn được | Sửa đáp án: chỉ đệ quy phần nhỏ, xử lý phần lớn bằng vòng lặp |
| 6 | 4.6 Backtracking `/phase/phase4/backtracking` | `:36`, sơ đồ §7 (EN), code `subsets` | Sơ đồ là cây lấy/không lấy (ghi nhận ở lá), code là cây start-index (ghi nhận ở mọi node) | Chọn một mô hình và vẽ lại |
| 7 | Phase 4 so với Phase 11 | 4.1 `:50`, 4.4 `:22,41`, 4.5 `:50`, 4.10 `:50`, 4.12 §14 | Kỳ vọng, phản chứng, Stirling, C(n,k) và mod được dùng như kiến thức đã biết | Đưa 11.1, 11.3, 11.4 lên trước, hoặc thêm khung "Cần biết trước" |
| 8 | 5.4 System Call `/phase/phase5/system-calls-and-interrupts` | vi `:23`, `:42`, `:114–119`; fd đến 5.6 mới định nghĩa; libc không bài nào định nghĩa | Không hiểu `write(1,…)` hay "kernel kiểm tra fd 1"; toàn bộ phần epoll bị trôi | Định nghĩa fd, 0/1/2 và libc ngay tại `:23` |
| 9 | 8.2 Scalability `/phase/phase8/scalability` | caption `:75`, code §9, q3 `:176–183` | Cache-aside nạp lại từ read replica kết hợp "xóa key khi ghi" sẽ cache lại giá trị cũ suốt TTL | Nạp lại từ primary sau khi ghi, hoặc delayed double delete, và thêm cảnh báo |
| 10 | 8.14 Đặt vé `/phase/phase8/ticket-booking-system-design` | `:57`, CHECK trong code §7 (EN `:48`) | Trạng thái ghế `payment_pending` không có trong CHECK, nên câu confirm khớp 0 dòng (đã kiểm) | `payment_pending` là trạng thái của booking; ghế vẫn ở `held`, chỉ gia hạn `hold_expires_at` |
| 11 | 9.1 Singleton `/phase/phase9/singleton` | q7 `:170–177` | Chấm DIP là đúng, trong khi bài dạy SRP và DIP chưa được dạy | Đổi đáp án thành SRP, hoặc định nghĩa DIP tại chỗ |
| 12 | 10.5 Debug `/phase/phase10/debugging-strategies` | `:31`, code §10, q2 `:126–133` | Cùng giả thuyết "`qty` là string": prose ghi "xác nhận", code ghi "FALSIFIED" | Tách tiền đề và nhân quả, dùng một giả thuyết thống nhất |
| 13 | 12.1 Finite Automata `/phase/phase12/finite-automata` | mermaid EN `q2 --> q1 : a` (đã kiểm) | Chạy `aba` bị từ chối dù chuỗi chứa `ab` | Sửa thành `q2 --> q2 : a` |
| 14 | 14.1 `/phase/phase14/distributed-systems-fundamentals` q7 `:186`; 14.4 q2 `:161`; 7.4 q3 `/phase/phase7/sql-nosql-cap` `:131` | (đã kiểm) | Quiz chấm "W+R>N đảm bảo strong consistency", trong khi chính các bài đó cảnh báo điều này là sai | Đổi thành "đảm bảo chồng lấn đọc–ghi"; chồng lấn chưa phải linearizability |
| 15 | 16.1 `/phase/phase16/cryptography-fundamentals` `:68`; 16.2 `:68` cùng mermaid EN `:78` | (đã kiểm) | Sơ đồ vẽ "giải mã hash bằng public key", đúng mô hình mà chữ trong bài nói là sai với ECDSA/Ed25519 | `ok = Verify(pub, msg, sig) → true/false` |
| 16 | 17.5 WebSocket `/phase/phase17/websockets-and-sse` | `:78`, `:50`, q9 `:235` | Sticky session được trình bày như một lời giải cho chat nhiều server; SSE chỗ thì cần, chỗ thì không cần sticky | Tách hai vấn đề: sticky giải quyết request của cùng một client, pub/sub giải quyết fan-out |
| 17 | 19.3 Monitoring `/phase/phase19/monitoring-and-metrics` | `:31`, q3 `:140` (đã kiểm), comment code §10 | `rate(5xx)/rate(all)` khi không có `sum()` cho mọi series = 1; "tỷ lệ lỗi" bị dùng cho cả lỗi/giây lẫn phần trăm | `sum(rate(...5..))/sum(rate(...))`; tách hai cách gọi "tốc độ lỗi" và "tỷ lệ lỗi" |
| 18 | 20.1 ML Basics `/phase/phase20/machine-learning-basics` | caption `:12`, mermaid EN `:16` (đã kiểm) | Vòng `Test → Good enough? → No → Training`, và feature engineering đứng trước bước chia dữ liệu: đúng hai lỗi mà bài cấm | Split trước, vòng tune dùng validation, test chỉ chạy một lần |
| 19 | 22.1 Node runtime `/phase/phase22/nodejs-runtime-internals` | `:32,36,143,150`; mâu thuẫn với 15.2 (`phase15/async-and-event-loop`) và 17.3 | 15.2/17.3 dạy timers chạy đầu vòng, ở "vòng kế tiếp"; 22.1 dạy timers chạy cuối vòng (libuv ≥ 1.45); mục interview của 22.1 lại liệt kê theo thứ tự cũ | Thêm đoạn hòa giải hai mô hình; sửa câu "vòng kế tiếp" ở 15.2 (đã đối chiếu docs libuv và nodejs.org) |
| 20 | 23.1–23.2 Ruby `/phase/phase23/ruby-core-idioms` | `:8`; 23.2 `:8,22` | "Bạn viết Ruby hằng ngày", rồi dùng `has_many` và `||=` trong khi không bài nào dạy Ruby | Khung "Cần biết trước" kèm bảng cú pháp khoảng 10 dòng (ví dụ ở batch-13 F1) |

Lỗi kỹ thuật mức Trung bình nhưng dễ bị chép lại: xem mục 4b.

### 4b. Lỗi sai kỹ thuật cụ thể (đều có trong cả EN)
- 1.6 Character Encoding `:41`: U+4E2D = **20,013**, không phải 19,501 (đã tính lại).
- 9.2 Factory Method `:8`: ghi "23 creational pattern"; thực tế GoF có 23 pattern, trong đó 5 thuộc nhóm creational.
- 11.2 Sets `:92`: "vừa đối xứng vừa phản đối xứng thì chỉ có quan hệ đồng nhất". Đúng ra là mọi tập con của quan hệ đồng nhất.
- 11.3 Combinatorics, code §7: `combinations(100,3)` trả về `161700.00000000003` (đã chạy node), trái với lời dặn của chính bài rằng C(n,r) luôn là số nguyên.
- 12.3 CFG `:78`: giải thích sai lý do {ww} không phải CFL. Lý do thật là stack LIFO trả ký hiệu theo thứ tự ngược, nên PDA nhận được wwᴿ chứ không nhận được ww.
- 13.4 Type Systems `:59`: ví dụ excess property thực ra bị báo TS2353 (đã chạy `tsc --strict`).
- 13.1 Lexing `:67` và q9: nói "biến chưa khai báo bị bắt ở bước semantic analysis"; trong JS đây là ReferenceError lúc runtime.
- 15.4 Lock-free `:69`: không thể có "reference tới object trong SharedArrayBuffer", và ABA vẫn xảy ra.
- 16.6 OWASP, code §7: ví dụ XSS chèn `<script>` qua `innerHTML`, nhưng script chèn kiểu này không chạy (đã đối chiếu MDN). Nên dùng `<img onerror>`.
- 16.7 Secure coding `:8` và sơ đồ §10: mã hóa at rest không chặn được SQLi.
- 18.3 Docker `:78`: default bridge không có DNS theo tên container.
- 21.3 Estimation `:31`: giới hạn của `INT` có dấu là 2³¹ ≈ 2,1 tỉ, không phải 2³².
- 21.6 Big-O `:77`: "vòng trong có giới hạn giảm dần thì O(n)" là sai; chính `countPairs` trong bài là O(n²).
- 22.1 `:124`: bảng CJS/ESM ghi ngược hàng "File là ESM khi"; `require` trả về cùng một object, không phải bản copy.
- 23.2 q7 `:203`: `instance_eval` đặt `self` là receiver, không phải singleton class.
- 23.4 Rails request lifecycle `:41`: đảo chiều trên/dưới của ShowExceptions (đã đối chiếu Rails guide).
- 24.2 Design docs `:84`: diễn giải p99 thành "1/20 khách", nhưng 1/20 là p95.

## 5. Ví dụ viết lại (các vấn đề quan trọng nhất)

**1.3 CPU, đoạn Register (`:18`):**
> **Register**: vài chục ô nhớ cực nhanh nằm ngay trong CPU, mỗi ô chứa một số 32 hoặc 64 bit. ALU chỉ tính trên giá trị trong register, nên muốn cộng hai số đang ở RAM thì CPU phải *nạp* (load) chúng vào register trước, cộng, rồi *ghi* (store) kết quả về RAM. (Bước nạp này là một lệnh riêng hay được gộp ngầm vào lệnh cộng thì tùy kiến trúc tập lệnh, gọi là ISA; xem mục ISA ở cuối bài.)

**1.3 CPU, phân biệt lấy lệnh và đọc dữ liệu (thêm vào cuối `:32`):**
> Lưu ý: ở pha fetch, thứ được đọc là **chính lệnh** (mã nhị phân của ADD, LOAD…). Địa chỉ lấy từ **PC**, kết quả vào **IR**. Còn khi một lệnh *load* chạy ở pha execute, CPU đọc **dữ liệu** (con số mà chương trình cần), địa chỉ do chính lệnh tính ra (ví dụ R2+8), và kết quả vào một register thường như R1. Hai lần đọc cùng đi qua MAR/MDR, nhưng khác nhau ở *đọc cái gì* và *đưa vào đâu*. Vì vậy một lệnh load chạm bộ nhớ hai lần: một lần để lấy chính nó, một lần để lấy dữ liệu.

**Quorum (14.1 q7, 14.4 q2, 7.4 q3):**
> Câu hỏi: "…vì sao W+R>N đảm bảo **mọi lần đọc chồng lấn với lần ghi đã xác nhận mới nhất**?" Giải thích: "…Chồng lấn chưa phải là linearizability: sloppy quorum, LWW với đồng hồ lệch, hay một lần ghi thất bại giữa chừng vẫn có thể cho kết quả đọc lạ."

**2.2 Đệ quy, hộp mồi đặt đầu §4 (nếu chưa đổi thứ tự bài):**
> Ký hiệu **O(n)** đọc là "cỡ n": công việc (hoặc bộ nhớ) tăng tỉ lệ với n. **O(2ⁿ)** nghĩa là mỗi khi n tăng thêm 1 thì công việc gấp đôi. Bài kế tiếp (Big-O) giải thích chặt chẽ.

**20.1 caption (`:12`), đi cùng mermaid mới:**
> Chia dữ liệu trước mọi bước khác. Vòng thử–sửa chỉ dùng tập validation. Tập test chỉ được chạm một lần ở cuối, nên trong hình không có mũi tên nào đi từ Test quay ngược lại.

## 6. Các vấn đề lặp lại (gộp, kèm danh sách bài)

**R1. Thứ tự kiến thức: dùng trước, dạy sau** (Cao/Trung bình)
- Giữa các phase:
  - 4.x cần toán ở 11.x.
  - 8.11–8.18 cần 21.2–21.3.
  - 9.x cần SOLID ở 10.1.
  - 16.4–16.6 cần 17.4 (SOP, site/origin) và 17.2 (DOM).
  - 16.8 nhắc "chương CI/CD đã nói", nhưng chương đó là 19.1.
  - 20.1–20.2 cần giải tích, nhưng không bài nào dạy.
  - 23.x cần cú pháp Ruby, nhưng không bài nào dạy.
- Trong cùng phase:
  - 2.2 trước 2.3.
  - 4.3 (DP) trước 4.4 và 4.5.
  - 5.1 cần page table và TLB của 5.2.
  - 5.4 cần fd của 5.6.
  - 7.1 cần index và transaction của 7.2 và 7.5.
  - 12.1 cần ký pháp hình thức của 12.2.
  - 14.2–14.4 cần vector clock của 14.5.
  - 9.x dùng ba nhóm GoF nhưng 9.16 mới định nghĩa.
- Thuật ngữ được dùng rất lâu trước khi định nghĩa:
  - p99: dùng từ 5.5, 7.8, 8.2; định nghĩa ở 8.10.
  - XSS: định nghĩa ở 16.6.
  - Diffie-Hellman: dùng từ 6.4, dạy ở 16.1.
  - closure, GC, inline cache: dùng ở 1.7, dạy ở 2.x.
- Link tiến: 145 link từ bài đầu tới bài xa phía sau.
  - Các trường hợp nặng nhất là 1.7 → 13.x/22.1, 1.3 → 5.4, 3.x → 7.x.
  - Danh sách đầy đủ ở `/private/tmp/claude-501/-Users-duytang-Workspace-duy-cs-learning-hub/cd80afec-e1b1-4338-8a3e-17004f9f73a9/scratchpad/forward-links.txt`.

**R2. Quiz, takeaway hoặc sơ đồ mâu thuẫn với chính bài**
- Nhóm 1–4:
  - 1.4 q5: hỏi "50×" trong khi bài dạy "~100×".
  - 1.5 q8: so bằng epsilon tuyệt đối.
  - 2.1 q1: "primitive nằm trên stack".
  - 2.3 q6 và takeaway: ghi O thay vì Ω.
  - 3.1 q2: "JS nhân đôi".
  - 3.4: bảng heap ghi "Delete any O(log n)".
  - 3.2: sơ đồ queue vẽ mũi tên ngược.
  - 4.7 q10.
  - 4.8: takeaway về Prim.
- Nhóm 5–7:
  - 5.2 q10: đáp án lệch lời giải thích.
  - 5.1 so với 5.5: hai cách mô tả MLFQ.
  - 7.4 q3.
  - 7.8: TTL và "cache poisoning".
- Nhóm 8:
  - 8.6 q4.
  - 8.7: sơ đồ R=3.
  - 8.4: "serve stale".
  - 8.10 q3.
  - 8.12 q5.
- Nhóm 9–10:
  - 9.12 q7: Redux là Command.
  - 9.13 q9: TCP stack là State pattern.
  - 10.2 q3: mock/spy.
- Nhóm 12–14:
  - 12.1 q8.
  - 12.3: parse tree.
  - 14.3 q3: Raft commit.
  - 14.6: sơ đồ CRDT.
  - 15.4: caption CAS.
- Nhóm 16–20:
  - 16.6: sơ đồ XSS.
  - 17.1 q1: DCL.
  - 18.1: màu sơ đồ shared responsibility.
  - 18.4: `maxUnavailable: 0`.
  - 18.5: plan sau merge.
  - 19.1: matrix 4/6/3.
  - 19.2 q10.
  - 19.4 q4: tuần tự hay song song.
  - 20.3 q4 và q6.
- Nhóm 21–24:
  - 21.x: bậc thang "khi bị kẹt".
  - 24.4: 15 phút.
  - 24.5: sai tiền có phải blocker không.
  - 24.6: estimate không cộng ra.

**R3. Thuật ngữ và viết tắt không được giải thích ở lần dùng đầu; chi tiết production không có nhãn "Đọc thêm"**
- Phase 1: ISA, RISC, ILP, CMOS, LSB/MSB, hex, pointer.
- Phase 3, 4, 6: relax, recursive/iterative DNS, TLE, NAT, MSL, Nagle.
- Phase 7: heap theo nghĩa file của PostgreSQL.
- Phase 8: DAU, OTP, APNs/FCM/SES, PSP/PCI/3-D Secure, SRID/GiST/R-tree, SLA, Lua script.
- Phase 9–10: DIP/ISP/YAGNI/KISS, smoke test, CVE.
- Phase 12, 14, 15: decidable, consensus, safety/liveness, state machine của Raft.
- Phase 16: plaintext, nonce, AEAD, MAC.
- Phase 18: CNI (cả khóa không bài nào viết đầy đủ).
- Phase 20: epoch, KV-cache.
- Phase 23: Puma, YJIT.
- Bài dày đặc nhất: 1.3, 1.4, 2.6, 3.x, 6.4, 8.12–8.18, 23.x.

**R4. Đổi mô hình hoặc ký hiệu không báo; trộn mô hình dạy học với hệ thống thật**
- Phase 1–2:
  - 1.3: MIPS, ARM, x86, cú pháp tự chế; I-type và R-type; `LOAD_IMM`.
  - 1.7: register của VM bị gọi như register CPU.
  - 2.1: mô hình sách giáo khoa và V8 trộn nhau.
  - 2.5: chuyển sang TypeScript mà không giới thiệu.
- Phase 3–4:
  - 3.8: tên biến z/y đổi thành y/x.
  - 3.9: index từ 0 đổi thành từ 1.
  - 4.10: KMP đổi ví dụ.
  - 4.5: Karatsuba nói "chữ số" nhưng chia theo bit.
- Phase 5–7:
  - 5.3: walkthrough chuyển từ thread sang transaction DB.
  - 7.6: B+ tree trộn InnoDB với PostgreSQL.
- Phase 8–9:
  - 8.11: Kafka đóng ba vai.
  - 8.18: hai kiến trúc claim job.
  - 9.3, 9.5: đổi ví dụ giữa chừng.
- Phase 13: AST tự chế và ESTree qua ba bài 13.1–13.3; AOT "không có runtime".
- Phase 18: Lambda gọi là "container" trong khi thật ra là micro-VM; goroutine xuất hiện trong bài viết bằng Node.
- Phase 20: sơ đồ positional encoding và RoPE ở 20.3.

**R5. Thuật ngữ đa nghĩa, các bài định nghĩa khác nhau, và tiếng Việt**
- Đa nghĩa:
  - heap: vùng nhớ, cấu trúc dữ liệu, file bảng.
  - page: 4 nghĩa.
  - page table: của MMU và của buffer pool.
  - CDC: change data capture và content-defined chunking.
  - CNF: hai nghĩa ở hai bài liền nhau.
  - state machine: 3 nghĩa.
  - "gate": cổng logic và cực điều khiển của transistor.
- Định nghĩa ngược nhau giữa các bài:
  - SGD: 20.1 so với 20.2.
  - flame graph: 19.4 so với 22.4.
  - dark launch và shadow: 19.2 so với 20.4.
  - consistent hashing: 19.2 so với 8.7.
  - Rule of three: 10.1 so với 9.17 và 10.4.
  - IDOR trả 403 hay 404: 16.4–16.8.
  - install scripts: 16.7 so với 16.8.
  - Circuit breaker được dạy ba lần với ba cách ngắt khác nhau: 8.1, 8.2, 8.9.
- Tiếng Việt:
  - "song song" dùng cho concurrency ở 15.2 và 15.3.
  - "sự kiện" dùng cho cả fact lẫn event ở 7.3.
  - "chia hết cả hai" ở 4.12 và 11.2.
  - hoán vị và chỉnh hợp ở 11.3.
  - "ghi nợ/ghi có" ở 8.13.
  - "lần lặp" ở 10.1.
  - "bài toán quyết định" và "quyết định được" ở 12.4–12.5.
  - Dấu số Anh/Việt lẫn lộn ở 21.2, 21.3, 21.6, nguy cơ đọc sai 1000×.
  - Cùng một khái niệm dùng tên Việt khác nhau giữa thân bài và takeaway (2.6).
  - LRU dịch khác nhau ở 8.4.

**R6. Ví dụ nhỏ để theo từ đầu đến cuối bị thiếu hoặc quá lớn**
- 16.1: DH và RSA không có ví dụ số. Ví dụ gợi ý: p=23, g=5 cho DH; n=33 cho RSA.
- 18.5: ví dụ Terraform đầu tiên dài khoảng 130 dòng và phụ thuộc thứ "defined elsewhere".
- 2.3: Master Theorem không có T(n) mẫu.
- 3.2: monotonic stack không có trace.
- 23.x: không có ví dụ nền.

## 7. Cấp toàn site (UI, điều hướng)

- **Không có "cần biết trước".** Trang chủ (`src/pages/home-dashboard-page.tsx`) là mục lục 24 phần; header bài (`src/components/topic/topic-page-header.tsx`) chỉ có thời gian đọc, số mục và số câu hỏi. Không có trang phase riêng. Pager đi thẳng 1.1 → 24.7, nên mọi lỗi thứ tự ở R1 đều hiện ra trực tiếp với người đọc theo nút "Tiếp".
- **Sơ đồ không được dịch.** Bản vi có 899 sơ đồ mermaid, không sơ đồ nào được dịch (0 file vi có trường `mermaid`). Đã xác nhận trên UI ở bài 1.3: caption tiếng Việt nhưng nhãn node tiếng Anh. Giữ tiếng Anh để tra cứu thì được, nhưng có chỗ nhãn bị "đánh vần" ký hiệu: `ltlt`, `O of n to the d` ở 4.5 và 4.11.
- **Lỗi hiển thị sequence diagram.** Cú pháp `participant X as "Label"` khiến tên participant hiện cả dấu ngoặc kép (thấy trên UI ở bài 1.3: `"Program Counter"`). Lỗi này có ở 29 file EN với 124 participant. Cần sửa ở renderer hoặc bỏ dấu ngoặc kép trong source.
- **Tên bài lẫn lộn Anh–Việt.** 87/178 tên bài trong `src/content/vi/curriculum-titles.json` vẫn hoàn toàn tiếng Anh. Có tên có phần dịch kèm ngoặc, có tên không. Một số link trong bài dùng tên EN ("Stack, Heap & Pointers", "Resolving Conflict"), không khớp với tên trên sidebar tiếng Việt.
- **Không link hỏng.** 297 link nội bài trong bản vi đều trỏ tới route có thật.

## 8. Xác minh

- **Đã tự kiểm trực tiếp trên source:** #3, #10, #13, #14, #15, #17, #18 và 2.3 q6.
- **Agent đã chạy hoặc đối chiếu:**
  - Code đã chạy bằng node và tsc: 1.6, 4.x, 8.7, 8.15–8.17, 11.3, 13.4, 19–20.
  - Tài liệu đã đối chiếu: MDN về innerHTML; docs libuv và nodejs.org về event loop; Rails guide `rails_on_rack`; Rails template `8-1-stable`; Prometheus histograms.
- **CHƯA XÁC MINH:**
  - npm 12 `allowScripts` (16.8): mới xác minh qua nguồn thứ cấp.
  - Sự cố supply chain 2026 và các flag `min-release-age`/`cooldown`.
  - Mốc phiên bản Node 25.x/26.x, NestJS 12, TypeORM 1.0.
  - Go 1.26 "Green Tea"; Unicode 18.0.
  - Các mốc ingress-nginx, gp3, Lambda INIT, TorchServe, OpenTofu.
  - PostgreSQL deadlock victim; RR + FOR UPDATE ra lỗi 40001.
  - Quy ước sentinel của Java `LinkedList`; NAND flash.
