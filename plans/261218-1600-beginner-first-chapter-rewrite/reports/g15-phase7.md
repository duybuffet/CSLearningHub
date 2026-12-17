# g15-phase7 — báo cáo viết lại (051–054)

Cách làm: mỗi bài có một build script Node (EN + VI song song, dùng chung `lib.mjs` kiểm tra số section/step/option khớp nhau), chạy lại script → refresh hash → 3 validator. Mọi code JS mới đều chạy thật bằng `node`, output dán nguyên văn. SQL được kiểm trên PostgreSQL 14 dựng tạm trong scratchpad (2 session psql song song), lệnh Redis kiểm trên Redis 7.0.11.

## 051 transaction-isolation-levels
- **Ví dụ xuyên suốt**: một bảng `accounts(id 1, balance 100)`; T1 nạp +10, T2 là báo cáo đọc 3 lần. Bảng 5 bước so sánh Read Uncommitted / Read Committed / Repeatable Read (dirty read ở bước 3, non-repeatable read ở bước 5). Sau đó đổi ví dụ (có báo trước) thành hai lần nạp tiền → lost update (100 → 120 thay vì 130); rồi mở rộng nhiều dòng cho phantom/read skew; cuối cùng ví dụ bác sĩ trực cho write skew (walkthrough giữ nguyên 8 bước).
- **Code mới**: bộ mô phỏng MVCC (`xmin`/`xmax`, snapshot low:high:running) chạy đúng ví dụ ở RC và RR, output thật. Giữ SQL "Lost update fixes".
- **Chuyển sang "Đọc thêm"**: cùng tên level ở MySQL/Oracle/SQL Server; bên trong SSI (ww/wr-dependency, dangerous structure Cahill–Fekete, SIREAD lock, READ ONLY DEFERRABLE); SQL soi MVCC (`pg_current_snapshot`, `pg_stat_*`).
- **Audit đã sửa**: F21 (xmin/xmax của dòng vs của snapshot → đặt tên "mốc dưới/mốc trên", ghi chú trùng tên; thống nhất RR chụp snapshot ở *câu lệnh đầu tiên*; comment SQL `pg_current_snapshot` sửa theo); F22 (walkthrough bước 7: RC → Bob chờ rồi kiểm tra lại, chỉ còn 1 dòng; RR → Bob chờ rồi nhận 40001 — **đã chạy thật trên PG14 xác nhận cả hai**); thứ tự kiến thức (định nghĩa SQLSTATE, invariant, write set, ORM, exponential backoff, tuple, xid, pg_dump; bỏ "OLTP" khỏi bài).
- **Đã kiểm trên PG14**: lost update ở RR → `could not serialize access due to concurrent update`; write skew ở Serializable → abort lúc COMMIT; FOR UPDATE ở RC/RR; RC đọc lại thấy 110; định dạng `pg_current_snapshot()`.
- **Chưa kiểm**: hành vi MySQL InnoDB/Oracle/SQL Server (giữ nguyên nội dung gốc, không có server để thử).
- **Số từ EN**: 5519 → 5364; readTime ~23 min (tính lại theo 230 từ/phút).
- **Validator**: content 0/0, mermaid 0 failed, translations 0/0.

## 052 database-storage-internals
- **Ví dụ xuyên suốt**: `UPDATE orders SET status='shipped' WHERE id = 42`, đơn 42 nằm ở page 17; bảng 6 bước (index → buffer pool miss → dirty page → WAL LSN 1001 → COMMIT fsync → checkpoint). Walkthrough WAL giữ 7 bước, đổi tag "page 42" → "page 17" cho khớp sequence diagram. Phần LSM có ví dụ thứ hai (báo trước): put/flush/get/delete/tombstone/compaction trên key 42, 7, 9, 5.
- **Code mới**: mini LSM tree (MemTable, SSTable, tombstone, compaction), output thật khớp bảng. Hai SQL pageinspect/bt_metap chuyển xuống "Đọc thêm" và **đã chạy trên PG14** (sửa comment: `level` = số tầng trên leaf, height = level + 1).
- **Chuyển sang "Đọc thêm"**: torn page (full-page write, doublewrite); fsync/group commit/`synchronous_commit`/`fsync=off`; chi tiết eviction (clock-sweep, midpoint LRU, ring buffer); xid wraparound/FREEZE; TWCS/FIFO/UCS; hai khối SQL soi page/index.
- **Audit đã sửa**: F17 (đổi "page table của buffer pool" → "bảng tra của buffer pool", ghi rõ không phải page table của Virtual Memory); F18 (bảng entry ở leaf: InnoDB/SQLite = cả dòng, PostgreSQL = `ctid` vào heap; giải thích Index Scan vs Index Only Scan; sửa q2 và lời giải); F19 (takeaway: tốn kém vì ghi lại cả page ở vị trí ngẫu nhiên, split chỉ thỉnh thoảng); F11 phần liên quan (page DB khác page bộ nhớ ảo/page cache); OLTP/OLAP định nghĩa một dòng + link 053; q6 lời giải theo snapshot thay vì "timestamp".
- **Chưa kiểm**: PostgreSQL 18 bật data checksum mặc định (đã làm mềm: "kiểm tra tài liệu phiên bản của bạn"); các con số khuếch đại (ghi rõ là ước lượng).
- **Số từ EN**: 6341 → 6177; readTime ~27 min.
- **Validator**: 0 lỗi, 0 cảnh báo (cả 3).

## 053 oltp-vs-olap
- **Ví dụ xuyên suốt**: bảng `orders` 4 dòng (Alice/Bob/Carol/Dan), hai truy vấn Q1 (`WHERE id = 3`) và Q2 (`SUM(amount)` = 514) so trên row store vs column store; cột `status` dùng lại cho dictionary + run-length encoding. Diagram row/column vẽ lại đúng dữ liệu ví dụ.
- **Code mới**: script lưu bảng theo hai cách, đếm giá trị đọc/số chỗ ghé, mã hóa cột status; output thật. SQL OLTP/OLAP + partition DDL đã kiểm cú pháp trên PG14.
- **Chuyển sang "Đọc thêm"**: dbt model (code); toàn bộ phần công cụ (Snowflake, BigQuery, Redshift, DuckDB, ClickHouse, Parquet, dbt); lakehouse và độ mới dữ liệu.
- **Audit đã sửa**: F23 (takeaway: read replica chỉ là giải pháp tạm ở quy mô nhỏ, đưa analytics sang warehouse chuyên dụng). Thêm định nghĩa read replica/primary, SIMD, CDC, Kafka (link Phase 8), 3NF/update anomaly (link 049), data lake, embedding không dùng. Thêm bảng "OLTP vs OLAP" làm bước khái quát hóa.
- **Chưa kiểm**: chi tiết sản phẩm cloud (giá, giới hạn Time Travel, năm ra mắt) — giữ như gốc, thêm câu "kiểm tra tài liệu hiện hành".
- **Số từ EN**: 4831 → 4462; readTime ~19 min.
- **Validator**: 0 lỗi, 0 cảnh báo.

## 054 caching-and-search-stores
- **p99** được định nghĩa ngay ở intro ("mốc mà 99% request hoàn thành; 1/100 chậm nhất lâu hơn") + link Observability Basics.
- **Ví dụ 1**: key `user:1001`, TTL 300, dòng thời gian 5 request (giây 0 miss, 10 hit, 60 đổi tên → DEL, 61 miss, 400 hết hạn → miss). Walkthrough 7 bước viết lại theo đúng mốc giây; bước stampede báo rõ là đổi sang key khác. Code mô phỏng cache-aside với đồng hồ giả, output thật (3 truy vấn DB cho 4 lần đọc).
- **Ví dụ 2** (báo trước): 3 sản phẩm, dựng inverted index bằng tay (bảng posting list), query "wireless keyboards" → AND {1}, OR {1,2,3}, BM25. Code inverted index + BM25 (k1 1.2, b 0.75, IDF kiểu Lucene) cho điểm 0,940 / 0,470 / 0,470 — prose dùng đúng số này. Diagram pipeline vẽ lại theo ví dụ.
- **Chuyển sang "Đọc thêm"**: Redis persistence/replication/I/O thread/Cluster; Memcached, giấy phép Valkey/OpenSearch, W-TinyLFU, vector/hybrid search (gộp hai callout info cũ).
- **Audit đã sửa**: F24 đầy đủ — bullet TTL "quá ngắn *so với tần suất đọc*" (kèm phản ví dụ giá đọc 1.000 lần/giây), callout đổi thành "Cache kết quả rỗng, đừng cache lỗi" (khớp code cache "not found" 30 s), q10 "flush" → "refresh" và nêu rõ refresh ≠ flush; F10 (p99). Định nghĩa thêm: hit/miss, stale, invalidation, Zipf, Morris counter, fencing token, shard/replica/node, segment, translog, embedding, HNSW, RAG, GIN (link 048).
- **Đã kiểm**: SQL full-text search trên PG14 (rank 0,998; trigram sim 0,625 — ghi vào lời giải); Redis 7.0: `ZINCRBY`, `ZRANGE … REV WITHSCORES`, `SET NX EX`, mặc định `noeviction`, `maxmemory-samples 5`.
- **Chưa kiểm**: code ioredis và Elasticsearch client (cần server/module; ghi rõ "không chạy ở đây"); thông tin giấy phép Redis 8 / Valkey (giữ như gốc, thêm "kiểm tra điều khoản hiện hành").
- **Số từ EN**: 7504 → 6191; readTime ~27 min.
- **Validator**: 0 lỗi, 0 cảnh báo.

## Ghi chú chung
- Chỉ sửa 8 file: `src/content/phase7/{051–054}.json` và bản `vi/` tương ứng. Không đụng file khác, không chạy git làm đổi trạng thái.
- Quiz giữ đủ 10 câu, id ổn định, đáp án đúng phân bố đa dạng ở cả 4 bài.
- Build script nằm trong scratchpad của phiên (không commit).
