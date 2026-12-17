# Báo cáo g02-phase1 (1.5 Mã hóa số, 1.6 Character Encoding, 1.7 Program Execution)

Đã viết lại cả 3 bài, mỗi bài gồm EN và overlay VI, theo mẫu bài 1.3. Mỗi bài được dựng bằng một build script đặt trong scratchpad (không nằm trong repo). Toàn bộ code đã chạy bằng `node` (v23.11.1), và output thật được ghi vào comment hoặc phần giải thích.
Kết quả validator của cả 3 bài: `validate-content` 0 lỗi, 0 cảnh báo; `validate-translations vi` 0 lỗi, 0 cảnh báo; `validate-mermaid-diagrams` 0 diagram lỗi. Đã chạy refresh-overlay-hash cho cả 3.

Số từ được đếm cho EN, gồm thân bài và quiz, chỉ tính token có chữ hoặc số (không tính `|`, `---`).

## 1.5 Mã hóa số (number-encoding)
- **Ví dụ xuyên suốt:** tính 3 − 5 trên ALU 8 bit chỉ có bộ cộng (walkthrough 5 bước). Các bước: đảo bit của 5, cộng 1 được −5 = `11111011`, cộng với 3 được `11111110`, rồi đọc kết quả thành −2 hoặc 254. Sau đó là bảng tổng hợp và code chạy đúng ví dụ này. Phần số thực có ví dụ riêng là lưu 0.1 (bảng từng bước), rồi tới 0.1 + 0.2.
- **Chuyển sang "Đọc thêm":** số subnormal (trước là callout), căn lề bộ nhớ/padding, `long double`, định dạng số cho ML (fp16/bf16/FP8/FP4).
- **Lỗi audit đã sửa:**
  - F24: tách tên "fraction" (52 bit được lưu) và "significand" (53 bit), có ghi chú về chữ "mantissa". Đã sửa thân bài, q6, q10, takeaway và nhãn sơ đồ.
  - F25: đáp án q8 đổi thành dung sai tương đối cộng dung sai tuyệt đối gần 0. Takeaway và code `nearEqual` sửa theo.
  - F26: thay stateDiagram bằng dãy 125 → 126 → 127 → −128 → −127, có kèm bit.
  - Ghi chú nhỏ về `<< 24 >> 24`: thay bằng hàm `asSigned8` dễ đọc.
  - Thêm: MSB được định nghĩa ngay ở intro; "undefined behaviour" được định nghĩa trong bảng ngôn ngữ; sơ đồ tổng quan chuyển xuống cuối làm phần tóm tắt, vì nó dùng thuật ngữ trước khi chúng được định nghĩa; bỏ section hex riêng (hex đã dạy ở 1.1) và gộp vào phần bù hai.
- **Chưa xác minh được:** không có.
- **Số từ:** 4300 → 4322 (+0,5%). readTime ~18 → ~15 phút (tính theo cách của brief, chỉ đếm phần prose).

## 1.6 Character Encoding
- **Ví dụ xuyên suốt:** chuỗi `'Aé😀'` (walkthrough 6 bước). Các bước: tra code point, ra 1, 2 rồi 4 byte UTF-8 (tổng 7 byte `41 C3 A9 F0 9F 98 80`), giải mã đúng, rồi giải mã sai theo Latin-1 ra `AÃ©ð…`. Bảng tổng hợp cũng giải thích luôn vì sao `.length` = 4. Code 1 chạy đúng ví dụ này; code 2 dùng `measure()` để in 4 loại độ dài cho cùng chuỗi đó và cho cờ / emoji ZWJ.
- **Chuyển sang "Đọc thêm":** quy tắc hợp lệ của UTF-8 (overlong, IIS, surrogate, giới hạn U+10FFFF); các code page cũ khác (ISO 8859-5, Shift-JIS, GB*, Big5, quy tắc mặc định của RFC 2616); cách runtime lưu chuỗi (Python, Java, Swift, V8).
- **Lỗi audit đã sửa:**
  - Lỗi U+4E2D: đổi thành **20,013** (VI: 20.013). Đã kiểm lại cả dãy bit và byte E4 B8 AD.
  - F28: `.length` được giải thích ngay ở bảng tổng hợp, có trỏ tới mục UTF-16. Câu "no surrogates" đã chuyển xuống sau mục UTF-16.
  - F29: code point được định nghĩa ngay từ section 2, trước khi dùng.
  - Sửa sơ đồ sequence: alias không còn dấu nháy, message không còn `>>`.
  - Thêm định nghĩa cho combining mark, ZWJ, regional indicator, variation selector, lead/continuation byte, CJK, strict mode. O(1) được định nghĩa một dòng kèm link Big-O.
- **Claim đã làm mềm:**
  - "Unicode 18.0 (9/2026), ~173.000 ký tự" (chưa xác minh) đổi thành "khoảng 160.000 tính tới Unicode 17.0 (2025), xem unicode.org". Sơ đồ đã bỏ con số 173k.
  - "Python 3.15 phát hành 10/2026" đổi thành "PEP 686, dự kiến từ Python 3.15".
  - Vụ IIS ghi lại là năm 2000 (bản cũ ghi 2001), kèm sâu Nimda.
- **Số từ:** 4560 → 4599 theo cách đếm cũ, 4904 → 4599 theo cách đếm mới, tức ngắn hơn. readTime ~22 → ~17 phút.

## 1.7 Program Execution
- **Ví dụ xuyên suốt:** `function add(a, b) { return a + b; }` đi qua V8 (walkthrough 6 bước): 14 token, AST, 3 lệnh bytecode thật (`Ldar a1`, `Add a0, [0]`, `Return`), Ignition chạy và ghi feedback Smi, Maglev biên dịch vì "hot and stable", rồi `add('x','y')` gây deopt "not a Smi" tại bytecode offset 2. Tất cả lấy từ output thật của `--print-bytecode` và `--trace-opt --trace-deopt` (Node 23), có ghi chú rằng tầng cụ thể có thể khác giữa các phiên bản. Phần token/AST dùng luôn ví dụ này thay cho `let x = 42 + y`.
- **Chuyển sang "Đọc thêm":**
  - Bên trong V8: lazy parsing, feedback vector, Sparkplug/Maglev/TurboFan/Turboshaft, escape analysis, Smi/HeapNumber, Context của closure.
  - Các runtime trộn mô hình: Dart, GraalVM/Leyden, NativeAOT, ART, YJIT, JIT của CPython.
  - WebAssembly (trước là callout).
- **Lỗi audit đã sửa:**
  - F30: inline cache được định nghĩa trong mục JIT (kèm monomorphic, polymorphic, megamorphic). q7 giờ trả lời được từ thân bài.
  - F31: bytecode giờ là của một hàm thật có tham số, thay cho script có `y` không được khai báo. Accumulator được định nghĩa, phân biệt máy stack với máy register, và có câu cảnh báo rõ "register của VM ≠ register CPU" kèm link 1.3.
  - F32: SSA và IR được viết đầy đủ. 5 phép tối ưu đều có giải nghĩa một dòng. Shadowing được giải nghĩa; scope và hoisting có link sang 2.x.
  - F33: closure, GC pressure, GC, heap, stack frame đều có định nghĩa một dòng kèm link 2.1, 2.4, 2.6. Chi tiết V8 (Context, escape analysis, Smi) chuyển xuống "Đọc thêm".
  - F34: lời hứa ở intro về segfault và exception đã được giải thích (guard page, null, SIGSEGV và RangeError).
  - Link text sửa thành "Memory: Stack & Heap" / "Bộ nhớ: Stack & Heap".
  - Thời gian minor GC thống nhất với bài GC: "khoảng 1 ms hoặc ít hơn" (thân bài và q10).
  - q5 thêm ngoại lệ về biến bị closure bắt.
  - Comment output sai `// fast, GC-pressure-free` thay bằng output thật `1499998500000`. Số frame tối đa ghi "khoảng 10.000 (Node 23 khoảng 9.000)", có đo thật.
  - Bỏ analogy riêng; ý chính của nó được gộp thành một câu trong mục "Năm từ cần biết trước". Sơ đồ 4 mô hình được giữ lại và chuyển xuống sau bảng so sánh.
- **Chưa xác minh được:** các con số hiệu năng (JIT gần C trong khoảng 1–3×, Wasm chậm 1,1–2× so với native, Maglev biên dịch nhanh hơn TurboFan ~10×) giữ nguyên như bản cũ và chưa đo lại. Phần JDK cho Leyden đổi thành "các JDK gần đây" vì chưa xác minh được số phiên bản.
- **Số từ:** 3739 → 4731 (**+26%**). Brief yêu cầu không làm bài dài ra; ở bài này tôi chưa đạt yêu cầu đó. Phần tăng đến từ walkthrough mới (khoảng 350 từ), bảng tổng hợp, output thật của V8, và các định nghĩa mà F30–F34 bắt buộc phải thêm (inline cache, SSA, accumulator, stack/register machine, closure, GC pressure, segfault…). Đã cắt các đoạn lặp và bỏ analogy riêng. Muốn ngắn thêm thì cách hợp lý nhất là bỏ code_example "Writing code V8 can optimize" (khoảng 150 từ) hoặc gộp phần WebAssembly; tôi chưa làm vì như vậy sẽ mất kiến thức. readTime ~13 → ~17 phút.

## Ghi chú
- Chỉ sửa 6 file: EN và VI của 3 bài. Các file VI week1 đang ở trạng thái modified là việc của nhóm khác, tôi không đụng vào.
- Build script (để chạy lại hoặc sửa tiếp) nằm ở `/private/tmp/claude-501/-Users-duytang-Workspace-duy-cs-learning-hub/cd80afec-e1b1-4338-8a3e-17004f9f73a9/scratchpad/g02/` (`ne-build.mjs`, `ce-build.mjs`, `pe-build.mjs`, `lib.mjs` và các file `.js` ví dụ).
