# Báo cáo g25-phase10: viết lại 10.5, 10.6, 10.7 (EN + VI)

Script build (ngoài repo, trong scratchpad): `.../scratchpad/g25/lib.mjs` và `.../scratchpad/g25/c94|c95|c96/build.mjs`, kèm các file code đã chạy thật (`cart.js`, `logger.js`, `guard.js`, `hex.js`, `contexts.js`, `events.js`, `ci.yml`, `sprint.md`, `pr.md`).
Validator cho cả 3 bài: `validate-content` 0 lỗi 0 cảnh báo; `validate-translations vi` 0 lỗi 0 cảnh báo; `validate-mermaid-diagrams` 16 sơ đồ, 0 lỗi. Đã refresh `sourceHash`. Giữ nguyên title EN/VI. Quiz giữ 10 câu, giữ id, giữ chỉ số đáp án đúng (vốn đã đa dạng). Số từ tính cả code.

## 94 · 10.5 Chiến lược debug (`phase10/debugging-strategies.json`)

- **Ví dụ xuyên suốt:** bug giỏ hàng: món 9,99, qty 2, bấm + ra 209.79 thay vì 29,97. Walkthrough 8 bước (triệu chứng → tái hiện → giả thuyết hai vế → TN1 `typeof` → TN2 minh oan `calcCartTotal` (19.98) → TN3 `'2' + 1 = "21"` → sửa ở biên bằng `parseCartItem` → regression test), bảng tổng kết, code `cart.js` chạy đúng các bước (output thật). Sơ đồ "thu nhỏ", sơ đồ root cause và bài học "sửa gốc" đều dùng lại bug này (trước đó root cause dùng ví dụ 404 khác).
- **Bisect:** bảng và sequence diagram dựa trên một lần `git bisect run` thật với 9 commit (c5 good, c7 bad, c6 bad → c6 là commit hỏng đầu tiên, 3 lần thử cho 8 ứng viên).
- **Code log và guard** viết lại thành bản chạy được (gateway giả), output thật được đưa vào phần giải thích; có câu báo đổi ví dụ.
- **Audit F1 (cao, nhóm note):** đã sửa. Giả thuyết thống nhất "qty là string VÀ có chỗ dùng `+`"; tách rõ tiền đề (TN1) với nguyên nhân (TN3) ở walkthrough, bảng, code, q2 và takeaway. q2 viết lại: đáp án đúng là giả thuyết hai vế; giải thích nói rõ `typeof` chỉ kiểm tra tiền đề.
- **Sửa thêm:** `git bisect terms --term-old=…` sai cú pháp → `git bisect start --term-old=fast --term-new=slow` (đã kiểm `git bisect -h`). Định nghĩa tại chỗ: symptom, root cause, minimal failing case, falsifiable, regression, race condition (link 5.3), call stack, structured logging, request/correlation ID, guard clause, fail fast, mutation, OpenTelemetry. q7 bỏ thuật ngữ "event-loop" chưa dạy.
- **Chuyển sang "Đọc thêm":** tùy chọn nâng cao của git bisect (skip, exit >127, `--first-parent`, terms, log/replay) + scapegoat commit; design by contract, mutation testing, tracing qua nhiều service/OpenTelemetry/công cụ log.
- **Số từ:** 5142 → 4787. readTime ~20 → ~18 phút.

## 95 · 10.6 Các phong cách kiến trúc (`phase10/software-architecture-styles.json`)

- **Ví dụ xuyên suốt:** đơn hàng 2 × 49 + 1 × 9 = 107 đô. Walkthrough 8 bước: layered (controller → service → repo → DB), cái giá (service import code SQL), hexagonal (lật mũi tên, port `OrderStore`, test bằng `MemoryStore`), event-driven (`OrderPlaced` → Inventory, Email). Bảng so sánh ba phong cách. Code `hex.js` và `events.js` dùng đúng đơn 107 (output thật; id cố định thay cho `Date.now()`). Code bounded context dùng widget 49 đô (98 / 88,2, output thật), có câu báo đổi ví dụ.
- **Audit F10:** sơ đồ context thêm node Order context làm nguồn của "order placed" và "checkout"; Shipping được nối ("order paid"). Caption VI/EN khớp.
- **Audit F11:** Customer/Supplier viết lại theo Evans: upstream lên kế hoạch theo nhu cầu downstream (thường có acceptance test chung); thêm câu phân biệt với Conformist. Khớp với 24.x Domain-Driven Design.
- **Sửa thêm:** link ngược về 8.x Architecture Patterns, 9.x Adapter, SOLID (DIP) thay vì dạy lại từ đầu; định nghĩa module, dependency, interface, adapter, ORM, DTO, interactor, presenter, SKU, ubiquitous language, invariant, CRUD, idempotent, eventual consistency, saga, gRPC, Kubernetes, on-call, partition. Bỏ claim "Instagram chạy monolith Django lớn nhất" (khó kiểm), giữ Shopify (khớp với 8.x).
- **Chuyển sang "Đọc thêm":** bảng 8 quan hệ context map + subdomain core/supporting/generic; ba loại thông điệp, transactional outbox, thứ tự theo partition, Event Sourcing/saga.
- **Số từ:** 4731 → 4665. readTime ~18 → ~17 phút.

## 96 · 10.7 Agile và quy trình (`phase10/agile-and-process.json`)

- **Ví dụ xuyên suốt:** team Mai (PO), Long (SM), Sarah/James/An/Tú; user story US-42 "chọn thẻ đã lưu" qua Sprint 14. Walkthrough 10 bước: backlog → planning (4 mục, 18 điểm) → board (In Review 2/2, Sarah review trước) → PR 180 dòng → CI fail lint sau 1 phút → xanh sau 9 phút → code review đòi thêm test → Increment đạt DoD trên staging → Sprint Review (US-48) → Retro (một hành động, một người). Bảng "cả sprint trong một bảng" gắn mỗi bước với tên Scrum. Trang Sprint 14 (markdown), sequence diagram PR và mô tả PR (đổi sang US-42) đều dùng cùng câu chuyện.
- **Audit F12:** sơ đồ Scrum vẽ Increment là sản phẩm của daily work, đi *vào* Sprint Review, có nhánh "có thể release bất cứ lúc nào". Thứ tự fail-fast sửa thành lint → unit → integration → build → E2E trên bản build → security scan (khớp YAML). Tiêu đề "Kanban làm lộ bottleneck của CI" → "Kanban làm lộ nút thắt ở khâu review".
- **Sửa thêm:** Little's Law có ví dụ số (6 ÷ 3 = 2 tuần; WIP 3 → 1 tuần) và nói rõ là trung bình, hệ thống ổn định; bảng accountabilities/events/artifacts. Định nghĩa user story, backlog, sprint, PR, DoD, staging, CMM, story point, velocity, WIP, cycle/lead time, throughput, lint, E2E, trunk-based, feature flag, psychological safety, ADR, DORA. Claim Capers Jones "tìm hơn nửa lỗi" được làm mềm ("con số khác nhau tùy nghiên cứu"). q10 giải thích revert là phương tiện, không phải quy tắc.
- **Chuyển sang "Đọc thêm":** những gì Scrum Guide 2020 thay đổi (bỏ Development Team, self-managing, "true leaders", bỏ ba câu hỏi, commitment mới, nguồn của DoD); nhóm chỉ số DORA throughput/instability và SPACE.
- **Bỏ:** sơ đồ tổng quan Manifesto → Scrum → CI → review (mũi tên "feedback loop" về Manifesto khó hiểu, không mang khái niệm riêng).
- **Số từ:** 4983 → 4584. readTime ~20 → ~17 phút.

## Chưa xác minh / ghi chú

- Mốc thời gian và tác giả (Cockburn 2005, Palermo 2008, Martin 2012/2017, Evans 2003, Conway 1968, Scrum Guide 11/2020, Manifesto 2001, Anderson giữa 2000s) giữ theo bản cũ, chưa mở nguồn trong phiên này.
- "Node 24 là LTS hiện hành tính đến 2026", `actions/*@v7`: giữ theo bản cũ (audit đã kiểm các action). DORA thêm rework rate năm 2024: khớp với 10.2 Testing & CI/CD.
- YAML CI giữ nguyên và đã parse bằng Ruby YAML; markdown sprint/PR là tài liệu mẫu, không chạy được.
- Timestamp trong output logger là timestamp thật của lần chạy (2026-12-17).
