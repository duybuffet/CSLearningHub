# g22-phase9: báo cáo viết lại 5 bài (83 strategy, 84 command, 85 state, 86 iterator, 87 template-method)

Chỉ sửa 10 file: `src/content/phase9/{strategy,command,state,iterator,template-method}.json` và bản `vi/` tương ứng. Script dựng bài (EN + VI, mỗi bài một `build.mjs` cộng helper `common.mjs`) nằm trong scratchpad của phiên, không nằm trong repo. Mọi code_example đã chạy bằng Node v23.11.1; output dán vào bài là output thật. Đã chạy `refresh-overlay-hash.mjs` cho cả năm bài.

Thống nhất cho cả nhóm:
- SOLID: không định nghĩa lại, mà gloss một dòng (OCP/SRP) và link về danh sách một dòng ở bài [Singleton] cùng bài [SOLID](/phase/phase10/solid-clean-code). YAGNI được định nghĩa ngay lần đầu dùng (Strategy), các bài sau gloss lại và link về Strategy.
- "behavioural (hành vi)" được gloss ở intro Strategy và Command, có link sang bản đồ nhóm GoF ở bài Singleton.
- Chain of Responsibility được gloss một dòng kèm link sang bài Design Patterns in the Wild (Command, Template Method).
- Mỗi bài có walkthrough mới, bảng "toàn bộ lần chạy", mục "Pattern ở dạng tổng quát", callout "Điều này có nghĩa gì với code của bạn và khi phỏng vấn" (có câu trả lời phỏng vấn một dòng), và các mục "Đọc thêm: …" ở cuối.

## 83. Strategy Pattern

- **Ví dụ xuyên bài**: `Checkout` thanh toán $100 bằng Stripe → `setStrategy(PayPal)` trả $40 → thêm `KlarnaStrategy` trả $250 mà không sửa Checkout. Walkthrough 7 bước, bảng 6 dòng, code_example chạy đúng ví dụ đó (kèm dòng cho thấy bản if/else cũ báo lỗi với Klarna). Ví dụ phụ `Sorter` (có câu báo đổi ví dụ: Array.prototype.sort là Strategy có sẵn).
- **Chuyển sang "Đọc thêm"**: Passport.js (kèm sequence diagram), webpack loader, Yup/Zod, Intl.Collator, Lodash sortBy.
- **Audit đã sửa**: F15 (bỏ "lúc compile": takeaway, q3, q5 giờ nói "cố định khi chọn tạo subclass nào / phải tạo object mới"); F9 (YAGNI định nghĩa ở callout; q6 SOLID có ghi chú nghĩa một dòng ở bài Singleton; OCP/SRP gloss trong bảng vấn đề); F10 (gloss behavioural). Thêm định nghĩa: delegation, duck typing, DI/constructor/setter injection, DI container, Jest/jest.fn, stub, registry. Bảng Strategy vs Command (bài này là "chủ" của phép so sánh).
- **Chưa xác minh lại bằng tài liệu**: V8 dùng TimSort, sort stable từ ES2019; tên các Passport strategy; cú pháp token DI của NestJS (giữ theo bản cũ, đều là kiến thức phổ biến).
- **Số từ EN**: 3278 → 3384 (+3%, do có walkthrough + bảng; đã cắt lặp ở phần test và mục tổng quát). readTime ~15 phút.
- **Validator**: content 0/0, translations 0/0, mermaid 0 lỗi.

## 84. Command Pattern

- **Ví dụ xuyên bài**: `TextDocument` "Hello World" → chèn ", JS" ở 5 → xóa 7 ký tự ở 0 → Ctrl+Z → Ctrl+Z → Ctrl+Y → gõ "!" ở 15 (redo stack bị xóa, Ctrl+Y in "Nothing to redo"). Walkthrough 7 bước có tag U/R cho hai stack, bảng 7 dòng, 4 quy tắc undo/redo rút ra từ bảng. Code chạy đúng chuỗi đó. Ví dụ thứ hai (có báo đổi ví dụ): MacroCommand trên "The quick brown fox" + SendEmailCommand qua "queue" JSON với registry, chạy được.
- **Chuyển sang "Đọc thêm"**: VS Code commands, BullMQ/Sidekiq/Celery, database migration (Flyway undo), redux-undo, CQRS, transactional outbox (at-least-once, idempotent), các kho event sourcing.
- **Audit đã sửa**:
  - F5 / ghi chú nhóm: mục mới "Command và event, và Redux nằm ở đâu" có bảng command/event (có thể thất bại? phát lại an toàn?). Redux action *có hình dạng* của command (dispatch = invoker, reducer = receiver) nhưng Redux Style Guide khuyên đặt tên như event (`todoAdded`); time-travel chạy được vì reducer là pure, không phải vì action là command. q7 viết lại theo đúng ý này; takeaway khớp.
  - F17 (mapping Invoker): thống nhất một cách ánh xạ cho job queue, dùng cả bài: producer = client, worker = invoker, dịch vụ email/thanh toán = receiver, queue chỉ là chỗ lưu. Sequence diagram và mục Đọc thêm theo đúng mapping này.
  - F9: YAGNI gloss + link Strategy. Chain of Responsibility, Memento, thunk, CQRS, outbox, at-least-once, idempotent, Redis, job queue đều được định nghĩa ở lần dùng đầu (CQRS/outbox/event sourcing link sang Microservice Patterns, at-least-once sang Message Queues and Streaming).
  - Mermaid: bỏ alias có dấu ngoặc kép trong sequenceDiagram.
- **Bỏ**: flowchart "execute/undo control flow" cũ, vì walkthrough + bảng + sequence diagram đã thể hiện đủ (không mất kiến thức).
- **Chưa xác minh lại**: câu chữ "Model Actions as Events, Not Setters" của Redux Style Guide (theo kiến thức); Flyway undo là tính năng bản trả phí (đã làm mềm: "tính đến 2026, hãy kiểm tra tài liệu"); EventStoreDB đổi tên KurrentDB.
- **Số từ EN**: 3687 → 3634. readTime ~16 phút.
- **Validator**: content 0/0 (đã sửa cảnh báo nhãn node "CommandHistory" bị tràn → "History"), translations 0/0, mermaid 0 lỗi.

## 85. State Pattern

- **Ví dụ xuyên bài**: đơn `ORD-001` qua `ship()` (bị từ chối) → `pay()` → `pay()` → `ship()` → `cancel()` (bị từ chối). Walkthrough 7 bước, bảng 5 dòng nhấn mạnh "cùng lời gọi `ship()`, kết quả ngược nhau". Code chạy đúng chuỗi đó (lịch sử in chuỗi transition thay vì timestamp để output ổn định). Ví dụ thứ hai (có báo đổi ví dụ): ORD-42/ORD-43 với state dùng chung, guard hết hàng và entry action; có thêm exit action trong `setState`.
- **Chuyển sang "Đọc thêm"**: statechart/XState (song song, phân cấp, history, guard pure, công cụ trực quan, tuần tự hóa) kèm cây quyết định; state machine trong hệ thống thật (TCP, useReducer/Redux, XState/Zag, Unity, commercetools).
- **Audit đã sửa**:
  - F6 / ghi chú nhóm: intro định nghĩa ngay "state machine = ý tưởng (state, event, transition)" và "State pattern = một cách cài đặt (mỗi state một object)". q9 đổi thành "ví dụ thực tế của **state machine**", giải thích nêu rõ GoF dùng TCPConnection còn Linux cài cùng máy bằng field + switch (cùng khái niệm, khác cách cài đặt). q10 (useReducer) nói rõ đó là state machine viết thành hàm, không phải State pattern của GoF. Mục Đọc thêm về hệ thống thật mở đầu bằng câu phân biệt này; mục hiểu lầm có thêm một hiểu lầm về chính chỗ này.
  - Thuật ngữ định nghĩa lần đầu: shotgun surgery, Context, private class field, guard, entry/exit action, optional chaining `?.`, Flyweight, discriminated union, exhaustiveness checking, statechart.
  - Mermaid: bỏ alias có ngoặc kép và dấu ngoặc tròn trong sequenceDiagram.
- **Chưa xác minh lại**: `sk->sk_state` và `include/net/tcp_states.h` của Linux; RFC 9293 thay RFC 793; 11 state của TCP (tính tay khớp); cú pháp guard XState v5; `StateMachineBehaviour` của Unity; resource `State` của commercetools.
- **Số từ EN**: 3925 → 3778. readTime ~16 phút.
- **Validator**: content 0/0, translations 0/0, mermaid 0 lỗi.

## 86. Iterator Pattern

- **Ví dụ xuyên bài**: `new NumberRange(1, 3)` qua một vòng `for-of`: `[Symbol.iterator]()` → 4 lần `next()` → `done: true`, rồi vòng lặp thứ hai nhận iterator mới. Walkthrough 6 bước (tag cursor `current`), bảng 5 dòng. Code chạy đúng ví dụ đó. Generator viết lại chính `range(1, 3)`; ví dụ `traced` mới in xen kẽ "caller: doing other work" để chứng minh chỉ generator tạm dừng. Đổi ví dụ có báo trước: sang Fibonacci vô hạn (lazy), sang API phân trang (async).
- **Code async giờ chạy được**: thay `fetch('/api/products')` không chạy được bằng một `fetchPage` trong bộ nhớ (3 trang × 2 sản phẩm, có ghi chú "code thật sẽ gọi fetch()"); output thật cho thấy trang 3 không bao giờ được lấy và `finally` chạy khi `break`. Đoạn `readLines` (readline) chuyển vào Đọc thêm; đoạn `dbCursor` với API driver giả định bị bỏ, ý "cursor database là async iterable" giữ trong văn xuôi.
- **Chuyển sang "Đọc thêm"**: stream/pipeline của Node, readline, cursor DB (Mongoose, pg-cursor, TypeORM, Prisma), TanStack Query, danh sách Iterator Helpers, RxJS push/pull, Python; mục riêng "async/await liên quan thế nào tới generator".
- **Audit đã sửa**:
  - F7 / ghi chú nhóm: mục generator nói rõ "chỉ frame của chính generator bị tạm dừng (vị trí + biến cục bộ); quyền điều khiển trả ngay về nơi gọi `next()`", kèm hệ quả `yield` không dùng được trong callback lồng. q2 viết lại, thêm đáp án nhiễu "tạm dừng toàn bộ chương trình". Mục async/await nói `await` chỉ treo hàm async hiện tại.
  - F8: comment Fibonacci tách thành câu riêng "Fibonacci là số chính phương chỉ có 0, 1, 1, 144, nên `fibonacci().filter(isPerfectSquare).take(5)` sẽ lặp mãi"; pipeline có bộ đếm chứng minh chỉ kéo 5 số.
  - F9: q10 bỏ KISS/YAGNI, giải thích bằng lời thường.
  - Thuật ngữ định nghĩa lần đầu: iterator result, cursor, symbol, lazy/eager, coroutine, Promise/await (link Async & the Event Loop), BST + in-order (link Trees & Heaps), UTF-16/surrogate pair (link Character Encoding).
  - Mermaid: participant tên `Loop` làm hỏng parser (trùng từ khóa `loop`) → đổi thành `Con`; bỏ `style` tô màu cố định (không hợp dark mode).
- **Chưa xác minh lại**: readable stream async iterator ổn định từ Node 12; trạng thái đề xuất async iterator helpers (đã làm mềm "hãy kiểm tra tình trạng hiện tại"). Iterator Helpers đã chạy thật trên Node 23.
- **Số từ EN**: 4351 → 4327. readTime ~19 phút.
- **Validator**: content 0/0, translations 0/0, mermaid 0 lỗi.

## 87. Template Method Pattern

- **Ví dụ xuyên bài**: `new CsvReport().generate(dataset)` với 2 dòng (Alice 120, Bob 98): walkthrough 6 bước, mỗi bước chỉ rõ phiên bản nào chạy (class cha hay CsvReport) và loại bước (default/abstract/hook); bảng 5 dòng, rồi bảng so sánh HtmlReport (override fetchData lọc sales ≥ 100, override hook beforeWrite) và PdfReport (override hook afterWrite). Code chạy ra 27/50/20 byte và lỗi "BrokenReport must implement formatData()". Ví dụ phụ (có báo đổi ví dụ): bộ xử lý chuỗi để đặt Template Method cạnh Strategy.
- **Chuyển sang "Đọc thêm"**: HttpServlet, Node streams (backpressure được gloss), React class lifecycle, Jest, Sequelize hooks, NestJS lifecycle, Spring JdbcTemplate.
- **Audit đã sửa**:
  - F17: `HtmlReport.beforeWrite()` và `PdfReport.afterWrite()` giờ gọi `super`, khớp với lỗi thường gặp số 6 và q7.
  - F15: diagram và bảng dùng "cố định khi object được tạo / khi chọn tạo subclass nào".
  - F9: q6 (nguyên tắc Hollywood) có ghi chú nghĩa một dòng SOLID ở bài Singleton; inversion of control / Hollywood principle được định nghĩa ngay trong bảng đầu. Chain of Responsibility gloss + link.
  - Thuật ngữ định nghĩa lần đầu: override, 3 loại bước, higher-order function, generics, backpressure. Hàm factory dạng callback giờ kiểm tra bước bắt buộc ngay lúc gọi factory (khớp với văn xuôi).
- **Chưa xác minh lại**: chi tiết HttpServlet `service()` → `doGet/doPost`, tên method `_read/_write/_transform/_flush` của Node streams, JdbcTemplate (đều là API ổn định lâu năm).
- **Số từ EN**: 4103 → 3728. readTime ~16 phút.
- **Validator**: content 0/0, translations 0/0, mermaid 0 lỗi.

## Ghi chú chung

- Tiếng Việt: một tên cho mỗi khái niệm (giữ "strategy", "command", "state", "transition", "hook", "iterator", "generator"; "ủy thác" cho delegation, "dữ kiện" cho fact, "đồng thời" cho concurrent, "song song" chỉ cho parallel state); số trong văn xuôi dùng dấu phẩy thập phân ($99,99); code, inline code và mermaid giống hệt EN.
- Năm bài trỏ chéo nhau đúng chủ: Strategy là chủ của so sánh Strategy/Command; Template Method và State là chủ của so sánh với Strategy; Command trỏ về Strategy cho YAGNI.
- `readTime` giờ tính theo công thức số từ EN / 230, nên vài bài tăng so với giá trị cũ (vốn không theo công thức), dù số từ giảm.
