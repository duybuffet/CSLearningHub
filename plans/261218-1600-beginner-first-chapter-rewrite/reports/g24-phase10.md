# Báo cáo g24-phase10: viết lại 10.1, 10.2, 10.3, 10.4 (EN + VI)

Script build nằm ngoài repo, trong scratchpad: `.../scratchpad/g24/lib.mjs` (bộ build dùng chung, text EN/VI ở dạng `@@ key`) và `.../scratchpad/g24/c90|c91|c92|c93/` (gồm `build.mjs`, `en.txt`, `vi.txt` và các file code đã chạy thật). Bản gốc EN/VI được lưu ở `.../scratchpad/g24/orig/`.

Validator cho cả 4 bài: `validate-content` 0 lỗi, 0 cảnh báo. `validate-translations vi` 0 lỗi, 0 cảnh báo. `validate-mermaid-diagrams` 0 lỗi. Đã refresh `sourceHash`, giữ nguyên title VI. Quiz giữ 10 câu, giữ id, giữ chỉ số đáp án đúng (vốn đã đa dạng). Số từ đếm trên phần section, bỏ qua code fence.

## 90 · 10.1 SOLID & Clean Code (`phase10/solid-clean-code.json`)

- **Ví dụ xuyên suốt:** một hàm `checkoutBefore` làm 4 việc (tính giá có giảm giá, thu tiền qua `new StripeGateway()`, gửi email, ghi audit log). Bảng "4 yêu cầu thay đổi": trước khi refactor phải sửa chỗ nào, sau thì sửa chỗ nào. Tiếp theo là bảng 3 bước refactor (S tách việc → O map giảm giá → D inject gateway). Code `checkout.js` chạy đúng các yêu cầu đó: VIP 700, PayPal 750, fake gateway ghi `[ 700 ]`. Output thật được đưa vào phần giải thích. Sơ đồ sequence và classDiagram DIP dùng đúng tên trong ví dụ.
- **Ngân sách thuật ngữ trước ví dụ:** responsibility, dependency, abstraction/contract, inject.
- **F2 (rule of three):** sửa ở cả OCP, DRY, sơ đồ quyết định, interview, takeaway và q7: "lần xuất hiện thứ ba; lần thứ hai chỉ khi trục thay đổi đã chắc chắn", có link sang 9.17 và 10.4. VI dùng "lần xuất hiện" ở mọi chỗ.
- **F6:** DIP có thêm sơ đồ file `orders/` và `infra/`, nói rõ chiều import ngược với chiều gọi lúc chạy, kèm câu `import type` của TS. SRP: prose và code dùng cùng 4 mối quan tâm. ISP: bảng `Sparrow`/`Penguin`/`Dog`/`Duck`, Penguin không còn `Flyable`.
- **F7 (CQS):** ngoại lệ được nới thành `stack.pop()`, `insert` trả về bản ghi, `PlaceOrder#call`. Code Ruby cũng ghi rõ đây là ngoại lệ.
- **F21:** định nghĩa regression, monkey-patch, DTO, IoC container, idempotency key, callback, transaction, GraphQL, mixin, Gang of Four. Bỏ "sprint" khỏi intro. Thay `vi.fn()` bằng fake tự viết, link sang 10.2.
- **Cross-batch (variance):** LSP thêm câu "TypeScript kiểm tham số method kiểu bivariant", link sang Type Systems.
- **Chuyển sang "Đọc thêm":** Rails/Node (service object, callback, concern, composition root, NestJS) cùng code Ruby; lịch sử SOLID/DRY/KISS/YAGNI và phát biểu hình thức của LSP. Gộp callout "hai cái bẫy" với phần interview thành một callout. Bỏ 2 sơ đồ tổng quan chỉ mang tính trang trí.
- **Số từ:** 6471 → 4933. readTime ~31 → ~21 phút.

## 91 · 10.2 Testing & CI/CD (`phase10/testing-cicd.json`)

- **Ví dụ xuyên suốt:** TDD hàm `cartTotal` (đơn vị cent), gồm 7 bước red/green/refactor. Bảng ghi đúng thông báo thật của Jest (`TypeError: cartTotal is not a function`, `Expected: 999, Received: 0`, `Expected: 2997, Received: 999`). Sau đó `placeOrder` dùng chính `cartTotal`, được test với dummy, stub, spy và fake. Cuối cùng là demo coverage `applyCoupon`. Toàn bộ chạy thật bằng Jest 29.7 (cài trong scratchpad).
- **F3 (mock/spy):** bảng 5 loại test double theo định nghĩa Meszaros, gắn từng loại với test `placeOrder`. Đoạn "Trong Jest" được chuyển xuống sau Fake. q3 được đổi thành "Trong **Jest**, `jest.fn()` khác `jest.spyOn()` thế nào?", giữ id và chỉ số đáp án.
- **F4 (coverage):** ví dụ chuẩn giờ là `if` không có `else`. Có output thật của Jest: Lines 100%, Branch 50%, chỉ ra dòng 4. q5 được sửa theo.
- **F21:** định nghĩa smoke test, artefact, CVE, SLSA/Sigstore, OIDC federation, pod, merge queue, contract test (đáp án q4), linter, flaky, quarantine, static analysis.
- **Cross-batch:** định nghĩa Continuous Delivery khớp với 19.x (luôn sẵn sàng phát hành, người duyệt lên production). Thêm link sang `phase19/ci-cd-pipelines` và `phase19/deployment-strategies`. q7 được chỉnh câu chữ.
- **Thêm:** một file GitHub Actions YAML tối thiểu (chỉ cấu hình, không chạy).
- **Chuyển sang "Đọc thêm":** DORA metrics (các đợt đổi tên 2023/2024), lịch sử CI, bảo mật chuỗi cung ứng (pin version, SLSA, Sigstore, least privilege). Gộp 3 sơ đồ unit/integration/E2E thành 1 sơ đồ pyramid, giữ sơ đồ E2E và state machine CI.
- **Số từ:** 4652 → 4276. readTime ~22 → ~19 phút.

## 92 · 10.3 Git Internals (`phase10/git-internals.json`)

- **Ví dụ xuyên suốt:** một repo thật, dựng bằng tên và ngày cố định nên SHA tái lập được: blob `8d0e412` → tree `07ed5a7` → commit `be77569` → `e11812a` → branch `feature` → `b7abb93` → về main → bước 7 `282ee10`. Có walkthrough 6 bước (object và ref hiện ra theo từng lệnh) và bảng tổng hợp. Merge (`c4997fb`, 2 parent) và rebase (`c2c7a72`) chạy trên **cùng một trạng thái**: reset về bước 7 giữa hai lần, có câu báo trước. Cả hai cho cùng tree `2e27326` (đã kiểm). Các demo staging, reflog, detached HEAD, tag và gc (19 object) đều là output thật của git 2.50.1.
- **F8:** kịch bản rebase không còn "Imagine…". Mỗi SHA chỉ dùng cho một thứ. Mọi sơ đồ vẽ mũi tên con → cha (sơ đồ merge/rebase mới dùng `flowchart RL`, caption nói rõ chiều mũi tên). Sơ đồ refs dùng SHA thật.
- **F9:** sửa thành "không, một hoặc nhiều cha". Phần reset có bảng 3 chế độ, ghi "trong ba chế độ, chỉ `--hard`…" và liệt kê thêm `checkout --`, `restore`, `clean`, `stash drop`. Ghi rõ reflog chỉ cứu được những gì đã commit.
- **Thuật ngữ:** định nghĩa hash, DAG, ref, index, content addressing, symbolic ref, merge base, three-way merge, rerere, squash merge, gc. Có link tới hash tables, graphs, hashing (16.x), debugging (10.5).
- **Chuyển sang "Đọc thêm":** packfile/delta (kèm output `count-objects` thật), SHA-1/SHA-256, packed-refs và reftable.
- **Số từ:** 3981 → 3874. readTime ~19 → ~17 phút.

## 93 · 10.4 Refactoring Techniques (`phase10/refactoring-techniques.json`)

- **Ví dụ xuyên suốt:** `process(u, t)`. Bước 0 ghim 4 trường hợp bằng characterisation test (1000/450/1200/1200). Sau đó 4 bước có tên: Rename → Magic Number → Extract condition → Extract discount, kèm một "bước sai hấp dẫn" làm số dư 1200 ra 1080 thay vì 1000. `refactor-steps.js` chạy test cho từng phiên bản, output thật ✓✓✓✓✓✕.
- **F5 (Encapsulate Field):** code tách thành 2 commit. Commit 1 `refactor: encapsulate balance`: setter chỉ chuyển tiếp, vẫn in `-9999`, giống hệt bản trước. Commit 2 `feat: reject negative balances`: throw. Prose, takeaway và q9 đều nói rõ thêm validation là thay đổi hành vi.
- **Rule of three:** "lần xuất hiện thứ ba; lần thứ hai chỉ khi đã chắc", link sang 10.1 và 9.17. q8 giữ nguyên đáp án.
- **F21:** định nghĩa cyclomatic complexity, snapshot/approval test, seam, sprint (kèm link 10.7), polymorphism, nullish coalescing, `git bisect`.
- **Thêm/gọn:** bảng smell → cách sửa, bảng catalogue refactoring. Bỏ sơ đồ chuỗi 5 bước chung chung và classDiagram Account, vì ví dụ thật đã thay vai trò của chúng.
- **Chuyển sang "Đọc thêm":** refactoring quy mô lớn (strangler fig, Parallel Change, Branch by Abstraction); công cụ và văn hóa team (static analysis, technical debt).
- **Số từ:** 3940 → 3293. readTime ~19 → ~14 phút.

## Chưa xác minh / ghi chú

- Code Ruby (Rails callback và `PlaceOrder`) không chạy được vì cần một app Rails. Phần giải thích đã ghi rõ là không chạy.
- File YAML GitHub Actions không chạy. Ghi `actions/checkout@v4`/`setup-node@v4` (chắc chắn có tồn tại), kèm lời dặn xem trang release để biết major mới nhất.
- Các mốc DORA (đổi tên 2023, thêm rework rate 2024), reftable từ Git 2.45, SHA-256 làm mặc định ở Git 3.0: giữ theo bản cũ, đã thêm câu "hãy xem báo cáo/release notes mới nhất". `sinon.mock()` có expectation, KISS gắn với Hải quân Mỹ, Kent Beck *TDD by Example* 2002, testing trophy 2018: là kiến thức chuẩn, chưa kiểm lại bằng web trong phiên này.
- Caption sơ đồ refs của 10.3 nhắc tới "bước 7", trong khi bước này chỉ được giới thiệu ở mục merge ngay sau đó. Caption đã ghi rõ điều này.
- 10.2 và 10.3 tăng số section (thêm bảng và ví dụ), nhưng số từ vẫn giảm.
