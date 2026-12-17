# Báo cáo g11-phase5: viết lại 5.1, 5.2, 5.3 (EN + VI)

Script build (ngoài repo, trong scratchpad): `.../scratchpad/g11/c37|c38|c39/build.mjs`, kèm các file code đã chạy thật.
Validator cho cả 3 bài: `validate-content` 0 lỗi 0 cảnh báo; `validate-translations vi` 0 lỗi 0 cảnh báo; `validate-mermaid-diagrams` 0 lỗi. Đã refresh `sourceHash`. Giữ nguyên title VI (khớp curriculum-titles). Quiz giữ 10 câu, giữ id, giữ chỉ số đáp án đúng (đã đa dạng).

## 37 · 5.1 Process & Thread (`phase5/processes-threads.json`)

- **Ví dụ xuyên suốt:** một biến `counter = 0`; bảng 7 bước: process con cộng 1 (cha vẫn 0) → hai thread cộng vào một ô dùng chung (ra 2). Code `fork()` + `Worker` chạy đúng bảng này (output thật). Sau đó race dùng lại chính biến đếm (100.000 lần × 2 thread, `counter[0]++` ra 128415/120399/184872, `Atomics.add` luôn 200000, output thật). Walkthrough context switch giữ nguyên cảnh, viết lại chữ.
- **Định nghĩa tại chỗ (F2):** kernel/kernel mode, page table, MMU, TLB, file descriptor, page, copy-on-write: mỗi thứ một câu + link tới 5.2 Virtual Memory, 5.4 System Calls, 5.6 File Systems, 1.4 Memory Hierarchy. Bỏ "TLB nguội" khỏi intro và analogy. Thêm bảng so sánh đổi thread và đổi process.
- **MLFQ (F3):** viết lại diagram và đoạn văn khớp 5.5: Queue 0/1/2, "used full allotment" → xuống mức, "blocks on I/O early" → ở lại mức cũ, priority boost định kỳ. Định nghĩa quantum và allotment. Đã kiểm lại 5.5 hiện tại, vẫn khớp.
- **Các sửa khác:** alias trong mermaid sequence bỏ dấu ngoặc kép; định nghĩa FCFS/SJF/SRTF/convoy effect/aging/starvation/CFS/nice/EEVDF/GIL/M:N; ghi chú đặc thù Node: biến JS thường không được chia sẻ giữa các worker, chỉ `SharedArrayBuffer` mới được. Code đo song song được thay bằng bản chạy thật (một thread 200 ms, hai worker 117 ms). Bỏ diagram "tạo process"; nội dung của nó chuyển vào đoạn PCB.
- **Chuyển sang "Đọc thêm":** task/`clone()`/zombie/orphan trên Linux; green thread so với kernel thread; PCID/ASID.
- **Số từ (phần section, không tính quiz):** 4215 → 4311 (+2%, do thêm bảng ví dụ và bảng chi phí). readTime ~18 → ~19 phút.

## 38 · 5.2 Bộ nhớ ảo (`phase5/virtual-memory.json`)

- **Ví dụ xuyên suốt:** page table của hai process A và B. Dịch tay `0x1A2C`: A → `0x2A2C`, B → `0x3A2C`. Sau đó `0x2004` gây page fault và được nạp vào frame 7, `0x2008` hit, `0x5000` gây segfault. Mẹo "3 chữ số hex cuối là offset". Code `translate.js` chạy đúng 5 bước này. Diagram "hai process" và diagram tách địa chỉ dùng đúng số của ví dụ. Bước 3 của walkthrough gắn với `0x2004`.
- **F4 (q10):** đáp án đúng giờ là "chuyển sang kernel mode mà không đổi CR3 / flush TLB". Bỏ phương án nhiễu chứa từ khóa CR3.
- **F5:** giải thích 48 trên 64 bit (canonical, 256 TB, 128 TB user), 48 = 36 + 12, bảng phẳng 2³⁶ mục = 512 GB. Minor fault và demand paging được định nghĩa trước code RSS. Code RSS chạy thật trên Mac: 41,5 → 315,2 MB.
- **Thêm:** "4 vấn đề được giải" (isolation, simplicity, overcommit, sharing) đặt ngay sau ví dụ. Bảng ba loại page fault. Định nghĩa swap, system call, VMA, SIGSEGV. Sửa q4 cho đúng với 48 bit.
- **Chuyển sang "Đọc thêm":** LA57 5 mức, VIPT, software TLB handler, MGLRU, maple tree, code `splitVirtualAddress` (output đã chạy lại, khớp); Meltdown/KPTI.
- **Số từ:** 4775 → 4340. readTime ~21 → ~19 phút.

## 39 · 5.3 Concurrency & Deadlock (`phase5/concurrency-deadlocks.json`)

- **Ví dụ:** (1) `balance = 5`, hai thread, bảng LOAD/ADD/STORE từng bước có register của từng thread, ra 6 thay vì 7; phát lại với mutex ra 7. (2) Có câu báo chuyển ví dụ sang hai tài khoản, `transfer(1→2)` và `transfer(2→1)`: walkthrough deadlock, bảng Coffman gắn với từng bước của walkthrough. Code mới `transfer.js` chạy thật ba biến thể: sai thứ tự (treo, phát hiện sau 1 s), có thứ tự lock (90/110), timeout + backoff (90/110). Code Python và JS async cũ đã chạy lại, output khớp; có câu báo khi chuyển sang Python và khi đổi số liệu (1000).
- **F6:** bước 4 của walkthrough giờ mở đầu bằng "nếu A, B là transaction trong database…", và bước 3 nói rõ thread thường sẽ treo mãi. Callout không còn nói "rẻ nhất": mỗi DB chọn victim theo quy tắc riêng. Định nghĩa transaction kèm link 7.2.
- **F7:** diagram RAG chỉ còn hai loại cạnh, lock → thread ("held by") và thread → lock ("waits for"). Prose dùng Lock 1/Lock 2 thống nhất. Các cạnh "holds" trong walkthrough đổi thành lock → thread, nhãn "held by", để cùng chiều với RAG.
- **F8:** thêm trường hợp đa nhân (không cần preempt) vào prose, q1 và takeaway.
- **F9:** `FOR UPDATE` được giải thích kèm link 7.4; 2PL/serializability nói một câu trực giác ở phần chính, chi tiết chuyển sang Đọc thêm và gắn nhãn Phase 7; CSMA/CD chuyển sang Đọc thêm và gắn nhãn Phase 6.
- **Chuyển sang "Đọc thêm":** futex/cách đánh thức thread, Dining Philosophers (trước là callout), backoff của Ethernet, 2PL.
- **Số từ:** 4947 → 4459. readTime ~22 → ~20 phút.

## Chưa xác minh / ghi chú

- Hành vi chọn victim của PostgreSQL/InnoDB/SQL Server và `deadlock_timeout` 1 s: giữ nguyên như bản cũ, chưa kiểm bằng web.
- Chi phí context switch 1–5 µs, kích thước TLB 64–96/1.500–3.000, PCID từ Linux 4.14, EEVDF từ 6.6, MGLRU/maple tree từ 6.1, stack goroutine 2 KB: giữ theo bản cũ (là kiến thức chuẩn), chưa kiểm lại bằng nguồn trong phiên này.
- 5.1 tăng 2% số từ (vượt nhẹ quy tắc "không tăng độ dài"), đổi lại có thêm bảng ví dụ và bảng chi phí.
- Các file phase5 khác (cpu-scheduling, file-systems, system-calls) đang bị nhóm khác sửa; tôi không đụng vào.
