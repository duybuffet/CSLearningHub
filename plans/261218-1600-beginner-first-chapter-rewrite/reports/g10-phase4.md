# Báo cáo g10-phase4 (chương 33–36)

Build script cho từng chương (EN + VI) và code mẫu đã chạy nằm trong scratchpad của phiên, không nằm trong repo. Chỉ sửa 8 file: `src/content/phase4/{topological-sort,string-matching-algorithms,bit-manipulation,math-for-algorithms}.json` và 4 file overlay tương ứng trong `src/content/vi/phase4/`. Hash overlay đã refresh. Mọi code đã chạy bằng `node`, và output thật đã được dán vào phần giải thích.

## 33 Topological Sort

- **Ví dụ xuyên suốt:** graph 5 môn học (Calculus → Linear Algebra → Algorithms, Intro CS → Data Structures → Algorithms, Intro CS → Algorithms). Graph này dùng chung cho mermaid, walkthrough Kahn (6 bước), bảng trace, code Kahn, trace DFS (dạng bảng), bảng 6 thứ tự hợp lệ, Kahn theo tầng (3 học kỳ) và quiz q6.
- **Chuyển sang "Đọc thêm":** ứng dụng thật (build system, package manager + SCC, Airflow, bảng tính, compiler, deadlock).
- **Audit:**
  - F19 (hai "graph môn học" khác nhau): đã sửa. Bỏ hẳn DAG A–F, chỉ còn một graph.
  - F21: đã định nghĩa NP-complete kèm link phase12, strongly connected component, min-heap, lexicographic, CI và V8.
  - Thống nhất GRAY theo bài Graphs (bài cũ viết GREY).
  - Sửa câu "kẹt trong chu trình" thành "nằm trên hoặc phía sau chu trình".
  - Thêm lập luận vì sao mọi DAG có source và sink.
  - Sơ đồ so sánh hai thuật toán đổi thành bảng.
- **Quiz:**
  - q6 viết lại trên graph của bài. Đáp án 6 thứ tự đã liệt kê tay, chỉ số đúng giữ nguyên.
  - q5 đổi GREY → GRAY.
  - Rút gọn giải thích của q1, q2, q3, q4, q7, q9, q10.
- **Claim chưa xác minh:** không có claim mới. Các claim cũ về npm/Cargo/dpkg giữ nguyên.
- **Số từ (phần thân):** 3857 → 3190. readTime ~18 → ~14 phút.
- **Validator:** 0 lỗi, 0 cảnh báo.

## 34 String Matching

- **Ví dụ xuyên suốt:** T = ABCABCABD, P = ABCABD. Ví dụ này dùng chung cho:
  - bảng naive (14 phép so sánh) và code naive mới;
  - bảng lps [0,0,0,1,2,0];
  - walkthrough KMP (6 bước), bảng trace (10 phép so sánh) và một ví dụ chuỗi lùi giả định (T[5] = X);
  - hàm hash học tập (A=1…D=4, cơ số 10): bảng 4 cửa sổ, ví dụ rolling 123123 → 231231, collision với q = 101 (ABCABD và ABDACD đều cho 5);
  - code KMP và code Rabin-Karp.
- **Chuyển sang "Đọc thêm":** Boyer-Moore, Z-algorithm, hàm có sẵn của V8; ứng dụng thật (DNA, grep/ripgrep, IDS, ClamAV, MOSS, rsync/restic).
- **Audit:**
  - F10(a) ví dụ đổi liên tục: đã sửa. Bỏ sequence diagram và flowchart dùng ví dụ khác; bỏ mermaid có hash bịa (42891…) và thay bằng bảng số thật; ABAAB giữ lại, có ghi rõ là "pattern luyện tập" (cho q3).
  - F10(b) "phiên bản gốc": đã viết lại theo đề xuất của audit.
  - F21 (kỳ vọng, mod, số nguyên tố dùng trước khi dạy): đã thêm định nghĩa một dòng, kèm link tới probability-for-cs và math-for-algorithms.
  - Đã định nghĩa amortised (link Big-O), proper prefix, fuzzer, finite automaton (link phase12), SIMD, memchr, k-gram, DoS và sub-linear.
- **Quiz:**
  - q9 đổi `O(m^2)` thành `O(m²)`.
  - Cập nhật giải thích q1, q2, q4, q7, q9 cho khớp ví dụ. Đáp án đúng không đổi.
- **Claim chưa xác minh:** chiến lược `indexOf` của V8 (đã thêm "tính tới 2026; xem mã nguồn V8"), chi tiết BLAST, ClamAV.
- **Số từ:** 3806 → 3221. readTime ~18 → ~14 phút.
- **Validator:** 0 lỗi, 0 cảnh báo.

## 35 Bit Manipulation

- **Ví dụ xuyên suốt:** n = 44 = 101100. Số này dùng chung cho:
  - walkthrough Kernighan (6 bước: 44 → 40 → 32 → 0) và bảng trace;
  - code mới `pop.js`, in trace thật;
  - isPow2, `44 & -44` = 4, `getSetBitPositions(44)` → [2, 3, 5], và quiz q5.
- Phần ôn toán tử dùng a = 1010, b = 1100, có báo rõ, và link về Binary & Bits và Number Encoding thay vì dạy lại.
- **Chuyển sang "Đọc thêm":** đặc thù ngôn ngữ (32 bit của JS, undefined behaviour khi shift, BigInt, two's complement trong C/C++).
- **Audit:**
  - F11a đã sửa: các bit phía trên "giống hệt nhau ở n và n − 1", kèm ví dụ bit 4 bằng 0 ở cả hai.
  - F11b đã sửa: gọi đúng là ARGB, đổi tên hàm thành `packARGB`/`unpackARGB`, thêm ghi chú canvas ImageData lưu theo RGBA.
  - F12 đã sửa: mermaid dùng ký hiệu thật (`|`, `^`, `&&`, `>`, `<<`); bỏ sơ đồ tổng quan có "ltlt".
  - Sửa thêm một bug code: `getSetBitPositions` dùng `while (n > 0)` sai với số âm, nay dùng `>>>= 0` và `!== 0`.
  - Đã định nghĩa popcount, lowest set bit, JIT, undefined behaviour, implementation-defined và TSP.
- **Quiz:**
  - Giải thích q3, q5, q7 dùng số 44.
  - q6 bản VI đổi "phần tử đơn vị" thành "phần tử trung hòa" cho thống nhất.
- **Claim chưa xác minh:** không có claim mới.
- **Số từ:** 4530 → 3670. readTime ~21 → ~16 phút.
- **Validator:** 0 lỗi, 0 cảnh báo.

## 36 Math for Algorithms

- **Ví dụ xuyên suốt:** C(5,2) mod 7.
  - Walkthrough 7 bước: 120 → 1, 12 → 5, phép chia hỏng, gcd(7,5) = 1, nghịch đảo 5⁵ mod 7 = 3 qua lũy thừa nhanh, 1 × 3 = 3, kiểm tra lại bằng 10 mod 7.
  - Ví dụ này cũng có trong bảng trace, bảng lũy thừa nhanh 5⁵, trace sàng (có số 7), và trong code (`gcd(7,5)`, `modPow(5,5,7)`, `comb(5,2)` mod 7 = 3).
- Euclid dùng cặp lớn hơn 48, 36 (có báo rõ). Sơ đồ a¹³ cũng có báo rõ là đổi ví dụ.
- **Chuyển sang "Đọc thêm":** RSA và Miller–Rabin, hashing, Euler totient, LCG và `Math.random`.
- **Audit:**
  - F18 đã sửa. Bản VI định nghĩa gcd là "số d lớn nhất mà cả a và b đều chia hết cho nó" và có quy ước ký hiệu "d | a"; câu "mọi số đều chia hết 0" đổi thành "0 chia hết cho mọi số".
  - F21: thêm mục "Năm thuật ngữ" (mod, ước, số nguyên tố, gcd/coprime, n!, C(n,k)), kèm link tới logic-and-proofs và combinatorics-counting; đã định nghĩa Fibonacci, ⌊x⌋, Bézout, φ.
  - Analogy không còn dùng ký hiệu ≡ trước khi định nghĩa.
  - Thêm cảnh báo bảng giai thừa cần n < p.
- **Quiz:**
  - q9 có một phương án bị sai một phần: 10⁹+7 thực sự là số nguyên tố nhỏ nhất lớn hơn 10⁹. Đã thay bằng phương án "số nguyên tố lớn nhất vừa 32 bit" (sai, vì số đó là 2³¹−1). Đáp án đúng giữ ở index 3.
- **Claim:**
  - Đã xác minh bằng code: sàng tới 10⁷ đánh dấu 22.850.051 lần (bài ghi "khoảng 23 triệu").
  - Thuật toán của `Math.random` trong V8 đã ghi "tính tới 2026".
- **Số từ:** 3526 → 3523. readTime ~17 → ~15 phút.
- **Validator:** 0 lỗi, 0 cảnh báo.

## Kết quả validator chung

- `validate-content`: 0 lỗi, 0 cảnh báo cho cả 4 chương.
- `validate-translations vi`: 0 lỗi, 0 cảnh báo cho cả 4 chương.
- `validate-mermaid-diagrams`: 0 lỗi.
