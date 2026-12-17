# Báo cáo g20-phase9 (73 singleton, 74 factory-method, 75 abstract-factory, 76 builder, 77 adapter)

Cách làm: mỗi bài có một build script (Node) viết cả EN + VI overlay, giữ nguyên quiz id/thứ tự đáp án đúng trừ chỗ cần sửa. Mọi code mới hoặc code được trích output đều đã chạy thật (`node`, TypeScript compile bằng `tsc --strict` rồi chạy). Hash overlay đã refresh bằng `tools/refresh-overlay-hash.mjs`.

Số từ đếm bằng cùng một hàm (prose + quiz, không tính code/mermaid).

## 73 Singleton (`phase9/singleton.json`)
- **Ví dụ xuyên suốt:** hai module (A, B) cùng gọi `Logger.getInstance()`; walkthrough 6 bước + bảng trace `#instance` / buffer; code chạy đúng ví dụ đó (bản `new Logger()` ngây thơ rồi `SingletonLogger`), output thật dán vào phần giải thích.
- **Phần mở đầu phase (yêu cầu của coordinator):** thêm mục "design pattern và bản đồ GoF": 23 pattern / 3 nhóm (5 creational, 7 structural, 11 behavioural) kèm tên từng pattern, phase này có bài cho pattern nào; thêm danh sách SOLID mỗi chữ một dòng (SRP, OCP, LSP, ISP, DIP) kèm link tới bài 10.1. Các bài sau link về danh sách này.
- **Chuyển sang "Đọc thêm":** module cache theo đường dẫn resolve (dual package hazard); thread: double-checked locking/`volatile` của Java + Worker thread của Node (kèm diagram); mẹo Prisma `globalThis` + `AppConfig` reset được.
- **Audit đã sửa:** F1 (q7 chấm DIP khi chưa dạy): viết lại q7 thành tình huống `OrderService` gọi `Database.getInstance()`, đáp án DIP, có SRP làm phương án nhiễu; cả SRP và DIP đều được định nghĩa trong bài nên q7 trả lời được. F9 (SOLID dùng trước khi dạy): đã định nghĩa một dòng + link. F10 (ba nhóm GoF chưa giới thiệu): đã thêm. Sequence diagram có alias đặt trong ngoặc kép (trái luật mermaid của brief): bỏ, walkthrough thay thế.
- **Khác:** định nghĩa thread (link Process & Thread), cold start, DI, tenant, SSR, sloppy mode tại lần dùng đầu.
- **Chưa xác minh:** khuyến nghị của tài liệu Prisma về `globalThis` và mốc Java 5 cho `volatile` lấy từ nội dung cũ, không mở lại tài liệu.
- **Số từ EN:** 4256 → 4250 (VI 5267 → 4958). readTime ~14 phút.

## 74 Factory Method (`phase9/factory-method.json`)
- **Ví dụ xuyên suốt:** một tài liệu "Annual Report" đi qua `PdfConverter` → `HtmlConverter`, rồi thêm `MarkdownConverter` mà không sửa code cũ. Walkthrough 6 bước, bảng trace 3 converter (cột "số dòng sửa trong convert() = 0"). Code chính rút gọn, chạy được; code registry được viết lại để dùng **cùng exporter và tài liệu** (trước đó đổi sang logger mà không báo).
- **Chuyển sang "Đọc thêm":** khai kiểu TypeScript (abstract method, generic Creator, kiểu constructor trong registry); các biến thể (có tham số, mặc định, gọi `super`, cache product, dạng functional, ghi chú Angular).
- **Audit đã sửa:** F2 ("23 creational pattern") → "một trong 5 pattern creational, trên tổng số 23". F12 (registry): nói rõ theo GoF chặt chẽ registry không phải Factory Method, cùng mục tiêu, gọi là "factory registry"; q4 viết lại đúng ý này (đáp án vẫn ở vị trí 1). F11 (`Array.from`): thêm câu "một API có thể khớp hai nhãn". F9: SRP/OCP định nghĩa một dòng + link; Template Method định nghĩa một dòng + link.
- **Nhất quán:** class diagram đổi sang tên của ví dụ; q3 dùng `DocumentConverter.convert()`; q6 và q2 đổi EPUB thành Markdown cho khớp code; flowchart template khớp code mới.
- **Số từ EN:** 4841 → 3985 (VI 5689 → 4501). readTime ~12 phút.

## 75 Abstract Factory (`phase9/abstract-factory.json`)
- **Ví dụ xuyên suốt:** theme Light/Dark × Button/Input/Card, `LoginForm` được dựng bằng `DarkThemeFactory` rồi đổi sang Light (walkthrough 6 bước, bảng hàng = họ, cột = loại product); họ High Contrast được thêm sau cùng trong code. Code chạy, output thật.
- **Chuyển sang "Đọc thêm":** các trường hợp biên (factory singleton, tham số theo product, product cộng tác, DI container, discriminated union, ví dụ Mac/Windows kinh điển).
- **Audit đã sửa:** F13: bỏ chuyện đổi ví dụ ngầm (Mac/Win chỉ còn được nhắc như ví dụ sách giáo khoa, có báo); Tooltip không còn trong diagram, giờ là ví dụ "thêm loại product mới" thống nhất; đánh số lại các hiểu lầm 1–4. Ví dụ database TypeScript được báo rõ là "ví dụ mới, cùng pattern", đã compile `tsc --strict` và chạy, 4 dòng output khớp chú thích. Định nghĩa composition root, test double, ISP, discriminated union, Prototype tại lần dùng đầu. q1/q7/q9 cập nhật phần giải thích (bỏ Mac/Win, TestBed là "giống" Abstract Factory, bỏ "9 kiểu khái niệm").
- **Số từ EN:** 4481 → 3842 (VI 5457 → 4330). readTime ~12 phút.

## 76 Builder (`phase9/builder.json`)
- **Ví dụ xuyên suốt:** một request POST `/orders` qua `HttpRequestBuilder` (walkthrough 7 bước: new → method → body → timeout/retry → build kiểm tra → tạo + freeze → thử sửa thì `TypeError`); bảng trace `#config` theo từng bước. Code chính bắt đầu bằng đúng chuỗi đó (thêm `'use strict'` để thấy `TypeError` thật), output thật.
- **Chuyển sang "Đọc thêm":** clone để rẽ nhánh, step builder có kiểu, builder thực thi trễ (Mongoose), reset, `toBuilder()` (kèm diagram clone).
- **Audit đã sửa:** F14: định nghĩa telescoping constructor theo Bloch (chuỗi constructor overload dài dần), bản JS là một danh sách tham số dài; q1 sửa phương án đúng tương ứng. q8 sửa thành "mọi cấu hình đã biết từ đầu, không kiểm tra liên field, không preset Director, bất kể số thiết lập". Lỗi `base.clone()` trên `QueryBuilder` (không có `clone()`): ví dụ clone giờ dùng `HttpRequestBuilder` (có `clone()`), diagram clone và q6 đổi theo (biến thể JSON/CSV). F9: định nghĩa KISS một dòng + link. Ví dụ QueryBuilder được báo là "ví dụ mới, cùng pattern"; đã chạy, chú thích khớp output.
- **Số từ EN:** 4581 → 4038 (VI 5692 → 4746). readTime ~12 phút.

## 77 Adapter (`phase9/adapter.json`)
- **Ví dụ xuyên suốt:** `OrderService.placeOrder('ord_42', 49.99, 'USD', …)` → `StripeAdapter` → `createCharge({ amount: 4999, currency: 'usd', idempotencyKey: 'order_ord_42' })`, rồi đổi sang `PayPalAdapter`. Walkthrough 7 bước + bảng "cùng lời gọi, dịch hai cách". Code TypeScript compile `tsc --strict` và chạy, output thật.
- **Chuyển sang "Đọc thêm":** Ports and Adapters (Hexagonal).
- **Audit đã sửa:** F3: test mẫu giờ kỳ vọng giá trị đã dịch (`amount: 4999, currency: 'usd'`, key từ order ID). F4: Target có thêm `orderId`, `idempotencyKey: order_${orderId}`; giải thích vì sao timestamp/tên món hàng là sai; bỏ SDK `makePayment` không bao giờ được cài đặt (intro dùng thẳng Stripe), q2 viết lại theo `createCharge`. F11: `Array.from` ghi rõ khớp cả Adapter và static factory, link về Factory Method. F9: SRP, DIP, structural, idempotency key (link bài Payments & Ledger), test double định nghĩa tại lần dùng đầu. Ví dụ logger và HttpClient được báo rõ khi đổi ví dụ/ngôn ngữ; cả hai đã chạy. Sequence diagram cũ (số liệu 100 USD khác ví dụ) bỏ, walkthrough thay thế.
- **Chưa xác minh:** hành vi idempotency của Stripe (cùng key trả lại kết quả lần đầu) và tên package `@prisma/adapter-pg`/`@prisma/adapter-neon` giữ theo nội dung cũ, không mở lại tài liệu.
- **Số từ EN:** 3874 → 3388 (VI 4645 → 3935). readTime ~11 phút.

## Kết quả validator
- `node scripts/validate-content.mjs <slug>`: 0 lỗi, 0 cảnh báo cho cả 5 bài.
- `node scripts/validate-translations.mjs vi <slug>`: 0 lỗi, 0 cảnh báo cho cả 5 bài.
- `node scripts/validate-mermaid-diagrams.mjs`: 0 failed (842 diagram; con số tổng thay đổi trong lúc chạy vì các session khác đang sửa file khác).

## Ghi chú cho các nhóm sau
- Danh sách SOLID một dòng và bản đồ 23 pattern GoF nằm trong bài Singleton (mục thứ 2); các bài phase9 khác có thể link về `/phase/phase9/singleton` thay vì định nghĩa lại.
- Chỉ sửa 10 file của nhóm. Các file phase9 khác đang hiện `M` trong git là của nhóm khác.
- Build script nằm trong scratchpad của session (không commit).
