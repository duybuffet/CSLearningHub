# Batch 04 — phase5 (Operating Systems) + phase7 (Databases)

## Coverage
- 037 processes-threads — ĐÃ ĐỌC ĐỦ
- 038 virtual-memory — ĐÃ ĐỌC ĐỦ
- 039 concurrency-deadlocks — ĐÃ ĐỌC ĐỦ
- 040 system-calls-and-interrupts — ĐÃ ĐỌC ĐỦ
- 041 cpu-scheduling — ĐÃ ĐỌC ĐỦ (đọc 2 lượt vì file dài; tự tính lại mọi bảng FCFS/SJF/SRTF/RR, priority, quiz q1/q8)
- 042 file-systems — ĐÃ ĐỌC ĐỦ (2 lượt)
- 047 sql-queries-and-joins — ĐÃ ĐỌC ĐỦ (2 lượt; tự kiểm mọi bảng kết quả trên dataset mẫu)
- 048 acid-indexes — ĐÃ ĐỌC ĐỦ
- 049 normalization-and-data-modeling — ĐÃ ĐỌC ĐỦ (2 lượt; đã chạy code FD-checker bằng node, output khớp comment)
- 050 sql-nosql-cap — ĐÃ ĐỌC ĐỦ (đã chạy code shard/quorum, output khớp)
- 051 transaction-isolation-levels — ĐÃ ĐỌC ĐỦ
- 052 database-storage-internals — ĐÃ ĐỌC ĐỦ
- 053 oltp-vs-olap — ĐÃ ĐỌC ĐỦ
- 054 caching-and-search-stores — ĐÃ ĐỌC ĐỦ (2 lượt)

Ghi chú: các con số tính tay trong 041 (chờ TB 8.75/7.75/6.5/11.75, response 4.5/4.25, priority 8.2, quiz 2.67, quota 12.5 ms/18.75 ms), 047 (mọi bảng join/window/LATERAL/FILTER), 038 (`splitVirtualAddress` → 255/509/253/497/564) đều ĐÚNG — không báo.

## Findings

### F1. 040 dùng "fd"/file descriptor dày đặc nhưng phải tới 042 mới định nghĩa; `write(1, ...)` không nói 1 là stdout; "libc" không bao giờ được giải thích
- Mức độ: Cao
- Loại: 2, 7
- Bài/route: System Call, Interrupt & I/O — /phase/phase5/system-calls-and-interrupts
- Vị trí: src/content/vi/phase5/system-calls-and-interrupts.json:L23 (ví dụ `write(1, "hi\n", 3)`, bước 5 "fd 1 có đang mở"), L42 (bảng syscall), L114–L119 (non-blocking/epoll toàn nói "fd"); định nghĩa thật nằm ở phase5/file-systems.json:L37 (bài 042, sau 040). 037 cũng nói "file descriptor" từ L8/L31 mà không giải thích. "libc"/"wrapper của libc" xuất hiện lần đầu ở 040:L23 và không có bài nào trước đó định nghĩa (grep 001–039: 0 kết quả).
- Người đọc mắc ở đâu: ví dụ mở màn của cả bài (theo dõi `write(1,"hi\n",3)`) dựa vào việc biết 1 = stdout và fd là "số nguyên chỉ một file đang mở"; người tự học sẽ không hiểu vì sao kernel "kiểm tra fd 1 có đang mở". "libc wrapper" cũng là mắt xích đầu tiên trong chuỗi mà không ai nói libc là thư viện C chuẩn nằm giữa code của bạn và kernel. Toàn bộ phần epoll/select ("interest list các fd", "fd 1024+") vì thế trôi nổi.
- Đề xuất sửa: thêm 2 câu ngay trước bước 1 của §3 (L23), và tham chiếu tới 042:
  > "**File descriptor (fd)** là một số nguyên nhỏ mà kernel trao cho process mỗi khi nó mở file, socket hay pipe; mọi lời gọi I/O sau đó dùng con số này thay cho tên file. Mỗi process sinh ra đã có sẵn ba fd: 0 = stdin, 1 = stdout, 2 = stderr — nên `write(1, "hi\n", 3)` nghĩa là 'ghi 3 byte ra màn hình'. **libc** là thư viện C chuẩn (glibc trên Linux) cung cấp các hàm như `write()`, `open()`; bên trong chúng mới thực sự phát lệnh `syscall`. Chi tiết ba tầng bảng fd: xem [File System](/phase/phase5/file-systems)."
- Xác minh kỹ thuật: không cần (định nghĩa chuẩn POSIX).

### F2. 037 (Process & Thread) dựa vào page table, TLB, MMU, copy-on-write, kernel/user mode trước khi 038/040 dạy
- Mức độ: Trung bình
- Loại: 2, 7
- Bài/route: Process & Thread — /phase/phase5/processes-threads
- Vị trí: processes-threads.json:L8 (intro: "page table mới… cache và TLB 'nguội'"), L17 (analogy: "TLB nguội"), L22 (PCB: page table, "page bộ nhớ copy-on-write"), L45 (context switch: MMU, TLB flush, PCID/ASID).
- Người đọc mắc ở đâu: đây là bài đầu tiên của phase5, nhưng ngay đoạn 2 của intro đã lý giải "process tốn kém" bằng page table + TLB. Phase1 (004 memory-hierarchy) chỉ lướt TLB một đoạn; "page" (đơn vị 4 KB) và CoW chỉ được giải thích ở 038. Người đọc không hiểu *vì sao* switch process đắt hơn switch thread — đúng câu hỏi quiz q2 kiểm tra.
- Đề xuất sửa: ở intro thay cụm "page table mới… TLB nguội" bằng một câu trực giác ("mỗi process có một 'bản đồ bộ nhớ' riêng; đổi process là đổi bản đồ, và các bộ nhớ đệm phần cứng của bản đồ cũ trở nên vô dụng — bài [Virtual Memory] giải thích chi tiết"), và ở §8 (L45) thêm một dòng "TLB = cache của bản đồ địa chỉ; xem 038". Hoặc cân nhắc đổi thứ tự 037↔038.
- Xác minh kỹ thuật: không cần.

### F3. MLFQ trong 037 mâu thuẫn với quy tắc MLFQ của 041
- Mức độ: Trung bình
- Loại: 5, 7
- Bài/route: Process & Thread — /phase/phase5/processes-threads (so với CPU Scheduling — /phase/phase5/cpu-scheduling)
- Vị trí: processes-threads.json:L99 (caption) + mermaid §13 (từ EN): "Q2 -- Blocks on I/O --> Returns to Queue 1", "Uses full quantum" → hạ cấp; caption nói I/O-bound "ở lại queue cao nhất". cpu-scheduling.json:L47 (quy tắc 4: hạ cấp khi dùng hết *tổng allotment*, chỉ boost định kỳ mới đưa lên) và diagram §9 (block sớm → ở lại *cùng* queue).
- Người đọc mắc ở đâu: 037 dạy rằng block vì I/O ở queue thấp sẽ được *thăng* về Q1, và hạ cấp theo "dùng hết một quantum" — chính là phiên bản MLFQ "dễ bị lách luật" mà 041 (L47, gạch đầu dòng "Quy tắc 4 chống lách luật") nói là đã bị bỏ. Diagram 037 còn tự mâu thuẫn với caption của chính nó ("ở lại" vs mũi tên "Returns to Queue 1").
- Đề xuất sửa: vẽ lại diagram 037 giống 041 (block sớm → ở lại queue hiện tại; thêm nút "Priority boost định kỳ → Queue 1"), đổi nhãn "Uses full quantum" thành "Dùng hết allotment". Trong 041 thêm 1 câu phân biệt **quantum** (độ dài một lượt chạy) với **allotment** (tổng thời gian được phép ở một mức) — diagram 041 ghi "quantum 10 ms" nhưng mũi tên ghi "used full allotment" mà không giải thích khác nhau thế nào.
- Xác minh kỹ thuật: đối chiếu quy tắc MLFQ trong *OSTEP* ch.8 (chính nguồn 041 trích) — quy tắc 4 bản sửa và 5 (boost) đúng như 041.

### F4. 038: quiz q10 có đáp án đúng không khớp lời giải thích; người đã đọc bài sẽ chọn phương án sai
- Mức độ: Trung bình
- Loại: 5
- Bài/route: Bộ nhớ ảo — /phase/phase5/virtual-memory
- Vị trí: virtual-memory.json:L253–L260 (q10); prose L108 (§15).
- Người đọc mắc ở đâu: bài (L108) dạy lý do là "system call chuyển user→kernel mà **không cần đổi CR3 — không flush TLB**"; lời giải thích q10 cũng nói đúng như vậy. Nhưng đáp án được đánh dấu là "để thực thi system call mà không cần chuyển sang **một kernel process riêng**" (khái niệm chưa từng được nhắc), còn phương án nhiễu D lại chứa đúng từ khóa "không cần đổi CR3". Người học theo bài sẽ chọn D và bị chấm sai.
- Đề xuất sửa: viết lại đáp án đúng: "Để system call có thể chuyển sang kernel mode mà không phải đổi page table (CR3) và flush TLB"; sửa D thành một nhiễu không dùng từ khóa CR3 (ví dụ "Để process user có thể gọi thẳng hàm kernel mà không cần lệnh syscall").
- Xác minh kỹ thuật: đã đối chiếu EN (src/content/phase5/virtual-memory.json) — lỗi nằm cả ở bản EN.

### F5. 038: ví dụ chuyển từ 32-bit sang "48-bit" mà không giải thích vì sao CPU 64-bit chỉ dùng 48 bit; ví dụ code dùng "minor page fault/demand paging" trước khi được định nghĩa
- Mức độ: Trung bình
- Loại: 3
- Bài/route: Bộ nhớ ảo — /phase/phase5/virtual-memory
- Vị trí: virtual-memory.json:L22 (§3 ví dụ "không gian 4 GB" = 32-bit) → caption L26 + mermaid §4 "Virtual Address (48 bits), upper 36 bits"; L50 (§9 lại nói 2⁶⁴ rồi liệt kê bit 47–39…); câu "chỉ 48 bit được dùng, 16 bit cao là sign-extend" chỉ có trong comment code §16 (EN). Code §8 (explanation [L?] EN) dùng "demand paging", "minor page fault", RSS — minor fault được định nghĩa ở §11 (L59), sau đó.
- Người đọc mắc ở đâu: đang học "64-bit" thì diagram nói 48 bit; 36 = 48−12 không được giải thích; người đọc không biết con số 48 từ đâu ra và vì sao "128 TB user-space" chứ không phải 2⁶⁴.
- Đề xuất sửa: thêm ở đầu §9 (L50): "x86-64 hiện chỉ dùng 48 trong 64 bit địa chỉ ảo (16 bit cao phải là bản sao của bit 47), cho 256 TB không gian ảo — nửa dưới 128 TB cho user, nửa trên cho kernel. Vì vậy sơ đồ ở trên ghi 48 bit = 36 bit page number + 12 bit offset." Và ở explanation §8 thêm một câu định nghĩa nhanh "minor page fault = lỗi trang được xử lý không cần đọc đĩa (xem §11)".
- Xác minh kỹ thuật: đúng với kiến trúc x86-64 4-level paging (canonical address).

### F6. 039: walkthrough deadlock đổi từ "thread" sang "transaction database" giữa chừng; callout nói DB chọn victim "rẻ nhất" trái với chính bài
- Mức độ: Trung bình
- Loại: 3, 4, 5
- Bài/route: Concurrency & Deadlock — /phase/phase5/concurrency-deadlocks
- Vị trí: walkthrough step 4 concurrency-deadlocks.json:L102 ("Lock manager của database… B rollback") trong khi step 0–3 (L86–L98) là "Thread A/Thread B"; callout L151 ("database đã chọn transaction của bạn vì nó rẻ nhất để chạy lại") vs §13 L69 ("PostgreSQL… abort chính transaction đã chạy [bộ phát hiện]"; InnoDB chọn transaction sửa ít row nhất).
- Người đọc mắc ở đâu: thread trong chương trình thường không có "rollback" hay "lock manager" — người học tưởng OS tự phát hiện và gỡ deadlock giữa các thread (sai: §13 L69 nói app hiếm khi có wait-for graph). Callout thì khẳng định một quy tắc chung mà §13 vừa nói là khác nhau giữa các DB.
- Đề xuất sửa: step 4 mở đầu bằng "Nếu A và B là hai **transaction trong database** (thay vì thread trong chương trình của bạn), lock manager…"; thêm một câu "Với thread thông thường, không ai gỡ giúp — chương trình treo mãi." Callout sửa thành "database đã chọn transaction của bạn làm victim (mỗi DB chọn theo tiêu chí riêng)".
- Xác minh kỹ thuật: hành vi PostgreSQL (deadlock_timeout, abort transaction chạy detector) theo tài liệu PostgreSQL "Lock Management"; CHƯA XÁC MINH bằng web trong phiên này.

### F7. 039: hướng mũi tên trong resource-allocation graph trái với định nghĩa; ví dụ đặt tên "Lock A/Lock B" trùng tên thread
- Mức độ: Thấp
- Loại: 5, 3
- Bài/route: Concurrency & Deadlock — /phase/phase5/concurrency-deadlocks
- Vị trí: L69 (định nghĩa: assignment edge R → T, request edge T → R; ví dụ "Thread A → Lock B (A chờ B)… Chu trình A→B→A"), diagram §14 caption L73 (vẽ cả "Thread A -- holds --> Lock 1" lẫn "Lock 1 -- held by --> Thread A").
- Người đọc mắc ở đâu: vừa học "giữ = mũi tên từ lock tới thread", diagram lại vẽ thread → lock nhãn "holds", nên không thể tự tìm chu trình. Trong ví dụ prose, "Lock A"/"Lock B" + "(A chờ B)" khiến không rõ A là thread hay lock; diagram ngay dưới lại đổi sang "Lock 1/Lock 2".
- Đề xuất sửa: bỏ các cạnh "Thread → Lock: holds" trong diagram, chỉ giữ "Lock → Thread: held by" và "Thread → Lock: waits for"; prose đổi thành "Thread A → Lock 2 (A chờ Lock 2), Lock 2 → Thread B (B giữ Lock 2), Thread B → Lock 1, Lock 1 → Thread A".
- Xác minh kỹ thuật: theo định nghĩa resource-allocation graph (Silberschatz, OS Concepts).

### F8. 039: race condition chỉ được giải thích qua "preempt giữa hai lệnh", bỏ qua trường hợp chạy song song thật trên nhiều core
- Mức độ: Thấp
- Loại: 4
- Bài/route: Concurrency & Deadlock — /phase/phase5/concurrency-deadlocks
- Vị trí: L22 (§3 "scheduler… có thể preempt thread sau bước 1 hoặc bước 2"), key takeaway L156.
- Người đọc mắc ở đâu: kết luận dễ rút ra là "nếu không bị preempt (hoặc máy 1 core, hoặc vòng lặp ngắn) thì không có race". Trên đa nhân, hai thread chạy LOAD cùng lúc trên hai core mà không cần preempt nào — đúng tình huống của code `SharedArrayBuffer` ở 037.
- Đề xuất sửa: thêm 1 câu cuối §3: "Trên máy nhiều core còn tệ hơn: hai thread có thể chạy LOAD cùng một lúc trên hai core khác nhau, không cần scheduler can thiệp."
- Xác minh kỹ thuật: không cần.

### F9. 039 nhắc 2PL, serializability, transaction, `FOR UPDATE` (phase7) và CSMA/CD (phase6) như kiến thức đã có
- Mức độ: Thấp
- Loại: 7
- Bài/route: Concurrency & Deadlock — /phase/phase5/concurrency-deadlocks
- Vị trí: L78 (`SELECT … ORDER BY id FOR UPDATE`), L118 (conservative/strict 2PL, serializability), L123 (CSMA/CD, slot time).
- Người đọc mắc ở đâu: đây là các thuật ngữ của bài 048/051 và phase6; người đọc tuần tự chưa biết. Gây cảm giác "thiếu bài".
- Đề xuất sửa: gắn nhãn "(sẽ học ở Phase 7 — ACID/Isolation)" hoặc rút gọn câu 2PL thành 1 câu trực giác.
- Xác minh kỹ thuật: không cần.

### F10. 041/054: dùng p99/tail latency, SLO mà không giải thích; p99 phải tới 064 (phase8) mới được định nghĩa
- Mức độ: Thấp
- Loại: 2, 7
- Bài/route: CPU Scheduling — /phase/phase5/cpu-scheduling; Caching và search store — /phase/phase7/caching-and-search-stores
- Vị trí: cpu-scheduling.json:L8 (intro "p99 latency tăng vọt"), L27 (bảng metric "p99", "SLO"); caching-and-search-stores.json:L8.
- Người đọc mắc ở đâu: metric chính của cả phần "oversubscription làm hỏng tail latency" (L99) dựa vào việc hiểu p99; bảng metric định nghĩa mọi metric khác nhưng không định nghĩa p99.
- Đề xuất sửa: thêm vào hàng "Deadline / tail latency" của bảng L27: "p99 = mức latency mà 99% request nhanh hơn — tức 1/100 request chậm nhất".
- Xác minh kỹ thuật: không cần.

### F11. 042: "page"/"block" bị dùng cho 3–4 thứ khác nhau mà không cảnh báo
- Mức độ: Trung bình
- Loại: 2, 6
- Bài/route: File System — /phase/phase5/file-systems
- Vị trí: file-systems.json:L56 (page cache), L99 (§19 SSD: "NAND flash được ghi theo **page** 4–16 KiB… erase **block** vài MiB"), L51 (block của file system 4 KiB); 038 vừa dạy page = khối 4 KB của bộ nhớ ảo; 052 tiếp tục "page 8 KB" của database (L22) và "page table của buffer pool" (xem F17).
- Người đọc mắc ở đâu: sau 038, người học hiểu "page" = đơn vị bộ nhớ ảo. Ở §19 "page không thể ghi đè tại chỗ, phải xóa cả block chứa nó" dễ bị hiểu là page RAM/page cache hoặc block của ext4 — trong khi đó là page/erase block *bên trong chip NAND*, ẩn sau FTL.
- Đề xuất sửa: đầu §19 thêm: "Lưu ý: 'page' và 'block' ở đây là đơn vị *vật lý bên trong chip flash*, khác với page bộ nhớ ảo (bài 038), page cache, hay block 4 KiB của file system — FTL che giấu chúng khỏi hệ điều hành."
- Xác minh kỹ thuật: không cần.

### F12. 042: ví dụ `dd` gọi 198 MB/s là "tốc độ RAM"
- Mức độ: Thấp
- Loại: 5
- Bài/route: File System — /phase/phase5/file-systems
- Vị trí: explanation code §11 ([L?], từ EN).
- Người đọc mắc ở đâu: RAM copy nhanh cỡ GB/s; con số 198 MB/s chỉ chậm hơn "tốc độ thiết bị thật" 2.5 lần nên người đọc có thể kết luận sai rằng RAM chỉ nhanh hơn đĩa vài lần.
- Đề xuất sửa: "đó là tốc độ ghi vào page cache (bị giới hạn bởi VM và chính `dd`), chưa phải tốc độ đĩa".
- Xác minh kỹ thuật: CHƯA XÁC MINH số đo cụ thể; nhận xét dựa trên băng thông RAM điển hình.

### F13. 047 dùng index, `index-only scan`, `BEGIN/ROLLBACK`, isolation level như đã biết — các khái niệm này nằm ở 048/051
- Mức độ: Trung bình
- Loại: 2, 7
- Bài/route: SQL query & join — /phase/phase7/sql-queries-and-joins
- Vị trí: sql-queries-and-joins.json:L27 (keyset pagination "dùng một index trên (created_at, id)"), L85 (EXPLAIN: "BEGIN; … ROLLBACK;", `work_mem`), L104 ("phá index-only scan", "expression index"); quiz q6 L179/L186 (phương án "isolation SERIALIZABLE", lời giải "ở mức READ COMMITTED mặc định").
- Người đọc mắc ở đâu: 021 (phase3) có giới thiệu B+ tree như "index database" nhưng chưa nói index là gì với một bảng SQL, khi nào planner dùng nó, "index-only scan" là gì. Quiz q6 nhắc READ COMMITTED khi transaction còn chưa được dạy.
- Đề xuất sửa: ở §4 (L27) thêm 1 câu: "**Index** là một cấu trúc sắp xếp sẵn (thường là B+ tree — xem 021) giúp DB nhảy thẳng tới các dòng khớp thay vì đọc cả bảng; bài [ACID, Transaction & Index] đi sâu." Trong lời giải q6 bỏ cụm "READ COMMITTED mặc định" hoặc trỏ tới 051.
- Xác minh kỹ thuật: không cần.

### F14. 048: "heap" mang nghĩa thứ ba (tệp lưu bảng) mà không giải thích
- Mức độ: Trung bình
- Loại: 2, 6
- Bài/route: ACID, Transaction & Index — /phase/phase7/acid-indexes
- Vị trí: acid-indexes.json:L60 ("vị trí vật lý của các dòng khớp (heap tuple)"), L65 ("pointer tới dòng trong heap (ctid)"), L74 ("không cần chạm vào heap"), L88 ("fetch từng dòng heap"), quiz q10 L232.
- Người đọc mắc ở đâu: người học đã gặp "heap" là vùng nhớ cấp phát động (008, 037) và heap là cấu trúc cây ưu tiên (017). Ở đây heap = file chứa các dòng của bảng, không theo thứ tự. Không có định nghĩa → toàn bộ lập luận "index-only scan nhanh vì không chạm heap" bị mờ.
- Đề xuất sửa: tại L60 thêm: "(Trong PostgreSQL, **heap** là tên của file chứa chính các dòng của bảng, xếp không theo thứ tự nào — không liên quan tới heap bộ nhớ hay cấu trúc dữ liệu heap.)"
- Xác minh kỹ thuật: đúng theo thuật ngữ PostgreSQL (heap relation).

### F15. 048: phép so sánh Durability = "sổ cái cất ở nơi khác, nhà hàng cháy rụi vẫn còn" gợi ý sai rằng WAL chống được mất cả máy
- Mức độ: Thấp
- Loại: 4
- Bài/route: ACID, Transaction & Index — /phase/phase7/acid-indexes
- Vị trí: acid-indexes.json:L17.
- Người đọc mắc ở đâu: WAL nằm trên cùng server/đĩa; nó cứu khỏi crash/mất điện, không cứu khi đĩa hỏng/máy cháy (đó là việc của replication/backup — 050, 052 PITR). Người học có thể nghĩ "có WAL là không cần backup".
- Đề xuất sửa: đổi thành "ghi vào một cuốn sổ chống cháy *ngay trong quầy* trước khi làm gì khác — mất điện, máy POS treo thì vẫn đọc lại được; còn muốn sống sót khi cả nhà hàng cháy thì cần bản sao ở chi nhánh khác (replication/backup)".
- Xác minh kỹ thuật: không cần.

### F16. 049: "fact" và "event" đều dịch là "sự kiện"
- Mức độ: Trung bình
- Loại: 6
- Bài/route: Normalization & Data Modeling — /phase/phase7/normalization-and-data-modeling
- Vị trí: normalization-and-data-modeling.json:L8 ("mỗi sự kiện (fact) chỉ nằm ở một chỗ"), L17 (analogy), L36, L41, L70 ("một sự kiện, một chỗ"), L70 ("sự kiện CDC/outbox"), L70 (fact table "mỗi dòng là một sự kiện"), L75 ("event log"). EN có 21 lần fact/facts và 5 lần event/events; bản vi có 20 lần "sự kiện".
- Người đọc mắc ở đâu: tiếng Việt "sự kiện" mặc định là *event*. Câu chủ đề "mỗi sự kiện chỉ lưu một lần" đọc như "mỗi event lưu một lần"; đến phần denormalize, "sự kiện CDC" (event) và "một sự kiện được lưu ở ba nơi" (fact) dùng cùng từ → mất mạch.
- Đề xuất sửa: dịch *fact* thành "**dữ kiện**" (hoặc "thông tin (fact)") xuyên suốt bài, giữ "sự kiện" cho *event*. Ví dụ L8: "mỗi dữ kiện (fact) chỉ nằm ở một chỗ".
- Xác minh kỹ thuật: đã đối chiếu EN bằng grep.

### F17. 052: "page table của buffer pool" trùng tên với page table của MMU vừa học ở 038
- Mức độ: Trung bình
- Loại: 2, 7
- Bài/route: Bên trong tầng lưu trữ của database — /phase/phase7/database-storage-internals
- Vị trí: database-storage-internals.json:L27 (bước 2: "kiểm tra **page table** của buffer pool (một hash map…)").
- Người đọc mắc ở đâu: sau 038, "page table" = cấu trúc phần cứng/OS dịch địa chỉ ảo. Ở đây là một hash map phần mềm của DB. Người đọc có thể tưởng database tra page table của OS/MMU.
- Đề xuất sửa: "kiểm tra **bảng tra của buffer pool** (một hash map từ mã page tới slot buffer — đừng nhầm với page table của bộ nhớ ảo ở bài 038)".
- Xác minh kỹ thuật: không cần.

### F18. 052: mô tả B+ tree "leaf chứa toàn bộ dữ liệu (key, value)" trộn mô hình InnoDB với PostgreSQL mà không nói
- Mức độ: Trung bình
- Loại: 4, 5
- Bài/route: Bên trong tầng lưu trữ của database — /phase/phase7/database-storage-internals
- Vị trí: database-storage-internals.json:L36 ("toàn bộ dữ liệu thực nằm ở leaf node", "Leaf node: lưu mọi cặp (key, value)"), quiz q2 L161/L168 ("Leaf node chứa toàn bộ dữ liệu (key, value) thực… internal node… không chứa dữ liệu dòng thực nào"); trong khi intro L8 và bài 048 L65 nói PostgreSQL lưu bảng ở heap, leaf index chỉ chứa key + ctid.
- Người đọc mắc ở đâu: không rõ "value" là cả dòng (InnoDB clustered) hay chỉ con trỏ tới heap (index PostgreSQL). Người học sẽ nghĩ index PostgreSQL chứa cả dòng → hiểu sai vì sao có "Index Scan" (phải fetch heap) khác "Index Only Scan".
- Đề xuất sửa: ở §6 thêm: "'value' ở leaf tùy engine: với bảng clustered của InnoDB/SQLite, value là *cả dòng*; với index của PostgreSQL, value chỉ là con trỏ `ctid` tới dòng trong heap." Sửa q2 thành "leaf chứa các entry (key + value/con trỏ dòng)".
- Xác minh kỹ thuật: theo tài liệu PostgreSQL (B-tree index tuples chứa heap TID) và InnoDB clustered index.

### F19. 052: key takeaway nói "ghi ngẫu nhiên tốn kém do split page" trái với chính phần giải thích
- Mức độ: Thấp
- Loại: 5
- Bài/route: Bên trong tầng lưu trữ của database — /phase/phase7/database-storage-internals
- Vị trí: takeaway L137 vs §6 L36 ("Split tương đối hiếm; nguồn write amplification chính… là mỗi page bị sửa đều được ghi lại toàn bộ tại một vị trí ngẫu nhiên").
- Đề xuất sửa: takeaway → "ghi tốn kém vì mỗi thay đổi nhỏ cuối cùng buộc ghi lại cả page ở vị trí ngẫu nhiên (split chỉ thỉnh thoảng)".
- Xác minh kỹ thuật: không cần.

### F20. 050: quiz q3 và code nói R+W>N "đảm bảo strong consistency", còn prose và takeaway nói không phải
- Mức độ: Trung bình
- Loại: 5
- Bài/route: SQL vs NoSQL & định lý CAP — /phase/phase7/sql-nosql-cap
- Vị trí: sql-nosql-cap.json:L131 (q3 "tổ hợp tối thiểu nào **đảm bảo strong consistency**"), code §15 comment "true → strong consistency" ([L?] EN); trái với L54 ("vẫn chưa tự động là linearizable: sloppy quorum, clock skew…") và takeaway L98 ("chỉ riêng quorum thì chưa phải linearizability").
- Người đọc mắc ở đâu: hai thông điệp ngược nhau trong cùng bài; quiz củng cố đúng hiểu lầm mà prose cảnh báo.
- Đề xuất sửa: q3 đổi thành "…bảo đảm mọi lần đọc giao với lần ghi mới nhất (quorum overlap)?"; comment code đổi "strong consistency" → "read and write quorums overlap".
- Xác minh kỹ thuật: theo tài liệu Cassandra (QUORUM/QUORUM không đủ linearizable; cần LWT/Paxos) — khớp với prose của bài; CHƯA XÁC MINH bằng web.

### F21. 051: `xmin`/`xmax` dùng cho hai thứ khác nhau (của dòng và của snapshot) trong cùng một đoạn
- Mức độ: Trung bình
- Loại: 2, 6
- Bài/route: Transaction Isolation Levels — /phase/phase7/transaction-isolation-levels
- Vị trí: transaction-isolation-levels.json:L50 (§9: định nghĩa xmin/xmax *của dòng*, rồi ngay sau "mọi xid nhỏ hơn `xmin` *của nó* [snapshot]…, từ `xmax` *của nó* trở lên…"); code §16 ([L?] EN) "xmin = lowest xid still in progress".
- Người đọc mắc ở đâu: vừa học xmin = "transaction tạo ra phiên bản dòng", câu sau xmin lại = "xid đang chạy nhỏ nhất của snapshot". Quy tắc visibility (so xmin của dòng với snapshot) trở nên không thể theo dõi.
- Đề xuất sửa: gọi rõ "`snapshot.xmin` / `snapshot.xmax`" (hoặc "mốc dưới/mốc trên của snapshot") và thêm câu "(trùng tên với cột của dòng nhưng là thứ khác)". Đồng thời thống nhất thời điểm chụp snapshot RR: L41 nói "tại câu lệnh đầu tiên", L50 nói "theo lúc bắt đầu transaction".
- Xác minh kỹ thuật: theo PostgreSQL `pg_current_snapshot()` (format xmin:xmax:xip_list) — đúng như code.

### F22. 051 walkthrough step 7 "RR + FOR UPDATE: Bob chờ Alice xong" bỏ sót rằng ở Repeatable Read Bob sẽ nhận lỗi 40001; và mâu thuẫn mức isolation với 048
- Mức độ: Thấp
- Loại: 5, 7
- Bài/route: Transaction Isolation Levels — /phase/phase7/transaction-isolation-levels
- Vị trí: transaction-isolation-levels.json:L100 (step 7 "Ở Repeatable Read… Transaction của Bob giờ phải chờ Alice xong thay vì hành động dựa trên snapshot cũ"); 048 acid-indexes.json code §19 dùng cách này ở **READ COMMITTED** và giải thích PostgreSQL đánh giá lại hàng.
- Người đọc mắc ở đâu: người đọc nghĩ sau khi chờ, Bob đọc được dữ liệu mới và tự từ chối; thực tế ở RR, PostgreSQL abort Bob với "could not serialize access due to concurrent update" → app vẫn phải retry. Hai bài dạy hai mức khác nhau cho cùng kỹ thuật.
- Đề xuất sửa: step 7 nói rõ "ở Read Committed (như bài 048): Bob chờ, rồi đọc lại thấy chỉ còn 1 bác sĩ; ở Repeatable Read: Bob chờ rồi bị abort 40001 và phải retry".
- Xác minh kỹ thuật: theo tài liệu PostgreSQL mục 13.2.2 (SELECT FOR UPDATE ở RR gặp hàng đã bị transaction khác cập nhật và commit → serialization error) — đối chiếu theo hiểu biết, chưa mở trang web trong phiên này.

### F23. 053: takeaway khuyên "định tuyến analytics sang… read replica" trong khi §15 nói read replica chỉ "câu giờ"
- Mức độ: Thấp
- Loại: 5
- Bài/route: OLTP vs OLAP — /phase/phase7/oltp-vs-olap
- Vị trí: oltp-vs-olap.json:L94 vs L78.
- Đề xuất sửa: takeaway → "…sang một warehouse chuyên dụng (read replica chỉ là giải pháp tạm ở quy mô nhỏ)".
- Xác minh kỹ thuật: không cần.

### F24. 054: hướng dẫn TTL tự mâu thuẫn; callout "cache poisoning" nói ngược chính nó
- Mức độ: Thấp
- Loại: 5, 6
- Bài/route: Caching và search store — /phase/phase7/caching-and-search-stores
- Vị trí: caching-and-search-stores.json:L31 ("Quá ngắn (ví dụ 5 giây): cache gần như không giúp gì" ngay trên "5–30 giây…" và "1–10 s cho bộ đếm, tồn kho, giá"); L145 (callout: câu 1 coi cache kết quả rỗng là "cache poisoning", câu 2 lại bảo "hãy chủ động cache null"; trong khi code §9 cache "not found" 30 s). Quiz q10 L270 nói refresh_interval -1 "trì hoãn bước **flush** này" trong khi §19 L128 phân biệt refresh ≠ flush.
- Người đọc mắc ở đâu: không biết 5 s là "vô dụng" hay "đúng cho giá/tồn kho"; "cache poisoning" trong bảo mật là chèn nội dung độc hại — dùng tên này cho "cache lỗi" gây nhầm; refresh vs flush bị đảo sau khi vừa học phân biệt.
- Đề xuất sửa: bullet "Quá ngắn" → "quá ngắn *so với tần suất đọc* (key được đọc 1 lần/phút mà TTL 5 s)…"; callout đổi tiêu đề "Đừng cache *lỗi*" và viết: "Cache kết quả rỗng hợp lệ ('user không tồn tại') với TTL ngắn là tốt; nhưng đừng cache *lỗi* ('database đang sập')". q10: "flush" → "refresh".
- Xác minh kỹ thuật: đã đối chiếu EN — các lỗi có sẵn trong bản EN.

## Recurring patterns in this batch
- **Tham chiếu tới khái niệm dạy sau (prerequisite đảo thứ tự)** — 037 (page table/TLB/CoW trước 038; user/kernel mode trước 040), 040 (fd trước 042, libc không bao giờ dạy), 039 (2PL/serializability/`FOR UPDATE` trước phase7), 047 (index/transaction/isolation trước 048/051), 049/051/052 (OLTP trước 053), 041/054 (p99 trước 064).
- **Một thuật ngữ nhiều nghĩa không cảnh báo** — page (bộ nhớ ảo 038 / page cache 042 / NAND page 042 / DB page 052), page table (MMU 038 / buffer pool 052), heap (vùng nhớ / cấu trúc dữ liệu / file bảng 048), xmin/xmax (dòng / snapshot 051), "sự kiện" = fact & event (049), TLS (thread-local storage ở 037 vs TLS mạng phase6).
- **Prose có cảnh báo, nhưng quiz/takeaway/comment code nói tuyệt đối hoặc ngược lại** — 038 q10, 050 q3, 052 takeaway split, 053 takeaway read replica, 054 TTL/cache poisoning/q10, 039 callout victim.
- **Đổi mô hình/engine giữa chừng không báo** — 039 walkthrough thread → DB transaction; 052 B+ tree InnoDB vs PostgreSQL; 038 32-bit → 48-bit; 051 vs 048 RR vs RC cho cùng kỹ thuật FOR UPDATE.

## Cross-batch notes
- p99/percentile: dùng ở 041, 054 nhưng chỉ được định nghĩa ở 064 (phase8 observability-basics). Batch phase8 nên kiểm tra có nên chuyển định nghĩa lên sớm.
- "file descriptor" được dùng ở 037, 039, 040, 043, 045 nhưng định nghĩa ở 042 — batch phase6 (043/045) cũng thừa hưởng vấn đề nếu không link về 042.
- "libc" không được định nghĩa ở bất kỳ bài 001–040 nào (grep).
- Lost update được dạy hai lần: 039 (thread, LOAD/ADD/STORE) và 048/051 (DB) — nhất quán, nhưng 039 không link sang 051 và ngược lại; nên nối hai bài.
- Write-skew "bác sĩ trực" xuất hiện ở 048 (code §19, RC + FOR UPDATE) và 051 (walkthrough, RR + FOR UPDATE) với hai mức isolation khác nhau (F22).
- 050 và 054 dựa vào consistency models/replication/CRDT ở phase14 (link `/phase/phase14/...`); 037/039/040 dựa vào phase15 (concurrency-vs-parallelism, async-event-loop, lock-free). Batch phase14/15 nên kiểm tra định nghĩa linearizability/quorum có khớp 050 (C của CAP = linearizability, R+W>N ≠ linearizable).
- 037 giải thích scheduling/MLFQ ngắn gọn theo cách mâu thuẫn với 041 (F3); nếu batch khác có bài "Concurrency vs Parallelism" nhắc lại MLFQ/CFS thì nên đối chiếu.
- 042 journaling được ví với WAL của database (phase7) — mô tả 042 và 048/052 nhất quán (redo từ checkpoint, commit record).

## Tóm tắt 3 dòng
1. Lỗi nặng nhất là thứ tự kiến thức: 040 xây cả bài quanh "fd" và "libc" (fd chỉ được định nghĩa ở 042, libc không bao giờ được định nghĩa); 037 giải thích process/thread bằng page table/TLB trước bài Virtual Memory; 047/049/051/052 dùng index/transaction/OLTP trước khi được dạy.
2. Nhiều thuật ngữ trùng tên mà không cảnh báo (page ×4 nghĩa, page table, heap, xmin/xmax, "sự kiện" vừa là fact vừa là event ở 049) khiến người tự học ghép nhầm khái niệm giữa OS và DB.
3. Một số quiz/takeaway mâu thuẫn với chính phần giải thích: 038 q10 (đáp án đúng lệch lời giải, nhiễu chứa đúng từ khóa), 050 q3 (quorum = strong consistency), 037 vs 041 (MLFQ), 039 (victim "rẻ nhất"), 054 (TTL 5 s, cache poisoning).
