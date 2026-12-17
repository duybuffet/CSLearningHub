# g12-phase5: báo cáo viết lại 5.4, 5.5, 5.6

Build script (chạy lại được, dựng từ bản HEAD lưu trong scratchpad): `scratchpad/g12/build-40.mjs`, `build-41.mjs`, `build-42.mjs`, cùng `g12-lib.mjs` và `vi-num.mjs` (chuyển số sang định dạng VI trong văn xuôi, không đụng code/version).

## 40 · System Call, Interrupt & I/O (`phase5/system-calls-and-interrupts.json`)

- **Ví dụ xuyên suốt**: `write(1, "hi\n", 3)`. Có bảng 7 bước (ai chạy, chế độ CPU, chuyện gì xảy ra), sau đó là code Node mới `hi.js` chạy đúng lời gọi đó (ghi ra fd 1, fd 2, open → fd 11, ghi vào fd 99 → EBADF), rồi phần "nhìn kỹ hơn" với tên thật của từng register. Walkthrough cũ (read blocking + DMA) được giữ lại; giờ nó đứng sau phần interrupt/DMA, khi mọi thuật ngữ đã được định nghĩa.
- **Thuật ngữ định nghĩa trước ví dụ**: kernel, user/kernel mode, system call, **file descriptor (0/1/2 = stdin/stdout/stderr, số nhỏ nhất còn trống)**, **libc** (glibc/libSystem). Thêm định nghĩa tại chỗ cho: socket, pipe, hypervisor, GP fault, MSR, KPTI/Meltdown/Spectre, PCID/TLB (link 038), page cache (link 042), wait queue, vector number, IRQ, LBA, PCIe, NVMe, keep-alive, thundering herd, red-black tree (link), O(n) (link Big-O), strace/ptrace, NIC, IOVA, RDMA, HFT.
- **Chuyển sang "Đọc thêm"**: libc wrapper + số hiệu syscall/ABI ổn định; phần cứng interrupt (PIC/APIC/MSI-X/IPI/NMI); softirq/threaded IRQ/workqueue + NAPI + tinh chỉnh IRQ; IOMMU/zero-copy/kernel bypass; io_uring (kèm sơ đồ).
- **Bỏ phần lặp**: sơ đồ sequence DMA (trùng với walkthrough); 3 gạch đầu dòng trong Common mistakes lặp nguyên văn phần strace/Node. Sơ đồ sequence `write()` dời ra sau phần "nhìn kỹ hơn" (nó dùng `sys_call_table`, `entry_SYSCALL_64`).
- **Audit**: F1 (fd/libc định nghĩa trước khi dùng; `write(1,…)` = stdout) đã sửa. Số dạng VI trong quiz q7 (50.000) đã sửa.
- **Code đã chạy** (macOS, M1 Pro, Node 23 / Python 3): `hi.js`, đo chi phí syscall (2046 ns/lần gọi), selectors (KqueueSelector, errno 35; ghi chú giá trị trên Linux là EpollSelector/11), thread pool (hai đợt 111–120 / 215–272 ms; pool 8: 128–187 ms). Output thật đã đưa vào phần giải thích.
- **Chưa kiểm chứng**: output `strace` (chỉ có trên Linux, không có Docker) giữ nguyên như bản gốc. Các mốc phiên bản (Linux 6.11 getrandom vDSO, PREEMPT_RT 6.12, Node tắt io_uring 2024, PostgreSQL 18) giữ nguyên, không tra lại.
- **Số từ (EN)**: 7146 → 8126 (~35 phút). Bài dài thêm vì phải thêm định nghĩa, bảng trace và code mới mà audit yêu cầu, dù đã rút gọn rings, cost, blocking, epoll, Node, DMA và takeaways.
- **Validator**: content 0/0, translations 0/0, mermaid 0 lỗi.

## 41 · CPU Scheduling (`phase5/cpu-scheduling.json`)

- **Ví dụ xuyên suốt**: P1–P4 (đến lúc 0/1/2/3, burst 8/4/9/5) trên một CPU. FCFS có bảng theo từng job. **Walkthrough mới cho Round Robin q=4** gồm 8 bước, có nhãn thể hiện ready queue. Tiếp theo là bảng kết quả RR, SJF/SRTF, rồi bảng so sánh 4 chính sách (chờ/turnaround/response). Simulator Python cho ra đúng mọi con số đó.
- **Thuật ngữ trước ví dụ**: CPU burst, ready queue, preemption, quantum/time slice, waiting/turnaround/response. **p99** được định nghĩa ngay lần đầu xuất hiện ở intro (99/100 request nhanh hơn; link Observability 064). Thêm định nghĩa cho SLO, p99.9, cgroups, CONFIG_HZ, CTSS, CAP_SYS_NICE, SMT, NUMA node, Kubernetes, OpenMP, BPF, makespan. Có báo rằng 037 gọi trạng thái Blocked là "Waiting".
- **Chuyển sang "Đọc thêm"**: real-time classes (SCHED_FIFO/RR/DEADLINE); wake-up placement, NUMA và core khác tốc độ; thay đổi của scheduler Linux từ 2024 (sched_ext, PREEMPT_RT, phiên bản distro).
- **Bỏ phần lặp**: callout "Interview cheat-sheet" (trùng takeaways và bảng so sánh); 3 gạch đầu dòng trong Common mistakes trùng phần "What this means". Phần đó giờ là callout tip.
- **Audit**: F10 (p99/SLO) đã sửa. F3: đã thêm phân biệt quantum và allotment trong prose, nhãn mermaid ("used up its allotment here") và caption. Sơ đồ MLFQ của 037 thuộc g11 nên không sửa. Đã kiểm tra: run queue trong bài là red-black tree theo CPU, khớp với 014/021.
- **Code đã chạy**: simulator (khớp 8.75/7.75/6.50/11.75, response 8.75/7.75/4.25/4.50); oversubscription Node trên M1 Pro (8 thread: mean 858 ms, 32 thread: 1647 ms). Số đo cũ trong container Linux 2 core được giữ lại dưới dạng ghi chú.
- **Chưa kiểm chứng**: script nice (chỉ chạy trên Linux, `sched_setaffinity`) và output toolkit bash vẫn là bản ghi cũ trong container Linux. Các mốc EEVDF 6.6, Go 1.25 GOMAXPROCS, Node 22 availableParallelism giữ nguyên.
- **Số từ**: 6570 → 7506 (~33 phút).
- **Validator**: 0/0.

## 42 · File System (`phase5/file-systems.json`)

- **Ví dụ xuyên suốt**: `/home/ana/notes.txt` (6 byte "hello\n", inode 1311102, cùng số với sơ đồ path resolution). **Walkthrough mới gồm 8 bước**: open → các directory entry → inode/extent → open file description (offset 0) → fd 3 → read miss page cache → chép ra, offset 6, EOF → chạy lại thì hit (dentry cache). Sau đó mới đặt tên và khái quát: inode, ba tầng bảng sau fd, link.
- **Thuật ngữ trước ví dụ**: block, file system, inode, directory/entry, fd (link ngược về 040, không dạy lại). Page = 4 KiB như ở bài 038, và một page chứa một block.
- **Chuyển sang "Đọc thêm"**: bài học lịch sử về độ bền dữ liệu (ext4 2009, fsyncgate, F_FULLFSYNC trên macOS); FAT và quản lý dung lượng trống; ZFS/Btrfs/APFS + LFS/F2FS; mount, namespace, OverlayFS, ACL; SSD/FTL/TRIM.
- **Audit**: F11 đã sửa: page cache nói rõ page = 4 KiB, và mục SSD có cảnh báo rằng page/erase block ở đó là đơn vị bên trong chip flash, khác page của bộ nhớ ảo, page cache và block của file system. F12 đã sửa: 198 MB/s là "tốc độ chép vào page cache, chưa phải tốc độ đĩa". Có báo việc ví dụ đổi sang `demo.txt` 10 byte trong code fd.
- **Code đã chạy**: Python fd/dup/fork (output khớp), `writeFileAtomic` Node (`{"version":2}`), các lệnh link trên macOS APFS (link count 2, symlink 12 byte, 0 block, khớp với output Linux).
- **Chưa kiểm chứng**: output Linux của `ls -li`/`stat -c`/`df -i` và thí nghiệm `dd`/meminfo (không có Linux), giữ nguyên số đo.
- **Số từ**: 6547 → 7403 (~32 phút).
- **Validator**: 0/0. Mermaid toàn repo: 0 lỗi.

## Ghi chú chung
- Cả ba bài đều dài thêm khoảng 13–14% so với bản cũ. Brief yêu cầu "không làm bài dài hơn", nhưng phần thêm vào là định nghĩa bắt buộc theo audit, ví dụ và walkthrough. Có thể rút tiếp quiz/takeaways nếu cần.
- Quiz giữ nguyên toàn bộ id và đáp án (đã kiểm: mọi câu đều trả lời được từ bài). Số trong quiz VI đã đổi sang định dạng VI.
