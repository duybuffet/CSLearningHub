# g03-phase2: báo cáo viết lại 3 bài (8 memory-stack-heap, 9 recursion, 10 big-o-complexity)

Script dựng bài (EN + VI) nằm trong scratchpad của phiên, không nằm trong repo. Chỉ sửa 6 file: `src/content/phase2/{memory-stack-heap,recursion,big-o-complexity}.json` và bản `vi/` tương ứng. Đã refresh sourceHash cho cả ba. Toàn bộ code đã chạy bằng Node v23.11.1, output dán vào là output thật.

## 8. Bộ nhớ: Stack & Heap

- **Ví dụ chạy xuyên bài**: `main()` có `lives = 3`, tạo `p = { name: 'Bob', score: 200 }`, gán `q = p`, rồi gọi `addBonus(q, 50)`; chương trình in ra `250 3 250`. Phần intro đặt câu đố "vì sao p.score đổi". Có walkthrough 8 bước (frame main/addBonus, object trên heap ở 0x4A20, bước cuối GC thu hồi), bảng 8 dòng khớp với walkthrough, và code_example 1 chạy đúng chương trình đó cùng các biến thể (primitive, `===`, tryToReplace, string).
- **Chuyển sang "Đọc thêm"**: V8 thực sự cất gì ở đâu (register, Smi/HeapNumber đã được giải nghĩa, string/BigInt, Context của closure); cách cấp phát heap hoạt động (malloc/jemalloc, bump pointer, frame pointer); stack/heap ở các ngôn ngữ khác (C/C++, Rust, CPython, Go escape analysis, struct của C#/Swift).
- **Audit đã sửa**:
  - F35: intro nói rõ đây là "mô hình đơn giản". q1 hỏi về chính cái biến (binding) và phần giải thích có nói engine thật làm khác. Takeaway và mục hiểu lầm nói "primitive là chuyện cách copy, không phải vị trí".
  - F36: sơ đồ call stack giờ dùng chính ví dụ của bài. Địa chỉ return của addBonus trỏ về main, các reference ghi rõ địa chỉ.
  - F37: "instruction pointer" được giải thích là chính Program Counter; Smi/HeapNumber đã có định nghĩa.
  - Ghi chú phụ: strict/sloppy mode giờ được định nghĩa trước khi dùng ở q10. `document.addEventListener` (chỉ chạy trên trình duyệt) được thay bằng `EventEmitter` của Node.
  - Thuật ngữ được định nghĩa ngay lần đầu dùng: thread (có link sang phase5), LIFO, pointer, alias, closure (có link sang 2.4), recursion (có link sang 2.2). Bỏ "O(1) stack" vì người đọc chưa học Big-O.
- **Chưa xác minh**: kích thước stack (8 MB cho main thread trên Linux/macOS, 1 MB trên Windows, V8 dưới 1 MB một chút) lấy theo kiến thức sẵn có, chưa đo lại. Riêng giới hạn của V8 khớp với phép đo độ sâu ở bài 9.
- **Số từ EN**: 3441 → 3465 (gần như giữ nguyên, dù có thêm walkthrough và bảng). readTime ~15 phút.
- **Validator**: content 0/0, translations 0/0, mermaid 0 lỗi.

## 9. Đệ quy

- **Ví dụ chạy xuyên bài**: `factorial(4)`. Có walkthrough 8 bước theo các frame (đi xuống 4 tầng, base case, unwind `2*1`, `3*2`, `4*6`, rồi về main), bảng 8 dòng, và code_example 1 in trace có thụt lề của đúng lời gọi đó (output thật).
- **Hộp giới thiệu nhanh Big-O** (callout info, đặt trước phần "Độ sâu"): bảng O(1)/O(log n)/O(n)/O(n²)/O(2ⁿ) bằng lời thường, giải nghĩa log₂ n, và link sang bài 2.3. Đã **bỏ hẳn Θ** khỏi bài. Fibonacci giờ được nói là "O(2ⁿ), số lời gọi thật tăng khoảng 1,618 lần mỗi bước", kèm link sang bài Big-O để học cách phát biểu chính xác.
- **Chuyển sang "Đọc thêm"**: tail call / TCO (V8 không cài đặt, chỉ Safari có; Scheme/Scala/Kotlin/Clang), kèm sơ đồ.
- **Audit đã sửa**:
  - F38 (mức Cao): có hộp giới thiệu nhanh, bỏ Θ. q4 đổi lựa chọn O(n log n) thành O(1) để mọi lựa chọn đều đã được dạy; q5 vẫn trả lời được nhờ hộp giới thiệu.
  - F39: định nghĩa binary tree, node, traversal, BST, chiều cao cây. Quicksort, merge sort, DFS, backtracking giữ ý một dòng kèm link.
  - q6 bỏ "breadth-first" vì người đọc chưa học. Link text "Stack, Heap & Pointers" sai tên bài đã được thay bằng tên đúng.
- **Đã xác minh bằng cách chạy**:
  - Độ sâu đo được trên Node 23: 9156 frame với hàm không tham số, 4577 frame với hàm 6 tham số.
  - Số lời gọi `fib(30)` = 2.692.537 và `fib(5)` = 15, khớp công thức 2·fib(n+1)−1.
  - 2·fib(51)−1 ≈ 4,07×10¹⁰ và 2·fib(101)−1 ≈ 1,15×10²¹.
  - Từ `fib(79)` trở đi giá trị vượt `MAX_SAFE_INTEGER`; `fibMemo(20000)` làm tràn stack.
- **Chưa xác minh**: các mốc lịch sử của TCO trong V8 (2016, có flag) giữ nguyên theo bản cũ.
- **Số từ EN**: 3380 → 3207. readTime ~14 phút.
- **Validator**: content 0/0, translations 0/0, mermaid 0 lỗi.

## 10. Big-O Complexity

- **Ví dụ chạy xuyên bài**: kiểm tra phần tử trùng trên `[3, 1, 4, 5]` bằng hai vòng lặp lồng. Walkthrough 7 bước đi qua 6 cặp được so sánh, các ô xếp hình vuông để không cạnh nào cắt qua node. Sau đó là bảng tăng trưởng n = 4/8/16/1.000/1.000.000, so cách hai vòng lặp với cách dùng Set. Code_example 1 tự đếm bước, output thật là 6/28/120/499500 so với 4/8/16/1000. Định nghĩa hình thức (c, n₀) được kiểm tra ngay trên chính f(n) = n(n−1)/2 của ví dụ.
- **Chuyển sang "Đọc thêm"**:
  - Master Theorem: giải thích T(n) và hệ thức truy hồi trước khi đưa công thức.
  - Sắp xếp và đổi kích thước trong runtime thật: killer input của McIlroy, introsort, ngưỡng n nhỏ của TimSort, hệ số tăng 1,5/1,125, nối string kiểu rope, splay tree, union-find α(n), lỗi tràn midpoint năm 2006, Held–Karp.
- **Audit đã sửa**:
  - F40: mọi chỗ nói cận dưới giờ là Ω(n log n), gồm callout, takeaway và q6 (đáp án đúng cùng phần giải thích nêu rõ "cận dưới nên viết bằng Ω, không phải O"). Đã grep lại, không còn sót "O(n log n) là cận dưới".
  - F41: có ghi chú "binary heap là cấu trúc dữ liệu, trùng tên nhưng không liên quan tới vùng nhớ heap" (link sang 2.1 và 3.4). "Stack" ở đây cũng được nói rõ là cấu trúc dữ liệu (link sang 3.2).
  - F42: thêm quy tắc 4 "vẽ cây đệ quy: số tầng × việc mỗi tầng" vào thân bài, dùng merge sort làm ví dụ. Master Theorem chuyển xuống "Đọc thêm".
  - Intro bỏ Θ vốn được dùng trước khi định nghĩa. Θ(φⁿ) của Fibonacci được nhắc lại ở mục Ω/Θ, khớp với bài 2.2.
  - Thuật ngữ được định nghĩa lần đầu: quicksort/pivot, insertion sort, travelling salesman, "đa thức", two-sum, `>>>`. Bỏ ví dụ NP-complete. Phần fib trong code được thay bằng link sang bài 2.2 để tránh lặp.
- **Đã xác minh**: 2^1.000.000 có 301.030 chữ số (chạy BigInt); các số trong bảng tra nhanh đã tính lại.
- **Chưa xác minh**: hệ số tăng 1,5× của V8/Java và 1,125× của CPython, ngưỡng 10–50 phần tử của TimSort: giữ theo bản cũ, đều đã nằm trong mục "Đọc thêm".
- **Số từ EN**: 4262 → 4151. readTime ~18 phút.
- **Validator**: content 0/0, translations 0/0, mermaid 0 lỗi.

## Ghi chú chung

- Tiếng Việt: dùng một tên cho mỗi khái niệm (giữ "reference", "frame", "base case", "unwind", "amortised"); số trong văn xuôi dùng dấu chấm ngăn nghìn và dấu phẩy thập phân; code và mermaid giữ định dạng gốc.
- Ba bài liên kết với nhau: bài 2.1 kết bằng stack overflow và link sang 2.2; bài 2.2 có hộp giới thiệu nhanh Big-O và link sang 2.3; bài 2.3 link ngược về cây đệ quy, memo Fibonacci và độ sâu stack ở bài 2.2.
