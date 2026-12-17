# Báo cáo g04-phase2 — viết lại bài 11, 12, 13 (EN + VI)

Đã sửa đúng 6 file: `src/content/{,vi/}phase2/{functions-scope-closures,object-oriented-programming,garbage-collection}.json`. Build script nằm ngoài repo (scratchpad/g04/), không đụng file nào khác.
Đếm từ = văn xuôi EN của các section (title/content/explanation/caption/items/steps), không tính khối code có rào ```.

## 11 — Hàm, Scope & Closure (`phase2/functions-scope-closures.json`)

- **Ví dụ xuyên suốt**: `makeCounter()` với hai bộ đếm `a`, `b` (in ra 1, 2, 1). Có 5 thuật ngữ trước ví dụ (hàm là giá trị, parameter/argument, scope, lexical scope, environment). Walkthrough 8 bước: Env A, Env B, liên kết `[[Environment]]`, Env A sống tiếp sau khi hàm return, tra `count` ở scope ngoài. Sau đó có bảng tóm tắt lần chạy, rồi mới định nghĩa closure. Code example đầu tiên chạy đúng chương trình đó (output thật `1 2 1 / undefined / hello`).
- **Dời sang "Đọc thêm"**: "Đọc thêm: hàm và closure ở các ngôn ngữ khác" (C, Java effectively final, C++ `[x]/[&x]`, Rust `move`, Python `nonlocal` và bẫy default mutable, Lua upvalue, Go 1.22).
- **Sắp xếp lại**: bảng 3 dạng hàm (cột hoist/`this`/`new`) dời xuống **sau** mục hoisting và mục `this`. Khối HOF (`filter/map/reduce`) tách khỏi code `this` và chuyển vào mục HOF. Mọi code example đều có output thật trong phần giải thích.
- **Audit**: F43 đã sửa (bảng nằm sau phần dạy hoist/`this`). F44 đã sửa: định nghĩa receiver; giải thích `setTimeout(…,0)` xếp hàng và event loop, kèm link phase15; định nghĩa strict/sloppy mode, callback, IIFE, LRU, WeakMap.
- **Quiz**: giữ nguyên id q1–q10. q5 đổi sang API của ví dụ (`a(); a(); b();`). q4 nhắc rằng callback chạy sau vòng lặp.
- **Claim chưa xác minh**: không có. Đã kiểm lại Go 1.22 (2/2024) và Iterator helpers thuộc ES2025.
- **Số từ**: 4387 → 4412 (+0,6%, do intro có thêm khối code). readTime ~21 → ~20 phút.
- **Validator**: content, mermaid và translations đều 0 lỗi, 0 cảnh báo. Inline code giữa EN và VI khớp 100%.

## 12 — OOP (`phase2/object-oriented-programming.json`)

- **Ví dụ xuyên suốt**: class `Account` có `#balance`, `deposit` từ chối số âm, getter `balance`, hai đối tượng `ada` và `bob`. Walkthrough 8 bước: class tạo ra `Account` + `Account.prototype`; `new` tạo object rỗng và gắn liên kết prototype; field được tạo, rồi constructor chạy; tra `deposit` trên prototype với `this = ada`; `deposit(-5)` bị từ chối (encapsulation); `bob` dùng chung method; `#balance` không nhìn thấy từ bên ngoài. Có bảng tóm tắt. Code encapsulation là bản mở rộng của chính `Account` (thêm withdraw, static count, brand check), đã chạy và lấy output thật. Ví dụ kế thừa đổi sang `SavingsAccount extends Account`, đã chạy, kết quả 210.
- **TypeScript**: giới thiệu bằng 3 câu ở mục Encapsulation, trước lần dùng đầu tiên (`private` của TS), kèm link Type Systems (phase13).
- **Báo chuyển ví dụ**: sang `CountingSet` (fragile base class), sang shapes viết bằng TypeScript, sang `Dog extends Animal` (prototype). Mỗi lần chuyển đều có một câu báo trước.
- **Dời sang "Đọc thêm"**: "Đọc thêm: runtime làm lời gọi method nhanh bằng cách nào" (vtable, C3 MRO của Python, message sending, hidden class, inline cache, mono/megamorphic).
- **Audit**: F45 đã sửa (thêm phần giới thiệu TS; `node c3.ts` đổi thành "lưu thành `shapes.ts`, chạy `node shapes.ts`"; nói rõ có thể hiện ExperimentalWarning). F46 đã sửa (analogy đổi thành tấm phim trong suốt chồng lên bản vẽ gốc). Ghi chú phụ cũng đã sửa: Map của V8 "không liên quan tới `new Map()`"; định nghĩa thread kèm link phase5; bỏ note "inline cache" khỏi sequence diagram vì lúc đó khái niệm chưa được định nghĩa.
- **Bổ sung theo ghi chú ở batch-07**: thêm tóm tắt SOLID, mỗi chữ một dòng (S/O/L/I/D). Lý do: phase9 dùng DIP mà trước đó chưa bài nào định nghĩa.
- **Quiz**: q3 đổi `count` thành `added` cho khớp code.
- **Claim chưa xác minh hoàn toàn**: Node 22.18+ bật type stripping mặc định. Đã viết mềm lại: "tính tới 2026 … hãy xem docs của phiên bản bạn dùng". Đã chạy thử thật `node shapes.ts` trên Node 23.11.
- **Số từ**: 4358 → 4467 (+2,5%). Phần tăng đến từ các nội dung brief/audit yêu cầu: giới thiệu TS, tóm tắt SOLID, định nghĩa prototype và thread. readTime ~21 → ~19 phút.
- **Validator**: 0 lỗi, 0 cảnh báo ở cả 3 validator. Inline code khớp.

## 13 — Garbage Collection (`phase2/garbage-collection.json`)

- **Ví dụ xuyên suốt**: đồ thị root → app → {cache, parent ⇄ child}. Walkthrough 8 bước: reference count ban đầu, RC giải phóng `cache` ngay lập tức, vòng parent/child bị leak dưới RC, tracing đánh dấu từ root rồi sweep vòng đó. Có bảng tóm tắt. Code example đầu tiên (toy heap) chạy đúng kịch bản này, output thật.
- **Dời sang "Đọc thêm"**: "Đọc thêm: collector của JVM, Go và CPython" (G1, ZGC, Shenandoah theo JDK, Serial ergonomics, Go GOGC/GOMEMLIMIT/Green Tea, PEP 703 và biased RC; định nghĩa GIL). Phần Rust và V8 giữ ở thân bài.
- **Audit**: F47 đã sửa. Bản VI thống nhất dùng "pause", "pointer", "live", "parallel"; takeaways không còn "khoảng dừng" hay "con trỏ" đứng riêng. F48 đã sửa: JVM/Go/CPython được gắn nhãn "Đọc thêm", định nghĩa GIL, goroutine, escape analysis, mutator; quiz q5 bỏ phương án "safepoint" vì thuật ngữ này chưa được định nghĩa. F49 đã sửa: nói một lần duy nhất rằng "V8 gọi là mark-compact nhưng sweep phần lớn page, chỉ compact page phân mảnh nặng", và caption cùng takeaway đều khớp với câu này.
- **Claim chưa xác minh**: Go 1.26 (2/2026) đặt Green Tea làm mặc định, giảm 10–40%. Đã viết mềm lại: "theo release notes Go 1.26 … hãy xem release notes mới nhất". Các mốc JDK 21/23/24/25 và Python 3.14 giữ nguyên, theo hiểu biết hiện có. Khai báo `using` trong V8 đã viết mềm thành "tính tới 2026 … hãy kiểm tra runtime".
- **Số từ**: 5174 → 4837 (−6,5%). readTime ~25 → ~21 phút.
- **Validator**: 0 lỗi, 0 cảnh báo. Inline code khớp. Cả 4 code example đã chạy lại (`--expose-gc` cho 2 code cuối) và output khớp với phần giải thích.

## Ghi chú

- Scratchpad bị dùng chung với các group khác (`wc.mjs` của tôi bị ghi đè giữa chừng). Tôi đã chuyển file làm việc sang `scratchpad/g04/`, nội dung bài không bị ảnh hưởng.
- Không chạy lệnh git nào làm thay đổi trạng thái repo.
