# Báo cáo g08-phase4 (bài 25–28)

Các file đã sửa (chỉ những file này): `src/content/phase4/{sorting-algorithms,binary-search,dynamic-programming,greedy-algorithms}.json` và overlay tương ứng trong `src/content/vi/phase4/`. Hash overlay đã được refresh.
Build script và code đã chạy thật nằm ở scratchpad của phiên (`.../scratchpad/g08/build-2X-*.mjs`, `code/*.js`). Mọi output ghi trong bài đều lấy từ `node`.

Các ràng buộc chung đã làm cho cả 4 bài:
- Toán của phase11 có định nghĩa 1–2 câu ngay lần dùng đầu, kèm link: kỳ vọng → [Xác suất cho CS](/phase/phase11/probability-for-cs); xấp xỉ Stirling và n! → [Tổ hợp và phép đếm](/phase/phase11/combinatorics-counting); quy nạp, phản chứng, invariant và lập luận hoán đổi → [Logic và chứng minh](/phase/phase11/logic-and-proofs). Không dùng "QED".
- DP đứng trước D&C và Greedy, nên bài DP tự định nghĩa inline "chia để trị" và "tham lam", kèm link sang hai bài đó.

## 25. Sorting Algorithms
- **Ví dụ xuyên suốt**: mảng `[4, 1, 5, 2]` (3 nghịch thế).
  - Walkthrough 7 bước cho insertion sort.
  - Bảng lượt cho bubble sort và selection sort trên cùng mảng.
  - Merge sort: bảng các bước trộn.
  - Quicksort Lomuto với pivot là phần tử cuối (có báo rõ: code dùng pivot ngẫu nhiên).
  - Cận dưới: 4! = 24 → ít nhất 5 phép so sánh, và merge sort dùng đúng 5.
  - Code chạy đúng mảng này, có bộ đếm.
  - Tính ổn định dùng mảng riêng `[2a, 2b, 1]` (có báo việc đổi mảng).
- **Chuyển sang "Đọc thêm"**: TimSort (kèm sơ đồ), introsort/pdqsort/driftsort/Java dual-pivot.
- **Audit**:
  - F1 (q10) đã sửa: chỉ đệ quy bên nhỏ, vòng `while` xử lý bên lớn, thứ tự gọi không quan trọng. Câu "JS không có TCO" đổi thành "V8 và SpiderMonkey".
  - F2 đã sửa: cây quyết định giờ bắt đầu từ built-in sort, nhánh "cần ổn định" → built-in (TimSort) hoặc merge sort. Sơ đồ được chuyển xuống phần thực hành.
  - F21 đã sửa: định nghĩa kỳ vọng và Stirling, kèm link.
- **Thay đổi khác**: bảng độ phức tạp chuyển từ comment trong code sang bảng markdown. Hai callout (sort mặc định so sánh chuỗi, linked list) gộp vào callout thực hành.
- **Số từ EN**: 4858 → 4854 (~21 phút). Validator: 0 lỗi, 0 cảnh báo.

## 26. Binary Search
- **Ví dụ xuyên suốt**: `[1, 3, 5, 7, 9, 11, 13]`.
  - Walkthrough tìm 9 (3 bước).
  - Bảng tìm 9 (có) và tìm 6 (không có).
  - Code in đúng hai lần tìm đó.
  - Các lần đổi ví dụ đều có báo: `[1, 2, 2, 2, 3, 4]` cho lower/upper bound; bài Koko cho binary search trên đáp án, kèm bảng lần theo 4 bước.
- **Thay đổi**:
  - Invariant được định nghĩa bằng lời, và nối với quy nạp.
  - Hai kiểu cửa sổ trình bày bằng bảng so sánh (bỏ mermaid trùng ý).
  - Sơ đồ chia đôi 1.000.000 thay bằng bảng số bước.
  - Có định nghĩa B-tree và link phase7.
- **Chuyển sang "Đọc thêm"**: binary search trên số thực (sqrt), ứng dụng hệ thống (B-tree, git bisect, allocator, routing), lịch sử.
- **Audit**: không có finding riêng; F21 (invariant) đã xử lý.
- **Đã sửa một khẳng định kỹ thuật**: bản cũ nói `(lo + hi) >>> 1` "an toàn với mọi index mảng JS". Điều này sai khi lo + hi ≥ 2³², vì ToUint32 bị quay vòng. Đã đổi thành "đúng chừng nào lo + hi < 2³²".
- **Đã bỏ**: trivia `sortedcontainers` và TLE/AC.
- **Số từ EN**: 4216 → 3868 (~17 phút). Validator: 0 lỗi.

## 27. Dynamic Programming
- **Ví dụ**:
  - Walkthrough 6 bước cho fib(5) có memoization, kèm bảng số lời gọi đã chạy thật: 15/9, 177/19, 2.692.537/59, 331.160.281/79.
  - Đổi tiền với xu `[1, 3, 4]`, số tiền 6: bảng thử từng "đồng cuối", từ đó định nghĩa cấu trúc con tối ưu bằng lập luận thay thế (phản chứng, có link).
  - Knapsack (2,3)(3,4)(4,5)(5,6), W = 5: bảng 5×6, code in đúng các hàng đó.
- **Chuyển sang "Đọc thêm"**: phương trình Bellman/RL (trước là callout).
- **Audit**:
  - F3 đã sửa: định nghĩa D&C và greedy inline, kèm link. Backtracking được giải thích trong caption.
  - F4 đã sửa: quy ước "hàng i = i món đầu → `weights[i−1]`; bản 1D dùng `weights[i]`" có trong bài, trong comment code và trong callout.
  - F8 đã sửa: Bellman-Ford và Floyd-Warshall là DP, Dijkstra là tham lam.
  - F21 đã sửa: giả đa thức / độ dài bit được định nghĩa trong q7. Bitmask, Hamiltonian/TSP và post-order đều có định nghĩa kèm link.
- **Thống nhất thuật ngữ**: dùng "memoization" như bài Recursion (bài cũ viết "memoisation").
- **Số từ EN**: 4790 → 4535 (~20 phút). Validator: 0 lỗi.

## 28. Greedy Algorithms
- **Ví dụ**:
  - Walkthrough 6 bước cho chọn hoạt động A–H (ô đã lấy là `hot`, ô bị bỏ là `down`).
  - Bảng lượt duyệt đầy đủ, rồi chứng minh bằng lập luận hoán đổi trên chính ví dụ này.
  - Thêm phản ví dụ nhỏ cho quy tắc "ngắn nhất trước" ((1,5),(4,7),(6,10)), trước đây chỉ có lời mô tả.
  - Bảng 0/1 so với phân số (160 / 220 / 240).
- **Chuyển sang "Đọc thêm"**: ứng dụng thực tế (DEFLATE, OSPF, MST, lập lịch, Belady/LRU), matroid (trước là callout).
- **Audit**:
  - F8 đã sửa: định nghĩa "chốt" và "nới" (relax), có câu nói rõ đây là phần giới thiệu và bài 031 dùng đồ thị riêng.
  - F21 đã sửa: quy nạp và phản chứng có link, bỏ "QED". "Độ dài kỳ vọng" trong takeaway thay bằng "tổng số bit (tần suất × độ dài mã)". NP-hard được định nghĩa một dòng, link phase12.
- **Sửa code**: comment output của Huffman trước sai thứ tự key, đã sửa theo output thật. Output của fractional knapsack in gọn lại.
- **Số từ EN**: 4908 → 4059 (~18 phút). Validator: 0 lỗi.

## Khẳng định chưa xác minh bằng nguồn ngoài
Các khẳng định sau giữ nguyên theo bài gốc, chỉ đối chiếu bằng kiến thức có sẵn:
- Sorting: CPython 3.11 dùng Powersort; Go 1.19 dùng pdqsort; Rust 1.81 dùng driftsort/ipnsort; V8 7.0 dùng TimSort; McIlroy 1999.
- Binary search: các mốc lịch sử (Bentley 10%, Bloch 2006).
- Greedy: Kozen–Zaks, Pearson O(n³); chi tiết Zstd/Brotli.

Bài introsort có thêm câu "các chi tiết phiên bản thay đổi theo thời gian; hãy kiểm tra tài liệu".

## Kết quả validator (sau bài cuối)
- `validate-content` cho 4 bài: 0 lỗi, 0 cảnh báo.
- `validate-translations vi` cho 4 bài: 0 lỗi, 0 cảnh báo.
- `validate-mermaid-diagrams`: toàn repo 0 lỗi.
