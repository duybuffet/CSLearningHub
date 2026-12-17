# Báo cáo g07-phase3: viết lại 22 segment-and-fenwick-trees, 23 bloom-filters, 24 lru-lfu-cache

Cả ba bài được dựng bằng build script theo mẫu pilot 1.3 (script nằm ở scratchpad, không đưa vào repo). Mọi code đều đã chạy bằng `node`; output trong bài là output thật. Đã chạy `refresh-overlay-hash.mjs` cho cả ba.

Validator (chạy lần cuối, cả ba bài cùng lúc):
- `validate-content.mjs` (3 bài): 0 errors, 0 warnings
- `validate-mermaid-diagrams.mjs`: 874 diagrams, 0 failed
- `validate-translations.mjs vi` (3 bài): 0 errors, 0 warnings

## 22. Segment and Fenwick Trees

- **Ví dụ xuyên suốt:** array 8 phần tử `[1, 2, 3, 4, 4, 5, 7, 10]` (doanh số 8 ngày). Bài lần lượt dùng nó cho: bảng prefix sum (tổng 2..5 = 16, sau đó update làm hỏng 5 ô), segment tree đầy đủ 15 node (mermaid), walkthrough 8 bước (query(2,5) = 16 → update index 3 thành 10 → query lại = 22), bảng lazy "cộng 10 vào 2..5" (76, rồi query(3,4) = 28), Fenwick (bảng bit[i], hình các khối bằng text, query(6) = 19, khoảng 3..6 = 16, update(4,+6) → 22) và RMQ (min 2..5 = 3). Ví dụ đếm nghịch thế đổi sang array mới `[3, 1, 2]` và bài **có báo rõ** chỗ đổi này, kèm bảng từng bước.
- **Code:** segment tree, lazy, Fenwick, RMQ + nghịch thế đều chạy trên cùng array (trước đây lazy và RMQ dùng array khác). Output thật: 16/22/42; 36/76/28/32; 6/16/22/25; 3/5/2.
- **Chuyển sang "Đọc thêm":** các biến thể (difference array + 2 BIT, 2D, persistent, segment tree lặp 2n, merge sort tree/fractional cascading, Segment Tree Beats, LIS); ứng dụng thực tế và lịch sử (roll-up/OLAP, Bentley 1977, Fenwick 1994, Ryabko 1989).
- **Đã bỏ phần lặp:** sơ đồ quyết định thứ nhất (§1, trùng với sơ đồ cuối), sơ đồ query(2,5) (thay bằng walkthrough), callout "O(log n) thực tế" (gộp vào phần mẹo phỏng vấn).
- **Audit đã sửa:**
  - F18: nói rõ có **hai** kiểu nhảy: query `i -= lowbit` sang khối liền kề bên trái, update `i += lowbit` lên khối lớn hơn chứa nó. Caption của cây Fenwick ghi rõ cây chỉ vẽ bước nhảy update, và query(6) đi 6 → 4 (hai anh em trong hình). Thêm hình các khối nằm ngang để lần theo query. Comment trong code cũng đã sửa.
  - F19: báo rõ việc đổi từ đếm từ 0 sang đếm từ 1 ("index 2..5 thành vị trí 3..6, index 3 thành vị trí 4"). Takeaway sửa "complete" thành "full binary tree", và định nghĩa full binary tree ngay tại chỗ dùng.
  - Đổi cách đánh số heap (0, 2i+1) sang segment tree (1, 2v, 2v+1): có báo rõ.
  - Chiều cao cây: ghi "đếm theo số cạnh, như Trees & Heaps" (cho khớp quy ước của bài 017).
  - Định nghĩa tại chỗ: range query, point update, prefix sum, identity element, associative, commutative, lowbit, two's complement (link về Number Encoding), sparse table, idempotent, RMQ, nghịch thế, coordinate compression.
- **Chưa xác minh / đã làm mềm:** "Ji Ruyi khoảng năm 2016", "Ryabko khoảng năm 1989" (ghi "khoảng"). Câu "Fenwick nhanh hơn nhiều nhờ cache" đổi thành "thường nhanh hơn một hằng số nhỏ".
- **Số từ (EN/VI, gồm quiz, không tính code):** EN 5052 → 4740; VI 6090 → 5384. readTime ~19 → ~16 phút.
- **Quiz:** giữ q1–q10 và các id; sửa lời giải q3 (hai kiểu nhảy) và q7 (lý do cần 4n). Đáp án đúng nằm ở các vị trí khác nhau.

## 23. Bloom Filters

- **Ví dụ xuyên suốt:** filter 12 bit, k = 3, với output **thật** của code (FNV-1a có salt `"i:"+word`): thêm cat (5, 6, 3) và owl (11, 0, 5) → kiểm tra dog (NO), wolf (MAYBE, dương tính giả ghép từ bit của cat và owl), cat (MAYBE, đúng) → thử "xóa" cat → owl thành NO (âm tính giả). Gồm walkthrough 7 bước (nhãn trên mảng bit là chuỗi 12 bit), bảng tổng hợp và code_example chạy đúng chuỗi đó. Ví dụ cũ dùng các giá trị hash "giả sử" và một sơ đồ mermaid mảng bit khó đọc; cả hai đã bỏ.
- **Code:** thêm code filter 12 bit; giữ class production và experiment, comment đã sửa theo output thật (0,518/0,0116; 0,825/0,2644; 0,876/0,0725; 0,188/0,0380; fill ratio 0,0171). Bảng kết quả experiment đặt trong phần giải thích.
- **Chuyển sang "Đọc thêm":** khoảng cách so với mức tối thiểu lý thuyết, blocked Bloom, cuckoo filter, scalable Bloom, XOR/binary fuse, ribbon, hợp tập bằng OR; Squid cache digest, phần cứng mạng, Bitcoin BIP 37, Medium.
- **Audit đã sửa:**
  - F20: `String.hashCode()` của Java giờ ghi "đủ dùng cho hash map có chaining, nhưng quá yếu cho Bloom filter vì Bloom cần k vị trí gần độc lập", khớp với cách bài Hash Tables trình bày.
  - F21: định nghĩa cuckoo hashing một dòng trước khi nói tới cuckoo filter; định nghĩa SSTable ngay chỗ dùng đầu tiên (kèm link Database Storage Internals); phương án sai của q2 đổi thành "hash trả về vị trí khác nhau mỗi lần gọi" (sai rõ ràng), lời giải thêm câu "hash function là tất định".
  - Thống nhất số liệu: trước đây chỗ ghi 60 byte/480 bit/50×, chỗ ghi 64 byte/512 bit/53×. Giờ dùng thống nhất 60 byte, 480 bit, khoảng 50×.
  - Định nghĩa tại chỗ: false positive/negative (VI: dương tính giả / âm tính giả), FPR, fill ratio, e/ln, cryptographic hash, keyed hash/SipHash (link về Hash Tables), cache line (link Memory Hierarchy), fingerprint, cache penetration, Safe Browsing. Bỏ các thuật ngữ không cần thiết (SIMD, preimage resistance).
  - VI: thống nhất "tỷ lệ", "tỷ lệ lấp đầy", "mảng bit" trong cả quiz; số thập phân dùng dấu phẩy (9,6; 0,693; 0,78%).
- **Chưa xác minh / đã làm mềm:** "RedisBloom có sẵn từ Redis 8" → thêm "tính đến 2025; hãy kiểm tra tài liệu". Chuyện Medium bỏ Bloom filter năm 2025 → ghi "theo một số bài viết, Medium sau đó đã thay…" (không mở được nguồn). Các con số 1,23×/1,13× (XOR/binary fuse), "cuckoo nhỏ hơn dưới ~3% FPR", Kirsch–Mitzenmacher 2006 giữ nguyên theo hiểu biết, chưa mở paper.
- **Số từ:** EN 4654 → 4313; VI 5851 → 5219. readTime ~16 → ~14 phút.
- **Quiz:** giữ q1–q10; sửa q2 (phương án và lời giải), lời giải q5, q10 (EN); VI sửa số thập phân và thuật ngữ ở q2, q3, q5, q6, q9, q10.

## 24. LRU and LFU Cache

- **Ví dụ xuyên suốt:** capacity 3, một chuỗi 9 request dùng cho **cả** LRU lẫn LFU: put 1, 2, 3 → get(1) ×2 → get(2) → get(3) → put(4) → get(1). LRU loại key 1 (key được dùng nhiều nhất) nên get(1) cuối là miss; LFU loại key 2 (hòa ở số đếm 2, key 2 đạt trước) nên get(1) là hit. Có walkthrough 8 bước cho LRU (map + list với HEAD/TAIL sentinel, các ô là vị trí MRU → LRU), bảng LRU, bảng LFU có cột minFreq, sơ đồ trạng thái LFU ngay trước bước 8. Code LRU và LFU đều chạy đúng chuỗi này (trước đây hai code dùng hai chuỗi khác nhau). Output thật: `a a b c -1` và `a a b c a -1`.
- **Chuyển sang "Đọc thêm":** cách hệ thống thật làm (Redis, Memcached, PLRU/RRIP, Clock, Linux MGLRU, InnoDB midpoint, PostgreSQL clock-sweep, Caffeine W-TinyLFU, 2Q, ARC) và mô hình working set.
- **Đã bỏ:** sơ đồ stateDiagram (lặp lại nội dung walkthrough), phần trace pointer dài nodeA/nodeB (thay bằng walkthrough + bảng), callout info (thành mục Đọc thêm).
- **Audit đã sửa:**
  - F22: sentinel được định nghĩa (link về Arrays & Linked Lists, nơi đã dạy sentinel) **trước** khi dùng `TAIL.prev`; bỏ ví dụ "Java `LinkedList` dùng sentinel" và cả câu liệt kê thư viện chuẩn (không cần cho người mới).
  - batch-05 F7 (thống nhất cách dịch LRU): VI dùng "lâu nhất chưa được dùng" như 004/028/054.
  - Định nghĩa tại chỗ: cache, capacity, hit/miss, eviction/eviction policy, MRU/LRU, Belady's MIN, cache pollution, one-hit wonder, aging, TTL, PLRU, RRIP, Clock, count-min sketch, 2Q, ARC, VACUUM.
  - q8: hai phương án sai dùng thuật ngữ chưa dạy (MVCC, journal ext4/write-ahead log) đổi thành "Map của JavaScript" và "Fenwick tree" (đều đã dạy).
  - VI quiz: thống nhất "loại bỏ" (thay "evict"), "nhóm" (thay "bucket"), "độ ưa chuộng", khớp với phần bài.
- **Chưa xác minh / giữ theo hiểu biết:** Redis default `maxmemory-samples` 5, LFU 8 bit; InnoDB midpoint 3/8; Linux MGLRU từ 6.1; ARC 2003. Chưa mở tài liệu trong phiên này.
- **Số từ:** EN 4700 → 4044; VI 5799 → 4749. readTime ~16 → ~12 phút.
- **Quiz:** giữ q1–q10 và các id; chỉ sửa q8 như trên. q3 có chuỗi riêng nhưng tự trả lời được từ bài.

## Ghi chú

- Không đụng file nào ngoài 6 file EN/VI của ba bài và báo cáo này. Không chạy lệnh git thay đổi trạng thái.
- Link sang bài khác (Trees & Heaps, Recursion, Big-O, Number Encoding, Bit Manipulation, Binary and Bits, Hash Tables, Arrays & Linked Lists, Memory Hierarchy, Database Storage Internals, OLTP vs OLAP, Virtual Memory, Caching & Search Stores) đều qua validator. Bài 24 dựa vào việc Arrays & Linked Lists vẫn định nghĩa "sentinel"; nếu nhóm g05 viết lại bài đó, cần giữ định nghĩa này.
