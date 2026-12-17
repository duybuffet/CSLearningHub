# g05-phase3 — báo cáo viết lại bài (14–17)

Đã sửa: EN + VI của `phase3/arrays-linked-lists`, `stacks-queues`, `hash-tables`, `trees-heaps`. Không sửa file nào khác.
Các build script (không thuộc repo) nằm ở scratchpad `g05/build-ch1{4..7}.mjs`.
Mọi code đều được chạy bằng `node`. Output trong phần giải thích là output thật.

## 14 Arrays & Linked Lists
- **Ví dụ làm mẫu:** `[10, 20, 30]` lưu theo hai cách. Array có base 1000, mỗi phần tử 4 byte, capacity 4. Linked list có các node ở địa chỉ 5000/7200/3100. Ví dụ đi qua hai thao tác: đọc index 2 (1008 so với ghé 3 node) và chèn 15 vào index 1 (2 lần dời + 1 lần ghi, so với 2 lần ghi pointer). Có walkthrough 7 bước, bảng đặt hai bên cạnh nhau, và code chạy đúng ví dụ này. Sơ đồ chèn và sơ đồ đảo ngược danh sách đều dùng 10/20/30.
- **Chuyển sang Đọc thêm:** "Array của JavaScript thực ra là gì" (elements kind, dictionary mode của V8) và "mỗi cấu trúc xuất hiện ở đâu trong hệ thống thật" (list_head của Linux, Memcached/Redis, deque, ring buffer).
- **Audit đã sửa:**
  - F1: q2 đổi sang "tăng theo hệ số hằng > 1". Lời giải nhắc V8 tăng ~1.5×+16.
  - F2: ghế 114 giờ là hàng 5, ghế 14, mỗi hàng 20 ghế, đếm từ 0.
  - Sentinel được định nghĩa ngay chỗ dùng.
  - Sơ đồ doubly linked list vẽ lại cho đúng chiều mũi tên.
  - Đổi ví dụ trong code DLL (A/B/C) có thông báo trước.
  - Bỏ sơ đồ "Sequence ADT" vì đã có bảng thay thế.
  - Số chu kỳ cache lấy theo bài Memory Hierarchy (4–5 / 300–500).
- **Chưa xác minh (đã viết mềm "as of 2026, check source"):** hệ số tăng của CPython/Java/V8; con số "5–10×" khi so tốc độ quét array với list (ghi là "benchmarks commonly show").
- **Số từ (prose EN, chỉ tính sections):** 3496 → 3620 (+3,5%, do thêm ví dụ làm mẫu). VI: 4300 → 4251. readTime ~16 min.
- **Validator:** content 0/0, mermaid 0 lỗi, translations 0/0.

## 15 Stacks & Queues
- **Ví dụ làm mẫu:** sáu thao tác "thêm 10, 20, 30, lấy ra, thêm 40, lấy ra" chạy trên cả stack và queue. Bảng cho thấy stack trả về 30, 40 còn queue trả về 10, 20. Walkthrough 7 bước cho queue cài bằng linked list (head/tail). Code chạy đúng sáu thao tác đó.
- **Chuyển sang Đọc thêm:** browser back/forward, work-stealing deque, `collections.deque`, io_uring/LMAX Disruptor.
- **Audit đã sửa:**
  - F3: chiều `next` giờ đi từ head sang tail, thể hiện ở walkthrough và sơ đồ deque.
  - F4: thêm bảng chạy tay monotonic stack cho `[2,1,5,3,4]`, và bảng chạy tay sliding window.
  - F5: mẹo bit chuyển sang mục circular buffer. TLE được định nghĩa.
  - Định nghĩa graph/frontier/BFS/DFS ngay tại chỗ, kèm link Graphs.
  - Cross-note về scheduler: bỏ câu "OS schedulers use queues".
  - Bỏ dấu ngoặc kép ở alias participant của sequence diagram.
  - q3/q6/q10: thay các phương án dùng khái niệm chưa dạy (Dijkstra, adjacency matrix). q10 bỏ chữ "single change" vì mâu thuẫn với chi tiết về visited.
- **Số từ:** 2780 → 2975 (+7%). Phần tăng thêm là ví dụ làm mẫu cùng hai bảng chạy tay mà audit F4 yêu cầu. VI: 3401 → 3409. readTime ~13 min.
- **Validator:** 0 lỗi, 0 cảnh báo.

## 16 Hash Tables
- **Ví dụ làm mẫu:** bảng 8 bucket với hash `h*31+c`. Hash của `bob` được tính tay (97.717 → bucket 5). Sau đó eve → 4, amy → 5 (va chạm), get amy, get tom (bucket 2 trống). Walkthrough 5 bước. Code chạy đúng ví dụ, kèm bước rehash lên 16 bucket: amy đổi từ bucket 5 sang 13, hash code giữ nguyên.
- **Chuyển sang Đọc thêm:** cách các runtime thật cài đặt (Java/CPython/V8/Swiss table) và chi tiết hash function (avalanche, Murmur/FNV/City, mặt nạ lũy thừa của 2, `h ^ (h>>>16)`, `Math.abs`).
- **Audit đã sửa:**
  - F6: tách `hashCode` và `#indexFor`.
  - F7: quy tắc chung tách ra hai trường hợp, key so theo giá trị và key so theo reference (Map).
  - F20: `String.hashCode` được mô tả là "đủ cho chaining, phân bố trung bình, dễ bị cố tình tạo va chạm". Bloom filter được link.
  - Sơ đồ mở đầu trước đây dùng giá trị hash bịa, nay thay bằng số thật.
  - Định nghĩa DoS, seed, SIMD, red-black tree (link).
- **Chưa xác minh:** không có mốc mới nào. Các mốc phiên bản (CPython 3.3/3.4/3.6/3.7, Java 8, Go 1.24) khớp với kiến thức tôi có; phần runtime ghi "as of 2026".
- **Số từ:** 3428 → 3507 (+2%). VI: 4197 → 4176. readTime ~15 min.
- **Validator:** 0 lỗi, 0 cảnh báo.

## 17 Trees & Heaps
- **Ví dụ làm mẫu:**
  - BST: dựng từ 8, 3, 10, 1, 6, 14, 4, 7 bằng bảng đường đi. Tìm 6 đi qua 3 lần so sánh. Tìm 5 thì không thấy. Phần xóa dùng chính cây này (xóa 4, xóa 10, xóa 3).
  - Bảng duyệt cây cho ra output thật.
  - Min-heap: walkthrough 7 bước cho push 5, 3, 8, 1 rồi pop, kết quả `[1,3,8,5]` → `[3,5,8]`. Code in ra từng array sau mỗi bước.
- **Chuyển sang Đọc thêm:** cây trong thư viện thật (interval tree/scheduler của Linux, sortedcontainers, B-tree, Introsort).
- **Audit đã sửa:**
  - F8: heap là "gọn; heap nhỏ nằm vừa cache, heap lớn truy cập nhảy cóc". Không còn mâu thuẫn với phần heap sort.
  - F9: code_concept ghi "Delete any: O(n) find + O(log n) fix (O(log n) with an index map)". Cột BST ghi "balanced", kèm dòng O(h).
  - F10: định nghĩa stable, V/E, heuristic, graph. Merge sort/quicksort link sang Sorting. Ghi chú về tên "heap" đưa lên intro.
  - F15: nói rõ quy ước chiều cao tính bằng cạnh. Ghi chú rằng code AVL của Balanced Search Trees tính bằng node.
  - Batch-01 F41 (tên heap) đã sửa.
  - Bỏ node "null" khỏi sơ đồ BST.
  - Sequence diagram viết lại, không còn `;`.
- **Chưa xác minh:** "2–3× chậm hơn quicksort" (giữ nguyên như bài cũ).
- **Số từ:** 3783 → 3467 (−8%). VI: 4514 → 3997. readTime ~15 min.
- **Validator:** 0 lỗi, 0 cảnh báo.

## Ghi chú
- Brief yêu cầu không làm bài dài ra. Bài 14 (+3,5%) và 15 (+7%) vẫn dài hơn một chút vì có thêm ví dụ làm mẫu và các bảng chạy tay. Không cắt khái niệm nào.
- Phát hiện: scratchpad dùng chung giữa các agent. Một file `lib.mjs` của nhóm khác đã ghi đè file của tôi. Tôi đã chuyển toàn bộ sang `scratchpad/g05/` và lấy bản gốc từ `git show HEAD`.
