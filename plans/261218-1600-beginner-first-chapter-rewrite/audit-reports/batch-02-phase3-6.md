# Batch 02 — phase3 (Data Structures) + phase6 (Computer Networks)

## Coverage
- 014 arrays-linked-lists — ĐÃ ĐỌC ĐỦ
- 015 stacks-queues — ĐÃ ĐỌC ĐỦ
- 016 hash-tables — ĐÃ ĐỌC ĐỦ
- 017 trees-heaps — ĐÃ ĐỌC ĐỦ
- 018 graphs — ĐÃ ĐỌC ĐỦ
- 019 tries — ĐÃ ĐỌC ĐỦ
- 020 union-find-disjoint-set — ĐÃ ĐỌC ĐỦ
- 021 balanced-search-trees — ĐÃ ĐỌC ĐỦ
- 022 segment-and-fenwick-trees — ĐÃ ĐỌC ĐỦ
- 023 bloom-filters — ĐÃ ĐỌC ĐỦ
- 024 lru-lfu-cache — ĐÃ ĐỌC ĐỦ
- 043 osi-tcp-ip — ĐÃ ĐỌC ĐỦ
- 044 ip-routing — ĐÃ ĐỌC ĐỦ (kể cả walkthrough)
- 045 tcp-udp — ĐÃ ĐỌC ĐỦ (đọc 2 lượt, đủ 561 dòng, kể cả walkthrough)
- 046 http-dns — ĐÃ ĐỌC ĐỦ (đọc 2 lượt, kể cả walkthrough)

Đã chạy lại bằng node các ví dụ số liệu dễ sai (hash 'alice' = 92903040 → %16 = 0; heap sau push; topo sort; Kruskal; Fenwick; lazy segtree; Bloom sizing/FPR; overhead HTTPS 81/180/1480/8562 byte; LRU/LFU trace): tất cả output trong comment đều đúng. Các finding dưới đây là về cách giải thích, không phải output sai.

## Findings

### F1. Quiz nói JS Array "nhân đôi", phần bài lại nói V8 tăng ~1.5×
- Mức độ: Trung bình
- Loại: 5
- Bài/route: Arrays & Linked Lists — /phase/phase3/arrays-linked-lists
- Vị trí: src/content/vi/phase3/arrays-linked-lists.json:L126–L133 (q2 và lời giải), mâu thuẫn với L27 và L102
- Người đọc mắc ở đâu / hiểu sai gì: L27 dạy rằng CPython tăng ~1.125×, Java 1.5×, V8 ~1.5×+16, và "đặc tả không bắt buộc". Thế nhưng đáp án đúng của q2 lại là "Buffer nhân đôi khi tràn", và lời giải ghi "một buffer gấp 2 được cấp phát". Người mới học sẽ nhớ "JS nhân đôi", tức là đúng cái mà phần bài vừa bác bỏ.
- Đề xuất sửa: đổi đáp án đúng thành "Buffer tăng theo một hệ số hằng (>1) khi tràn, nên số lần copy thưa dần theo cấp số nhân; tổng công copy là O(n)". Lời giải sửa thành: "…(với nhân đôi, tổng copy < 2n; V8 dùng ~1.5× nhưng lập luận vẫn y như vậy)".
- Xác minh kỹ thuật: khớp với chính nội dung bài (L27). Hệ số của V8 CHƯA XÁC MINH.

### F2. Phép tính "ghế 114 → hàng 10, ghế 14" không ra số
- Mức độ: Thấp
- Loại: 3
- Bài/route: Arrays & Linked Lists — /phase/phase3/arrays-linked-lists
- Vị trí: arrays-linked-lists.json:L17 (bản EN có cùng lỗi)
- Người đọc mắc ở đâu: mục đích của phép so sánh là cho thấy "địa chỉ = base + i × size". Nhưng nếu một hàng có 10 ghế thì không thể có "ghế 14", nên người đọc thử tính lại sẽ không khớp.
- Đề xuất sửa: "Mỗi hàng có 20 ghế. Ghế 114 nằm ở hàng 5, ghế 14 (5×20+14): chỉ một phép tính, không phải tìm kiếm".

### F3. Sơ đồ queue vẽ mũi tên ngược chiều pointer `next`
- Mức độ: Trung bình
- Loại: 5
- Bài/route: Stacks & Queues — /phase/phase3/stacks-queues
- Vị trí: stacks-queues.json:L35 (caption) và mermaid §6
- Người đọc mắc ở đâu: sơ đồ vẽ `TAIL → node3 → node2 → node1 → HEAD`. Trong code (§7) thì `head.next` trỏ về phía tail. Người mới sẽ hiểu rằng mỗi node trỏ về node vào trước, tức là dequeue phải đi từ tail. Điều này trái với điều bài vừa nói: dequeue O(1) ở head.
- Đề xuất sửa: vẽ lại thành `HEAD → node1 → node2 → node3 → TAIL` (mũi tên ghi "next"), đặt "dequeue()" cạnh HEAD và "enqueue()" cạnh TAIL.

### F4. Monotonic stack (Next Greater Element) xuất hiện trong code mà phần bài không hề dạy
- Mức độ: Trung bình
- Loại: 3
- Bài/route: Stacks & Queues
- Vị trí: §8 (L45) chỉ nói về dấu ngoặc. Code §9 thêm `nextGreaterElement`, và chỉ có phần explanation lấy từ EN nhắc tới "monotonic stack"
- Người đọc mắc ở đâu: chưa có ví dụ chạy tay nào, nên vòng `while` lồng trong `for` cùng tuyên bố "vẫn O(n)" là một bước nhảy lớn.
- Đề xuất sửa: thêm 4 dòng trace cho [2,1,5,3,4] ở phần bài: "i=2 (5): pop 1 → ans[1]=5, pop 0 → ans[0]=5 …", rồi kết luận "mỗi index được push 1 lần và pop tối đa 1 lần".

### F5. Callout lạc đề: mẹo bit `n & (n-1)` và từ viết tắt "TLE" không được giải thích
- Mức độ: Thấp
- Loại: 2
- Bài/route: Stacks & Queues
- Vị trí: stacks-queues.json:L96
- Người đọc mắc ở đâu: một mẹo kiểm tra lũy thừa của 2, kèm chuyện độ ưu tiên toán tử, chen vào giữa callout về stack/queue. "TLE" thì không được định nghĩa.
- Đề xuất sửa: chuyển mẹo bit sang §18 (circular buffer), kèm một câu "vì `index % cap` = `index & (cap-1)` khi cap là lũy thừa của 2". Ghi rõ "TLE (Time Limit Exceeded — vượt giới hạn thời gian của judge)".

### F6. Ví dụ code gọi `#hash` nhưng hàm lại trả về index, trái với điều §3 nhấn mạnh
- Mức độ: Trung bình
- Loại: 5
- Bài/route: Hash Tables — /phase/phase3/hash-tables
- Vị trí: hash-tables.json:L22 ("hash code và index của array không phải là một"). Code §10 có `#hash(key){… return h % this.#capacity}`
- Người đọc mắc ở đâu: vừa được dặn phải phân biệt hash code với index, người đọc lại gặp một hàm tên `#hash` trả về index. Từ đó họ sẽ lẫn hai khái niệm, nhất là ở `#rehash`, nơi "index thay đổi nhưng hash code thì không".
- Đề xuất sửa: tách thành `#hashCode(key)` (trả `h`) và `#indexFor(key) = #hashCode(key) % capacity`. Thêm một câu: "khi rehash, hash code giữ nguyên, chỉ index đổi".

### F7. "Chỉ dùng key bất biến" mâu thuẫn với "Map nhận cả object/array làm key là ưu điểm"
- Mức độ: Trung bình
- Loại: 5
- Bài/route: Hash Tables
- Vị trí: hash-tables.json:L83 (quy tắc then chốt: chỉ dùng giá trị bất biến; trong JS dùng kiểu nguyên thủy), so với L91, L102 và q7 L175–L182 ("Map hỗ trợ mọi kiểu key (object, array…)")
- Người đọc mắc ở đâu: người đọc không biết rốt cuộc có nên dùng object làm key của `Map` hay không.
- Đề xuất sửa: ở L83 thêm: "Với `Map` của JS, key object được so theo reference (danh tính), nên vẫn dùng được khi bạn giữ đúng object đó, và sửa field bên trong không làm hỏng table. Quy tắc 'key bất biến' áp dụng khi bạn muốn so theo **giá trị** (Python dict, Java HashMap với equals/hashCode)".

### F8. Nói heap "thân thiện cache" rồi vài mục sau lại nói heap sort "cache kém"
- Mức độ: Trung bình
- Loại: 5
- Bài/route: Trees & Heaps — /phase/phase3/trees-heaps
- Vị trí: trees-heaps.json:L55 ("duyệt array là tuyến tính… CPU prefetcher rất thích") so với L97 ("heapify-down truy cập không tuần tự… nhảy lung tung")
- Người đọc mắc ở đâu: hai nhận định trái ngược nhau trong cùng một bài.
- Đề xuất sửa: L55 viết lại: "Không có pointer và không cấp phát node, nên bộ nhớ gọn và heap nhỏ nằm vừa trong cache. Nhưng sift-down nhảy i → 2i+1, nên với heap lớn thì locality vẫn kém hơn quét tuần tự (xem Heap sort bên dưới)".

### F9. Bảng so sánh ghi heap "Delete any: O(log n)", nhưng phần bài nói phải tìm mất O(n)
- Mức độ: Trung bình
- Loại: 5
- Bài/route: Trees & Heaps
- Vị trí: code_concept §16 (EN trees-heaps.json:97) so với vi L102 ("Xóa ở giữa heap… phải tìm phần tử trước (O(n)…)")
- Người đọc mắc ở đâu: người đọc học thuộc bảng sẽ trả lời sai câu hỏi phỏng vấn. Ngoài ra, các dòng BST "Find min O(log n)" và "Insert O(log n)" ngầm giả định cây cân bằng mà không ghi.
- Đề xuất sửa: đổi thành `Delete any: O(n) find + O(log n) fix (O(log n) with index map)`, và thêm chú thích "BST: giả định cân bằng".

### F10. Bài dùng sort/Dijkstra trước khi các chủ đề đó được dạy; mục "trùng tên heap" để tận cuối bài
- Mức độ: Thấp
- Loại: 2, 7
- Bài/route: Trees & Heaps
- Vị trí: L97 (merge sort O(n) bộ nhớ, quicksort worst O(n²), "không ổn định", Introsort: bài Sorting là 025); L88 (Dijkstra O((V+E) log V), A*, heuristic: V và E chưa được định nghĩa vì bài Graphs là 018); L106 (callout về tên "heap" nằm ở cuối bài)
- Đề xuất sửa: thêm một dòng "V = số đỉnh, E = số cạnh (xem Graphs)" và "stable = phần tử bằng nhau giữ nguyên thứ tự ban đầu". Chuyển callout L106 lên đầu §10.

### F11. Dùng từ "relax" như thể đã giải thích, nhưng chưa ở đâu định nghĩa
- Mức độ: Trung bình
- Loại: 2
- Bài/route: Graphs — /phase/phase3/graphs
- Vị trí: graphs.json:L92 ("relax mọi edge V−1 lần"). Phần explanation của code §19 ghi "đúng như bước relax đã mô tả ở trên"
- Người đọc mắc ở đâu: ví dụ B 4→3 là nơi duy nhất cho thấy cơ chế, nhưng người đọc không có định nghĩa để đối chiếu.
- Đề xuất sửa: thêm vào §18: "**Relax** cạnh (u→v, w): nếu `dist[u] + w < dist[v]` thì cập nhật `dist[v] = dist[u] + w`. Ví dụ: ban đầu B = 4 (A→B). Khi xử lý C (dist 1), cạnh C→B (2) cho 1+2 = 3 < 4, nên B được relax thành 3."

### F12. Viết "heuristic nhất quán (admissible)" là gộp hai khái niệm khác nhau làm một
- Mức độ: Thấp
- Loại: 6 (bản EN cũng sai y như vậy: "consistent (admissible)")
- Bài/route: Graphs
- Vị trí: graphs.json:L92 (dòng A*)
- Đề xuất sửa: "heuristic **admissible** (không bao giờ ước lượng quá chi phí thật) giữ A* tối ưu. **Consistent** là điều kiện mạnh hơn, cho phép không phải mở lại đỉnh".
- Xác minh kỹ thuật: đối chiếu với định nghĩa giáo khoa (Russell & Norvig). Chưa tra web.

### F13. Bài Tries dùng prefix IP `/24`, TCAM, LC-trie trước khi phase6 dạy về địa chỉ IP
- Mức độ: Thấp
- Loại: 7
- Bài/route: Tries — /phase/phase3/tries
- Vị trí: tries.json:L60, L69 (`192.168.1.0/24`, longest-prefix match, TCAM, `fib_trie`)
- Đề xuất sửa: thêm một dòng giải thích "`/24` = 24 bit đầu là phần mạng; router chọn prefix dài nhất khớp với địa chỉ đích", kèm link tới /phase/phase6/ip-routing. Ghi rõ TCAM và LC-trie là nội dung đọc thêm. (Phụ: L88 đánh số "Lỗi 1, 3, 4" mà thiếu Lỗi 2; bản EN cũng thiếu.)

### F14. Code Kruskal không dùng cái "tín hiệu union trả về false" mà phần bài vừa nhấn mạnh; ẩn dụ "rank" thực chất đang tả "size"
- Mức độ: Thấp
- Loại: 5
- Bài/route: Union-Find — /phase/phase3/union-find-disjoint-set
- Vị trí: L96 (callout: dùng trực tiếp giá trị trả về của union trong Kruskal) so với code §13 (`if (!uf.connected(u,v)) { uf.union(u,v) … }`). L17: "Union by rank: thành phố **nhỏ hơn** theo thành phố lớn hơn" — đây là union by size.
- Đề xuất sửa: trong code dùng `if (uf.union(u, v)) { mst.push(…) }`. Ẩn dụ sửa thành "thành phố có chuỗi liên lạc **ngắn hơn** gắn vào thành phố có chuỗi dài hơn".

### F15. Quy ước tính chiều cao đổi qua đổi lại (đếm edge hay đếm node) mà không báo, và mâu thuẫn với bài 017
- Mức độ: Trung bình
- Loại: 5, 7
- Bài/route: Balanced Search Trees — /phase/phase3/balanced-search-trees
- Vị trí: L22 (h nằm giữa ⌊log₂n⌋ và n−1, tức đếm edge); L31 ("null = 0 hoặc −1"); code AVL (`leaf height 1`, đếm node); phần explanation code ("BST thuần chiều cao 7; AVL giữ ở 3"); L87 ("AVL một node… Chiều cao là 1"); trong khi trees-heaps.json:L22 nói "Tree chỉ có một node có chiều cao 0"
- Người đọc mắc ở đâu: hai bài liền nhau cho hai đáp án khác nhau cho cùng một câu hỏi, nên người đọc không biết số nào đúng khi làm bài hoặc phỏng vấn.
- Đề xuất sửa: thêm câu này vào §5: "Code AVL bên dưới đếm chiều cao theo **số node** (lá = 1, null = 0) cho gọn. Bài Trees & Heaps đếm theo **số edge** (lá = 0). Hai cách chỉ lệch nhau 1, chọn cách nào thì dùng nhất quán". Sửa L87 thành "chiều cao 1 (theo quy ước đếm node)".

### F16. Tên biến trong phép xoay bị đổi giữa phần bài (z/y/x) và code (y/x)
- Mức độ: Trung bình
- Loại: 3
- Bài/route: Balanced Search Trees
- Vị trí: L31 và sơ đồ §6 (node mất cân bằng là `z`, con trái là `y`, node mới là `x`; các cây con T2, T3) so với code `#rotateRight(y)` (comment ghi "y" là node mất cân bằng, "x" là con trái; các cây con T1..T3)
- Người đọc mắc ở đâu: khi dò code theo phần bài, "y" ở hai chỗ là hai node khác nhau, nên không đối chiếu được.
- Đề xuất sửa: đổi tên trong code: `#rotateRight(z){ const y = z.left; const T2 = y.right; y.right = z; z.left = T2; … return y; }`, và vẽ lại comment ASCII theo z/y/T1–T3.

### F17. Quiz nói Red-Black "luôn nhanh hơn khi ghi"; giải thích B-tree lúc nói 4 lần đọc, lúc nói 5
- Mức độ: Thấp
- Loại: 5
- Bài/route: Balanced Search Trees
- Vị trí: q5 L169 ("khiến Red-Black luôn nhanh hơn khi ghi") so với L54 ("khác biệt… khiêm tốn và phụ thuộc vào workload"); L64 ("4 trang" cho 1.6 tỷ key so với "≈4.4 → khoảng 5 tầng… năm lần đọc")
- Đề xuất sửa: bỏ chữ "luôn". Ở L64 thêm: "4 tầng là khi node đầy (fan-out ~200); cận 5 tầng là worst case khi node chỉ đầy một nửa (fan-out ~100)".

### F18. Bước "query" của Fenwick bị gọi là "đi lên cha" trong khi sơ đồ vẽ cây update
- Mức độ: Trung bình
- Loại: 5
- Bài/route: Segment and Fenwick Trees — /phase/phase3/segment-and-fenwick-trees
- Vị trí: L55 (`i -= i & -i` "di chuyển từ i tới 'cha' của nó"; `i += i & -i` cũng là "tổ tiên"). L59 (caption): sơ đồ là cây update, và caption nói query(6) "đi theo chiều ngược lại", nhưng 6 → 4 không phải là một cạnh của sơ đồ (6 và 4 đều là con của 8)
- Người đọc mắc ở đâu: người đọc cố lần theo query trên sơ đồ sẽ không thấy đường đi nào, và hiểu sai rằng query với update đi trên cùng một cây theo hai chiều ngược nhau.
- Đề xuất sửa: "Có **hai** quan hệ khác nhau. Update nhảy `i += lowbit` lên các ô *bao phủ* i (đó là cây trong sơ đồ). Query nhảy `i -= lowbit` sang **khối liền trước ở bên trái**, không phải lên cha. Ví dụ query(6): bit[6] bao [5..6], rồi bit[4] bao [1..4], ghép khít thành [1..6]". Có thể thêm một hình nhỏ vẽ các khối nằm ngang.

### F19. Cùng một array nhưng đổi từ đánh index từ 0 (segment tree) sang từ 1 (Fenwick) mà không báo; "full" và "complete" bị dùng lẫn
- Mức độ: Thấp
- Loại: 3, 5
- Bài/route: Segment and Fenwick Trees
- Vị trí: code §7 (`update(3,10)`, `query(2,5)`, đánh từ 0) so với code §12 (`update(4,6)`, `rangeQuery(3,6)`, đánh từ 1) trên cùng array `[1,2,3,4,4,5,7,10]`. L22 viết "full binary tree" nhưng takeaway L107 viết "complete binary tree"
- Đề xuất sửa: thêm một câu ở đầu §10: "Cùng array như trên, nhưng Fenwick đánh từ 1: phần tử `arr[3]` (đánh từ 0) là vị trí 4". Sửa L107 thành "full binary tree" cho khớp với định nghĩa trong bài 017.

### F20. `String.hashCode()` của Java: bài 016 khen, bài 023 chê
- Mức độ: Trung bình
- Loại: 7
- Bài/route: Bloom Filters — /phase/phase3/bloom-filters (và Hash Tables)
- Vị trí: bloom-filters.json:L68 ("nổi tiếng là kém… phân bố không đều với chuỗi ngắn") so với hash-tables.json:L22 (31 "như `String.hashCode()` của Java… avalanche behaviour"; sơ đồ §4 dùng chính hàm này)
- Người đọc mắc ở đâu: người đọc không biết rốt cuộc đây là ví dụ mẫu hay ví dụ nên tránh.
- Đề xuất sửa: ở 016 thêm: "đủ dùng cho hash table có chaining, nhưng phân bố chưa tốt và dễ bị tìm collision (xem Hash DoS)". Ở 023 viết: "đủ cho HashMap nhưng quá yếu với Bloom filter, vì Bloom cần k vị trí gần như độc lập".

### F21. Cuckoo filter dựa vào cuckoo hashing mà bài chưa giải thích; SSTable được dùng trước khi định nghĩa; một phương án sai của q2 thật ra cũng đúng một phần
- Mức độ: Thấp
- Loại: 2, 5
- Bài/route: Bloom Filters
- Vị trí: L45 ("cuckoo hash table… cơ chế đẩy ra với hai vị trí ứng viên", "fingerprint"); L54 dùng "SSTable" nhưng tới L59 mới định nghĩa; q2 L112–L119 (phương án "hash collision ánh xạ hai input vào cùng output" cũng là một cách gây false positive)
- Đề xuất sửa: thêm một câu "cuckoo hashing: mỗi key có 2 ô có thể đặt; nếu cả hai đầy thì đá key cũ sang ô còn lại của nó". Chuyển phần định nghĩa SSTable lên chỗ dùng đầu tiên. Ở q2, đổi phương án sai thành điều gì đó sai rõ ràng, hoặc giải thích vì sao đáp án đúng là trường hợp tổng quát hơn.

### F22. Sentinel được dùng trước khi giải thích; khẳng định Java `LinkedList` dùng sentinel
- Mức độ: Thấp
- Loại: 2, 6
- Bài/route: LRU and LFU Cache — /phase/phase3/lru-lfu-cache
- Vị trí: L22 ("`prev` của sentinel tail") và caption sơ đồ L26 dùng sentinel trước §5 (L31). L31 ghi "`std::list` của C++, `LinkedList` của Java" đều dùng sentinel
- Đề xuất sửa: đặt một câu định nghĩa sentinel ở L22, hoặc đưa §5 lên trước. Bỏ ví dụ Java (theo hiểu biết của tôi, `java.util.LinkedList` từ JDK 7 dùng `first`/`last` có thể null, không dùng header sentinel).
- Xác minh kỹ thuật: CHƯA XÁC MINH (chưa mở source JDK trong phiên này).

### F23. "HTTP handshake" ở câu mở bài
- Mức độ: Trung bình
- Loại: 4
- Bài/route: Mô hình OSI & TCP/IP — /phase/phase6/osi-tcp-ip
- Vị trí: osi-tcp-ip.json:L8 (bản EN cũng ghi "HTTP handshake")
- Người đọc mắc ở đâu: chính bài này về sau dạy rằng handshake thuộc TCP (L45, L50) và TLS. Câu mở bài khiến người mới tưởng HTTP có handshake riêng.
- Đề xuất sửa: "…có thể hoàn tất TCP handshake và trao đổi một HTTP request/response trong chưa đầy 200 mili giây".

### F24. Prose nói TLS mã hóa HTTP, nhưng code encapsulation gửi HTTP đọc được tới port 443
- Mức độ: Trung bình
- Loại: 4
- Bài/route: Mô hình OSI & TCP/IP
- Vị trí: L36 bước 1 ("TLS mã hóa nó… Khối dữ liệu thu được là TCP payload"). Code §8 đi thẳng `applicationLayer` → `transportLayer(…, 443)`, và bên nhận đọc được `received.path`
- Người đọc mắc ở đâu: người mới dễ kết luận rằng với HTTPS, các tầng dưới (router, Wi-Fi) vẫn thấy được path và header.
- Đề xuất sửa: thêm `tlsLayer(appData)` trả về `{ ciphertext: '…opaque…' }` và giải mã ở phía nhận. Hoặc đổi sang port 80 và comment: "HTTP thuần; với HTTPS sẽ có một bước TLS bọc thêm ở đây".

### F25. Thuật ngữ được dùng trước khi định nghĩa; con số overhead Ethernet lệch nhau
- Mức độ: Thấp
- Loại: 2, 5
- Bài/route: Mô hình OSI & TCP/IP
- Vị trí: L31 dùng NAT (tới L59 mới giải thích); L83 dùng 2×MSL; phần explanation code §17 nhắc "thuật toán Nagle" mà không định nghĩa (cả hai chỉ được giải thích ở bài 045). L36 ghi "Tổng overhead: 18 byte" còn caption L40 ghi "Ethernet=14 byte". q10 L210–L217: ping theo IP nhưng curl theo tên miền, nên lỗi DNS cũng có thể là nguyên nhân, mà lời giải không nhắc tới
- Đề xuất sửa: thêm chú thích ngắn: "(MSL = thời gian sống tối đa của một segment trên mạng)", "(Nagle: gom các lần ghi nhỏ thành segment lớn hơn)". Caption viết "header 14 + FCS 4 = 18". Lời giải q10 thêm: "…hoặc DNS không phân giải được example.com (kiểm tra bằng `dig`)".

### F26. Lời khuyên "chừa khoảng 10.0.10–19" mâu thuẫn với sơ đồ dùng 10.0.10.0/24 cho AZ-B
- Mức độ: Trung bình
- Loại: 5
- Bài/route: Địa chỉ IP & routing — /phase/phase6/ip-routing
- Vị trí: ip-routing.json:L41 (bỏ qua 10.0.10.x–10.0.19.x) so với caption L45 ("khoảng trống… (0-2, 10-12)") và sơ đồ §8 (`10.0.10.0/24 AZ-B Web`). Bản EN có cùng mâu thuẫn (EN:49)
- Người đọc mắc ở đâu: người đọc không rõ dải nào là dải chừa trống, dải nào là dải được dùng.
- Đề xuất sửa: L41 viết: "Hãy chừa khoảng trống: ví dụ AZ-A dùng 10.0.0–2.x, bỏ trống 10.0.3–9.x để AZ-A mở rộng sau, AZ-B bắt đầu từ 10.0.10.x".

### F27. "Mọi thiết bị có một IP duy nhất"; "/0 có mức ưu tiên 0 (thấp nhất)" dễ lẫn với administrative distance
- Mức độ: Thấp
- Loại: 5
- Bài/route: Địa chỉ IP & routing
- Vị trí: L8 ("địa chỉ IP duy nhất"), trái với L31 (các dải private được dùng lại ở mọi nhà). L131 ("khớp mọi thứ với mức ưu tiên 0 (thấp nhất)") so với L50 ("Kết nối trực tiếp (distance 0)", ở đó 0 lại là tốt nhất)
- Đề xuất sửa: L8 viết "…một địa chỉ IP (duy nhất trong mạng của nó; chỉ địa chỉ public mới duy nhất trên toàn Internet)". L131 viết "…khớp mọi thứ với độ dài prefix 0, ngắn nhất nên luôn thua".

### F28. Sơ đồ ghi "Speed needed → UDP", nhưng chính bài này bác bỏ ý "UDP luôn nhanh hơn"
- Mức độ: Thấp
- Loại: 5
- Bài/route: TCP vs UDP — /phase/phase6/tcp-udp
- Vị trí: mermaid §1 (caption L12) so với L148 ("'UDP luôn nhanh hơn' — không phải lúc nào cũng vậy")
- Đề xuất sửa: đổi nhãn nhánh thành "Real-time, chấp nhận mất gói" và nhánh kia thành "Cần đủ và đúng thứ tự".

### F29. Phần QUIC dùng số RTT của TLS 1.2/1.3, "session ticket", "idempotent" trước khi bài 046 giải thích TLS; vài câu kỹ thuật lỏng
- Mức độ: Thấp
- Loại: 2, 6
- Bài/route: TCP vs UDP
- Vị trí: L135 (1 / 2 / 3 RTT, 0-RTT, "request idempotent"). L68: ví dụ half-close của HTTP/1.0 "server… vẫn đọc nốt request" (bản EN cũng vậy; ví dụ kinh điển thật ra là client half-close sau khi gửi xong request rồi vẫn đọc response). Lời giải q5 L218 ghi "mất gói… làm reset cwnd" trong khi L54 nói triple dup ACK chỉ giảm cwnd chứ không đưa về 1
- Đề xuất sửa: thêm "(TLS là lớp mã hóa trên TCP, xem bài kế tiếp; idempotent = gửi lặp lại không gây thêm tác dụng phụ)". Ví dụ half-close sửa thành "client gửi xong request rồi `shutdown(SHUT_WR)`, nhưng vẫn đọc response". q5 sửa thành "…khi timeout thì cwnd về 1; khi dup ACK thì cwnd bị giảm".
- Xác minh kỹ thuật: ví dụ half-close CHƯA XÁC MINH.

### F30. "Recursive resolver" chạy "phân giải kiểu lặp" mà không giải thích hai chữ này
- Mức độ: Trung bình
- Loại: 2
- Bài/route: HTTP, HTTPS & DNS — /phase/phase6/http-dns
- Vị trí: http-dns.json:L22 (recursive resolver), caption L26 ("Phân giải DNS kiểu lặp (iterative)"), q10 L259 ("Trong phân giải DNS kiểu lặp, recursive resolver…"). Cùng một thứ lúc gọi "13 định danh" (L22), lúc gọi "13 cụm" (L259, mermaid)
- Người đọc mắc ở đâu: người mới thấy "recursive" và "iterative" như hai khái niệm trái nhau áp vào cùng một việc, nên không hiểu ai làm gì.
- Đề xuất sửa: thêm vào §3: "Laptop gửi một truy vấn **đệ quy** (recursive) tới resolver: 'tìm hộ tôi tới tận câu trả lời cuối'. Resolver sau đó hỏi root → TLD → authoritative theo kiểu **lặp** (iterative): mỗi server chỉ trả về một referral, resolver tự hỏi tiếp". Thống nhất gọi là "13 định danh (≈2,000 instance anycast)".

### F31. TLS 1.3 được giải thích bằng "Diffie-Hellman key share" mà không có trực giác nào (DH tới phase16 mới dạy)
- Mức độ: Trung bình
- Loại: 2, 7
- Bài/route: HTTP, HTTPS & DNS
- Vị trí: L105 (key share DH, ephemeral, forward secrecy, AES-GCM, ECH/SNI, X25519MLKEM768), L109, takeaway L150, q9 L248. Lần đầu "Diffie" được dạy là ở dump 122 và 124
- Người đọc mắc ở đâu: điều cốt lõi là làm sao hai bên có được khóa chung qua mạng công khai, nhưng chỗ này không được giải thích. Quiz q9 lại hỏi đúng hệ quả của DH.
- Đề xuất sửa: thêm một câu: "Diffie-Hellman: mỗi bên gửi công khai một 'nửa khóa'; từ nửa của bên kia và bí mật của mình, hai bên tính ra cùng một khóa, còn người nghe lén có cả hai nửa công khai vẫn không tính được. 'Ephemeral' = mỗi phiên tạo cặp mới rồi bỏ đi". Đánh dấu ECH và hậu lượng tử là "đọc thêm".

### F32. Sơ đồ tổng quan vẽ "TCP Layer" và "TLS Layer" như hai server riêng trả lời trình duyệt
- Mức độ: Thấp
- Loại: 5
- Bài/route: HTTP, HTTPS & DNS
- Vị trí: mermaid §1 (caption L12): `TCP-->>U: SYN-ACK`, `TLS-->>U: ServerHello…`; thiếu ACK của client và Finished của client (§15 L109 lại có đủ). Bảng ở §10 L85 dùng số RTT của TLS 1.3 / 0-RTT và §11 L90 dùng "cross-origin" trước khi §14 và §21 giải thích
- Đề xuất sửa: chỉ để 3 participant (Browser, DNS Resolver, Server), mỗi pha dùng `Note over` ("TCP handshake", "TLS 1.3 handshake"), thêm ACK và client Finished. Ở §11 thêm "(origin = scheme + host + port)".

## Recurring patterns in this batch
- **Một loạt tên hệ thống production không được đánh dấu là "đọc thêm"** (Swiss table/SIMD, CFS/EEVDF, slab, PLRU/RRIP/MGLRU, TCAM/LC-trie, LSM/OLTP, count-min, ECH/X25519MLKEM768…): người mới không phân biệt được đâu là kiến thức lõi, đâu là chi tiết. Gặp ở 014, 016, 019, 021, 023, 024, 043, 044, 046. Đề xuất: gom vào một callout "Trong thực tế (đọc thêm)".
- **Dùng khái niệm của bài sau mà không kèm một dòng định nghĩa** (sort/stable, V/E, relax, CIDR, SSTable, cuckoo hashing, MSL/Nagle, TLS RTT, DH): gặp ở 017, 018, 019, 021, 023, 043, 045, 046.
- **Ví dụ hoặc code đổi ký hiệu hay mô hình mà phần bài không báo**: z/y sang y/x (021), index 0 sang 1 (022), bỏ bước TLS (043), monotonic stack chỉ có trong code (015).
- **Bảng tóm tắt hoặc quiz mâu thuẫn với phần bài ngay trong cùng bài**: 014 q2, bảng heap ở 017, 021 q5, takeaway 022, khoảng chừa VPC ở 044, "Speed → UDP" ở 045.
- **Hướng mũi tên trong sơ đồ không khớp ngữ nghĩa** (pointer, cây, participant): 015 (queue), 022 (Fenwick), 046 (TCP/TLS là participant).

## Cross-batch notes
- **Quy ước chiều cao cây**: 017 (L22) đếm edge (lá = 0), 021 đếm node (lá = 1). Nên thống nhất, hoặc ghi chú rõ ở cả hai bài.
- **"heap" vùng nhớ và "heap" cấu trúc dữ liệu**: 008 (memory stack/heap), 014 (node nằm trên heap), 017 (callout ở cuối bài). Nên đưa phần làm rõ lên sớm.
- **Scheduler của OS**: 015 L17 nói "scheduler dùng queue", còn 014 L87 và 021 L92 nói run queue của Linux là red-black tree. Cần kiểm tra cho khớp với 041 cpu-scheduling (phase5, batch khác).
- **`String.hashCode` của Java**: 016 khen, 023 chê (F20).
- **Dijkstra được giải thích sớm ở 017, 018 và 044 (OSPF)** trước bài 031 shortest-path. Cần kiểm tra 031 dùng cùng thuật ngữ (relax, lazy deletion) và cùng độ phức tạp O((V+E) log V).
- **Phase3 phụ thuộc vào phase sau**: 019 cần CIDR/IP (044); 021 và 023 cần OLTP, LSM, SSTable (phase7: 050–053); 016 và 023 dùng SIMD (giải thích ở 035/037?).
- **Phase6 phụ thuộc vào phase sau**: 046 cần Diffie-Hellman (122/124, phase16), anycast (lần đầu ở 046, các bài 056–058 sau đó mới bàn), Same-Origin/CORS (133). 043 dùng MSL/Nagle mà 045 mới định nghĩa.
- 024 có link tới memory-hierarchy (phase1) và virtual-memory (phase5) để giải thích Clock/PLRU. Chưa kiểm tra các bài đó có thật sự giải thích Clock/PLRU hay không.

## Tóm tắt 3 dòng
1. Tệ nhất là nhiều chỗ tự mâu thuẫn trong cùng một bài: quiz "JS nhân đôi" (014), heap vừa "thân thiện cache" vừa "cache kém" và bảng "Delete any O(log n)" (017), khoảng chừa VPC ngược với sơ đồ (044), "HTTP handshake" (043).
2. Code đổi ký hiệu hoặc mô hình mà phần bài không báo (z/y sang y/x ở AVL, index 0 sang 1 ở Fenwick, query Fenwick bị gọi là "đi lên cha", ví dụ encapsulation bỏ bước TLS) khiến người tự học không dò lại được.
3. Khái niệm then chốt bị dùng trước khi dạy hoặc không bao giờ được định nghĩa (relax, recursive và iterative DNS, Diffie-Hellman, quy ước chiều cao cây lệch giữa 017 và 021), cộng với các đoạn liệt kê tên hệ thống production không đánh dấu là đọc thêm.
