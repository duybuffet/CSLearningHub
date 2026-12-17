# g23-phase9: báo cáo viết lại bài 88 và 89

Script build (EN + VI) và code chạy thử nằm trong scratchpad của phiên: build-wild.mjs, build-anti.mjs, chain.js, redux.js, qb.js, notifier.js, god.js, events.js, layers.js. Toàn bộ output trong bài là output thật khi chạy `node` (v23).

## 88. Design Patterns in the Wild (phase9/design-patterns-in-the-wild.json)

- **Ví dụ xuyên suốt:** một chuỗi middleware kiểu Express gồm 3 handler (`logger` → `requireApiKey` → `createOrder`). Có 2 request: A có API key (đi hết chuỗi, trả 200), B không có key (dừng ở auth với 401, route không bao giờ chạy). Phần walkthrough có 6 bước, sau đó là bảng so sánh A/B, rồi mới gọi tên Chain of Responsibility (handler, chain, client). Code `runChain` chạy đúng ví dụ này, kèm thêm một chuỗi kiểu Koa (`compose`) để chuyển sang phần "củ hành = Decorator".
- **Chuyển sang "Đọc thêm":** "Đọc thêm: mỗi pattern nằm ở đâu trong framework thật" (Fastify, Zustand/Jotai, Vue/Svelte, Active Record/Data Mapper, Prisma `$use`, RxJS, NestJS/IoC, ghi chú `createCipher` bị gỡ khỏi Node 22). Sơ đồ phân loại GoF được dời từ đầu bài xuống sau phần ví dụ, làm bản đồ tổng kết.
- **Các finding đã sửa:**
  - F5: Redux action giờ được gọi là "mang hình dạng Command, đặt tên như event". Bài giải thích time-travel chạy được vì action là dữ liệu serialize được và reducer là pure. Đã bỏ ý "replay command" trong analogy và trong q2/q9. Ví dụ đổi sang tên action kiểu event (`counter/incremented`), code có thêm replay bằng `reduce`.
  - F11: nhãn pattern giờ thống nhất theo ghi chú của nhóm. Express ≈ Chain of Responsibility, Koa ≈ Decorator (có bảng). Vue reactivity = Observer, cài bằng cơ chế `Proxy`.
  - Mục recurring: tách khái niệm state machine khỏi State pattern (Promise là state machine, không phải State pattern dùng class). Đã sửa q5 và caption sơ đồ.
  - F10: intro nhắc lại 3 nhóm GoF và gloss "behavioural (hành vi)".
  - Tiếng Việt: link ghi "[chương]" đổi thành tên bài.
  - Lỗi phát hiện thêm: giải thích q6 gọi Builder là "structural pattern" (sai, Builder thuộc nhóm creational). Đã sửa ở cả EN và VI.
  - Thuật ngữ được định nghĩa ngay lần đầu xuất hiện: middleware, handler, `next()`, prop drilling, SSR, reducer, pure, reconciler, HOC, backpressure, Pipes and Filters, ORM, SQL injection, fluent interface, dispatch map, IoC, Mediator, Active Record/Data Mapper.
  - Sequence diagram: alias không còn dùng ngoặc kép. Mermaid ghi ký hiệu thật (→), không còn "->".
- **Chưa xác minh lại bằng tài liệu** (giữ nguyên như bản cũ, dựa trên kiến thức có sẵn): Redux Style Guide "Model actions as events"; `createStore` bị đánh dấu deprecated; `createCipher` bị gỡ ở Node 22; Prisma `$use` deprecated để chuyển sang `$extends`.
- **Số từ (EN, tính cả output trong code_example và các bước walkthrough):** 3.714 → 3.858. Phần tăng chủ yếu đến từ walkthrough và output thật. readTime ~18 → ~17 phút.
- **Validator:** validate-content 0 lỗi 0 cảnh báo · mermaid 0 failed · translations 0 lỗi 0 cảnh báo.

## 89. Anti-Patterns & Tradeoffs (phase9/anti-patterns-and-tradeoffs.json)

- **Ví dụ xuyên suốt:** tính năng "báo khách khi đơn được giao", yêu cầu đến lần lượt qua v1 email → (bản v1 làm factory quá sớm) → v2 thêm SMS, dùng `if` → v3 thêm push, kênh chọn theo user lúc runtime, nên tách `createNotifier` theo Rule of Three → v4 thêm Slack, chỉ cần thêm một `case`. Phần walkthrough có 5 bước, sau đó là bảng tổng kết và code `notifier.js` chạy v1→v3. Sau ví dụ mới khái quát thành mô hình chi phí-lợi ích, rồi đến 4 anti-pattern. Mỗi anti-pattern có code chạy được với output thật.
- **Chuyển sang "Đọc thêm":** "Đọc thêm: pattern được dùng đúng trong framework thật" và "Đọc thêm: pattern fever từ đâu ra" (`AbstractSingletonProxyFactoryBean`).
- **Các finding đã sửa:**
  - F9: YAGNI, DRY và Rule of Three được định nghĩa trước ví dụ. KISS được định nghĩa ở lần đầu dùng (anti-pattern 4). SOLID (SRP…) được gloss trong intro, có link về bài Singleton và SOLID.
  - F12: `createNotifier` được ghi rõ là simple factory (hàm có `switch`), không phải Factory Method của GoF. Bài cũng nói khi nào `switch` là đủ và khi nào nên chuyển sang registry.
  - Ghi chú nhóm về Rule of Three: thống nhất là tách ở lần thứ ba. Bài phân biệt rõ "cân nhắc khi có 2 trường hợp" với "tách code trùng lặp ở lần 3", và nêu ngoại lệ khi trục thay đổi đã chắc chắn. Flowchart quyết định được sửa cho khớp (cổng "Third case, or the varying axis already certain?").
  - Thuật ngữ được định nghĩa ngay lần đầu: anti-pattern, God Object, dependency injection (có link về OOP), fragile base class, structural typing.
  - Code cũ gộp nhiều thứ vào một khối và còn `new User` được định nghĩa sau khi dùng. Đã tách thành 4 khối, mỗi khối chạy được. Ví dụ Singleton có thêm `makeCheckout(cart)` để cho thấy injection hoạt động trong test.
  - Quiz q6: phần giải thích có thêm câu nối với ví dụ thông báo.
- **Chưa xác minh lại:** nguồn gốc Rule of Three (Don Roberts / Fowler, lấy theo bài phase10 refactoring-techniques); tên class Spring `AbstractSingletonProxyFactoryBean` (giữ như bản cũ).
- **Số từ (EN):** 3.588 → 3.708, tăng vì có thêm walkthrough và output thật. readTime ~17 → ~16 phút.
- **Validator:** validate-content 0 lỗi 0 cảnh báo (đã xử lý cảnh báo nhãn cạnh "new case" bị đè lên node trong walkthrough) · mermaid 0 failed · translations 0 lỗi 0 cảnh báo.

## Ghi chú chung

- Quiz: giữ nguyên id, số đáp án và vị trí đáp án đúng. Vị trí đáp án đúng vẫn phân bố đều.
- Có thể không nhất quán với bài khác: bài Command (084) và Proxy (080) có thể vẫn dùng nhãn cũ, ví dụ "Redux action là Command" hay "middleware giống Proxy". Hai bài đó thuộc nhóm khác, nhóm này không sửa.
