# Batch 01 — phase1 + phase2 (dump 001–013)

## Coverage
- 001 binary-and-bits — ĐÃ ĐỌC ĐỦ
- 002 logic-gates-boolean-algebra — ĐÃ ĐỌC ĐỦ
- 003 cpu-fetch-decode-execute — ĐÃ ĐỌC ĐỦ (đã đối chiếu thêm đoạn analogy + fetch bản EN)
- 004 memory-hierarchy — ĐÃ ĐỌC ĐỦ
- 005 number-encoding — ĐÃ ĐỌC ĐỦ
- 006 character-encoding — ĐÃ ĐỌC ĐỦ (lưu ý: dump gắn nhãn sai `[L?]` cho §9–§13; dòng vi thật: UTF-16 L50–51, diagram L55, UTF-32 L59–60, BOM L64–65, code L69–70)
- 007 program-execution — ĐÃ ĐỌC ĐỦ
- 008 memory-stack-heap — ĐÃ ĐỌC ĐỦ
- 009 recursion — ĐÃ ĐỌC ĐỦ
- 010 big-o-complexity — ĐÃ ĐỌC ĐỦ
- 011 functions-scope-closures — ĐÃ ĐỌC ĐỦ
- 012 object-oriented-programming — ĐÃ ĐỌC ĐỦ (đã đối chiếu analogy bản EN)
- 013 garbage-collection — ĐÃ ĐỌC ĐỦ

Mọi link nội bài trong batch (21 link) đều trỏ tới slug có thật trong order.tsv.

## Findings

### 001 — Binary & Bits — /phase/phase1/binary-and-bits

### F1. Hex xuất hiện trước khi được giải thích
- Mức độ: Trung bình
- Loại: 2
- Bài/route: Binary & Bits — /phase/phase1/binary-and-bits
- Vị trí: src/content/vi/phase1/week1-how-computers-work-binary-and-bits.json:L36 (bảng có cột "Hex" với A–F), L41 ("= 0x2A"), L45 (caption "0x2A"); hex chỉ được định nghĩa ở L55.
- Người đọc mắc ở đâu: bài đầu tiên của cả khóa; người mới thấy cột "Hex" có chữ A, B, C… và "0x2A" mà chưa biết hệ 16 là gì, `0x` là gì.
- Đề xuất sửa: bỏ cột Hex khỏi bảng L36 và bỏ "= 0x2A" ở L41/L45 (thêm lại ở mục hex L55, ví dụ "nhớ 42 = 101010₂ ở trên? Gom 4 bit: 0010 1010 = 0x2A"). Hoặc thêm một câu ở L36: "Cột Hex sẽ giải thích ở mục 'Hệ thập lục phân' bên dưới."

### F2. Toán tử bitwise dùng trước khi dạy
- Mức độ: Trung bình
- Loại: 2
- Vị trí: L41 ("về bản chất là `n & 1` rồi `n >>= 1`"), code_example §9 (`n & 1`, `n >>= 1`, giải thích "LSB trước"); `&`, `>>` chỉ được dạy ở L69.
- Người đọc mắc ở đâu: chưa biết `&`, `>>=`, LSB nên không hiểu vì sao "chia liên tiếp cho 2" lại thành `n & 1`.
- Đề xuất sửa: ở L41 viết "(trong code: lấy dư `n % 2`, rồi `n = Math.floor(n / 2)`; mục Bitwise bên dưới sẽ cho cách viết nhanh hơn `n & 1`, `n >> 1`)". Định nghĩa LSB/MSB một lần: "bit thấp nhất (LSB — least significant bit, ngoài cùng bên phải)".

### F3. Đoạn "transistor không phải là một bit lưu trữ" quá tải thuật ngữ cho bài số 1
- Mức độ: Trung bình
- Loại: 2
- Vị trí: L22 (đoạn cuối §3): SRAM, cache, DRAM, tụ điện, flash, MLC/TLC/QLC, "sửa lỗi", register — không cái nào được định nghĩa; register/cache chỉ dạy ở bài 003/004.
- Người đọc mắc ở đâu: 6–8 thuật ngữ mới trong một câu, ngay sau khi vừa học "bit".
- Đề xuất sửa: rút gọn thành "Một bit lưu trữ thường cần nhiều linh kiện (vài transistor, có khi thêm tụ điện); chi tiết ở bài Phân cấp bộ nhớ" hoặc gắn nhãn "Đọc thêm".

### F4. Địa chỉ ảo / paging / PAE / process / pointer trong bài 1 và trong giải thích quiz
- Mức độ: Trung bình
- Loại: 2, 7
- Vị trí: L64 ("địa chỉ ảo 48-bit… 57-bit với paging 5 cấp"), quiz q9 giải thích L197 ("pointer", "process", "PAE", "không gian ảo"). Virtual memory dạy ở phase5; pointer chỉ được định nghĩa ở bài 008 (L31).
- Người đọc mắc ở đâu: hiểu q9 cần biết "pointer" và "process" — chưa có.
- Đề xuất sửa: giải thích q9 chỉ cần "mỗi địa chỉ 32-bit có 2³² giá trị, mỗi giá trị chỉ tới 1 byte → 4 GiB"; chuyển phần 48/57-bit + PAE thành chú thích "đọc thêm" có link /phase/phase5/virtual-memory.

### F5. Những ý chỉ có ở key takeaways / chưa giải thích
- Mức độ: Thấp
- Loại: 2, 5
- Vị trí: L95 (takeaway "trong C, tràn số có dấu là undefined behaviour…") — thân bài không nói câu nào về C/UB; L69 `0o755` (hệ bát phân chưa từng nhắc); L69 "số nguyên có dấu 32-bit" (bù hai chỉ dạy ở bài 005); L79 "MSB" không định nghĩa.
- Đề xuất sửa: bỏ vế C/UB khỏi takeaway (đã có ở 005), thêm "(hệ bát phân — cơ số 8)" cạnh `0o755`, và "(MSB — bit trái nhất)" ở L79.

### 002 — Cổng logic & đại số Boole — /phase/phase1/logic-gates-boolean-algebra

### F6. Mục tầng transistor/CMOS đặt trước bảng chân trị, dùng NAND/NOR trước khi định nghĩa, và trùng chữ "gate"
- Mức độ: Trung bình
- Loại: 2, 6
- Vị trí: src/content/vi/phase1/week1-how-computers-work-logic-gates-boolean-algebra.json:L18 (MOSFET, cực **gate**/source/drain, CMOS, PMOS/NMOS, pull-up/pull-down, số transistor của NAND/NOR/AND); NAND/NOR chỉ được định nghĩa ở L23.
- Người đọc mắc ở đâu: (a) đọc "NAND: 2 NMOS nối tiếp…" khi chưa biết NAND là gì; (b) "gate" của transistor (cực điều khiển) trùng tên với "logic gate" (cổng logic) — người mới dễ nghĩ là một; (c) CMOS không bao giờ được viết đầy đủ.
- Đề xuất sửa: chuyển §2 xuống sau §3 (hoặc sau phần NAND vạn năng) và gắn "Đọc thêm"; thêm câu: "Lưu ý: *gate* ở đây là cực điều khiển của transistor, khác với *cổng logic* (logic gate) của cả bài." Viết đầy đủ "CMOS (Complementary MOS — dùng cặp transistor loại P và loại N bù nhau)".

### F7. Câu thần chú De Morgan dựa vào ký hiệu gạch ngang mà bài không hề dùng
- Mức độ: Trung bình
- Loại: 3, 5
- Vị trí: L37 ("bẻ gạch ngang, đổi toán tử"), quiz q3 giải thích L136; bài chỉ nhắc "A có gạch ngang phía trên" một lần ở L23, còn lại toàn viết NOT-A.
- Người đọc mắc ở đâu: không biết "gạch ngang" nào để "bẻ".
- Đề xuất sửa: thêm một dòng minh họa: "Viết NOT(A AND B) là một gạch ngang dài phủ trên A·B; bẻ đôi gạch ngang thành Ā và B̄, đồng thời đổi · thành + → Ā + B̄ = NOT-A OR NOT-B."

### F8. Logic tuần tự dùng clock/register/cache/ALU trước khi có
- Mức độ: Trung bình
- Loại: 2
- Vị trí: L65 (clock, sườn clock, register, SRAM/cache, ALU, bộ decode, critical path) — clock chỉ được giải thích ở bài 003 (L91), cache ở 004.
- Đề xuất sửa: thêm một câu định nghĩa: "Clock là một tín hiệu bật/tắt đều đặn (hàng tỷ lần/giây); mỗi lần nó chuyển từ 0 lên 1 (*sườn lên*) là một nhịp." Bỏ SRAM/cache khỏi đoạn này hoặc thêm "(sẽ gặp ở bài Phân cấp bộ nhớ)".

### F9. Code gọi carry-out là "overflow", mâu thuẫn với bài CPU và bài Mã hóa số
- Mức độ: Trung bình
- Loại: 5, 7
- Vị trí: code_example §15 (EN; trường `overflow: carry === 1`, giải thích "Carry Flag … phiên bản phần cứng của đầu ra `overflow`"). Bài 003 L18 và bài 005 L22/L46 phân biệt cờ **Carry** (tràn không dấu) với cờ **Overflow** (tràn có dấu).
- Người đọc mắc ở đâu: học ở đây "carry = overflow", hai bài sau lại nói đó là hai cờ khác nhau.
- Đề xuất sửa: đổi tên trường thành `carryOut` và câu giải thích thành "carry-out cuối cùng báo tràn **không dấu** — chính là cờ Carry; tràn **có dấu** dùng cờ Overflow riêng (bài Mã hóa số)".

### F10. "NAND flash … xây mọi thứ từ một thành phần nguyên thủy" dễ gây hiểu sai
- Mức độ: Thấp
- Loại: 4
- Vị trí: L70 (câu cuối).
- Người đọc mắc ở đâu: hiểu rằng bộ nhớ NAND flash được "xây từ cổng NAND" nhờ tính vạn năng. Thực ra flash mang tên NAND vì các ô nhớ được mắc nối tiếp giống mạng pull-down của cổng NAND, không phải vì nó được ghép từ cổng NAND.
- Đề xuất sửa: tách ý: "…là lý do những khóa học như Nand to Tetris xây cả máy tính từ một loại cổng. (Còn bộ nhớ NAND flash chỉ mượn tên vì cách mắc ô nhớ giống cổng NAND.)"
- Xác minh kỹ thuật: theo hiểu biết chung về cấu trúc NAND flash; CHƯA XÁC MINH bằng nguồn tra cứu trong phiên này.

### 003 — CPU & Fetch-Decode-Execute — /phase/phase1/cpu-fetch-decode-execute

### F11. Đoạn Register (và cả §2) dùng ISA, RISC, micro-op, clock, cache… trước khi định nghĩa — xác nhận ví dụ calibration và mở rộng
- Mức độ: Cao
- Loại: 2
- Vị trí: src/content/vi/phase1/week1-how-computers-work-cpu-fetch-decode-execute.json:L18 — đoạn Register: "ISA kiểu **load/store** (ARM, RISC-V, MIPS)", "x86… `add rax, [rbx]`… micro-op", "die", "word"; ISA chỉ được định nghĩa ở L101. Các chỗ khác cùng loại:
  - L18 ALU: "chu kỳ clock", "các cờ" → clock dạy ở L91, cờ ở bullet sau.
  - L18 Bus: "L1 cache… cache line 64 byte… memory controller" → cache dạy ở bài 004.
  - L32: "CPU có pipeline", "branch được nhảy", "L1 instruction cache", "cache miss" → pipeline ở L106, branch ở L46.
  - L37: "RISC", "CISC" — CISC được giải nghĩa, **RISC không bao giờ được viết đầy đủ trong thân bài**, nhưng quiz q7 (L208) hỏi chính chữ viết tắt RISC.
- Người đọc mắc ở đâu: đây là lần đầu người mới gặp CPU; ngay đoạn thứ hai đã có ~10 tên riêng chưa giải thích.
- Đề xuất sửa: đoạn Register chỉ giữ ý cốt lõi, đẩy phần ISA sang mục ISA. Ví dụ viết lại: "**Register**: vài chục ô nhớ cực nhanh nằm ngay trong CPU, mỗi ô chứa một số 32 hoặc 64 bit. ALU chỉ tính trên giá trị trong register, nên muốn cộng hai số đang ở RAM thì CPU phải *nạp* (load) chúng vào register trước, cộng, rồi *ghi* (store) kết quả về RAM. (Tùy kiến trúc tập lệnh — ISA, xem mục cuối — mà bước nạp này là lệnh riêng hay được gộp ngầm vào lệnh cộng.)" Thêm vào mục ISA (L101) dòng: "RISC = Reduced Instruction Set Computer (tập lệnh ít, đơn giản, dài cố định)". Câu 'clock' ở L18 đổi thành "(xong trong một nhịp đồng hồ — xem mục Clock)".

### F12. Fetch *lệnh* và đọc *dữ liệu* không được phân biệt rõ
- Mức độ: Cao
- Loại: 3, 5
- Vị trí: L32 (fetch: PC → MAR → bộ nhớ → MDR → IR); L46 (load: địa chỉ → MAR → READ → "Dữ liệu quay về qua MDR vào R1"); walkthrough step 5 L74 ("Nếu là lệnh load hay store thì ở bước này CPU sẽ dùng lại MAR và MDR"); diagram §7 (EN) mũi tên cuối "Memory read/write if needed"; callout Von Neumann L119 (lệnh và dữ liệu chung một bộ nhớ) chỉ xuất hiện ở cuối bài.
- Người đọc mắc ở đâu: cùng MAR, cùng MDR, cùng "đọc bộ nhớ" — người mới không thấy khác nhau giữa lấy *mã lệnh* tại địa chỉ PC (luôn xảy ra, kết quả vào IR) và đọc *dữ liệu* tại địa chỉ do chính lệnh tính ra (chỉ lệnh load, kết quả vào register thường). Walkthrough lại chỉ đi qua ADD (không đụng bộ nhớ), nên lần đọc dữ liệu không bao giờ được minh họa.
- Đề xuất sửa: (1) Đưa callout Von Neumann lên ngay trước §5. (2) Thêm vào cuối L32 một đoạn so sánh: "Lưu ý: ở pha fetch, thứ được đọc là **chính lệnh** (mã nhị phân của ADD, LOAD…), địa chỉ lấy từ **PC**, kết quả vào **IR**. Còn khi một lệnh *load* chạy ở pha execute, CPU đọc **dữ liệu** (con số mà chương trình cần), địa chỉ do lệnh **tự tính** (ví dụ R2+8), kết quả vào một **register thường** như R1. Cùng đi qua MAR/MDR, nhưng khác *đọc cái gì* và *đưa vào đâu*. Vì vậy một lệnh load chạm bộ nhớ hai lần: một lần để lấy chính nó, một lần để lấy dữ liệu." (3) Thêm walkthrough phụ hoặc 2 bước cho `LOAD R1, [R2+8]`.

### F13. Analogy nói PC chỉ vào "bước hiện tại" — trái với chính bài
- Mức độ: Cao
- Loại: 5
- Vị trí: L13 ("ngón tay chỉ vào bước hiện tại (Program Counter)"); mâu thuẫn với L18 bullet PC ("lệnh *tiếp theo*"), L115 (hiểu lầm "PC luôn trỏ vào lệnh hiện tại"), quiz q1 L142 và q10 L241. Bản EN cũng vậy ("finger pointing to the current step").
- Người đọc mắc ở đâu: ghi nhớ hình ảnh analogy trước, rồi làm sai q1/q10, hoặc thấy bài tự mâu thuẫn.
- Đề xuất sửa: "…một **cuốn sổ tay** ghi số dòng của bước *sẽ làm tiếp theo* (Program Counter). Vừa đọc xong một dòng, đầu bếp sửa ngay số trên sổ thành dòng kế tiếp — trước cả khi bắt tay làm." Có thể thêm "kho nguyên liệu" = dữ liệu cũng nằm trong RAM (nối với F12).

### F14. Trộn nhiều cú pháp assembly / mô hình máy mà không báo
- Mức độ: Trung bình
- Loại: 4
- Vị trí: L18 x86 `add rax, [rbx]`; L27 kiểu MIPS `add R1, R2, R3` (MIPS thật viết `$1`); L46 `LDR R1, [R2+8]`, `STR` (tên lệnh ARM nhưng cú pháp ARM thật là `[R2, #8]`), `BEQ`, `J` (MIPS); L106 `lw r1, 0(r2)` (MIPS); code §10 dùng định dạng riêng `[opcode, dest, src1, src2]` với `LOAD_IMM` (nạp hằng số, *không* đọc bộ nhớ) — dễ lẫn với "lệnh load" ở L46.
- Người đọc mắc ở đâu: tưởng đây là một ngôn ngữ assembly thống nhất; không biết LOAD_IMM khác lệnh load bộ nhớ.
- Đề xuất sửa: thêm một câu ở §4: "Bài dùng một cú pháp giả lập chung kiểu `LOAD R1, [R2+8]`; mỗi ISA thật viết khác (MIPS `lw $1, 8($2)`, ARM `ldr x1, [x2, #8]`, x86 `mov rax, [rbx+8]`)." Thống nhất mọi ví dụ trong bài theo cú pháp đó; trong code đổi `LOAD_IMM` → `SET` hoặc chú thích "LOAD_IMM nạp hằng số có sẵn trong lệnh, không đọc RAM".

### F15. Bảng field decode MIPS là định dạng I-type nhưng ví dụ ADD là R-type
- Mức độ: Trung bình
- Loại: 4, 5
- Vị trí: L37 (bit 31–26 opcode, 25–21 rs, 20–16 rt/rd, 15–0 immediate); walkthrough step 3 L66 ("opcode ở bit 31–26… phép ALU là ADD"); L27 ví dụ nhị phân `00000000001000100000000000100000`.
- Người đọc mắc ở đâu: nếu tự giải mã chuỗi ở L27 theo bảng L37 sẽ ra opcode 0 và "immediate" 0x0020 — không thấy ADD đâu. Trong MIPS thật, ADD là R-type: opcode = 000000, register đích ở bit 15–11, phép toán nằm ở field funct bit 5–0 (100000 = add).
- Đề xuất sửa: ghi rõ "đây là định dạng lệnh có hằng số (I-type)", thêm định dạng R-type (op | rs | rt | rd | shamt | funct) cho ADD, và sửa step 3 thành "opcode 000000 báo đây là lệnh register-register; field funct cho biết là ADD".
- Xác minh kỹ thuật: đã đối chiếu định dạng lệnh MIPS32 R-type/I-type (định dạng chuẩn); chuỗi ở L27 đúng là R-type `add $0,$1,$2`.

### F16. Walkthrough và code cùng ví dụ "3+5 ở địa chỉ 8" nhưng khác register
- Mức độ: Thấp
- Loại: 5
- Vị trí: walkthrough L54–L78 (`add R3, R1, R2`, R1=3, R2=5, sơ đồ R0–R15) vs code §10 (`ADD R2, R0, R1`, R0=3, R1=5, `R0-R7`).
- Đề xuất sửa: cho walkthrough dùng đúng chương trình trong code (lệnh ở địa chỉ 8 là `ADD R2, R0, R1`), để người đọc nối được hai phần.

### F17. "Hình minh họa" ở pha fetch trỏ tới walkthrough cách 4 mục
- Mức độ: Thấp
- Loại: 3
- Vị trí: L32 ("Walkthrough bên dưới…", "Có hai điểm hình minh họa không nói rõ") — walkthrough nằm ở §9 (L50), sau cả decode, execute và sequence diagram.
- Đề xuất sửa: chuyển walkthrough lên ngay sau §5, hoặc đổi thành "Hai điểm cần nhớ thêm về fetch:".

### F18. Interrupt/pipeline/clock: thuật ngữ OS và vi kiến trúc dày đặc, có acronym không bao giờ mở
- Mức độ: Thấp
- Loại: 2
- Vị trí: L91 (PLL, Dennard scaling, **ILP** — không mở rộng), L96 (page fault, kernel mode, system call, scheduler, process, preemptive multitasking), L106 (forwarding qua pipeline register EX/MEM, load-use, out-of-order, register renaming, superscalar, IPC).
- Đề xuất sửa: viết "ILP (Instruction-Level Parallelism — chạy song song nhiều lệnh)"; gắn nhãn "Đọc thêm" cho đoạn WAR/WAW/renaming và đoạn superscalar; ở L96 thêm "(process = một chương trình đang chạy; kernel = phần lõi hệ điều hành)".

### 004 — Phân cấp bộ nhớ — /phase/phase1/memory-hierarchy

### F19. Quiz q5 bắt chọn "50 lần" trong khi bài dạy "~100 lần"
- Mức độ: Trung bình
- Loại: 5
- Vị trí: src/content/vi/phase1/week1-how-computers-work-memory-hierarchy.json:L18 ("L1 nhanh hơn DRAM ~100 lần"), callout L124 ("L1 → DRAM là ~100 lần"); quiz q5 L191–198 (đáp án 2/10/50/1000, đúng = 50, giải thích "50–100 lần, 50 là gần nhất").
- Người đọc mắc ở đâu: nhớ đúng con số bài dạy (100) nhưng không có lựa chọn đó.
- Đề xuất sửa: đổi lựa chọn "50 lần" thành "khoảng 100 lần" (hoặc "50–100 lần"), sửa giải thích tương ứng.

### F20. Demo code thực chất minh họa *prefetch*, còn quiz q4 lại giải thích bằng "số miss gấp 16"
- Mức độ: Trung bình
- Loại: 5
- Vị trí: code_example §11 (EN code + explanation: stride-16 "miss" mỗi lần đọc mà vẫn rẻ ngang tuần tự nhờ prefetcher; bản random đọc *cùng* các line như stride-16, chỉ khác thứ tự); quiz q4 giải thích L187 ("truy cập ngẫu nhiên… số cache miss nhiều hơn ~16 lần"); khái niệm prefetcher chỉ được dạy sau đó, ở L96 mục 5.
- Người đọc mắc ở đâu: walkthrough dạy "1 miss rồi 15 hit", nhưng demo cho thấy loop miss mọi lần (stride-16) vẫn nhanh. Hai lời giải thích (số miss vs thứ tự/prefetch) xung đột.
- Đề xuất sửa: thêm một đoạn ngắn về hardware prefetcher *trước* code; trong giải thích q4 nói "vừa lãng phí 15/16 mỗi line, vừa khiến prefetcher không đoán được". Có thể thêm một phiên bản random trên *từng phần tử* để đối chiếu đúng với "1 miss/16".
- Xác minh kỹ thuật: CHƯA XÁC MINH bằng chạy đo (số liệu trong code là của tác giả).

### F21. Thuật ngữ dùng trước khi dạy / ngoài phạm vi
- Mức độ: Trung bình
- Loại: 2, 7
- Vị trí: L18 (die, AVX-512, renaming, DIMM, LPDDR, package, memory controller, PCIe, chiplet, "X3D", load-to-use); L27 "duyệt ma trận theo cột hay theo hàng" (row-major chỉ giải thích ở callout L128); L32 thread/false sharing; L41 "major page fault" (virtual memory ở L101), "lần theo pointer trong linked list" (pointer định nghĩa ở bài 008, linked list ở phase3); L96 mục 6.
- Đề xuất sửa: ở L27 thêm "(C/JS lưu ma trận theo từng hàng liền nhau, nên đi theo hàng là đi tuần tự)"; ở L41 thêm "(pointer = biến chứa địa chỉ của dữ liệu khác)"; gắn "Đọc thêm" cho các tên phần cứng trong bảng tầng.

### F22. Số liệu NUMA không thống nhất giữa thân bài, quiz và takeaway
- Mức độ: Thấp
- Loại: 5
- Vị trí: L110 (local ~80–100 ns, remote ~130–200 ns, "1.5–2 lần"); quiz q9 L242 (local ~60 ns, remote ~120–150 ns, "gấp 2 lần"); takeaway L139 ("~2 lần").
- Đề xuất sửa: dùng một bộ số duy nhất (ví dụ của L110) cho cả ba chỗ.

### F23. Analogy gộp RAM và ổ đĩa vào cùng "nhà kho"
- Mức độ: Thấp
- Loại: 3
- Vị trí: L17 ("Nhà kho là RAM hoặc ổ đĩa").
- Người đọc mắc ở đâu: bài nhấn mạnh DRAM→SSD chênh ~1000 lần, nhưng analogy coi hai thứ là một.
- Đề xuất sửa: "Phòng lưu trữ cuối hành lang = RAM; nhà kho đầu kia thành phố = SSD/HDD."

### 005 — Mã hóa số — /phase/phase1/number-encoding

### F24. "Mantissa" lúc là 52 bit, lúc là 53 bit
- Mức độ: Trung bình
- Loại: 6, 5
- Vị trí: src/content/vi/phase1/week3-data-representation-number-encoding.json:L60 ("Fraction/Mantissa (52 bit)… thực chất có 53 bit độ chính xác"), L69 ("Với 53 bit mantissa"), quiz q6 L181–188 ("52 bit mantissa/fraction"), q10 L232 ("53 bit mantissa"), takeaway L115.
- Người đọc mắc ở đâu: không rõ mantissa là phần được lưu (52) hay độ chính xác hiệu dụng (53).
- Đề xuất sửa: dùng hai tên: "**fraction** = 52 bit được lưu; **significand** (hay 'mantissa đầy đủ') = 1 bit ngầm định + 52 = 53 bit độ chính xác", rồi sửa L69, q10 theo.

### F25. Quiz q8 và takeaway cổ vũ "so sánh bằng epsilon tuyệt đối" mà thân bài cảnh báo là sai với số lớn
- Mức độ: Thấp
- Loại: 5
- Vị trí: L69 (Number.EPSILON chỉ đúng gần 1, nên dùng dung sai tương đối); quiz q8 L203 (đáp án "hiệu tuyệt đối nhỏ hơn một epsilon phù hợp"); takeaway L116 ("So sánh float bằng epsilon").
- Đề xuất sửa: đáp án q8 thành "Kiểm tra |a − b| nhỏ hơn một dung sai phù hợp (tương đối theo độ lớn, cộng dung sai tuyệt đối nhỏ khi gần 0)".

### F26. Sơ đồ trạng thái tràn số khó hiểu hơn chính chiếc đồng hồ trong analogy
- Mức độ: Thấp
- Loại: 3
- Vị trí: diagram §9 (EN; caption L50): trạng thái "Positive: 0..127" lại có thêm trạng thái "Zero" riêng; nhãn "subtract past -128".
- Đề xuất sửa: thay bằng một dãy cụ thể: `125 → 126 → 127 → (+1) → −128 → −127` và mẫu bit tương ứng `01111111 + 1 = 10000000`, hoặc vẽ vòng tròn như analogy L17.

(Ghi chú nhỏ: code §7 dùng `<< 24 >> 24` để mở rộng dấu mà không giải thích; thêm một dòng "đẩy bit 7 lên bit 31 rồi dịch có dấu về lại".)

### 006 — Character Encoding — /phase/phase1/character-encoding

### F27. Sai giá trị thập phân của U+4E2D trong ví dụ "đã kiểm chứng"
- Mức độ: Trung bình
- Loại: 5
- Vị trí: src/content/vi/phase1/week3-data-representation-character-encoding.json:L41 ("`中` (U+4E2D = 19,501 = `100111000101101₂`)"); EN cùng lỗi: src/content/phase1/week3-data-representation-character-encoding.json:L47.
- Người đọc mắc ở đâu: người tự kiểm tra (đúng như bài 001 dạy) sẽ ra 0x4E2D = 4·4096 + 14·256 + 2·16 + 13 = **20,013**, thấy không khớp và nghi ngờ cả cách đổi. Dãy nhị phân trong bài là đúng (= 0x4E2D); chỉ số thập phân sai.
- Đề xuất sửa: đổi "19,501" thành "20,013" ở cả hai file.
- Xác minh kỹ thuật: đã tính lại (`printf '%d' 0x4E2D` → 20013).

### F28. `.length` = "UTF-16 code unit" và "surrogate" dùng trước mục UTF-16
- Mức độ: Trung bình
- Loại: 2
- Vị trí: L41 (quy tắc "Không có surrogate… U+D800–U+DFFF dành riêng cho UTF-16"); code_example §8 + giải thích L45 ("độ dài 2 (UTF-16 code unit)"); khái niệm code unit / surrogate pair chỉ được dạy ở L51.
- Người đọc mắc ở đâu: thấy `'😀'.length === 2` mà chưa biết vì sao.
- Đề xuất sửa: chuyển khối "Three different length measurements" sang code §13 (sau UTF-16), hoặc thêm comment "(giải thích ở mục UTF-16 ngay sau)". Ở L41 viết "Không có surrogate (một khoảng mã dành riêng cho UTF-16 — xem mục UTF-16)".

### F29. "Code point" dùng từ đầu bài, định nghĩa ở §5
- Mức độ: Thấp
- Loại: 2
- Vị trí: diagram §1 ("abstract code points"), L17, L22 ("128 code point"); định nghĩa ở L32.
- Đề xuất sửa: thêm vào intro L8: "Mỗi ký tự được gán một con số, gọi là **code point**."

(Kiểm chứng: "Unicode 18.0 (tháng 9/2026), gần 173,000 ký tự" ở L32 — CHƯA XÁC MINH.)

### 007 — Chương trình được thực thi thế nào — /phase/phase1/program-execution

### F30. "Inline cache" không được định nghĩa nhưng là đáp án đúng của quiz q7
- Mức độ: Trung bình
- Loại: 2, 5
- Vị trí: src/content/vi/phase1/week3-data-representation-program-execution.json:L61 (hidden class, không nói inline cache); code §14 (comment "fast inline cache"), giải thích code; quiz q7 L192–199 (đáp án "cản trở tối ưu inline cache"). Định nghĩa thật chỉ có ở bài 012 L89.
- Đề xuất sửa: thêm vào L61: "Mỗi chỗ gọi `obj.x` còn có một **inline cache** — ghi nhớ 'với shape này thì `x` nằm ở offset này' — nên lần sau khỏi tra lại. Gặp nhiều shape khác nhau thì cache này mất tác dụng."

### F31. Ví dụ bytecode giả định một hàm có tham số `y` mà source không có; "register" của VM ≠ register CPU
- Mức độ: Trung bình
- Loại: 3, 4
- Vị trí: code_example §9 (EN: `Ldar a0 -- Load argument 'y'`, `Star r0`, "accumulator") với source `let x = 42 + y;` (không phải hàm); L70 "bytecode dạng register-based"; L56 CPython "stack machine" — hai khái niệm không được giải thích; "register" ở đây là ô ảo của VM, khác register phần cứng ở bài 003.
- Đề xuất sửa: đổi source minh họa thành `function f(y) { let x = 42 + y; return x; }`; thêm một câu: "‘Register’ của bytecode V8 là các ô biến ảo trong stack frame, không phải register vật lý của CPU (bài 003). Máy *register-based* ghi tên ô nhớ trong lệnh; máy *stack-based* (CPython) đẩy/rút giá trị trên một ngăn xếp."

### F32. Danh sách thuật ngữ compiler không có giải nghĩa
- Mức độ: Trung bình
- Loại: 2
- Vị trí: L36 (shadowing, closure, hoisting — dạy ở bài 011; SSA không mở rộng; IR; constant folding, dead code, inlining, loop-invariant code motion, register allocation).
- Đề xuất sửa: giải nghĩa 2–3 cái hay gặp ("constant folding: tính sẵn `2*3` thành `6` lúc biên dịch; inlining: chép thân hàm nhỏ vào chỗ gọi"), viết đầy đủ "SSA (Static Single Assignment — mỗi biến chỉ được gán một lần)", phần còn lại nói rõ "học ở phase 13".

### F33. Bài phase1 dạy trước closure / heap Context / GC / Smi / escape analysis
- Mức độ: Trung bình
- Loại: 7
- Vị trí: L85, code §18 (closure, heap Context, escape analysis), L99 (GC), L107 (callout 2 & 4), quiz q5/q10; các khái niệm này được dạy chính thức ở bài 008, 011, 013 (phase2).
- Người đọc mắc ở đâu: lần đầu gặp "closure" là trong code + giải thích "V8 đặt `count` vào Context trên heap" — chưa biết closure là gì.
- Đề xuất sửa: thêm một câu định nghĩa tối thiểu trước code §18: "Closure = một hàm 'nhớ' được biến của hàm bao ngoài kể cả khi hàm ngoài đã return (học kỹ ở bài Hàm, Scope & Closure)"; giữ phần V8 Context như "đọc thêm".

### F34. Intro hứa giải thích "segfault chứ không phải exception" nhưng không giải thích
- Mức độ: Thấp
- Loại: 1
- Vị trí: L8; chỉ có L85 nhắc SIGSEGV cho trường hợp stack overflow.
- Đề xuất sửa: thêm 2 câu ở §16: "Code native truy cập địa chỉ không được map → CPU báo lỗi trang → OS gửi SIGSEGV và giết process (segfault). Runtime managed (V8, JVM) kiểm tra trước nên ném exception bắt được." Hoặc bỏ câu hứa trong intro.

### 008 — Bộ nhớ: Stack & Heap — /phase/phase2/memory-stack-heap

### F35. Mô hình "primitive ở trên stack" (quiz q1, takeaway) mâu thuẫn với chính đoạn "ngữ nghĩa giá trị ≠ nằm trên stack"
- Mức độ: Trung bình
- Loại: 4, 5
- Vị trí: src/content/vi/phase2/memory-stack-heap.json:L4/L8 (tagline/intro "biến thực sự nằm ở đâu"), L40 (string, BigInt, HeapNumber nằm trên heap trong V8), quiz q1 L115 ("các biến primitive local… được lưu ở đâu" → "Trong stack frame"), takeaway L101.
- Người đọc mắc ở đâu: vừa học `let s = 'hi'` là string trên heap, quiz lại nói primitive local nằm trong stack frame. Không rõ đâu là mô hình sách giáo khoa, đâu là V8.
- Đề xuất sửa: q1 hỏi "Về mô hình khái niệm, biến local (binding) của một hàm nằm ở đâu?" và giải thích "biến (ô chứa giá trị hoặc reference) nằm trong frame; bản thân string/HeapNumber có thể nằm trên heap". Ở intro nói rõ: "Ta dùng mô hình đơn giản (stack giữ biến, heap giữ object) rồi mới xem engine thật làm khác thế nào."

### F36. Sơ đồ call stack ghi sai địa chỉ return
- Mức độ: Trung bình
- Loại: 5
- Vị trí: diagram §4 (EN mermaid; caption L26): frame `greet()` ghi "return addr: main+12" trong khi `greet` được gọi từ `processUser()` (nằm ngay dưới); `name = 'Alice'` vẽ như giá trị dù caption nói là reference; "result = ref-A" không giải thích.
- Người đọc mắc ở đâu: hiểu sai "địa chỉ return" là luôn quay về main.
- Đề xuất sửa: `greet() frame … [return addr: processUser+4]`, `processUser() frame … [return addr: main+8]`, ghi `name → (ref tới string 'Alice' trên heap)`.

### F37. "Instruction pointer" vs "Program Counter"; Smi/tagged value/HeapNumber không giải nghĩa
- Mức độ: Thấp
- Loại: 6, 2
- Vị trí: L22 ("giá trị instruction pointer"), bài 003 chỉ dùng "Program Counter (PC)" (RIP nhắc thoáng qua ở L115); L40 (Smi, tagged value, HeapNumber, boxing).
- Đề xuất sửa: "instruction pointer (chính là Program Counter ở bài CPU)"; "Smi — số nguyên nhỏ V8 nhét thẳng vào ô biến, không cần object; HeapNumber — số không nhỏ, V8 cấp một object trên heap".

(Ghi chú nhỏ: strict/sloppy mode dùng ở L60 và quiz q10 mà chưa định nghĩa; code §16 dùng `document.addEventListener` — chỉ chạy trong trình duyệt, trong khi phần lớn code bài chạy bằng Node.)

### 009 — Đệ quy — /phase/phase2/recursion

### F38. Big-O/Θ dùng dày đặc và có trong quiz, nhưng bài Big-O đứng *sau*
- Mức độ: Cao
- Loại: 2, 7
- Vị trí: src/content/vi/phase2/recursion.json:L27 ("O(n) không gian stack"), L55 (O(2ⁿ), Θ(φⁿ), "vì sao O là cận trên còn Θ là tốc độ tăng chính xác"), code §6 giải thích (O(n²)), L79 (O(1) stack), quiz q4 L151–158 (chọn O(2^n)), q5 L162. Bài Big-O là bài kế tiếp (010).
- Người đọc mắc ở đâu: theo đúng thứ tự curriculum, người mới chưa biết O(…) là gì mà phải làm q4/q5.
- Đề xuất sửa: đổi thứ tự 009 ↔ 010 trong curriculum, hoặc thêm một hộp mồi ngay đầu §4: "Ký hiệu O(n) đọc là 'cỡ n': công việc (hay bộ nhớ) tăng tỉ lệ với n. O(2ⁿ) = mỗi khi n tăng 1 thì gấp đôi. Chi tiết ở bài Big-O kế tiếp." Bỏ hẳn Θ khỏi bài này (để dành bài 010).

### F39. Ví dụ dùng cấu trúc của phase 3–4 mà không giải nghĩa
- Mức độ: Thấp
- Loại: 7
- Vị trí: L41 (in-order "thứ tự đã sắp xếp trên **BST**" — BST không mở rộng trong bài), L69/L88 (binary search, merge sort, quicksort, DFS, backtracking, linked list), quiz q6 giải thích L180.
- Đề xuất sửa: mở rộng "BST (binary search tree — cây mà mọi node trái nhỏ hơn, mọi node phải lớn hơn node cha)" một lần; các thuật toán khác chỉ để tên + link như hiện có là đủ.

### 010 — Big-O Complexity — /phase/phase2/big-o-complexity

### F40. Bài tự mâu thuẫn: dạy "cận dưới là Ω" nhưng quiz/takeaway nói "O(n log n) là cận dưới"
- Mức độ: Trung bình
- Loại: 5
- Vị trí: src/content/vi/phase2/big-o-complexity.json:L22 (O = cận trên, Ω = cận dưới), L55 ("sort dựa trên so sánh là Ω(n log n)"); nhưng L83 ("Cận dưới O(n log n)"), callout L92 ("Biết O(n log n) là cận dưới"), takeaway L103 ("O(n log n) là cận dưới đã được chứng minh"), quiz q6 đáp án đúng L167 ("O(n log n) là cận dưới lý thuyết").
- Người đọc mắc ở đâu: đúng cái lỗi mà §10 (L55) cảnh báo; người đọc kỹ sẽ thấy đáp án đúng vi phạm định nghĩa vừa học.
- Đề xuất sửa: đổi thành "Ω(n log n)" ở L83, L92, L103 và đáp án q6.

### F41. "Heap" và "stack" trong bài này là *cấu trúc dữ liệu*, khác "heap/stack" vùng nhớ ở bài 008
- Mức độ: Trung bình
- Loại: 6, 7
- Vị trí: L41 ("`push`/`pop` của stack", "push/pop của heap"), §7 O(log n) list, L50 (heapsort).
- Người đọc mắc ở đâu: hai bài trước vừa dạy heap = vùng nhớ do GC quản lý; giờ "push/pop của heap là O(log n)" nghe như nói về vùng nhớ.
- Đề xuất sửa: lần đầu xuất hiện ghi "heap (cấu trúc dữ liệu hàng đợi ưu tiên — trùng tên nhưng *không liên quan* tới vùng nhớ heap ở bài Stack & Heap; học ở /phase/phase3/trees-heaps)".

### F42. Master Theorem đưa vào mà không giải thích hệ thức truy hồi T(n)
- Mức độ: Trung bình
- Loại: 2, 3
- Vị trí: L27 (Quy tắc 4: T(n) = aT(n/b) + O(nᵈ), ba trường hợp), takeaway L105.
- Người đọc mắc ở đâu: chưa biết T(n) là "thời gian cho input cỡ n", chưa biết vì sao merge sort viết được thành 2T(n/2)+O(n).
- Đề xuất sửa: trước công thức, giải thích bằng cây đệ quy của merge sort: "có log₂ n tầng, mỗi tầng tổng cộng n việc merge → n log n" (sơ đồ §18 bài 009 đã có), rồi mới nói "Master Theorem là công thức tổng quát cho kiểu lập luận này" và gắn nhãn "nâng cao".

### 011 — Hàm, Scope & Closure — /phase/phase2/functions-scope-closures

### F43. Bảng 3 dạng hàm dùng hoisting/TDZ/`this`/`arguments`/`new` trước khi dạy
- Mức độ: Trung bình
- Loại: 2
- Vị trí: src/content/vi/phase2/functions-scope-closures.json:L18 (bảng: "Được hoist?", "Chỉ biến, theo quy tắc của const", "`this`/`arguments` riêng", "`new`"); hoisting/TDZ dạy ở L42, `this` ở L80.
- Đề xuất sửa: thêm dòng dưới bảng "Các cột hoist và `this` sẽ được giải thích ở mục var/let/const và mục `this` bên dưới", hoặc chuyển bảng xuống cuối bài làm bảng tổng kết.

### F44. "Receiver" và event loop được ngầm hiểu
- Mức độ: Thấp
- Loại: 2
- Vị trí: L80 ("mất receiver"), L61 + quiz q4 (callback `setTimeout` "chạy sau khi vòng lặp kết thúc" — event loop chưa học).
- Đề xuất sửa: "receiver = object đứng trước dấu chấm lúc gọi (`obj` trong `obj.method()`)"; "`setTimeout(…, 0)` không chạy ngay: callback được xếp hàng và chỉ chạy khi đoạn code hiện tại (cả vòng lặp) chạy xong".

### 012 — Lập trình hướng đối tượng — /phase/phase2/object-oriented-programming

### F45. Chuyển sang TypeScript mà chưa từng giới thiệu TypeScript; tên file `c3.ts` lạc
- Mức độ: Trung bình
- Loại: 4, 2
- Vị trí: src/content/vi/phase2/object-oriented-programming.json:L22–L27 (`type` của TS, `private` của TS), L65 (structural typing, branded type, erasure), code_example §13 là TypeScript; giải thích code (EN L83) "chạy `node c3.ts`" — tên file không liên quan bài.
- Người đọc mắc ở đâu: đọc cú pháp `interface`, `abstract`, `<T extends Shape>`, `: number` lần đầu mà không có một câu nói TS là gì; không biết `c3.ts` là file nào.
- Đề xuất sửa: thêm trước §12 một đoạn: "TypeScript = JavaScript + chú thích kiểu (`x: number`), được kiểm tra lúc biên dịch rồi *xóa sạch* khi chạy; mọi thứ bên dưới về interface/generic chỉ tồn tại lúc biên dịch." Đổi `node c3.ts` thành `node shapes.ts` (và nói "lưu đoạn code thành shapes.ts").

### F46. Analogy "photocopy bản thiết kế" mâu thuẫn với điều nó muốn minh họa
- Mức độ: Thấp
- Loại: 3
- Vị trí: L17 ("Photocopy bản thiết kế gốc… cho đến khi kiến trúc sư gốc dời một bức tường chịu lực và mọi bản sao đổi theo") — bản photocopy không tự đổi theo bản gốc; EN cũng vậy.
- Đề xuất sửa: "Vẽ bản thiết kế gara *chồng lên* bản gốc (tham chiếu bản gốc) là inheritance — nên khi kiến trúc sư sửa bản gốc, mọi nhà xây theo kiểu chồng lớp đều đổi theo."

(Ghi chú nhỏ: L89 gọi hidden class của V8 là "*Map*" — trùng tên với `Map` của JS mà các bài trước dùng nhiều; thêm "(không liên quan tới `new Map()`)". L27 dùng thread/race/lock chưa học.)

### 013 — Garbage Collection & quản lý bộ nhớ — /phase/phase2/garbage-collection

### F47. Key takeaways dùng tên Việt khác thân bài
- Mức độ: Thấp
- Loại: 6
- Vị trí: src/content/vi/phase2/garbage-collection.json:L113 ("khoảng dừng" — thân bài luôn dùng "pause"), L115/L117 ("con trỏ" — cả batch chỉ có hai chỗ này, thân bài dùng "pointer"), L116 ("dữ liệu sống" vs "live"), L118 ("Scavenger song song" vs "parallel").
- Đề xuất sửa: thống nhất với thân bài (pause, pointer, live) hoặc ghi kèm "khoảng dừng (pause)".

### F48. Mật độ chi tiết production quá cao cho phase 2, có thuật ngữ không định nghĩa
- Mức độ: Thấp
- Loại: 2
- Vị trí: L32 (GIL, PEP 703, biased reference counting), L60 (mutator có giải nghĩa; Dijkstra/Yuasa/hybrid barrier), L79 (G1/ZGC/Shenandoah theo từng phiên bản JDK, Go Green Tea, GOGC/GOMEMLIMIT), quiz q5 lựa chọn "safepoint".
- Đề xuất sửa: gắn "Đọc thêm / so sánh runtime" cho §15 (JVM & Go); mở rộng "GIL (Global Interpreter Lock — khóa chỉ cho một thread chạy Python bytecode một lúc)".
- Xác minh kỹ thuật: "Go 1.26 (tháng 2/2026) đặt Green Tea làm mặc định" (L79) — CHƯA XÁC MINH.

### F49. Collector old-gen của V8: mark-sweep hay mark-compact?
- Mức độ: Thấp
- Loại: 5
- Vị trí: L42 (collector thực tế: "mark-sweep ở old generation trong phần lớn thời gian"), L51 ("major GC (thường là mark-sweep, thỉnh thoảng compact)"), diagram caption L55 và L74 (V8: "major mark-compact collector").
- Đề xuất sửa: nói một lần: "V8 gọi collector old-gen là mark-compact, nhưng thực tế nó sweep phần lớn page và chỉ compact các page phân mảnh nặng" để nối hai cách gọi.

## Recurring patterns in this batch
- **Thuật ngữ dùng trước khi định nghĩa / dạy ở bài sau**: ISA, RISC, clock, cache, pipeline (003); hex, bitwise, MSB/LSB (001); NAND/NOR, clock (002); pointer (001 q9, 003, 004, 007 — định nghĩa ở 008); closure/Context/GC (007, 008 — dạy ở 011/013); Big-O (002, 006, 007, 008, 009 — dạy ở 010); inline cache (007 — định nghĩa ở 012); TypeScript (012 — không có bài giới thiệu). Affected: 001, 002, 003, 004, 006, 007, 008, 009, 011, 012.
- **Đoạn "chi tiết production" chen giữa phần cơ bản, không gắn nhãn "đọc thêm"** (SRAM/MLC, CMOS, AVX-512/chiplet, WAR/WAW/renaming, JVM collectors theo JDK, Go Green Tea): 001, 002, 003, 004, 013.
- **Quiz/takeaway lệch thân bài**: 003 q7 (RISC chưa dạy), 004 q5 (100× vs 50×), 005 q8 (epsilon tuyệt đối), 007 q7 (inline cache), 008 q1 (primitive ở stack), 009 q4/q5 (Big-O chưa học), 010 q6 (O thay vì Ω), 001 takeaway C-UB.
- **Trộn mô hình/cú pháp không báo**: 003 (MIPS/ARM/x86/cú pháp tự chế, I-type vs R-type), 007 (register VM vs register CPU), 008 (mô hình stack/heap sách giáo khoa vs V8), 002 (carry gọi là overflow).
- **Thứ tự bên trong bài**: phần ví dụ/code đứng trước phần giải thích nó cần (001 hex/bitwise, 006 code `.length` trước UTF-16, 003 walkthrough đặt xa mục fetch, 011 bảng hoist/`this`).

## Cross-batch notes
- **Thứ tự curriculum**: 009 Recursion đứng trước 010 Big-O dù 009 dùng Big-O trong quiz; nên cân nhắc đổi chỗ. 007 (phase1) đóng vai "bản xem trước" của 008/011/013 — các batch sau nên kiểm tra phase 13 (lexing/AST/interpreters) và phase 22 (nodejs-runtime-internals) có lặp lại hay mâu thuẫn với V8 tiers/Orinoco ở 007/013 không.
- **Số liệu lệch giữa bài**: DRAM ~200–400+ chu kỳ, "chậm hơn 50 lần" (003 L32/L46) vs 300–500 chu kỳ, "~100 lần" (004); minor GC "vài mili giây" (007 q10 L232) vs "khoảng 1 ms hoặc ít hơn" (013 L74); NUMA (004 nội bộ).
- **Carry vs Overflow flag**: 002 code gọi carry-out là overflow; 003/005 phân biệt hai cờ — kiểm tra phase khác (assembly/OS) nếu có nhắc lại.
- **Từ đồng âm cần chú thích ở các batch sau**: "heap" (vùng nhớ ở 007/008/013 vs cấu trúc dữ liệu ở 010 → /phase/phase3/trees-heaps); "stack" (call stack vs cấu trúc dữ liệu → phase3 stacks-queues); "Map" (V8 hidden class ở 012 vs `Map` của JS); "gate" (cực transistor vs cổng logic, 002); "register" (CPU ở 003 vs ô ảo của bytecode V8 ở 007); "strict mode" (MySQL ở 006 vs JS ở 008/011).
- **Link text lệch tên bài**: 007 L85 và 009 L27 gọi bài 008 là "Stack, Heap & Pointers" trong khi tên vi của bài là "Bộ nhớ: Stack & Heap".
- Thuật ngữ được giả định nhưng chưa thấy dạy trong batch này (cần batch sau xác nhận có bài): thread/data race/lock, process, event loop/macrotask, TypeScript cơ bản, strict mode JS, virtual memory (đã có link phase5).

## Tóm tắt 3 dòng
1. Bài CPU (003) là điểm nặng nhất: ISA/RISC/clock/cache dùng trước khi dạy, fetch *lệnh* và đọc *dữ liệu* đi cùng MAR/MDR mà không được phân biệt, analogy nói PC chỉ "bước hiện tại" trái với chính bài, và cú pháp MIPS/ARM/x86/tự chế bị trộn lẫn.
2. Nhiều bài dùng khái niệm của bài sau: Big-O trong Recursion (có cả quiz) trước bài Big-O; closure/GC/inline cache trong Program Execution (phase1); TypeScript xuất hiện ở OOP mà chưa từng được giới thiệu.
3. Quiz/takeaway có chỗ sai hoặc lệch thân bài (010 q6 ghi O thay vì Ω, 004 q5 50× vs 100×, 008 q1 "primitive ở stack", 002 gọi carry là overflow), và có lỗi số học thật ở 006 (U+4E2D = 20,013, không phải 19,501).
