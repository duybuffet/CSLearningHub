# Báo cáo g21-phase9: viết lại 78 decorator, 79 facade, 80 proxy, 81 composite, 82 observer

Cả năm bài được dựng bằng build script theo mẫu pilot 1.3 (script nằm ở scratchpad, không đưa vào repo; một `lib.mjs` dùng chung để ghi EN + overlay VI từ cùng một spec). Mọi code đều đã chạy thật: JavaScript bằng `node`, TypeScript biên dịch bằng `esbuild` rồi chạy bằng `node`; các lỗi `tsc` được nêu trong bài đã kiểm tra bằng `tsc --noEmit`. Output trong bài là output thật. Đã chạy `refresh-overlay-hash.mjs` cho cả năm bài.

Validator (lần chạy cuối, năm bài cùng lúc):
- `validate-content.mjs decorator facade proxy composite observer`: 0 errors, 0 warnings
- `validate-mermaid-diagrams.mjs`: 833 diagrams, 0 failed
- `validate-translations.mjs vi …` (5 bài): 0 errors, 0 warnings

Ghi chú nhóm (pending-group-notes) đã áp dụng thống nhất ở cả năm bài: middleware Express ≈ Chain of Responsibility, Koa ≈ Decorator (Proxy chỉ chung ý tưởng chặn lời gọi); `new Proxy()` là *cơ chế*, reactivity của Vue/MobX *cài đặt Observer* bằng cơ chế đó; SOLID (SRP/OCP/LSP/ISP/DIP) được định nghĩa một dòng tại lần dùng đầu kèm link [SOLID & Clean Code]. Không bài nào trong nhóm dùng YAGNI/KISS.

## 78. Decorator

- **Ví dụ xuyên suốt:** espresso $2.00 + sữa 0.50 + caramel 0.75 + kem 0.60. Bảng 8 tổ hợp (2³) cho subclass explosion; walkthrough 7 bước lần theo `getCost()` đi vào Whip → Caramel → Milk → Espresso rồi cộng dồn ra 2.50 → 3.25 → **3.85**; bảng tổng hợp; class diagram vẽ lại bằng đúng các class cà phê; code cà phê chạy đúng thứ tự đó. Đổi ví dụ sang service (Auth → Cache → Log) và sang luồng dữ liệu (nén/mã hóa) đều có câu báo trước.
- **Code:** cà phê (`Espresso, Milk, Caramel, Whip $3.85`), service decorator (bỏ timestamp để output tất định; thêm lượt guest bị chặn), DataSource nén/mã hóa, TS `withRetry` + `@logged` (TC39).
- **Chuyển sang "Đọc thêm":** Decorator trong framework (Koa, Express, Python, Spring AOP, NestJS, Axios, Java I/O) + sơ đồ củ hành Koa; decorator dạng hàm và cú pháp `@decorator` (gộp callout info cũ về TC39/experimentalDecorators vào đây).
- **Đã bỏ phần lặp:** sơ đồ "2^N vs N" (thay bằng bảng 8 tổ hợp), §5 "bốn thành phần" dài (thành bảng GoF).
- **Audit đã sửa:** F15 (bỏ "kế thừa gắn kết lúc compile" → "cố định khi định nghĩa class, object không đổi được class"); F11 (Express ≈ CoR có định nghĩa một dòng + link bài In the Wild, Koa ≈ Decorator); F9 (Open/Closed gloss + link; Liskov link về bài OOP nơi đã dạy); sequence diagram bỏ alias có dấu ngoặc kép. Định nghĩa tại chỗ: structural, component interface, concrete component, wrappee, delegate, Base Decorator, cross-cutting concern, cache/TTL (link LRU), dependency injection, AOP, Chain of Responsibility, higher-order function, TC39.
- **Chưa xác minh / đã làm mềm:** mốc TC39 Stage 3 (2022), TS 5.0 hỗ trợ không cần cờ, Angular/NestJS/TypeORM còn dùng `experimentalDecorators` → ghi "tính đến 2026; hãy kiểm tra tài liệu".
- **Số từ (gồm quiz, không tính code):** EN 4006 → 4001; VI 4868 → 4590. readTime ~14 → ~13 phút.
- **Quiz:** giữ q1–q10; viết lại lời giải q1, q2, q5 (gắn với output thật), q8. VI: số thập phân trong văn xuôi đổi sang dấu phẩy (2,50; 3,85).

## 79. Facade

- **Ví dụ xuyên suốt:** `OrderFacade.placeOrder('cart-99', 'user-42')` với **4** subsystem (cart, inventory, payment, email), giỏ Widget $20 + Gadget $35 = 55. Walkthrough 7 bước: 6 bước luồng suôn sẻ (biên nhận `REC-1`) + bước 7 chạy lại với thẻ bị từ chối → facade nhả hàng (bù trừ). Bảng tổng hợp hai luồng. Code chạy đúng cả hai luồng (luồng 2 inject payment luôn từ chối).
- **Code:** OrderFacade (receipt id tất định), test bằng fake (chạy kèm class facade, cả hai PASS), facade dạng module (auth).
- **Chuyển sang "Đọc thêm":** facade trong framework (Express, ORM, AWS SDK v3, NestJS, BFF, TanStack Query) + sơ đồ BFF; ranh giới module (field `exports`, barrel/tree-shaking, Humble Object).
- **Đã bỏ phần lặp:** flowchart "dependency direction" (trùng class diagram), sequence diagram placeOrder (walkthrough thay thế).
- **Audit đã sửa:** F17 (thống nhất 4 subsystem ở intro, sơ đồ, caption; trước đây 6/4/5). F9: SRP gloss + link ở phần God Facade (q8 có SRP làm phương án nhiễu). Định nghĩa tại chỗ: coupling, subsystem, compensation (link Microservice Patterns cho Saga), dependency injection (link Singleton), fake, Mediator, God object, Strategy (một dòng + link), barrel, tree-shaking, BFF (link Architecture Patterns).
- **Chưa xác minh:** AWS SDK v2 "hết hỗ trợ" và helper `Upload` của `@aws-sdk/lib-storage` giữ theo hiểu biết.
- **Số từ:** EN 3786 → 3415; VI 4580 → 3852. readTime ~13 → ~10 phút.
- **Quiz:** giữ q1–q10; sửa lời giải q4 (gắn bước 7, Saga chỉ là phiên bản lớn), q8 (SRP), q9.

## 80. Proxy

- **Ví dụ xuyên suốt:** `ImageProxy('hero.png')` (virtual proxy). Walkthrough 6 bước: tạo proxy (kích thước 2048 lấy từ catalog, `RealImage` chưa tồn tại, vẽ nét đứt) → `getSize()` trả lời không đọc đĩa → `display()` lần 1 tạo `RealImage` + đọc đĩa 1 lần → render → `display()` lần 2 dùng lại (vẫn 1 lần đọc). Bảng tổng hợp; class diagram dùng đúng ImageProxy/RealImage.
- **Code:** virtual + protection + caching proxy (một file), ES `Proxy` (validation, revocable, mini reactivity), bẫy của `Proxy` (Map/internal slot, identity, Reflect/receiver).
- **Chuyển sang "Đọc thêm":** `Proxy` có sẵn của JavaScript (traps, Vue/MobX, lịch sử Vue 2 `defineProperty` — gộp callout info cũ), bẫy của `Proxy` (invariant của target đóng băng, chuỗi proxy vòng — gộp từ callout cũ), proxy trong hệ thống thật (Hibernate, SQLAlchemy, nginx, Jest spyOn, service worker + sơ đồ, chuỗi proxy).
- **Audit đã sửa:** **F16** (virtual proxy không còn trả `getSize() = 0`: proxy lấy kích thước thật từ catalog/`fs.stat`; "chưa biết" là `null`; bài nói rõ "proxy không được nói dối"; viết lại q3 theo đúng nghĩa này). **F11** (đoạn middleware sửa thành Express ≈ CoR, Koa ≈ Decorator, chung với Proxy chỉ là chặn lời gọi; Vue reactivity = Observer cài bằng cơ chế Proxy, bỏ câu "toàn bộ reactivity là một caching proxy"). **F9** (q4 có SRP/OCP/LSP/ISP: thêm danh sách SOLID một dòng mỗi chữ trong phần protection proxy). Mermaid: bỏ alias có ngoặc kép và `<br/>`, bỏ nhãn `alt` có ngoặc kép. Định nghĩa tại chỗ: subject interface, real subject, lazy initialisation, ORM, check-then-act race, RPC, serialisation, client stub, TTL, single-flight, trap, internal slot.
- **Chưa xác minh:** khoảng ~10k frame của V8 không dùng ở bài này; chi tiết Vue (`WeakMap`, bọc lười) và Hibernate `PersistentBag` giữ theo hiểu biết.
- **Số từ:** EN 4924 → 4172; VI 5962 → 4719. readTime ~18 → ~13 phút.
- **Quiz:** giữ q1–q10; q3 viết lại (F16); lời giải q4 (SRP), q6 (Observer qua cơ chế Proxy) sửa theo bài.

## 81. Composite

- **Ví dụ xuyên suốt:** cây `root/` gồm `docs/` (guide.pdf 150, notes.txt 5), `src/` (index.js 12, utils.js 8), README.md 2. Bảng cây; walkthrough 7 bước (8 node) lần theo `root.getSize()`: 155 → 20 → 2 → **177 KB**; bảng tổng hợp; code dựng đúng cây đó, rồi thêm `Archive` → 678 KB. Chuyển sang cây UI (Panel/Button, render time 11 ms) có báo trước.
- **Code:** file/folder (JS), safe Composite trong TS (đã kiểm tra lỗi `tsc` TS2339 khi gọi `add` trên `UIComponent`).
- **Chuyển sang "Đọc thêm":** Composite trong framework (DOM, React/Fiber, AWT/Swing, query builder, Three.js, công cụ build, phản ví dụ Apache POI, ghi chú GoF — gộp callout info cũ).
- **Đã bỏ phần lặp:** flowchart cây 177 KB (walkthrough thay thế), flowchart "fan-out chung" (trùng nội dung), phần "Generic Composite" TS (chi tiết kiểu, không cần cho người mới; ý "chỉ bước gộp thay đổi" vẫn giữ ở bảng thao tác).
- **Audit đã sửa:** **F17** (q6: phương án `getDepth` giờ dùng `Math.max(0, ...)`, khớp cảnh báo `-Infinity` trong bài; lời giải nhắc lại lý do). **F17 Swing**: không còn gọi Swing là "safe Composite"; ghi rõ AWT `Container` là safe, còn Swing `JComponent extends Container` nên trên thực tế giống transparent (ghi "dựa trên cây kế thừa trong Javadoc"). OCP gloss + link. Visitor: thêm định nghĩa một dòng kiểu GoF (node gọi `visitor.visitFile(this)`) để bài 108 nối về được. Định nghĩa tại chỗ: leaf, composite, part-whole hierarchy, base case, DAG (link Graphs), V8.
- **Chưa xác minh:** Swing/JComponent (theo hiểu biết Javadoc, đã ghi nguồn); "~10.000 frame trong V8" (giữ "khoảng").
- **Số từ:** EN 3653 → 3512; VI 4552 → 3998. readTime ~12 → ~10 phút.
- **Quiz:** giữ q1–q10; sửa q6 (F17), lời giải q3, q4, q5, q8 gắn với ví dụ trong bài.

## 82. Observer

- **Ví dụ xuyên suốt:** `TemperatureSensor` với Alarm, Logger, Dashboard (intro, phần "vấn đề", walkthrough, class diagram và code đều dùng cùng ví dụ này; bản cũ mở đầu bằng OrderStore rồi đổi sang sensor không báo). Walkthrough 6 bước: 3 lần subscribe → 65°C tới cả 3 → dashboard unsubscribe (nét đứt) → 95°C tới 2. Bảng tổng hợp. Chuyển sang OrderStore ở phần EventEmitter và quay lại sensor ở ví dụ TS đều có câu báo.
- **Code:** sensor/observer, EventEmitter có `once` và hàm hủy đăng ký (OrderStore, output tất định), typed emitter TS (hai lỗi `tsc --strict` trong comment là lỗi thật).
- **Chuyển sang "Đọc thêm":** thông báo đồng bộ/bất đồng bộ/gộp lô, chuỗi thông báo + sơ đồ, Observer trong framework (EventEmitter, DOM, Redux, RxJS, Vue/MobX, React `useSyncExternalStore`) + ví dụ TS.
- **Đã bỏ phần lặp:** sequence diagram vòng đời (walkthrough thay thế), flowchart snapshot (giữ nội dung ở phần giải thích code, kể cả khác biệt Node vs DOM).
- **Audit đã sửa:** **F17** (bỏ "còn gọi là Publish/Subscribe ở mức object"; callout Observer vs Pub/Sub đưa lên trước phần Đọc thêm, link Message Queue và Streaming). **F9** (DIP và OCP gloss một dòng + link). **F10** (gloss "behavioural (hành vi)" ngay intro). **F11** (Vue/MobX = Observer, `Proxy` là cơ chế, link bài Proxy). Recurring "đổi ví dụ không báo" đã sửa. Định nghĩa tại chỗ: subject, observer, subscribe/unsubscribe, notify, push/pull, closure (link), garbage collector (link), WeakRef, microtask (một dòng + link JavaScript Event Loop), reducer, tearing.
- **Chưa xác minh / đã làm mềm:** `EventEmitter` nhận event-map type trong `@types/node` → "tính đến 2026; hãy kiểm tra tài liệu". Giới hạn mặc định 10 listener của Node giữ theo hiểu biết.
- **Số từ:** EN 4132 → 3535; VI 4969 → 4268. readTime ~14 → ~11 phút.
- **Quiz:** giữ q1–q10; lời giải q2, q4 (Redux là pull, không truyền tham số), q7, q9 sửa theo bài.

## Ghi chú

- Chỉ sửa 10 file EN/VI của năm bài và báo cáo này. Các file phase9 khác đang bị sửa là của nhóm/phiên khác, không đụng tới. Không chạy lệnh git thay đổi trạng thái.
- Đáp án đúng trong quiz mỗi bài nằm ở các vị trí khác nhau (decorator 3120021320, facade 2002132031, proxy 1320312002, composite 0312002332, observer 2132031200).
- Các bài trong nhóm dựa vào định nghĩa ở bài khác: DI (Singleton), composition/LSP/fragile base class (OOP), cache/TTL (LRU and LFU Cache), Saga (Microservice Patterns), BFF (Architecture Patterns), Chain of Responsibility (Design Patterns in the Wild). Nếu các nhóm khác viết lại những bài đó, cần giữ các định nghĩa này.
