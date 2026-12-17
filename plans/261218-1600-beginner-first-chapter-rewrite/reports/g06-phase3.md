# Báo cáo g06-phase3 (bài 18–21)

Script dựng mỗi bài (EN + VI) nằm ở scratchpad của phiên này, không nằm trong repo. Chỉ sửa 8 file: `src/content/phase3/{graphs,tries,union-find-disjoint-set,balanced-search-trees}.json` và 4 overlay `src/content/vi/phase3/…`. Mọi code đều đã chạy bằng `node`, output trong phần giải thích là output thật.

Số từ: chỉ đếm prose EN (tagline, section, caption, steps, takeaways), không tính quiz, code và token chỉ là dấu câu như `|`.

## Quy ước chiều cao cây (yêu cầu riêng)
Cả hai bài 20 và 21 đều dùng quy ước của bài 3.4 Trees & Heaps: **đếm theo cạnh, lá = 0, rỗng = −1**.
- Bài 21: code AVL đổi sang `height = 0` cho lá và `#h(null) = -1`. Chèn 1–7 ra chiều cao 2, BST thường ra 6. Một AVL một node có chiều cao 0. Quiz q1 nói "5 tầng = chiều cao 4 tính theo cạnh". Quiz q7 đổi thành "4 tầng". Có thêm một câu nói rõ là có sách đếm theo node (lệch +1).
- Bài 20: rank được định nghĩa là cận trên của chiều cao tính theo cạnh, nên singleton có rank 0. Có link sang Trees & Heaps.
- Chưa sửa (ngoài phạm vi): bài 17 trees-heaps vẫn còn câu "chain of height n". Theo quy ước cạnh thì phải là n − 1. Nhóm g05 nên sửa.

## 18 Graphs
- **Ví dụ xuyên suốt:** đồ thị vô hướng 6 đỉnh A–F, 7 cạnh, kèm bảng adjacency list. Walkthrough 7 bước chạy BFS từ A (queue, dist, "qua"), sau đó là bảng BFS. DFS chạy trên cùng đồ thị, cũng có bảng: DFS ra đường tới F dài 5 cạnh, BFS ra 3. Code BFS/DFS mới chạy đúng đồ thị này, có cả timestamp enter/exit. Code biểu diễn (list và matrix) cũng dùng đồ thị này. Có báo rõ khi đổi ví dụ sang DAG môn học (topo sort) và sang bản đồ có trọng số (Dijkstra, có bảng relax từng bước).
- **Chuyển sang "Đọc thêm":** phân loại cạnh trong DFS (back/forward/cross), timestamp và tính chất tổ tiên, Kosaraju/Tarjan, condensation, bridge/articulation/biconnected. Bảng chọn thuật toán đường ngắn nhất (0-1 BFS, Bellman-Ford, Floyd-Warshall, A*), Euler/Königsberg, PageRank.
- **Audit đã sửa:**
  - F11: định nghĩa "relax" kèm công thức và bảng.
  - F12: tách admissible và consistent, kèm định nghĩa.
  - Định nghĩa V/E, implicit graph, complete graph, greedy, lazy deletion.
  - q9: thay phương án "cycle graph C₇" (chưa được định nghĩa) bằng "một vòng 7 đỉnh".
  - Thêm 0-1 BFS (audit batch-12 ghi là chưa bài nào dạy).
- **Chưa xác minh:** "Node hết stack ở khoảng 10.000 lời gọi" đã ghi mềm thành "tùy phiên bản Node và kích thước frame".
- **Số từ:** 3653 → 3905 (+7%). Phần tăng chủ yếu là 3 bảng dò tay. readTime ~18 → ~17 min.

## 19 Tries
- **Ví dụ xuyên suốt:** dựng trie từ cat, car, card, care. Walkthrough 7 bước, có search("ca") = false, startsWith = true và autocomplete("car"). Theo sau là bảng dựng và bảng truy vấn. Code demo dùng đúng các từ trong sơ đồ (bỏ "door" để khớp với sơ đồ). Code xóa / LCP / đếm từ đổi sang car/card/care, khớp phần giải thích về xóa. Quiz q8 đổi theo (trước là flow/flower). Ví dụ FreqTrie và longestPrefixMatch được báo rõ là ví dụ mới.
- **Chuyển sang "Đọc thêm":** radix/Patricia, TST, DAWG/FST. IP longest-prefix match kèm giải thích `/24` và link ip-routing, TCAM, LC-trie `fib_trie`. FM-index/BWA/Bowtie.
- **Audit đã sửa:**
  - F13: giải thích `/24`, có link, chuyển sang Đọc thêm.
  - Đánh số Lỗi 1, 3, 4 thành 1, 2, 3.
  - q3: thống nhất định nghĩa n = tổng số ký tự của kết quả.
  - Bỏ câu "No hash map can offer prefix queries at all", vì câu này mâu thuẫn với "quét mọi key".
  - Câu "20x slower" sửa thành "đụng tới ít hơn khoảng 20 lần số từ".
  - Bỏ chữ "inherently balanced", thay bằng "không cần cân bằng lại".
- **Số từ:** 3474 → 3025 (−13%). Phần giảm đến từ việc bỏ lặp, không bỏ khái niệm nào: chuỗi rỗng, cặp (char, node) đã sắp xếp và sentinel vẫn được giữ. readTime ~17 → ~13 min.

## 20 Union-Find
- **Ví dụ xuyên suốt:** 6 phần tử. Chạy union(0,1), union(2,3), union(1,3), union(4,5), rồi find(3) có path compression, rồi các câu hỏi. Walkthrough 8 bước (mũi tên là con trỏ cha), sau đó là bảng `parent[]` và rank. Code demo chạy lại đúng chuỗi thao tác đó và in `parent[]` thật. Có báo rõ khi đổi sang đồ thị 4 đỉnh của Kruskal (có bảng các cạnh).
- **Chuyển sang "Đọc thêm":** ngưỡng α(n) và A(4,4), lịch sử (Hopcroft–Ullman, Tarjan, Tarjan–van Leeuwen, Fredman–Saks, gộp từ callout "Optimal"). Path halving/splitting, weighted DSU, offline LCA, link-cut và dynamic connectivity.
- **Audit đã sửa:**
  - F14: code Kruskal và hasCycle dùng thẳng giá trị trả về `if (uf.union(u, v))`.
  - F14: phép ẩn dụ rank đổi thành "chuỗi liên hệ ngắn hơn". Union by size được tách riêng thành "ít dân hơn".
  - Sửa lỗi logic trong ví dụ chuỗi suy biến. Bản cũ nói union(0,1), union(1,2)… "gắn root thứ hai dưới root thứ nhất" sẽ ra chuỗi, nhưng thực ra ra hình sao. Bản mới dùng thứ tự union(3,4), union(2,3)… để ra đúng chuỗi.
  - Định nghĩa amortised (có link Big-O), spanning tree/MST/spanning forest, singleton, log*, cell-probe.
- **Số từ:** 2701 → 2921 (+8%). Phần tăng là walkthrough, bảng và bảng Kruskal. readTime ~13 min, không đổi.

## 21 Balanced Search Trees
- **Ví dụ xuyên suốt:** chèn 1..7 theo thứ tự vào AVL. Walkthrough 8 bước, gồm 4 lần xoay trái RR, kết thúc bằng cây hoàn hảo cao 2. Sau đó là bảng. Code AVL in root và chiều cao sau mỗi lần chèn, khớp từng dòng của bảng. Có báo rõ khi đổi sang cây RB dựng tay (bộ kiểm tra) và sang 4 lá B+.
- **Chuyển sang "Đọc thêm":** dùng trong thực tế (scheduler CFS/EEVDF có link cpu-scheduling, thư viện chuẩn, InnoDB clustered, hệ thống file, skip list Redis/LevelDB). LSM tree, có định nghĩa SSTable và OLTP, link database-storage-internals.
- **Audit đã sửa:**
  - F15: thống nhất quy ước chiều cao, xem mục đầu.
  - F16: code đổi tên thành `#rotateRight(z) { const y = z.left; … }`. Comment ASCII, sơ đồ mermaid (T1 chứa x, T2, T3) và bảng 4 trường hợp dùng cùng tên z/y/x/T1–T3.
  - F17: bỏ "consistently/luôn" ở q5. Giải thích 4 tầng là khi node đầy (~200), 5 tầng là worst case khi node đầy một nửa (~100).
  - Định nghĩa index (có link acid-indexes), page, sentinel. Black-height ghi rõ cách đếm (tính cả node xuất phát và lá null), khớp với caption sơ đồ và code checker.
- **Số từ:** 4041 → 3713 (−8%). readTime ~19 → ~16 min.

## Chưa xác minh bằng nguồn ngoài
Các dữ kiện về năm/phiên bản và hệ thống thực tế được giữ như bản cũ và đối chiếu bằng kiến thức có sẵn, chưa tra web:
- EEVDF là mặc định từ Linux 6.6;
- NTFS dùng B+ tree cho index thư mục;
- Lucene FST;
- Bentley–Sedgewick 1997;
- Morrison 1968;
- Fredman–Saks 1989;
- số liệu độ trễ đĩa.

Không phát hiện chỗ nào sai.

## Kết quả validator (cả 4 bài)
- `validate-content`: 0 lỗi, 0 cảnh báo.
- `validate-translations vi`: 0 lỗi, 0 cảnh báo.
- `validate-mermaid-diagrams`: 851 sơ đồ, 0 lỗi.
- Đã chạy `refresh-overlay-hash` cho cả 4 bài.
