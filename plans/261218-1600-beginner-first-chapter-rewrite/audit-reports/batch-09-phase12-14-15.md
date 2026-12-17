# Batch 09 — phase12 (Theory of Computation), phase14 (Distributed Systems), phase15 (Advanced Concurrency)

## Coverage
- 102 finite-automata — ĐÃ ĐỌC ĐỦ
- 103 regular-languages-and-regex — ĐÃ ĐỌC ĐỦ
- 104 context-free-grammars — ĐÃ ĐỌC ĐỦ
- 105 turing-machines-computability — ĐÃ ĐỌC ĐỦ
- 106 complexity-classes-p-np — ĐÃ ĐỌC ĐỦ
- 112 distributed-systems-fundamentals — ĐÃ ĐỌC ĐỦ
- 113 consistency-models — ĐÃ ĐỌC ĐỦ
- 114 consensus-raft-paxos — ĐÃ ĐỌC ĐỦ (đọc 2 lượt vì file dài, đủ 570/570 dòng)
- 115 replication-and-partitioning — ĐÃ ĐỌC ĐỦ (2 lượt, đủ 478/478 dòng)
- 116 logical-clocks-and-ordering — ĐÃ ĐỌC ĐỦ
- 117 crdts-eventual-consistency — ĐÃ ĐỌC ĐỦ
- 118 concurrency-vs-parallelism — ĐÃ ĐỌC ĐỦ
- 119 async-and-event-loop — ĐÃ ĐỌC ĐỦ
- 120 actor-and-message-passing — ĐÃ ĐỌC ĐỦ
- 121 lock-free-and-atomics — ĐÃ ĐỌC ĐỦ

Ghi chú: code ví dụ đã được lần tay (DFA/NFA, TM 0ⁿ1ⁿ, demo Raft, demo Paxos, quorum, vector clock, thứ tự microtask). Mọi output ghi trong comment đều đúng, trừ các chỗ nêu ở dưới.

## Findings

### Phase 12 — Theory of Computation

### F1. Sơ đồ DFA "chứa ab" sai: q2 đọc `a` lại quay về q1, nên chuỗi `aba` bị từ chối
- Mức độ: Cao
- Loại: 5
- Bài/route: Finite Automata — /phase/phase12/finite-automata
- Vị trí: mermaid §4 (lấy từ EN, `src/content/phase12/finite-automata.json`), caption ở vi L26. Code §9 thì đúng (`2: { a: 2, b: 2 }`).
- Người đọc mắc ở đâu / hiểu sai gì: Sơ đồ là ví dụ chính của bài, và bài dạy "lần theo DFA". Sơ đồ có cạnh `q2 --> q1 : a`. Lần theo `aba` ta đi q0→q1→q2→**q1**, kết thúc ở non-accept, tức là từ chối, dù `aba` có chứa `ab`. Sơ đồ mâu thuẫn với code và với caption ("q2 = đã thấy 'ab'"). Người tự học tin vào sơ đồ sẽ hiểu sai ý "accept state hấp thụ", vốn là mấu chốt của ngôn ngữ "chứa chuỗi con".
- Đề xuất sửa: Đổi trong mermaid EN: `q2 --> q2 : a` (q2 tự lặp với cả a và b). Nên thêm một câu vào §5: "Khi đã thấy `ab` thì mọi ký tự sau đều giữ ở q2."
- Xác minh kỹ thuật: đã tự lần tay, đối chiếu với `dfa.transitions` trong code §9.

### F2. Bài 1 dùng ký pháp ngôn ngữ hình thức (Σ, chuỗi, ngôn ngữ, Σ*, Pumping Lemma) nhưng tới bài 2 mới định nghĩa
- Mức độ: Trung bình
- Loại: 2, 7
- Bài/route: Finite Automata — /phase/phase12/finite-automata (vs Regular Languages & Regex — /phase/phase12/regular-languages-and-regex)
- Vị trí: vi finite-automata.json L8 (intro nói "ngôn ngữ mà cỗ máy nhận dạng", "regular language"), L22 (bộ năm (Q, Σ, δ, q₀, F) dùng "bảng chữ cái", "{aⁿbⁿ}", "Pumping Lemma"), L31 ("Myhill-Nerode"). Phải tới regular-languages-and-regex.json L22 mới có mục "Ngôn ngữ hình thức: chuỗi, bảng chữ cái và ngôn ngữ".
- Người đọc mắc ở đâu / hiểu sai gì: Bài đầu tiên của phase đưa ngay ra định nghĩa hình thức. Người chưa biết "ngôn ngữ = tập chuỗi", ε, |w|, Σ* sẽ không hiểu "L(M)" hay "chấp nhận một ngôn ngữ". Pumping Lemma và Myhill–Nerode bị nhắc ở §3/§5 trước khi được giải thích ở §13/§15 (còn phần phát biểu đầy đủ thì nằm ở bài sau). Trong key takeaway L107 có "p" mà bài không nói p là gì.
- Đề xuất sửa: Chuyển (hoặc chép bản rút gọn) mục "Ngôn ngữ hình thức" của bài 103 lên đầu bài 102, đặt trước §3. Ví dụ: "**Bảng chữ cái** Σ là tập ký hiệu hữu hạn, ví dụ {a, b}. **Chuỗi** là dãy ký hiệu, ví dụ `bab`; ε là chuỗi rỗng. **Ngôn ngữ** là một tập chuỗi, ví dụ 'mọi chuỗi chứa ab'. Một DFA *nhận dạng* ngôn ngữ L nếu nó chấp nhận đúng các chuỗi thuộc L." Ở §3, thay câu nhắc Pumping Lemma bằng "(chứng minh ở bài sau)". Trong takeaway, ghi rõ "p = pumping length (≈ số state của DFA)".

### F3. Quiz và takeaway gọi RE2/Rust regex là "mô phỏng DFA thật sự", mâu thuẫn với phần thân bài
- Mức độ: Trung bình
- Loại: 5
- Bài/route: Finite Automata — /phase/phase12/finite-automata
- Vị trí: vi L199 (giải thích q8: "Các engine chạy mô phỏng DFA thật sự (RE2, Rust regex)"), L192 (phương án 2 của q8 lại dùng "mô phỏng DFA thật sự" làm đáp án sai), L108 (takeaway: "backtracking hàm mũ trong các regex engine mô phỏng NFA"). EN có cùng lỗi.
- Người đọc mắc ở đâu / hiểu sai gì: §1, §10 và §18 dạy rằng RE2/Go/Rust mô phỏng *tập state của NFA* (cộng thêm DFA dựng lazy). Quiz q8 lại dùng "mô phỏng DFA thật sự" vừa làm phương án sai vừa làm lời giải thích đúng. Takeaway viết "engine mô phỏng NFA" là thứ bị ReDoS, trong khi RE2 cũng mô phỏng NFA. Người đọc sẽ không còn biết ranh giới thật nằm ở *backtracking* hay *tập state*.
- Đề xuất sửa: Sửa giải thích q8 thành "…RE2, Rust regex theo dõi *tập* state NFA (cộng DFA dựng lazy) nên không bao giờ backtrack → O(n·m)". Sửa takeaway thành "…khai thác backtracking hàm mũ của các engine *backtracking* (PCRE, JS, Python)".
- Xác minh kỹ thuật: khớp với mô tả trong chính bài 102 §10 và bài 103 §14. CHƯA XÁC MINH với tài liệu RE2 ở lần này, nhưng thông tin này đã được biết rộng rãi.

### F4. Hai bài đầu phase12 dạy lặp gần như nguyên phần DFA/NFA/Myhill–Nerode và vẽ phân cấp Chomsky theo hai chiều ngược nhau
- Mức độ: Thấp
- Loại: 7
- Bài/route: Regular Languages & Regex — /phase/phase12/regular-languages-and-regex; Context-Free Grammars — /phase/phase12/context-free-grammars
- Vị trí: regular-languages mermaid §1 (All Languages ở trên, Finite Languages ở dưới, mũi tên đi "xuống" nghĩa là "chứa"); context-free-grammars mermaid §1 (Regular ở trên, RE ở dưới, caption vi L12 "mỗi tầng mạnh hơn hẳn tầng phía trên"). Bài 103 không giải thích "Recursively Enumerable", "Linear-bounded automata" hay "phân cấp Chomsky" (intro L8). Phải tới bài 105 mới có.
- Người đọc mắc ở đâu / hiểu sai gì: Hai sơ đồ cùng chủ đề nhưng ngược chiều nhau. Người đọc khó nhớ "tầng nào chứa tầng nào". Thuật ngữ RE/LBA xuất hiện 2 bài trước khi được dạy.
- Đề xuất sửa: Thống nhất một chiều (ví dụ Regular ở trong cùng hoặc ở dưới cùng), ghi rõ "mũi tên = được chứa trong". Ở bài 103, thêm chú thích "RE/LBA: học ở bài Turing Machines".

### F5. Parse tree "3 + 4 * 2" vẽ sai cấu trúc so với chính quy tắc vừa dạy
- Mức độ: Trung bình
- Loại: 5
- Bài/route: Context-Free Grammars — /phase/phase12/context-free-grammars
- Vị trí: mermaid §6 (EN), caption vi L35; quy tắc parse tree ở vi L31.
- Người đọc mắc ở đâu / hiểu sai gì: L31 dạy rằng các con của một node là các ký hiệu vế phải *theo thứ tự trái sang phải*, và đọc lá từ trái sang phải thì ra chuỗi. Sơ đồ lại cho E có các con `+, T, T` (dấu + đứng đầu), T có các con `*, F, F`, và thiếu tầng `E → E + T` / `T → T * F`. Đọc lá theo quy tắc thì ra "+ 3 * 4 2", không phải "3 + 4 * 2". Đây là sơ đồ duy nhất minh họa grammar phân tầng E/T/F.
- Đề xuất sửa: Vẽ lại đúng theo grammar `E→E+T|T, T→T*F|F, F→num`: E(E(T(F(3))), '+', T(T(F(4)), '*', F(2))), khai báo cạnh theo thứ tự trái→phải.

### F6. Thuật ngữ parser (LL(k), LR(k), LALR(1), shift/reduce, `%prec`) dùng ở §5/§7, tới §13 mới giải thích; "xem phần kế tiếp" trỏ sai chỗ
- Mức độ: Thấp
- Loại: 2
- Bài/route: Context-Free Grammars — /phase/phase12/context-free-grammars
- Vị trí: vi L31 ("LL parser… LR parser… — xem phần kế tiếp", trong khi phần kế tiếp là sơ đồ rồi tới Ambiguity), L40 (shift/reduce conflict, `%prec`, LL(1)/LALR(1)); phần định nghĩa ở L68.
- Đề xuất sửa: Ở L31 sửa thành "xem mục 'Parsing LL và LR' bên dưới". Ở L40 thêm một câu ngắn giải thích "shift/reduce conflict = parser không biết nên đọc tiếp hay gộp rule".

### F7. Lý do {ww} không context-free bị giải thích sai
- Mức độ: Trung bình
- Loại: 5 (kỹ thuật)
- Bài/route: Context-Free Grammars — /phase/phase12/context-free-grammars
- Vị trí: vi L78 (đoạn "Một non-CFL khác: {ww}…"); EN có cùng câu.
- Người đọc mắc ở đâu / hiểu sai gì: Bài viết rằng PDA "không thể vừa kiểm tra từng ký hiệu khớp với stack *vừa* theo dõi vị trí". Lý do thật là stack LIFO trả ký hiệu theo thứ tự **ngược**, nên PDA kiểm tra được w·wᴿ (palindrome chẵn, là CFL) nhưng không kiểm tra được w·w. Người đọc sẽ không hiểu vì sao palindrome (bài 103 nói "context-free") lại được, còn copy language thì không.
- Đề xuất sửa: "PDA có thể push w lên stack, nhưng khi pop ra thì nhận lại w theo thứ tự **đảo ngược**. Vì thế nó kiểm tra được wwᴿ (palindrome) mà không kiểm tra được ww. Chứng minh hình thức dùng pumping lemma cho CFL."
- Xác minh kỹ thuật: kiến thức chuẩn (Sipser, Ch.2: {ww} non-CFL, {wwᴿ} CFL). CHƯA đối chiếu nguồn online.

### F8. "Quyết định được / không quyết định được" dùng từ §3–§4 nhưng tới §13 mới định nghĩa; định nghĩa co-RE trộn với "luôn dừng"
- Mức độ: Trung bình
- Loại: 2, 5
- Bài/route: Turing Machines & Computability — /phase/phase12/turing-machines-computability
- Vị trí: vi L22 ("Khả năng lặp chính là thứ đưa vào tính không quyết định được… cũng sẽ quyết định được"), L27 ("ngôn ngữ này không quyết định được bằng finite automaton", câu này dùng "quyết định" theo nghĩa khác), định nghĩa ở L69. L69 đoạn co-RE: "không có TM nào **luôn dừng** và chấp nhận mỗi khi M lặp" (EN cũng vậy).
- Người đọc mắc ở đâu / hiểu sai gì: (a) Khái niệm chính của bài bị dùng 4 mục trước khi có định nghĩa. (b) Câu về co-RE lấy điều kiện của *decider* ("luôn dừng") để nói về *recognizer*. Người đọc sẽ hiểu sai rằng RE đòi hỏi luôn dừng, trái với định nghĩa vừa đọc ngay trên đó.
- Đề xuất sửa: Thêm định nghĩa một dòng ở §3: "**Quyết định được (decidable)**: có TM *luôn dừng* và trả lời đúng CÓ/KHÔNG. Chi tiết ở mục 'Quyết định được vs nhận dạng được'." Sửa câu co-RE thành "…không có TM nào dừng và chấp nhận **đúng** những cặp (M, w) mà M lặp (với cặp khác nó được phép chạy mãi)". Ở L27, đổi "không quyết định được bằng finite automaton" thành "không nhận dạng được bằng finite automaton".

### F9. "Sound/complete" chỉ được định nghĩa trong comment code tiếng Anh; giải thích quiz q10 gọi mọi công cụ bảo mật là "sound"
- Mức độ: Thấp
- Loại: 2, 5
- Bài/route: Turing Machines & Computability — /phase/phase12/turing-machines-computability
- Vị trí: phần giải thích code §16 (EN, [L?]) dùng "type system sound" mà phần chữ vi không định nghĩa. Bảng định nghĩa sound/complete nằm trong comment code tiếng Anh. Giải thích q10 vi L215: "Các công cụ bảo mật thực tế là các phép xấp xỉ sound". Điều này mâu thuẫn với chính bảng trong code (test/sanitizer/ESLint đều "gives up soundness").
- Đề xuất sửa: Thêm vào phần chữ một câu: "**Sound** = không bỏ sót lỗi thật (có thể báo nhầm); **complete** = không báo nhầm (có thể bỏ sót)." Ở q10, viết "…là các phép xấp xỉ: hoặc sound, hoặc complete, hoặc cần người hỗ trợ".

### F10. "Bài toán quyết định" (decision problem) và "quyết định được" (decidable) gần như trùng chữ trong tiếng Việt
- Mức độ: Trung bình
- Loại: 6, 7
- Bài/route: Complexity Classes P & NP — /phase/phase12/complexity-classes-p-np (liên quan bài 105)
- Vị trí: vi complexity L22 ("**bài toán quyết định** (decision problem)…"), L27, L55; bài 105 dùng "quyết định được" cho decidable.
- Người đọc mắc ở đâu / hiểu sai gì: Học xong bài 105 ngay trước đó, người đọc dễ đọc "bài toán quyết định" thành "bài toán quyết định được" (decidable), và không hiểu vì sao HALT (không quyết định được) lại vẫn là "NP-hard" (caption §1).
- Đề xuất sửa: Gọi nhất quán là "**bài toán có/không** (decision problem)", kèm một câu nhắc: "Đừng nhầm với 'quyết định được' (decidable) ở bài trước: ở đây mọi bài toán đều quyết định được, câu hỏi chỉ là nhanh hay chậm."

### F11. NP-hard, NP-complete, EXPTIME-complete, BPP/BQP xuất hiện trong sơ đồ mở đầu và analogy trước khi được định nghĩa
- Mức độ: Thấp
- Loại: 2
- Bài/route: Complexity Classes P & NP — /phase/phase12/complexity-classes-p-np
- Vị trí: caption §1 vi L12 và mermaid (NP-hard, HALT ∈ NP-hard); analogy L17 ("EXPTIME-complete", "certificate"); L74 (BPP, BQP; BQP không bao giờ được định nghĩa). NP-hard được định nghĩa ở L36, EXPTIME ở L88.
- Đề xuất sửa: Chuyển sơ đồ §1 xuống sau §6 (Reduction), hoặc ghi chú dưới caption "các lớp này được định nghĩa ở §4–§6". Thêm một dòng định nghĩa BQP ("bài toán giải được nhanh bằng máy tính lượng tử").

### F12. Chiều reduction Vertex Cover ↔ Independent Set ngược nhau giữa sơ đồ và văn bản; NP-hard của HALT được giải thích bằng "oracle" thay vì ≤ₚ
- Mức độ: Thấp
- Loại: 5
- Bài/route: Complexity Classes P & NP — /phase/phase12/complexity-classes-p-np
- Vị trí: mermaid §8 `VC --> IS`; vi L55 "Vertex Cover… bằng reduction từ 3-SAT **qua Independent Set**" (tức IS → VC); giải thích q9 L220 "(bạn có thể dùng một oracle Halting…)" trong khi bài định nghĩa NP-hard bằng many-one ≤ₚ (L36).
- Đề xuất sửa: Thống nhất một chiều (Karp: 3-SAT→Clique, Clique↔IS↔VC). Ở q9, viết "SAT ≤ₚ HALT: biến công thức thành chương trình thử mọi phép gán và dừng khi gặp phép gán thỏa".

### F13. Viết tắt CNF trùng nghĩa giữa hai bài liền nhau
- Mức độ: Thấp
- Loại: 7
- Bài/route: Context-Free Grammars (CNF = Chomsky Normal Form, vi L59) vs Complexity Classes (CNF = conjunctive normal form, vi L41)
- Đề xuất sửa: Ở bài 106, thêm "(khác với Chomsky Normal Form ở bài CFG)".

### Phase 14 — Distributed Systems

### F14. Quiz khẳng định W+R>N "đảm bảo strong consistency", trái với chính bài và các bài khác
- Mức độ: Cao
- Loại: 5, 7
- Bài/route: Nền tảng hệ phân tán — /phase/phase14/distributed-systems-fundamentals (q7); Replication và Partitioning — /phase/phase14/replication-and-partitioning (q2)
- Vị trí: distributed-systems-fundamentals.json vi L186–193 ("vì sao W+R>N đảm bảo strong consistency?"); replication-and-partitioning.json vi L161–168 ("đảm bảo đọc strongly consistent", "đây là strongly consistent"). Mâu thuẫn với: cùng bài 112 vi L78 ("dù sloppy quorum… vẫn có thể gây anomaly"), bài 115 vi L76 ("Chồng lấn không đồng nghĩa với linearizability"), bài 113 vi L100 bẫy (4) "Quorum read không phải lúc nào cũng cho linearizability", và bài 050 (phase7) L164.
- Người đọc mắc ở đâu / hiểu sai gì: Đây là bẫy interview mà chính các bài này cảnh báo, nhưng quiz lại chấm đúng câu trả lời theo hướng ngược lại. Người tự học sẽ nhớ "quorum = strong consistency".
- Đề xuất sửa: Đổi câu hỏi và giải thích thành "đảm bảo **chồng lấn đọc–ghi** (mọi lần đọc chạm ít nhất một replica có lần ghi đã xác nhận mới nhất)". Thêm vào giải thích: "Chồng lấn chưa phải linearizability: sloppy quorum, LWW với đồng hồ lệch, ghi thất bại một phần vẫn gây anomaly." Ví dụ q2 bài 115: "Hệ thống chịu được bao nhiêu node hỏng mà mọi lần đọc vẫn chồng lấn với lần ghi đã xác nhận mới nhất?"

### F15. Bài mở đầu phase14 dùng dày đặc consensus, Raft/Paxos, safety/liveness, quorum, TrueTime, vector clock, CRDT trước khi dạy
- Mức độ: Trung bình
- Loại: 2, 7
- Bài/route: Nền tảng hệ phân tán — /phase/phase14/distributed-systems-fundamentals
- Vị trí: vi L64 (PACELC: "chờ quorum hoặc chờ độ bất định của TrueTime"; FLP: "consensus protocol", "safety", "liveness", "Raft, Paxos và PBFT", "Ben-Or"); L78 (sloppy quorum, CRDT, Multi-Paxos); code §16 explanation (read-repair, vector clock/hybrid clock). "Consensus" chỉ được định nghĩa ở bài 114, safety/liveness ở 114 L22, vector clock ở 116.
- Người đọc mắc ở đâu / hiểu sai gì: Mục §12 (PACELC + system model + FLP + Two Generals) là một bức tường thuật ngữ. Người mới không biết "consensus" là gì nên không hiểu FLP cấm điều gì.
- Đề xuất sửa: Thêm định nghĩa tại chỗ. Ví dụ: "**Consensus** = các node thống nhất *một* giá trị (ví dụ ai là leader) dù có node crash; bài 'Consensus: Raft và Paxos' đi chi tiết. **Safety** = không bao giờ sai (không quyết định 2 giá trị); **liveness** = rốt cuộc có quyết định." Có thể tách FLP/Two Generals sang bài 114 và chỉ để lại một câu dẫn link.

### F16. Thứ tự bài: logical clocks (116) đứng sau ba bài đã dùng vector clock, version vector, "term là đồng hồ logic"
- Mức độ: Trung bình
- Loại: 7
- Bài/route: Consistency Models (113), Consensus (114), Replication (115) vs Logical Clocks (116)
- Vị trí: consistency-models.json vi L36 ("cài đặt bằng vector clock hoặc version vector… hybrid logical clock"), takeaway L107 ("dùng vector clock"), L74 bảng chọn ("overhead vừa phải từ vector clock"); consensus-raft-paxos.json vi L31 ("term… đóng vai trò đồng hồ logic"); replication code ("real systems: vector or hybrid clocks"). Không bài nào trước 116 dạy happens-before (grep dumps 001–115: không có "vector clock" hay "Lamport").
- Người đọc mắc ở đâu / hiểu sai gì: Causal consistency được định nghĩa qua "một vector trội hơn vector kia" (113 L36) mà người đọc chưa biết vector clock là gì.
- Đề xuất sửa: Đưa bài 116 lên ngay sau bài 112, hoặc thêm vào 113 §6 một đoạn 3 dòng: "Vector clock = mỗi node giữ một mảng bộ đếm; A xảy ra trước B nếu mọi ô của A ≤ của B (chi tiết: Logical Clocks)."

### F17. Takeaway "Tám ngộ nhận" liệt kê *sự thật* thay vì các giả định sai
- Mức độ: Thấp
- Loại: 6, 5
- Bài/route: Nền tảng hệ phân tán — /phase/phase14/distributed-systems-fundamentals
- Vị trí: vi L107 ("Tám ngộ nhận liệt kê các giả định nguy hiểm: mạng không tin cậy, latency khác không…"). EN có cùng lỗi.
- Đề xuất sửa: "…các giả định nguy hiểm *mạng tin cậy, latency bằng không, bandwidth vô hạn, topology không đổi, có một quản trị viên*: thực tế điều ngược lại mới đúng."

### F18. Demo idempotency: server trả 409 "in progress" nhưng client coi mọi 4xx là không retry được
- Mức độ: Thấp
- Loại: 5
- Bài/route: Nền tảng hệ phân tán — /phase/phase14/distributed-systems-fundamentals
- Vị trí: code §9 (EN): `if (res.status !== 429 && res.status < 500) throw new NonRetryableError`, còn server `return { status: 409, … 'in progress' }`. Phần giải thích nói "các bản trùng concurrent nhận 409… client không retry các lỗi 4xx không tạm thời".
- Người đọc mắc ở đâu / hiểu sai gì: 409 "in progress" là lỗi tạm thời. Theo code này, client gặp 409 sẽ bỏ cuộc luôn, nên đơn hàng không bao giờ nhận được response replay. Người đọc chép pattern này về sẽ dính bug.
- Đề xuất sửa: Cho 409 vào nhóm retryable (`if (res.status !== 429 && res.status !== 409 && res.status < 500)`), hoặc ghi rõ trong phần giải thích.

### F19. Sơ đồ linearizable read đọc từ một replica thường, mâu thuẫn với caption
- Mức độ: Thấp
- Loại: 5
- Bài/route: Consistency Models — /phase/phase14/consistency-models
- Vị trí: mermaid §5 (Client 2 → Replica 1 → "returns 5 (linearizable)"), caption vi L31 ("đòi hỏi đọc từ một quorum nhất quán hoặc từ primary").
- Đề xuất sửa: Cho Client 2 đọc từ Primary, hoặc vẽ thêm bước "quorum read R1+P".

### F20. Bài consistency dùng thuật ngữ memory model CPU (TSO, store buffer, SC-DRF, seq_cst, relaxed atomic) mà phải 8 bài sau mới dạy
- Mức độ: Thấp
- Loại: 2, 7
- Bài/route: Consistency Models — /phase/phase14/consistency-models
- Vị trí: vi L27 (đoạn "Mô hình này chủ yếu liên quan tới kiến trúc bộ nhớ của CPU…"); được dạy ở bài 121 (lock-free-and-atomics L59).
- Đề xuất sửa: Rút đoạn này xuống còn 1 câu và thêm link "[Lock-Free & Atomics]".

### F21. "State machine" trong Raft (replicated state machine) không được giải thích, dễ nhầm với state machine của phase12
- Mức độ: Trung bình
- Loại: 2, 7
- Bài/route: Consensus: Raft và Paxos — /phase/phase14/consensus-raft-paxos
- Vị trí: vi L8 ("replicated state machine"), L40 ("áp dụng các entry đã commit vào state machine của nó"), walkthrough step 3 L64 ("Leader áp dụng nó").
- Người đọc mắc ở đâu / hiểu sai gì: Người vừa học xong DFA (phase12) sẽ hiểu "state machine" là automaton. Ở đây nó lại là "dữ liệu của ứng dụng (ví dụ map key→value) được cập nhật bằng cách chạy lệnh trong log". Vì không có câu nối nào, người đọc không hiểu "áp dụng entry" là làm gì.
- Đề xuất sửa: Thêm vào §7: "**State machine** ở đây là dữ liệu thật của ứng dụng, ví dụ bảng key–value. 'Áp dụng' entry `SET x=42` nghĩa là thực sự gán x=42 trong bảng đó. Mọi node chạy cùng các lệnh theo cùng thứ tự nên có cùng dữ liệu."

### F22. Quiz q3 chấm "commit khi đa số đã ghi" là đúng, trái với quy tắc term hiện tại mà bài nhấn mạnh
- Mức độ: Trung bình
- Loại: 5
- Bài/route: Consensus: Raft và Paxos — /phase/phase14/consensus-raft-paxos
- Vị trí: q3 vi L167–174 (đáp án: "Một đa số node đã ghi entry vào log của mình và xác nhận nó"). Mâu thuẫn với L93 (quy tắc commit theo term hiện tại), callout L126 ("'Commit ngay khi nằm trên đa số' — chỉ đúng với entry thuộc term hiện tại"), và q1 L145.
- Đề xuất sửa: Đổi đáp án thành "…đa số đã lưu entry **và entry thuộc term hiện tại của leader** (entry term cũ được commit kèm theo)". Hoặc ghi chú trong giải thích: "(với entry thuộc term hiện tại; xem câu 1)".

### F23. Ví dụ đầu tiên của bài consensus dùng cluster 4 node, ngay trước khi khuyên "luôn dùng số lẻ"
- Mức độ: Thấp
- Loại: 3
- Bài/route: Consensus: Raft và Paxos — /phase/phase14/consensus-raft-paxos
- Vị trí: mermaid §1 và caption vi L12 ("cluster 4 node… 3 trên 4"); §4 L26 ("luôn ưu tiên kích thước cluster lẻ"). Walkthrough và code thì dùng 3 node.
- Đề xuất sửa: Đổi sơ đồ §1 sang 3 hoặc 5 node cho thống nhất với walkthrough.

### F24. Giải thích q8: chỉ quorum intersection + 1 phiếu/term thì chưa đủ ngăn commit xung đột giữa các term
- Mức độ: Thấp
- Loại: 5
- Bài/route: Consensus: Raft và Paxos — /phase/phase14/consensus-raft-paxos
- Vị trí: q8 vi L222–229 ("mỗi term có tối đa một leader, khiến các commit xung đột là bất khả").
- Đề xuất sửa: Thêm "…cộng với election restriction (L93) để leader của term sau chắc chắn có mọi entry đã commit."

### F25. Sơ đồ đầu bài CRDT: "count=3" và "count=2" merge bằng "max per slot" ra 5, nhưng người đọc chưa biết "slot"
- Mức độ: Trung bình
- Loại: 3
- Bài/route: CRDT và Eventual Consistency — /phase/phase14/crdts-eventual-consistency
- Vị trí: mermaid §1 (R1 "count=3", R2 "count=2", Merge "max per slot", kết quả 5), caption vi L12. G-Counter phải tới §6 (L36) mới được giới thiệu.
- Người đọc mắc ở đâu / hiểu sai gì: Sơ đồ hiển thị một số đếm đơn, max(3,2)=3 chứ không phải 5. Ví dụ đầu tiên của bài vì thế trông như sai phép tính.
- Đề xuất sửa: Vẽ state dạng vector: R1 `{A:3, B:0}`, R2 `{A:0, B:2}` → merge `{A:3, B:2}` → tổng 5. Caption ghi thêm "mỗi replica có một ô riêng; merge lấy max từng ô rồi cộng".

### F26. Sơ đồ PN-Counter: Node A đã có lần giảm của B *trước* khi merge
- Mức độ: Thấp
- Loại: 5
- Bài/route: CRDT và Eventual Consistency — /phase/phase14/crdts-eventual-consistency
- Vị trí: mermaid §10 (NodeA "N: A=0, B=3" trước merge).
- Đề xuất sửa: NodeA trước merge phải là `P: A=10,B=0; N: A=0,B=0`. Đặt tên node trùng với code (`node1`/`node2`).

### F27. Analogy dùng LWW-Register, MV-Register, add-wins set trước khi bài định nghĩa
- Mức độ: Thấp
- Loại: 2
- Bài/route: CRDT và Eventual Consistency — /phase/phase14/crdts-eventual-consistency
- Vị trí: vi L17 (analogy), định nghĩa ở L41.
- Đề xuất sửa: Trong analogy, dùng mô tả đời thường ("giữ lần di chuyển mới nhất" / "giữ cả hai vị trí") và để tên kỹ thuật cho §7.

### Phase 15 — Advanced Concurrency

### F28. Ví dụ race chuyển tiền: "£40 bị tiêu hai lần" / "40 lost" sai, thực ra lần rút £30 bị mất
- Mức độ: Trung bình
- Loại: 5, 6
- Bài/route: Concurrency vs Parallelism — /phase/phase15/concurrency-vs-parallelism
- Vị trí: vi L64 ("£40 đã bị tiêu hai lần từ £100"); mermaid §13 (EN) "Race condition — 40 lost". EN L? ("£40 was double-spent from £100") có cùng lỗi.
- Người đọc mắc ở đâu / hiểu sai gì: Kết quả là 60 thay vì 30, nghĩa là lần ghi 70 của Thread A bị ghi đè, tức **£30 biến mất** (lost update). "Double-spent" là khái niệm khác. Người đọc sẽ hiểu sai bản chất lost update, khái niệm được dùng lại ở bài 120 và 121.
- Đề xuất sửa: "Lần ghi 70 của Thread A bị Thread B ghi đè: khoản rút £30 **biến mất** (lost update), số dư còn 60 thay vì 30." Sửa sơ đồ thành "30 lost (A's write overwritten)".

### F29. Analogy "một máy tính tiền" minh họa trần throughput, không phải định luật Amdahl
- Mức độ: Thấp
- Loại: 4
- Bài/route: Concurrency vs Parallelism — /phase/phase15/concurrency-vs-parallelism
- Vị trí: vi L17 ("throughput tối đa là 6 khách mỗi phút… đó là định luật Amdahl").
- Đề xuất sửa: Hoặc gọi đúng tên là "nút thắt tuần tự (bottleneck) giới hạn throughput, cùng tinh thần với Amdahl", hoặc đổi ví dụ: "một ly mất 60 giây, trong đó 10 giây tính tiền không chia được → dù 100 barista, một ly vẫn ≥10 giây."

### F30. "Song song" bị dùng cho Promise.all/concurrency, trái với bài 118 vừa dạy concurrency ≠ parallelism
- Mức độ: Trung bình
- Loại: 6, 7
- Bài/route: Async và Event Loop — /phase/phase15/async-and-event-loop; Actor Model — /phase/phase15/actor-and-message-passing
- Vị trí: async-and-event-loop.json vi q5 L204 ("chạy đúng hai fetch **song song**"), callout L141 Lỗi 3 ("nếu muốn song song"), analogy L17 ("các thread native có thể làm song song", ý này thì đúng); actor-and-message-passing.json q3 giải thích L140 ("lập lịch nhiều actor song song… mức song song khổng lồ"), L27 ("7.422 actor khác cũng có thể đang chạy trên các core CPU khác"; EN có cùng câu, số core thì chỉ vài cái). EN dùng "in parallel".
- Người đọc mắc ở đâu / hiểu sai gì: Bài 118 q8 chấm "Song song trên ba OS thread" là **sai** cho `Promise.all`, và §15 nói "await… chắc chắn không parallel". Hai bài ngay sau đó lại gọi chính hành vi ấy là "song song". Trong tiếng Việt, "song song" là từ dịch chuẩn của *parallel*, nên mâu thuẫn hiện ra rất rõ.
- Đề xuất sửa: Dùng "**đồng thời** (concurrent)" cho Promise.all/fetch. Sửa q5 thành "chạy hai fetch đồng thời (cùng đang chờ mạng)". Sửa câu actor 7.422 thành "…các actor khác vẫn đang chờ trong mailbox; tối đa N actor (N = số core) thực sự chạy cùng lúc."

### F31. Câu về phạm vi try/catch gây hiểu lầm rằng lỗi sau `await` không bị bắt
- Mức độ: Thấp
- Loại: 5
- Bài/route: Async và Event Loop — /phase/phase15/async-and-event-loop
- Vị trí: vi L127 ("Lỗi được throw *đồng bộ trước* `await` đầu tiên sẽ bị `try/catch` bao ngoài bắt được. Lỗi được throw *bên trong* một Promise không được await… thì không"). EN có cùng câu.
- Người đọc mắc ở đâu / hiểu sai gì: Đoạn ngay trước đó vừa nói lỗi của `await` bị reject cũng được catch. Câu này lại gợi ý ranh giới là "trước await đầu tiên". Ranh giới thật là "Promise có được await bên trong try hay không".
- Đề xuất sửa: "`try/catch` bắt được mọi lỗi throw đồng bộ trong block **và** mọi Promise bị reject mà bạn `await` trong block. Nó **không** bắt được Promise bạn khởi động mà không await (floating Promise)."

### F32. Actor: câu "loại bỏ data race **và deadlock** giữa các actor" tự mâu thuẫn ngay trong cùng đoạn
- Mức độ: Thấp
- Loại: 5
- Bài/route: Actor Model và Message Passing — /phase/phase15/actor-and-message-passing
- Vị trí: vi L88 (đoạn 'Actor loại bỏ mọi bug concurrency'). EN có cùng câu. Cùng đoạn và L8, L78, takeaway L99 đều nói deadlock vẫn xảy ra.
- Đề xuất sửa: "Actor loại bỏ data race (không có bộ nhớ chia sẻ) và *deadlock do lock* (không có lock). Nhưng deadlock do chờ nhau (hai actor `ask` đồng bộ lẫn nhau) vẫn có thể xảy ra."

### F33. Demo "message passing an toàn" chỉ là một closure gọi đồng bộ; demo "shared memory race" không chạy race nào
- Mức độ: Thấp
- Loại: 4
- Bài/route: Actor Model và Message Passing — /phase/phase15/actor-and-message-passing
- Vị trí: code §12 (EN): `createCounterActor()` trả về hàm gọi trực tiếp; phần race SAB chỉ nằm trong comment. Phần giải thích vi L64 nói như thể đây là phép so sánh thực tế.
- Người đọc mắc ở đâu / hiểu sai gì: Một closure gọi trên một thread vốn đã không thể race. Ví dụ này không chứng minh gì về actor, và người mới dễ tưởng "closure = actor". Code §8 (worker_threads) mới là actor thật.
- Đề xuất sửa: Ghi rõ trong phần giải thích: "Đây chỉ là mô hình rút gọn trên một thread; tính tuần tự thật đến từ mailbox của runtime (xem ví dụ worker_threads ở trên)". Hoặc bỏ phần SAB "conceptual" và tham chiếu demo racy thật ở bài Lock-Free.

### F34. Caption vòng CAS: "cuối cùng tất cả đều thành công", trái với định nghĩa lock-free (có thể starve)
- Mức độ: Trung bình
- Loại: 5
- Bài/route: Lock-Free Programming và Atomics — /phase/phase15/lock-free-and-atomics
- Vị trí: caption §1 vi L12 ("Không thread nào bị block — cuối cùng tất cả đều thành công"); mâu thuẫn với L50 ("một thread kém may mắn có thể bị starve… CAS của nó cứ thất bại mãi") và q4.
- Đề xuất sửa: "Không thread nào bị block. Mỗi lần có va chạm, ít nhất một thread thành công (lock-free); về lý thuyết một thread xui xẻo có thể phải retry rất lâu."

### F35. "`top` là một reference atomic tại một offset trong SharedArrayBuffer" là điều không làm được trong JavaScript
- Mức độ: Trung bình
- Loại: 4 (kỹ thuật)
- Bài/route: Lock-Free Programming và Atomics — /phase/phase15/lock-free-and-atomics
- Vị trí: vi L69 (đoạn cuối §13: "Trong JavaScript, node sẽ là các đối tượng và `top` là một reference atomic tại một offset trong `SharedArrayBuffer`… garbage collector… khiến ABA use-after-free là không thể"). EN có cùng câu.
- Người đọc mắc ở đâu / hiểu sai gì: SharedArrayBuffer chỉ chứa số, được đọc/ghi qua typed array. Object JS không được chia sẻ giữa các worker (postMessage thì copy), nên không thể có "reference tới object" trong SAB. Một lock-free stack giữa các worker phải dùng **chỉ số** vào một mảng node trong SAB, và khi đó ABA *có* thể xảy ra (chỉ số được tái sử dụng), GC không cứu được. Người đọc sẽ hiểu sai cả mô hình bộ nhớ lẫn mức độ an toàn.
- Đề xuất sửa: "Trong JavaScript, SharedArrayBuffer chỉ chứa số, nên stack lock-free giữa các worker phải lưu node trong một typed array và `top` là một **chỉ số** (Int32). Vì chỉ số có thể được tái sử dụng, ABA vẫn xảy ra; GC không giúp được. Dùng version stamp như ví dụ `casVersioned` bên dưới. (GC chỉ loại bỏ use-after-free trong các ngôn ngữ có shared heap như Java/Go.)"
- Xác minh kỹ thuật: đã đối chiếu kiến thức về đặc tả ECMAScript (SharedArrayBuffer chỉ truy cập qua Int/BigInt typed array; structured clone không chia sẻ object). CHƯA mở MDN trong lần này.

### F36. Analogy Google Doc offline "nhận thông báo xung đột và thử lại", mâu thuẫn với bài CRDT nói Google Docs tự merge bằng OT
- Mức độ: Thấp
- Loại: 7
- Bài/route: Lock-Free Programming và Atomics — /phase/phase15/lock-free-and-atomics (vs CRDT & Eventual Consistency 117 vi L8, Consistency Models 113 L50/L73)
- Vị trí: vi L17.
- Đề xuất sửa: Đổi ví dụ thành "sửa một trang wiki / pull request: nếu người khác đã sửa trước, hệ thống báo conflict và bạn phải làm lại trên bản mới". Không dùng Google Docs, sản phẩm mà phase14 đã giới thiệu là ví dụ của OT.

### F37. `i++` trong JS được nêu là cần đồng bộ hóa
- Mức độ: Thấp
- Loại: 4
- Bài/route: Concurrency vs Parallelism — /phase/phase15/concurrency-vs-parallelism
- Vị trí: callout vi L82 ("quên rằng `i++` trong C/Java/JS không atomic… cần đồng bộ hóa khi có truy cập đồng thời").
- Đề xuất sửa: Thêm "(trong JS chỉ xảy ra với SharedArrayBuffer giữa các worker; biến JS thường không bị chia sẻ giữa các thread)".

## Recurring patterns in this batch
- **Thuật ngữ dùng trước khi định nghĩa, nằm trong sơ đồ hoặc intro mở bài**: sơ đồ §1 và analogy thường đặt NP-hard/EXPTIME/RE/LBA/LWW/MV-Register lên trước phần định nghĩa. Ảnh hưởng: 102, 103, 104, 106, 112, 117.
- **Quiz/takeaway mâu thuẫn với phần cảnh báo của chính bài** (quiz chấm đúng đúng cái "hiểu lầm" mà callout vừa cảnh báo): quorum = strong consistency (112 q7, 115 q2), commit theo đa số (114 q3), RE2 = "DFA thật" (102 q8), "tất cả CAS đều thành công" (121 caption). Ảnh hưởng: 102, 112, 114, 115, 121.
- **Sơ đồ mermaid (lấy từ EN) không khớp với code/văn bản**: DFA q2 (102), parse tree (104), linearizable read (113), CRDT counter (117), PN-Counter (117), race "40 lost" (118). Vì mermaid lấy từ EN, cần sửa ở file EN.
- **Dạy lặp lại cùng một chủ đề ở nhiều bài, mỗi lần một góc**: CAP/PACELC/consistency spectrum ở 050, 112, 113; CRDT ở 113, 117; DFA/NFA/Myhill–Nerode ở 102, 103. Phần lặp hiện vẫn nhất quán, trừ các quiz nêu ở trên. Ảnh hưởng: 103, 112, 113, 117.
- **"Song song" trong tiếng Việt bị dùng cho concurrency** sau khi bài 118 đã tách hai khái niệm. Ảnh hưởng: 119, 120.

## Cross-batch notes
- Phase14 dựa trên nền "CAP/quorum/replication" ở 050-phase7-sql-nosql-cap. 050 nói đúng là "R+W>N chưa phải linearizable", điều này làm hai quiz F14 càng lệch.
- "State machine" mang 3 nghĩa trong curriculum: automaton (phase12), state machine của giao thức (045 tcp-udp), và replicated state machine/stackless coroutine "state machine" (114, 118, 120). Nên có một câu phân biệt ở 114.
- Thứ tự phase14: 116 (logical clocks) nên đứng trước 113/114. Phase13 (107–111) nằm giữa phase12 và phase14; 104 link tới AST ở phase13 (bài sau, chấp nhận được vì là link "xem thêm").
- 113 §4 dạy memory model CPU (TSO, SC-DRF), còn 121 dạy lại sâu hơn: nên để 113 chỉ link tới 121.
- 118 link tới phase5 (processes-threads, concurrency-deadlocks, system-calls) cho context switch, Coffman, epoll. Cần kiểm tra các bài này thực sự định nghĩa Coffman/epoll (batch khác).
- 106 dùng "Turing machine không tất định" (NTM) mà 105 không dạy (105 chỉ có TM tất định). Người đọc phải tự suy từ NFA ở 102.
- 121 nói Google Docs làm optimistic CAS-retry; 113/117 nói Google Docs dùng OT tự merge (F36).

## Tóm tắt 3 dòng
1. Lỗi nặng nhất là sơ đồ/quiz sai so với chính bài: DFA "chứa ab" vẽ sai cạnh q2 (102); hai quiz chấm "W+R>N = strong consistency" (112, 115); quiz commit Raft bỏ qua quy tắc term hiện tại (114); ví dụ race "£40 bị tiêu hai lần" (118).
2. Thuật ngữ thường được dùng trước khi dạy: ký pháp ngôn ngữ hình thức ở 102, "quyết định được" ở 105, consensus/safety/quorum ở 112, vector clock ở 113–115 trước bài 116, "state machine" của Raft chưa được giải thích.
3. Có hai lỗi kỹ thuật cần sửa cả ở bản EN: lý do {ww} không phải CFL (104), và "reference tới object trong SharedArrayBuffer" (121). Ngoài ra, chữ "song song" bị dùng cho concurrency ở 119/120, ngược với bài 118.
