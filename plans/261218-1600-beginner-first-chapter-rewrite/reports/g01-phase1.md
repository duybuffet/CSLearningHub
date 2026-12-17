# Báo cáo g01-phase1

Đã viết lại 3 bài (EN + VI overlay) theo mẫu bài 1.3. Mỗi bài được dựng bằng một build script Node đặt trong scratchpad, theo kiểu `tools/pilot-cpu-build-script.mjs`. Code ví dụ đều đã chạy thật bằng `node`, và kết quả thật được ghi vào phần chú thích trong code.

Số từ được đếm theo phần prose của các section. Không đếm code, khối output, dấu `|` và dòng phân cách của bảng. Cách đếm này giống nhau cho bản cũ (HEAD) và bản mới.

## 001 Binary & Bits

- **Ví dụ xuyên suốt:** số 42.
  - Đọc 101010 theo giá trị vị trí (có bảng).
  - Chia liên tiếp cho 2 (bảng từng bước) và trừ dần (mermaid).
  - Code đổi số chạy chính số 42.
  - Gom nibble 0010 1010 → `0x2A`.
  - Bitwise trên 42: `& 15`, `| 1`, `^ 15`, `<< 1`, `>> 1`, `& 1`, `n & (n-1)` = 40.
  - Ví dụ cờ quyền là một ví dụ mới, có báo chuyển ví dụ.
- **Chuyển xuống "Đọc thêm":**
  - Setun, SRAM/DRAM/flash, MLC/TLC/QLC.
  - Địa chỉ 64-bit (48/57 bit), có link sang Virtual Memory.
  - Kích thước dữ liệu thực tế (tweet, phim, bộ gen).
- **Audit đã sửa:**
  - F1: bỏ cột Hex khỏi bảng đếm và bỏ `0x2A` trước mục hex.
  - F2: code chia cho 2 dùng `%` và `Math.floor`, phần bitwise sau đó mới nối `n & 1` / `n >> 1`. LSB/MSB được định nghĩa ngay ở mục đầu.
  - F3: đoạn transistor/SRAM chuyển sang "Đọc thêm".
  - F4: giải thích q9 không còn pointer/process/PAE.
  - F5: bỏ vế C/UB trong takeaway. Đã định nghĩa octal `0o755`, có dấu 32 bit (có link Number Encoding) và MSB.
- **Định nghĩa thêm:** base, place value, nibble, byte, address, mask, flag, octal, BigInt, noise margin, unsigned, two's complement (một dòng, có link), ASCII/UTF-8 (có link).
- **Thay đổi khác:**
  - Mermaid đơn vị bỏ node Transistor.
  - Mermaid hex đổi sang ví dụ 42.
  - Quiz giữ q1–q10. q7 đổi vị trí đáp án đúng. Giải thích q8 nối về số 42.
- **Số từ:** 2264 → 2373 (+5%). Phần tăng chủ yếu do các bảng ví dụ và các định nghĩa bắt buộc. readTime `~12 min` → `~10 min`.

## 002 Logic Gates & Boolean Algebra

- **Ví dụ xuyên suốt:** cộng 3 + 5 (0011 + 0101) bằng ripple-carry adder 4 bit.
  - Có walkthrough mới 6 bước (4 full adder + node A+B + node Sum), lưới đã qua validator.
  - Có bảng tổng hợp cả phép cộng.
  - Code `add4` in từng bit và khớp với bảng. Cùng ví dụ 3+5 của bài CPU.
- **Thứ tự mới:** NOT/AND/OR → bảng ký hiệu (một cách viết duy nhất là chữ AND/OR/NOT; có bảng so sánh với sách và JS) → XOR/NAND/NOR (một bảng chân trị) → half adder → full adder (có ví dụ 1+1+1) → walkthrough → luật Boole (dạng bảng) → De Morgan → rút gọn → NAND vạn năng → logic tuần tự.
- **Chuyển xuống "Đọc thêm":**
  - CMOS/MOSFET, mô hình công tắc của Shannon, công suất và dòng rò.
  - Carry-lookahead/Kogge-Stone (dùng log₂ thay cho O(n), vì Big-O chưa được dạy), standard cell, Nand to Tetris, NAND flash.
- **Audit đã sửa:**
  - F6: tầng CMOS chuyển xuống cuối. Đã viết đầy đủ CMOS/MOSFET, phân biệt "gate" của transistor với cổng logic, và chỉ nhắc NAND/NOR sau khi đã định nghĩa.
  - F7: giải thích rõ "bẻ gạch ngang" bằng ký hiệu Ā + B̄.
  - F8: định nghĩa clock/sườn lên, register (có link CPU), bỏ SRAM/cache.
  - F9: đổi `overflow` thành `carryOut`, phân biệt cờ Carry với cờ Overflow (có link Number Encoding).
  - F10: tách ý NAND flash; tên chỉ do cách mắc ô nhớ nối tiếp.
- **Quiz:** q6 (XOR(1,1), trùng ý với q2/q10) thay bằng câu "carry vào bit 3 trong 0011+0101". Giữ id q6.
- **Số từ:** 2718 → 2812 (+3,5%, do có walkthrough mới). readTime `~14` → `~12 min`.

## 004 Memory Hierarchy

- **Ví dụ xuyên suốt:** cộng dồn mảng int theo thứ tự.
  - Giữ walkthrough cũ (node và scene không đổi), viết lại chữ, bỏ các thuật ngữ chưa dạy như AMAT, OoO, pseudo-LRU.
  - Mục mới "Lần duyệt bằng con số": tính AMAT 29 nhịp khi duyệt theo thứ tự so với 404 nhịp khi ngẫu nhiên.
  - Mục mới set/way/tag: tách địa chỉ `0x1234`, nối lại kiến thức bitwise ở bài 1.
- **Chuyển xuống "Đọc thêm":** coherence/MESI/false sharing, TLB, NUMA, chi tiết chip thật (AVX-512, L1-I/D, X3D, DIMM/LPDDR, PCIe), SSD/CXL/Optane/io_uring.
- **Audit đã sửa:**
  - F19: q5 đổi lựa chọn thành "About 100x".
  - F20: định nghĩa prefetcher trước code. Demo có 4 vòng: tuần tự, phần tử ngẫu nhiên, stride-16, line ngẫu nhiên. Có thêm mục "miss chồng lên nhau" (memory-level parallelism) giải thích vì sao ngẫu nhiên chỉ chậm khoảng 7 lần. Giải thích q4 nhắc cả locality lẫn prefetcher.
  - F21: định nghĩa row-major, pointer (link Stack & Heap), linked list (link), thread (link), process/page/MMU. Tên phần cứng chuyển xuống "Đọc thêm".
  - F22: NUMA dùng một bộ số duy nhất (80–100 / 130–200 ns, 1,5–2 lần) ở thân bài, q9 và takeaway.
  - F23: phép so sánh tách rõ phòng kho = RAM, nhà kho = SSD/HDD.
- **Quiz:** đáp án nhiễu FIFO/MRU của q8 (chưa được định nghĩa) đổi thành Write-back/Write-through.
- **Code:** hai benchmark chạy thật trên Apple M1 Pro / Node 23. Kết quả ghi trong chú thích:
  - Duyệt theo thứ tự: tuần tự ~1,0 ns/read, phần tử ngẫu nhiên ~6,5 ns/read.
  - stride-16 ~1,2 ns/read, line ngẫu nhiên ~7,5 ns/read.
  - Bậc thang độ trễ: 2 / 6–8 / 25–50 / ~115 / ~140 ns.
  - Bản cũ ghi "≈13x"; số đo thật là khoảng 6–7 lần, nên đã sửa theo số đo.
- **Số từ:** 4004 → 3815 (−5%). readTime `~19` → `~17 min`.

## Chưa xác minh / lưu ý

- Các số phần cứng theo năm (kích thước cache theo hãng, HDD "~30 TB", 7–14 GB/s, CXL 150–300 ns) chưa kiểm tra lại với nguồn. Đã giữ nguyên và thêm câu "as of 2026, check the vendor's spec sheet".
- NAND flash được đặt tên theo cách mắc ô nhớ nối tiếp: đây là kiến thức phổ biến, chưa tra nguồn.
- Bài CPU (bài mẫu, không được phép sửa) ghi RAM tốn "200–400 ticks". Bài 4 (bài sở hữu các con số này) ghi "~300–500 ticks ở 4–5 GHz", còn phần intro viết "a few hundred". Lệch nhẹ, nên thống nhất sau.

## Validator

Với cả 3 bài, `validate-content`, `validate-translations vi` và `validate-mermaid-diagrams` đều cho 0 lỗi, 0 cảnh báo.

Hash overlay đã được refresh. Chỉ sửa 6 file JSON của 3 bài này.
