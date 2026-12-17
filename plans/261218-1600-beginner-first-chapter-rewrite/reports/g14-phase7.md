# Báo cáo g14-phase7 (chương 47–50)

Build script (không nằm trong repo): scratchpad `g14/build47.mjs` … `build50.mjs` + `lib.mjs`. Số từ = phần chữ EN của các section (không tính quiz, không tính code block).

## 47 — SQL Queries & Joins (`phase7/sql-queries-and-joins.json`)
- **Ví dụ xuyên suốt:** hai bảng customers/orders cũ. Thêm walkthrough 8 bước chạy một query `JOIN → WHERE amount > 40 → GROUP BY city → HAVING sum > 100 → SELECT → ORDER BY → LIMIT 1` (kết quả `Hanoi | 2 | 130.00`), kèm bảng trace số dòng sau từng mệnh đề. Thêm mục "Your first query" (alias, WHERE, ORDER BY, LIMIT) trước walkthrough.
- **Chuyển sang "Đọc thêm":** phân trang keyset/ORDER BY xác định; EXPLAIN + ba thuật toán join (kèm sơ đồ). Mục "Common mistakes" thành callout thực hành.
- **Audit F13 đã sửa:** định nghĩa index ngay ở intro (link 3.x Balanced Search Trees, 7.2); `BEGIN/ROLLBACK` được giải thích tại chỗ + link 7.2; bỏ "index-only scan" trần trụi (đổi thành "index-only tricks (next chapter)"); định nghĩa expression index, `work_mem`, sargable, round trip, CTE, semi-join, aggregate, race condition (link 5.x Concurrency), atomic, idempotent, sequence. Quiz q6: bỏ phương án SERIALIZABLE và câu "READ COMMITTED mặc định", thay bằng "BEGIN … COMMIT tường minh".
- **Đã kiểm chứng:** chạy lại toàn bộ SQL của bài trên PostgreSQL 14 (transaction rollback) — mọi bảng kết quả khớp; chạy `node` đoạn N+1/injection — output khớp.
- **Chưa kiểm chứng:** plan EXPLAIN (1M × 100k) giữ nguyên, đã ghi "your numbers will differ"; các mốc phiên bản (PG15 hash_mem_multiplier 2.0, MERGE PG15/RETURNING PG17, MySQL 8.0.18) theo kiến thức, không chạy được trên PG14.
- **Số từ:** 5009 → 5250 (+5%, do walkthrough + bảng trace). readTime ~24 min.
- **Validator:** content 0/0, translations 0/0, mermaid 0 failed.

## 48 — ACID, Transactions & Indexes (`phase7/acid-indexes.json`)
- **Ví dụ xuyên suốt:** chuyển 100 từ A (500) sang B (200). Walkthrough 8 bước (App, Reader, DB engine, WAL, Table file/heap): BEGIN → trừ A (RAM + bản ghi WAL) → người đọc khác vẫn thấy 500 (isolation/MVCC) → cộng B (sập lúc này = không có commit record → atomicity) → COMMIT + fsync → COMMIT OK khi file bảng vẫn cũ → checkpoint → sập và replay (durability). Bảng trace theo cột RAM/WAL/file bảng/người đọc. Code mới chạy thật: bảng `accounts` với `CHECK (balance >= 0)`, lần chuyển 600 thất bại và cả khoản +600 của B bị hủy. Thêm phần lần theo tra key 45 trên sơ đồ B+ tree.
- **Chuyển sang "Đọc thêm":** write skew (bác sĩ trực) + code; các loại index khác (Hash/GIN/GiST/BRIN).
- **Audit F14 đã sửa:** định nghĩa **heap** = file bảng PostgreSQL, nói rõ khác heap bộ nhớ (2.x) và heap cấu trúc dữ liệu (3.x); định nghĩa ctid, page; leaf entry tùy engine (PostgreSQL key+ctid, InnoDB clustered).
- **Audit F15 đã sửa:** analogy đổi thành "sổ chống cháy đặt ngay tại quầy"; nói rõ WAL không cứu khi mất đĩa/cả máy → cần replication/backup (link 7.4).
- **F22 (liên chương):** phần FOR UPDATE ghi rõ "ở Read Committed", và thêm câu: ở Repeatable Read query đang chờ sẽ lỗi 40001 (link 7.5) — khớp với hướng sửa của 7.5.
- **Khác:** định nghĩa fsync (link 5.x File Systems), checkpoint, VACUUM, DDL, snapshot, anomaly, 2 cách hiện thực atomicity; index-only scan nêu thêm visibility map; EXPLAIN không lặp lại phần join của 7.1.
- **Đã kiểm chứng:** code chuyển khoản chạy trên PostgreSQL 14, output/lỗi trong comment là thật. **Chưa chạy:** code write skew (cần hai session đồng thời) và code index (chỉ là DDL minh họa; comment đã đổi thành "can run as an Index Only Scan").
- **Số từ:** 3635 → 4127 (+14%, do walkthrough + trace + định nghĩa audit yêu cầu; đã cắt lặp ở atomicity/consistency/EXPLAIN/callout). readTime ~18 min.
- **Validator:** content 0/0, translations 0/0, mermaid 0 failed.

## 49 — Normalization & Data Modeling (`phase7/normalization-and-data-modeling.json`)
- **Ví dụ xuyên suốt:** bảng tính đăng ký học (Ana, Ben, CS101, MA201) đưa lên đầu bài ngay sau analogy. Walkthrough 7 bước tách bảng: UNF → 1NF (enrollment + student_phone) → tìm dữ kiện lặp → 2NF (student, course) → 3NF (department) → BCNF (teaching) → join dựng lại. Bảng trace "số dòng lưu 'Computer Science'" qua từng giai đoạn.
- **Sắp xếp lại:** ví dụ + walkthrough → FD (thêm định nghĩa superkey/candidate key tại chỗ) → normal forms chính xác (gộp và rút gọn hai section 1NF/2NF + 3NF/BCNF cũ) → FD checker → callout phỏng vấn → ER modeling → keys → final schema. Báo rõ chuyển `instructor` (tên) → `instructor_id` (surrogate) ở diagram và code.
- **Chuyển sang "Đọc thêm":** zero-downtime migrations (expand/contract).
- **Audit F16 đã sửa:** VI dùng **"dữ kiện"** cho fact xuyên suốt (intro, analogy, ER, anomaly, BCNF, denormalize, takeaways, quiz, tagline); "sự kiện" chỉ còn ở CDC/outbox event và fact table "mỗi dòng là một sự kiện".
- **Khác:** định nghĩa OLTP/OLAP (link 7.7), CDC, TOAST.
- **Đã kiểm chứng:** FD checker chạy bằng node khớp comment; final schema + soft delete/JSONB chạy trên PostgreSQL 14, lỗi và kết quả khớp comment. **Chưa kiểm chứng:** `uuidv7()` PG18 (giữ nguyên câu cũ).
- **Số từ:** 5275 → 5606 (+6%). readTime ~24 min.
- **Validator:** content 0/0, translations 0/0, mermaid 0 failed.

## 50 — SQL vs NoSQL & the CAP Theorem (`phase7/sql-nosql-cap.json`)
- **Ví dụ xuyên suốt:** một giá trị `x` trên 3 replica (N=3, W=2, R=2). Walkthrough 8 bước: ghi x=7 (C lỡ) → đọc R=2 ra 7 (quorum overlap) → đọc R=1 ra 5 (eventual consistency) → partition → CP trả lỗi → AP trả 5 và nhận x=9 cục bộ → nối lại, LWW làm mất 7. Bảng trace + 3 bài học. Code quorum viết lại để chạy đúng walkthrough (output thật trong comment).
- **Chuyển sang "Đọc thêm":** PACELC; distributed SQL/NewSQL (tách khỏi phần relational). Bỏ sơ đồ ACID trùng với 7.2 (khái niệm vẫn nằm ở 7.2).
- **Audit F20 đã sửa (theo yêu cầu điều phối):** q3 giờ hỏi "R, W nhỏ nhất để mọi read quorum chồng lấn write quorum mới nhất", lời giải nói rõ chồng lấn ≠ linearizability và vì sao (sloppy quorum, lệch đồng hồ, ghi dở dang, Cassandra LWT/Paxos). Comment code đổi "strong consistency" → "quorums overlap … NOT linearizability". Takeaway và callout phỏng vấn nhắc lại điều này.
- **Khác:** định nghĩa replica, N/W/R, version, partition, availability zone, leaderless vs primary-replica (báo chuyển mô hình), 2PC, ERP/CRM, LSM tree (link 7.6), consistent hashing (link 8.x), O(1) (link Hash Tables), sloppy quorum/hinted handoff, version vector, CRDT, Paxos (link 14.x).
- **Đã kiểm chứng:** cả ba đoạn JS chạy bằng node, output khớp. **Chưa kiểm chứng:** phân loại PACELC của MongoDB, Aurora DSQL (giữ nguyên câu cũ).
- **Số từ:** 3154 → 3776 (+20%). Tăng chủ yếu do walkthrough/trace/thuật ngữ mới (bài cũ không có ví dụ chạy tay); đã rút analogy và vài đoạn. readTime ~16 min.
- **Validator:** content 0/0, translations 0/0, mermaid 0 failed.

## Ghi chú chung
- Chỉ sửa 8 file EN+VI của 4 chương; đã chạy refresh-overlay-hash cho cả 4. SQL kiểm chứng trong schema/transaction tạm trên DB `postgres` cục bộ, đã DROP/ROLLBACK.
- Cả 4 chương đều dài hơn bản cũ (5–20%) vì thêm walkthrough + bảng trace bắt buộc; không cắt khái niệm nào. Nếu cần ép về đúng độ dài cũ, chỗ dễ cắt nhất: mục "Isolation" của 7.2 (đã có bài 7.5) và các họ NoSQL ở 7.4.
