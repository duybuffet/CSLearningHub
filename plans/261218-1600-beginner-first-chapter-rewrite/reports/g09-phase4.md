# Báo cáo g09-phase4: viết lại 4.5–4.8 theo mẫu bài 1.3

Phạm vi: chỉ sửa 8 file EN + VI của 4 bài dưới đây. Mỗi bài được dựng bằng một build script node trong scratchpad của session (`scratchpad/g09/<bài>/build-*.mjs`). Script chạy code ví dụ thật và nhúng output thật vào phần giải thích. Sau đó chạy `refresh-overlay-hash`.

Validator, chạy lại ở cuối cho cả 4 bài:
- `validate-content`: 0 lỗi, 0 cảnh báo.
- `validate-translations vi`: 0 lỗi, 0 cảnh báo.
- `validate-mermaid-diagrams`: 0 failed.

Toán của phase 11 được định nghĩa một dòng ngay lần đầu dùng và kèm link:
- n! → combinatorics-counting
- "kỳ vọng" → probability-for-cs
- "phản chứng" → logic-and-proofs

---

## 29 · Divide and Conquer (`phase4/divide-and-conquer.json`)

- **Ví dụ chạy tay**: merge sort trên [5, 2, 8, 1].
  - Walkthrough 6 bước, rồi bảng theo tầng (số bài toán con, công việc trộn), rồi T(4) = 2·T(2) + 4, rồi hệ thức tổng quát.
  - Cùng mảng này dùng lại cho đếm nghịch thế (4 nghịch thế, bảng sự kiện khớp output) và quickselect (k = 2 → 5, pivot cố định 2 rồi 8 để trace được).
  - Karatsuba chạy tay 12 × 34 = 408 (z2 = 3, z1 = 10, z0 = 8).
- **Master theorem**: phát biểu theo cách "so a với b^d", giống bài Big-O (bài sở hữu khái niệm này). Có thêm lý do vì sao đúng: công việc ở tầng i = n^d·(a/b^d)^i. Có một câu nói rõ cách "log_b a với d" là cùng một phép thử.
- **Chuyển sang "Đọc thêm"**:
  - thừa số log mở rộng, Akra–Bazzi, median-of-medians;
  - song song/span, cache, Strassen thực tế (3,8×/5,9×, BLAS, 2,371 "tính tới 2024"), GMP.
- **Audit đã sửa**:
  - F12: bỏ nhãn mermaid kiểu "O of n to the d"; dùng ký hiệu thật.
  - F13: code Karatsuba viết lại, tách theo chữ số thập phân cho khớp lời; có câu giải thích literal BigInt `12n` không liên quan tới n; nói rõ thư viện thật tách theo word máy.
  - F14: quickselect được định nghĩa trước khi dùng trong master theorem. Ghi rõ T(n/2) là "hình dung đơn giản", kèm bản chặt chẽ (xác suất ½ còn ≤ 3n/4).
  - F21 (kỳ vọng, quy nạp): định nghĩa kỳ vọng + link. Bỏ câu chứng minh quy nạp, không cần.
  - F3: đặt link ngược về DP. Mục "chia để trị và DP" giải thích bài toán con chồng lặp.
  - Cầu nối master theorem 010/029 (cross-batch): đã thêm.
- **Chưa xác minh bằng chạy máy**:
  - "trung bình tối đa khoảng 3,4n phép so sánh": phân tích của Knuth, 2n(1+ln2) ≈ 3,39n, kiểm theo trí nhớ.
  - Số mũ 2,371: ghi "tính tới 2024".
- **Số từ prose EN**: 3.350 → 3.387. Tăng ~1% do thêm bảng; đã cắt lặp ở chỗ khác. readTime ~15 phút.
- **Cấu trúc**: 24 section. Quiz 10 câu, giữ id q1–q10. Đáp án đúng ở vị trí 0132130232.

## 30 · Backtracking (`phase4/backtracking.json`)

- **Ví dụ chạy tay**: mọi tập con của [1, 2, 3] bằng cây start-index.
  - Walkthrough 7 bước, cho thấy một `path` dùng chung được push/pop; bảng 8 lời gọi khớp 8 dòng "record" của output.
  - Rồi thêm ràng buộc "tổng = 4" trên cùng cây: cắt [1, 2, 3] và [2, 3], chỉ ghé 6/8 node, output in đúng hai dòng prune.
  - Sau đó mới tới khuôn tổng quát, hoán vị/combination sum, N-Queens (trace n = 4), sudoku.
- **Số liệu N-Queens đã kiểm bằng bộ đếm trong code**: 8-Queens 2.057 node / 15.720 lần kiểm tra cột / 92 lời giải; 12-Queens 856.189 node / ~10,1 triệu lần kiểm tra / 14.200 lời giải.
- **Chuyển sang "Đọc thêm"**: SAT/DPLL/CDCL, AC-3, DLX, ước lượng kích thước cây.
- **Audit đã sửa**:
  - F5 (mức Cao): mô hình chính giờ là cây start-index. Hình từng bước, bảng, code và q5 khớp nhau. Cây lấy/không lấy được tách ra một mục riêng, có thông báo đổi mô hình và bảng so sánh. Nói rõ `pop` không phải nhánh "exclude".
  - F6: lời giải q7 bỏ con số "50%".
  - F21: định nghĩa n! + link combinatorics.
- Phần thừa của batch-12 F6 (thứ tự record so với sơ đồ) thuộc bài 21.x, không thuộc nhóm này. Cây trong bài này vẽ đúng thứ tự record khi vào node.
- **Chưa xác minh**: 73.712 lời giải cho n = 13 (giá trị OEIS, đã bỏ khỏi bài, không còn nêu); "9⁸¹ ≈ 2 × 10⁷⁷" (tính tay).
- **Số từ prose EN**: 3.724 → 3.368. readTime ~15 phút.
- **Cấu trúc**: 24 section. Quiz q1–q10. Đáp án đúng ở vị trí 0132032213.

## 31 · Shortest Path Algorithms (`phase4/shortest-path-algorithms.json`)

- **Ví dụ chạy tay**: graph S, A, B, T (S→A 4, S→B 2, B→A 1, A→T 3, B→T 5).
  - Walkthrough Dijkstra 6 bước, kèm heap và mục lỗi thời (lazy deletion); bảng khớp 6 dòng output.
  - Bellman-Ford chạy trên **cùng graph**, cạnh cố ý xếp theo thứ tự tệ. Ba vòng cho thấy "sau vòng k là đường ≤ k cạnh"; output thật khớp bảng.
  - Phản ví dụ cạnh âm được báo rõ là "ví dụ mới". Cùng graph đó dùng tiếp cho Bellman-Ford và DAG pass (D = −2 so với Dijkstra D = 2, đều đã chạy).
- **Chuyển sang "Đọc thêm"**: decrease-key/Fibonacci heap, SPFA, Johnson, Contraction Hierarchies/OSRM, OSPF/IS-IS.
- **Audit đã sửa**:
  - F7: sửa phương án/giải thích q10 thành "không được đảm bảo, có thể đúng tình cờ hoặc sai âm thầm". Trace phản ví dụ thêm bước "lấy (−3, C) đã chốt → bỏ qua" trước (2, D), đúng thứ tự heap.
  - F8: Bellman-Ford và Floyd-Warshall được gọi là DP, Dijkstra là tham lam dựa trên cùng tính chất cấu trúc con tối ưu. Bỏ câu "hoàn toàn khác".
  - Batch-02: thuật ngữ relax, lazy deletion và O((V+E) log V) thống nhất với Graphs/Greedy.
  - VI dùng thống nhất "đỉnh/cạnh" như bài Graphs.
- **Đã bỏ**: sơ đồ vòng lặp relax và sơ đồ sequence, vì walkthrough thay thế. Kiến thức của chúng còn nguyên.
- **Số từ prose EN**: 3.166 → 2.762. readTime ~12 phút.
- **Cấu trúc**: 20 section. Quiz q1–q10. Đáp án đúng ở vị trí 0320231122.

## 32 · Minimum Spanning Tree (`phase4/minimum-spanning-tree.json`)

- **Ví dụ chạy tay**: graph A–B 1, B–C 2, A–C 3, B–D 4, C–D 5.
  - Walkthrough Kruskal 5 bước: thành phần của mỗi đỉnh, A–C bị bỏ vì cùng gốc.
  - Bảng Kruskal và bảng Prim (từ A, có mục lỗi thời A–C) trên cùng graph. Code Kruskal, Prim (heap) và Prim ma trận O(V²) đều cho tổng 7; output thật.
  - Sau đó mới tới tính chất lát cắt. Hai ví dụ của nó lấy đúng từ lần chạy: Kruskal lấy A–B, Prim lấy B–C. A–C là cạnh nặng nhất của chu trình.
- **Chuyển sang "Đọc thêm"**: Borůvka, Fibonacci heap, Chazelle, KKT (có định nghĩa "kỳ vọng"), nguồn gốc tên Jarník; các ứng dụng (VLSI, phân cụm, Christofides với định nghĩa "metric", phân vùng ảnh, STP).
- **Audit đã sửa**:
  - F9: bảng giờ ghi "Prim + heap: graph thưa–trung bình", "Prim + ma trận kề O(V²): graph dày". Takeaway và q9 khớp. Đã thêm code Prim O(V²) và chạy.
  - Batch-02 F14: code dùng thẳng giá trị trả về của `union`. Giải thích q5 ghi chú phương án 3 là union by size.
  - F21: định nghĩa "phản chứng" + link logic-and-proofs.
  - Ví dụ MST ≠ đường ngắn nhất là một tam giác cụ thể (A–C qua cây = 4, cạnh thẳng = 3).
- **Chưa xác minh bằng chạy máy**: các mốc lịch sử (1926/1930/1957, Christofides 1,5×, Felzenszwalb 2004). Giữ như bản cũ.
- **Số từ prose EN**: 3.274 → 2.629. readTime ~11 phút.
- **Cấu trúc**: 19 section. Quiz q1–q10. Đáp án đúng ở vị trí 2031023120.

---

**Ghi chú**:
- Scratchpad của session được nhiều nhóm dùng chung: tôi suýt dùng nhầm `lib.mjs` chung, nên đã chuyển toàn bộ sang `scratchpad/g09/`.
- Các file phase4 khác trong `git status` là thay đổi của nhóm khác; tôi không đụng tới.
