# Batch 03 — phase4 (Algorithms) + phase11 (Discrete Math & Probability)

## Coverage
- 025 sorting-algorithms — ĐÃ ĐỌC ĐỦ
- 026 binary-search — ĐÃ ĐỌC ĐỦ
- 027 dynamic-programming — ĐÃ ĐỌC ĐỦ
- 028 greedy-algorithms — ĐÃ ĐỌC ĐỦ
- 029 divide-and-conquer — ĐÃ ĐỌC ĐỦ
- 030 backtracking — ĐÃ ĐỌC ĐỦ
- 031 shortest-path-algorithms — ĐÃ ĐỌC ĐỦ
- 032 minimum-spanning-tree — ĐÃ ĐỌC ĐỦ
- 033 topological-sort — ĐÃ ĐỌC ĐỦ
- 034 string-matching-algorithms — ĐÃ ĐỌC ĐỦ
- 035 bit-manipulation — ĐÃ ĐỌC ĐỦ
- 036 math-for-algorithms — ĐÃ ĐỌC ĐỦ
- 097 logic-and-proofs — ĐÃ ĐỌC ĐỦ
- 098 sets-relations-functions — ĐÃ ĐỌC ĐỦ
- 099 combinatorics-counting — ĐÃ ĐỌC ĐỦ
- 100 probability-for-cs — ĐÃ ĐỌC ĐỦ
- 101 graph-theory-basics — ĐÃ ĐỌC ĐỦ

Đã chạy lại bằng node các con số/đáp án đáng ngờ: tích Karatsuba (đúng), số thứ tự topo ở quiz 033 q6 (=7, đúng), `combinations()` của 099 (ra số lẻ — xem F15). Đã đối chiếu EN ở mọi chỗ ghi bên dưới. Kết quả: các lỗi đều có sẵn trong bản EN, không phải lỗi dịch.

## Findings

### F1. Quiz sort q10 dạy cách chặn độ sâu stack mà chính code của bài nói là không đủ
- Mức độ: Cao
- Loại: 5, 4
- Bài/route: Sorting Algorithms — /phase/phase4/sorting-algorithms
- Vị trí: vi L214–L221 (q10 + explanation); mâu thuẫn với phần giải thích code quicksort (EN phase4/sorting-algorithms.json:72, bản vi hiện ở §11) và §9 L50 ("Các JavaScript engine không thực hiện tail-call optimisation").
- Người đọc mắc ở đâu: Phần giải thích code nói rõ: "viết hai lời gọi đệ quy (dù theo thứ tự 'nhỏ trước') vẫn cho phép độ sâu O(n)". Thứ thật sự chặn độ sâu là vòng `while` xử lý nửa lớn. Nhưng đáp án đúng của q10 lại là "luôn đệ quy trên phần nhỏ hơn **trước**". Lời giải còn khuyên "lặp hoặc tail-recurse trên phần lớn hơn", trong khi §9 vừa nói JS không có TCO. Người học sẽ nhớ "cứ gọi nửa nhỏ trước là an toàn", tức là đúng điều code đã bác bỏ. Thêm nữa, câu "Các JavaScript engine không thực hiện TCO" nói quá rộng: JavaScriptCore (Safari) có proper tail call. Bài 026 (§17) viết đúng hơn: "V8 và SpiderMonkey…".
- Đề xuất sửa: Sửa phương án đúng của q10 thành: "O(n) worst case khi pivot luôn là min/max; giảm thiểu bằng cách chỉ đệ quy (lời gọi thật) vào phần nhỏ hơn và xử lý phần lớn hơn bằng vòng lặp". Ví dụ lời giải: "Thứ tự gọi không quan trọng. Quan trọng là phần lớn hơn KHÔNG được xử lý bằng một lời gọi đệ quy thật. Ta chỉ gọi đệ quy cho phần nhỏ (≤ n/2 phần tử) rồi cập nhật `lo`/`hi` để vòng `while` xử lý phần lớn, nên mỗi tầng stack giảm ít nhất một nửa → O(log n)". Bỏ cụm "tail-recurse". Ở §9, sửa thành "V8 và SpiderMonkey không làm TCO".
- Xác minh kỹ thuật: đã đối chiếu với chính code trong bài và CLRS (bài tập 7-4). Việc JSC có PTC: đã đối chiếu với kiến thức đã biết về ES2015 PTC, chưa mở tài liệu.

### F2. Sort: cây quyết định ở đầu bài ngược với lời khuyên ở cuối bài
- Mức độ: Trung bình
- Loại: 5
- Bài/route: Sorting Algorithms — /phase/phase4/sorting-algorithms
- Vị trí: diagram §1 (EN :16), caption vi L12; so với §14 (code_concept "When to reach for each algorithm") và takeaway L108.
- Người đọc mắc ở đâu: Theo sơ đồ, "Need stability? Yes → Merge Sort". TimSort (JS built-in) lại nằm ở nhánh "không cần ổn định, không cần in-place", dù hộp TimSort ghi "stable". Cuối bài thì khuyên ngược lại: "stability required → Array.sort (TimSort)" và "ưu tiên Array.sort". Người mới sẽ tự viết merge sort mỗi khi cần sort ổn định.
- Đề xuất sửa: Đổi nhánh "Need stability? Yes" thành "Array.sort / TimSort (hoặc merge sort)". Nhánh "No → in-place?" giữ quicksort.

### F3. Thứ tự chương phase4: DP (027) đứng trước Greedy (028) và Divide & Conquer (029), nhưng lại dựa vào cả hai
- Mức độ: Trung bình
- Loại: 7
- Bài/route: Dynamic Programming — /phase/phase4/dynamic-programming
- Vị trí: diagram §1 (nhánh "Divide & Conquer (e.g. merge sort)"), §3 L22 ("đặc trưng phân biệt DP với divide-and-conquer"), §19 L97 ("Phản dấu hiệu: Greedy chạy được… activity selection, Huffman"), q1 L146 ("tính chất lựa chọn tham lam"), §4 L27 (Dijkstra, Bellman-Ford), §21 L106 (bitmask DP, TSP Held–Karp, DFS post-order).
- Người đọc mắc ở đâu: Để hiểu DP, người học phải so sánh với D&C và greedy, nhưng hai bài đó tới sau. Activity selection, Huffman, Dijkstra, Bellman-Ford và bitmask (035) cũng đều được nhắc trước khi được dạy. Bài 029 phải dạy lại merge sort/binary search như "ví dụ D&C", nhưng người đọc đã gặp chúng ở 025/026.
- Đề xuất sửa: Đổi thứ tự trong week13 thành Divide & Conquer → Greedy → DP → Backtracking (025/026 có thể giữ nguyên vì là ví dụ D&C). Nếu chưa đổi thứ tự được, thêm vào đầu DP một câu kèm link: "DP được so sánh với divide-and-conquer (xem bài [Divide and Conquer]) và greedy (xem [Greedy Algorithms])".

### F4. DP knapsack: chữ "món i" đánh số từ 1 trong lời giải thích nhưng từ 0 trong code, không câu nào nói ra
- Mức độ: Thấp
- Loại: 3, 5
- Bài/route: Dynamic Programming — /phase/phase4/dynamic-programming
- Vị trí: §13 L69 (`value[i] + dp[i-1][w - weight[i]]`), diagram §15 (`weight[i]`); code knapsack (EN :87) dùng `weights[i - 1]` ở bản 2D nhưng `weights[i]` ở bản 1D.
- Người đọc mắc ở đâu: Người đọc chép công thức `weight[i]` từ phần lời vào bản 2D sẽ lệch một chỉ số. Callout L120 có cảnh báo off-by-one, nhưng không chỉ ra quy ước của chính bài.
- Đề xuất sửa: Thêm một câu ở §13: "Trong bảng, hàng i nghĩa là 'đã xét i món đầu'; món thứ i nằm ở `weights[i-1]` trong mảng đánh số từ 0. Bản 1D lặp trực tiếp theo chỉ số mảng nên dùng `weights[i]`."

### F5. Backtracking: sơ đồ power set dùng một mô hình cây, code dùng một mô hình cây khác
- Mức độ: Cao
- Loại: 3, 5
- Bài/route: Backtracking — /phase/phase4/backtracking
- Vị trí: §6 L36 ("Cây quyết định có độ sâu n… hệ số rẽ nhánh đúng bằng 2… 8 lá — mỗi lá một tập con"), diagram §7 (EN backtracking.json:46, include/exclude), code `subsets` (EN :53), q5 L166.
- Người đọc mắc ở đâu: Sơ đồ và phần lời mô tả cây nhị phân "lấy/không lấy": chỉ ghi nhận ở lá, độ sâu luôn bằng n. Code lại là cây "for i từ start": ghi nhận ở **mọi node** (`result.push` ở đầu hàm), độ sâu thay đổi, nhánh đầu có 3 con. Comment `path.pop() // unchoose: exclude nums[i]` gợi ý rằng pop tương ứng nhánh "exclude" của sơ đồ, nhưng điều đó không đúng. Người học không chạy tay được code theo sơ đồ, và sẽ không hiểu vì sao code ghi nhận khi chưa tới lá.
- Đề xuất sửa: Chọn một mô hình. Cách A: đổi sơ đồ sang cây start-index (root [] → [1],[2],[3]; [1] → [1,2],[1,3]; …; mỗi node là một tập con). Cách B: giữ sơ đồ và thêm bản code include/exclude. Ví dụ đoạn viết lại: "Code dưới dùng một cây khác với sơ đồ: mỗi node (không chỉ lá) là một tập con. Ở node có `start = i`, ta chỉ thử thêm các phần tử có chỉ số ≥ i, nhờ vậy {1,2} và {2,1} không bị sinh hai lần. Cây này có đúng 8 node ứng với 8 tập con."

### F6. Backtracking q7: lời giải đưa ra một con số không có cơ sở
- Mức độ: Thấp
- Loại: 5
- Vị trí: vi L188 ("Một biến có 2 giá trị hợp lệ sẽ thất bại 50% số lần ở tầng tiếp theo").
- Đề xuất sửa: Bỏ "50%", thay bằng "nếu đoán sai thì chỉ còn 1 phương án thay thế để thử, và lỗi lộ ra ở tầng cao".

### F7. Shortest path: lời giải quiz q10 mâu thuẫn với chính bài học; phản ví dụ bỏ qua thứ tự lấy ra khỏi heap
- Mức độ: Trung bình
- Loại: 5
- Bài/route: Thuật toán đường đi ngắn nhất — /phase/phase4/shortest-path-algorithms
- Vị trí: q10 vi L215 ("Dijkstra âm thầm cho đáp án sai với **bất kỳ** edge âm nào", EN :256), so với §12 L64 ("**Một edge âm không phải lúc nào cũng làm hỏng nó**" kèm ví dụ A→B 4, A→C 3, C→B −2 chạy đúng). Bước 3–4 của phản ví dụ §12.
- Người đọc mắc ở đâu: (a) Hai câu khẳng định trái ngược nhau trong cùng một bài. (b) Ở bước 3, code đẩy (−3, C) vào heap. Vì heap sắp tăng dần, phần tử này được lấy ra **trước** (2, D) rồi bị bỏ qua vì C đã chốt. Bài lại viết "Lấy ra (2, D)… Phần tử cũ (−3, C) bị bỏ qua", và gọi một phần tử vừa đẩy vào là "cũ". Người trace theo code sẽ thấy thứ tự khác với chữ.
- Đề xuất sửa: q10 option B: "Sai — Dijkstra không đảm bảo đúng khi có edge âm (có thể đúng tình cờ, có thể sai âm thầm)". Ở §12, chèn bước "4. Lấy ra (−3, C): C đã chốt → bỏ qua. 5. Lấy ra (2, D)…".

### F8. Dijkstra được trình bày ba lần với ba khung khác nhau, không bài nào nối các khung lại
- Mức độ: Thấp
- Loại: 7
- Vị trí: DP §4 L27 ("Đường đi ngắn nhất (Dijkstra, Bellman-Ford)… các công thức DP làm nền cho **mọi** thuật toán đường đi ngắn nhất"); Greedy §12 L64 (Dijkstra là greedy, kèm sơ đồ s/B/C/D khác hẳn sơ đồ S/A/B/T của bài 031); Shortest path §16 L83 (Floyd-Warshall "dựa trên quy hoạch động — một cách tiếp cận **hoàn toàn khác** với các thuật toán single-source dựa trên relaxation").
- Người đọc mắc ở đâu: Bài DP nói mọi thuật toán đường đi ngắn nhất là DP. Bài shortest path nói chỉ Floyd-Warshall là DP, phần còn lại thì khác. Bài greedy (028) cũng dùng relax/chốt/Prim trước khi các khái niệm đó được dạy.
- Đề xuất sửa: Trong DP, sửa thành "đường đi ngắn nhất có cấu trúc con tối ưu; Bellman-Ford và Floyd-Warshall là DP, Dijkstra là greedy dựa trên cùng tính chất đó". Trong greedy §12, thêm một câu định nghĩa "relax = thử cập nhật dist[v] qua u".

### F9. MST: bảng so sánh và takeaway nói Prim dùng binary heap "phù hợp graph dày"
- Mức độ: Trung bình
- Loại: 5
- Bài/route: Cây khung nhỏ nhất — /phase/phase4/minimum-spanning-tree
- Vị trí: bảng §16 L83 (EN :96 "Prim (binary heap) | O((V+E) log V) | Dense graphs"), §9 L50 ("Khi nào Prim tỏa sáng: graph dày"), takeaway L104.
- Người đọc mắc ở đâu: Với E≈V², Prim dùng binary heap tốn O(V² log V), bằng Kruskal. Chỉ bản Prim dùng ma trận kề, O(V²), mới thắng, và chính đoạn văn dưới bảng cũng nói vậy. Code của bài là bản heap (giả lập bằng sort), không có bản O(V²). Người học sẽ dùng bản heap cho graph dày và tin rằng nó nhanh hơn.
- Đề xuất sửa: Hàng binary heap: "Graph thưa–vừa". Takeaway L104: "Prim + heap O((V+E) log V); với graph dày dùng Prim + ma trận kề O(V²)". Nếu được, thêm 10 dòng code Prim O(V²).
- Xác minh kỹ thuật: đã đối chiếu CLRS ch.23 (phân tích Prim).

### F10. String matching: ví dụ đổi liên tục mà không báo; giải thích code nhắc tới một "phiên bản gốc" người đọc chưa từng thấy
- Mức độ: Trung bình
- Loại: 3, 5
- Bài/route: Thuật toán so khớp chuỗi — /phase/phase4/string-matching-algorithms
- Vị trí: (a) analogy L17 dùng "ABCABD"; diagram §4 dùng text "ABCABCABD"; §5 dùng "ABAAB" và "ABABCABAB"; sequence diagram §7 (EN :46) trace "i=4 j=4: T[4]=D P[4]=C" mà không nói text/pattern nào (thực ra là text "ABABDABACDABABCABAB" và pattern "ABABCABAB" của code ở dưới); callout dùng "ABABC". (b) explanation của code Rabin-Karp (EN :71): "(Phiên bản gốc ánh xạ 'a' thành 1 qua charCodeAt - 96…)".
- Người đọc mắc ở đâu: (a) Đặt sơ đồ §7 cạnh ví dụ §4 (text ABCABCABD), người đọc thấy T[4]=B chứ không phải D, và nghĩ sơ đồ sai. (b) "Phiên bản gốc" là dấu vết chỉnh sửa còn sót lại; người đọc sẽ đi tìm một phiên bản không có trong bài.
- Đề xuất sửa: Caption §7: "Trace trên text = 'ABABDABACDABABCABAB', pattern = 'ABABCABAB' (cùng ví dụ với code bên dưới)". Viết lại câu (b): "Đừng ánh xạ bằng `charCodeAt - 96`: chữ hoa và khoảng trắng sẽ thành số âm và bỏ sót kết quả, ví dụ không tìm thấy 'World' trong 'Hello World'."

### F11. Bit manipulation: một giải thích sai ở mẹo `n & (n-1)` và tên "RGBA" cho layout ARGB
- Mức độ: Trung bình
- Loại: 5, 4
- Bài/route: Bit Manipulation — /phase/phase4/bit-manipulation
- Vị trí: §7 L41 ("các bit phía trên bit 1 thấp nhất giữ nguyên (**chúng là 1 trong n và 1 trong n-1**)", EN :49 cũng vậy); §13 L69 và code §16 ("màu RGBA… lưu dạng `AARRGGBB`", hàm `packRGBA(r,g,b,a)` đặt alpha ở bit 24–31).
- Người đọc mắc ở đâu: (a) Các bit phía trên *giống nhau* giữa n và n−1, có thể là 0 hoặc 1. Câu trong ngoặc khiến người đọc nghĩ mọi bit cao đều là 1, và với 12 = 1100 thì không khớp. (b) RGBA thường được hiểu là R ở byte cao nhất. Bài gọi layout này là RGBA nhưng thực tế xếp A-R-G-B (ARGB), nên người học sẽ trích sai kênh khi gặp dữ liệu RGBA thật (canvas `ImageData` xếp R,G,B,A).
- Đề xuất sửa: (a) Viết lại: "(n và n−1 có các bit phía trên giống hệt nhau, nên AND giữ nguyên chúng)". (b) Gọi đúng là "ARGB (AARRGGBB)", đổi tên hàm thành `packARGB`, hoặc thêm câu "nhiều API dùng thứ tự RGBA, nên vị trí shift sẽ khác".

### F12. Các mermaid label viết bằng chữ thay cho ký hiệu, người Việt đọc không ra
- Mức độ: Thấp
- Loại: 6
- Vị trí: bit-manipulation diagram §1 ("Left Shift ltlt", "Right Shift gtgt", "OR pipe", "XOR caret"), §18 ("n AND neg n", "n GT 0"); divide-and-conquer diagram §1/§5/§16 ("O of n to the d", "T of n = a times T of n over b").
- Người đọc mắc ở đâu: "ltlt" là `<<`, nhưng người đọc không đoán được. Trang vi hiển thị nguyên chữ tiếng Anh này.
- Đề xuất sửa: Dùng `&lt;&lt;` hoặc đặt label trong ngoặc kép có ký tự thật (mermaid chấp nhận `"<<"`), viết công thức dạng `T(n) = a·T(n/b) + O(n^d)`.

### F13. D&C: ví dụ Karatsuba dùng literal BigInt `2n`, dễ nhầm với n là kích thước input; lời giải thích nói về "chữ số" còn code chia theo bit
- Mức độ: Trung bình
- Loại: 4, 2
- Bài/route: Divide and Conquer — /phase/phase4/divide-and-conquer
- Vị trí: code Karatsuba (EN divide-and-conquer.json:89), explanation vi L73.
- Người đọc mắc ở đâu: Trong bài, n luôn là kích thước bài toán. Code lại có `2n ** 64n`, `1n << m`, `2n * m`. Người không biết hậu tố `n` là cú pháp BigInt sẽ đọc thành "2 nhân n mũ 64 nhân n". Lời giải thích nói "hai số n chữ số tách thành bốn tích", nhưng code tách theo **bit** (`x >> m`, `& mask`), và phép AND/shift lại được dạy ở bài 035 sau đó. Ngay sau đó là Strassen. Karatsuba là ví dụ D&C "không phải sort" duy nhất có code, nhưng đó cũng là chỗ khó đọc nhất.
- Đề xuất sửa: Thêm comment đầu code: "`123n` là literal BigInt (số nguyên lớn tùy ý), không liên quan tới n = kích thước". Ghi rõ: "ta tách theo bit thay vì chữ số thập phân: x = x1·2^m + x0; `x >> m` lấy nửa cao, `x & mask` lấy nửa thấp". Hoặc viết bản tách theo 10^m cho khớp với lời.

### F14. D&C: quickselect xuất hiện trong ví dụ master theorem trước khi được định nghĩa; "kích thước kỳ vọng n/2" là phép đơn giản hóa không được báo
- Mức độ: Thấp
- Loại: 2, 4
- Vị trí: §3 L22 và §4 L27 (dùng Quickselect với a=1, b=2, d=1); định nghĩa ở §9 L50 ("hai bên có kích thước kỳ vọng khoảng n/2… T(n) = T(n/2) + O(n)"), cùng câu "số phép so sánh kỳ vọng dưới 4n".
- Người đọc mắc ở đâu: Người đọc gặp hệ thức của một thuật toán chưa biết. Thêm nữa, phía được đệ quy là phía *chứa k*, nên kỳ vọng lớn hơn n/2 (phân tích chuẩn dùng 3n/4). Hằng 4n ở cùng đoạn đến từ phân tích 3n/4 đó, nên hai câu không khớp nhau.
- Đề xuất sửa: Ở §3 thêm "(quickselect: tìm phần tử nhỏ thứ k, xem §9)". Ở §9 thêm "T(n)=T(n/2)+O(n) là trực giác. Phân tích chặt dùng 'pivot rơi vào nửa giữa với xác suất ½, khi đó còn ≤ 3n/4', vẫn ra O(n)".
- Xác minh kỹ thuật: đã đối chiếu CLRS §9.2.

### F15. Tổ hợp: code ra số thập phân, trái với lời dặn "C(n,r) luôn là số nguyên"; comment về đối xứng không đúng với code
- Mức độ: Trung bình
- Loại: 5
- Bài/route: Tổ hợp và phép đếm — /phase/phase11/combinatorics-counting
- Vị trí: code §7 (EN combinatorics-counting.json:48), explanation; callout L87 ("nếu phép tính của bạn ra số thập phân, có một giai thừa đặt sai chỗ"); §6 L36 ("C(100, 97) = C(100, 3) = 161,700").
- Người đọc mắc ở đâu: Chạy `combinations(100, 3)` ra **161700.00000000003** (đã chạy bằng node), vì code tính `100!` bằng số double. Dòng `combinations(100,97) === combinations(100,3)` in ra true chỉ vì cả hai cùng sai giống nhau. Comment "Use symmetry: pick smaller r to reduce computation" và lời "giảm một nửa khối lượng tính" đều không đúng: hàm vẫn tính đủ n!. Người học sẽ tin code mẫu và tự áp dụng lời dặn ở callout ngược lên chính nó.
- Đề xuất sửa: Viết combinations theo tích nhân dần: `let res = 1; for (let i = 1; i <= r; i++) res = res * (n - r + i) / i; return Math.round(res);`. Khi đó đối xứng mới thật sự giảm việc tính. Hoặc nói rõ: "bản giai thừa chỉ để minh họa, sẽ sai số với n lớn, xem Pascal ở §8".
- Xác minh kỹ thuật: đã chạy node.

### F16. Tổ hợp: analogy so hai đại lượng khác nhau ở hai điểm nhưng nói chỉ khác một điểm; dùng "hoán vị/chỉnh hợp" lẫn lộn
- Mức độ: Trung bình
- Loại: 3, 6
- Vị trí: analogy L17 ("Với mật khẩu… Đây là bài toán **hoán vị**", rồi "Chỉ một câu hỏi đó — thứ tự có quan trọng không? — làm đáp án thay đổi hẳn: khi cho phép lặp có 26⁴ = 456,976 mật khẩu nhưng chỉ có C(26,4) = 14,950 nhóm"); §4 L27 ("Hoán vị P(n,r)… Đọc là 'số chỉnh hợp chập r của n phần tử'").
- Người đọc mắc ở đâu: 26⁴ là có thứ tự **và có lặp**, còn C(26,4) là không thứ tự **và không lặp**, nên khác biệt không chỉ nằm ở thứ tự. Mật khẩu có lặp cũng không phải "hoán vị" theo định nghĩa của §4 (P(n,r) không lặp). Người học Việt Nam quen ký hiệu phổ thông: hoán vị Pₙ = n!, chỉnh hợp Aₙᵏ, tổ hợp Cₙᵏ. Trong khi đó bài gọi P(n,r) là "hoán vị" ở tiêu đề §4, "chỉnh hợp" ở dòng đọc tên, và lại dùng tên "P" (ở phổ thông, P là hoán vị đủ n). Người đọc dễ lẫn ba khái niệm.
- Đề xuất sửa: Analogy dùng 26·25·24·23 = 358,800 (P(26,4), không lặp) so với 14,950, rồi mới nói "nếu cho lặp thì mật khẩu là 26⁴". Ở §4 thêm: "Sách phổ thông Việt Nam gọi P(n,r) là **chỉnh hợp** Aₙʳ; 'hoán vị' Pₙ = n! là trường hợp r = n. Bài này theo cách gọi tiếng Anh: permutation = P(n,r)." Sau đó dùng một tên nhất quán.

### F17. Tập hợp: định nghĩa sai ở mục "hiểu lầm phổ biến"
- Mức độ: Trung bình
- Loại: 5
- Bài/route: Tập hợp, quan hệ và hàm — /phase/phase11/sets-relations-functions
- Vị trí: callout vi L92 (EN :108 "The only relation on A that satisfies both is the identity relation").
- Người đọc mắc ở đâu: Quan hệ vừa đối xứng vừa phản đối xứng là **mọi tập con** của quan hệ đồng nhất (kể cả quan hệ rỗng, hay {(1,1)} trên {1,2}), không chỉ riêng quan hệ đồng nhất. Câu này nằm đúng trong mục dạy "bẫy interview", nên người học sẽ mang kiến thức sai vào phòng thi.
- Đề xuất sửa: "Một quan hệ có thể vừa đối xứng vừa phản đối xứng, và khi đó nó chỉ chứa các cặp (a,a), tức là một tập con của quan hệ đồng nhất (ví dụ quan hệ rỗng, hoặc chính quan hệ đồng nhất). Nếu thêm điều kiện phản xạ thì nó buộc phải đúng bằng quan hệ đồng nhất."
- Xác minh kỹ thuật: suy ra trực tiếp từ định nghĩa: aRb ⇒ bRa ⇒ a=b.

### F18. Math for algorithms: câu "chia hết cả hai" trong định nghĩa GCD dễ đọc ngược nghĩa
- Mức độ: Trung bình
- Loại: 6
- Bài/route: Toán cho thuật toán — /phase/phase4/math-for-algorithms
- Vị trí: §3 L22 ("là số nguyên lớn nhất **chia hết cả hai** mà không dư"); cùng lối viết ở L22 ("mọi số đều chia hết 0"), L83, và 098 L36 ("2 chia hết 6").
- Người đọc mắc ở đâu: Trong khẩu ngữ, nhiều người đọc "số chia hết cả hai" thành "số chia hết **cho** cả hai", tức là bội chung, ngược hẳn với ước chung. Định nghĩa GCD là chỗ không được phép mơ hồ.
- Đề xuất sửa: "là số nguyên lớn nhất mà cả a và b đều **chia hết cho** nó (tức là ước chung lớn nhất, ký hiệu d | a và d | b)". Thêm một lần quy ước "d | a đọc là 'd là ước của a' / 'a chia hết cho d'" ở 036 và 098.

### F19. Topological sort: hai đoạn trace cùng gắn nhãn "graph môn học" nhưng dùng hai graph khác nhau
- Mức độ: Thấp
- Loại: 3
- Vị trí: §5 L31 ("Trace trên graph môn học: A(0), B(0)…", graph A–F trong diagram) và §8 L45 ("Trace trên graph môn học: DFS từ Calculus…", graph có tên môn thật trong code).
- Đề xuất sửa: Đổi nhãn §5 thành "Trace trên DAG A–F ở sơ đồ đầu bài", nhãn §8 thành "Trace trên graph `courses` trong code".

### F20. Graph theory basics: thuật ngữ trộn Anh–Việt; "Circuit" chỉ xuất hiện trong sơ đồ mà không được định nghĩa
- Mức độ: Thấp
- Loại: 6, 2
- Bài/route: Nhập môn lý thuyết đồ thị — /phase/phase11/graph-theory-basics
- Vị trí: toàn bài dùng "vertex" (các bài phase3/4 dùng "đỉnh"), "cycle" và "chu trình" lẫn lộn ngay trong một câu (§2 L17, §5 L31), "path" và "đường đi". §3 L22 định nghĩa walk/trail/path/closed walk/cycle nhưng diagram §4 (EN :31) chèn thêm "Circuit". §3 L22 gọi source là "nguồn" = bậc vào 0, trong khi bài 031 dùng "nguồn" cho đỉnh xuất phát s.
- Đề xuất sửa: Chọn "đỉnh/cạnh (vertex/edge)" theo quy ước của phase3, và dùng một tên cho cycle. Thêm định nghĩa vào §3: "**circuit** = walk đóng không lặp edge". Ghi chú: "source ở đây là đỉnh bậc vào 0, khác với 'đỉnh nguồn s' trong bài đường đi ngắn nhất".

### F21. Phase4 dựa vào công cụ toán chỉ được dạy ở phase11, cách đó hơn 60 bài (yêu cầu của brief: flag tiên quyết toán)
- Mức độ: Cao
- Loại: 7, 2
- Bài/route: cả phase4 (025–036) so với phase11 (097–100)
- Vị trí, kèm khái niệm cụ thể:
  - **Kỳ vọng / xác suất** (dạy chính thức ở 100): 025 §9 L50 ("thời gian chạy *kỳ vọng*… xác suất khoảng 2ⁿ⁻¹/n!"); 029 §9 L50 ("O(n) kỳ vọng", "kích thước kỳ vọng"); 034 §9 L50 ("số false positive kỳ vọng khoảng n/q"); 028 takeaway L114 ("độ dài kỳ vọng nhỏ nhất"); 032 §9 (Karger–Klein–Tarjan "thời gian tuyến tính kỳ vọng"). Bài 010 chỉ giải thích "average case = giá trị kỳ vọng trên phân phối input" ở mức một câu.
  - **Kỹ thuật chứng minh** (097): 028 §3 L22 (exchange argument, "QED", "Bằng quy nạp"); 028 §7 L41 ("Chứng minh bằng phản chứng"); 032 §3 L22 ("Chứng minh phản chứng này"); 029 L8 ("Tính đúng… suy ra bằng quy nạp"); 026 §3 L22 (invariant). Bài 009 có nhắc quy nạp, nhưng phản chứng và các bước "giả sử OPT…" thì không có bài nào dạy trước.
  - **Đếm, giai thừa, Stirling, C(n,k)** (099): 025 L8 và §15 L78 ("log₂(n!)", "xấp xỉ Stirling"); 030 L8 ("20! ≈ 2.4×10¹⁸"); 036 §14 (`comb(n,k)` mod p, "n chọn k"); 027 q7 ("pseudo-polynomial… độ dài bit"). Bài 010 có giới thiệu n! và log₂(n!) nhưng không có Stirling.
  - **Số học modulo / đồng dư** (036 ở cuối phase4 và 098): Rabin-Karp 034 §9 dùng "mod q", "số nguyên tố lớn" trước bài 036.
  - **Thứ tự bộ phận, quan hệ, tập lũy thừa** (098): topo sort 033 và power set 030 tự giải thích được, nên rủi ro thấp.
  - **Lý thuyết đồ thị** (101): phần lớn đã có ở 018 phase3 nên rủi ro thấp. Đường đi/chu trình Hamilton (027 §21, 032 §17, 033 §14) được nhắc trước 101, nhưng 033 có định nghĩa inline.
- Người đọc mắc ở đâu: Người tự học theo pager sẽ gặp "kỳ vọng", "phản chứng", "Stirling", "≡ (mod m)" như những từ đã-biết-rồi, trong khi định nghĩa nằm ở week38.
- Đề xuất sửa: Cách 1: đưa phase11 (hoặc ít nhất 097 logic/chứng minh, 099 đếm, 100 xác suất) lên trước phase4. Ở đầu phase11 đã có câu "Trước khi nói chặt chẽ được về… thuật toán hay xác suất, bạn cần…" (098 L8), cho thấy nội dung tự coi mình là tiền đề. Cách 2: thêm một box "Cần biết trước" ở 025, 028, 029, 034 kèm link tới 097/099/100 và một định nghĩa 1–2 câu. Ví dụ ở 025: "**Kỳ vọng** = trung bình có trọng số theo xác suất; 'O(n log n) kỳ vọng' nghĩa là trung bình trên các lựa chọn pivot ngẫu nhiên, không phải trên mọi input (chi tiết: [Xác suất cho CS])". Đồng thời chuyển 036 (modulo) lên trước 034.

## Recurring patterns in this batch
- **Quiz hoặc takeaway nói khác phần thân bài** (lỗi có từ bản EN): sort q10 (F1), shortest-path q10 (F7), MST takeaway (F9), combinatorics callout so với code (F15). Bài 025, 031, 032, 099.
- **Đổi ví dụ hoặc mô hình mà không báo**: power set include/exclude so với start-index (F5); KMP với 5 pattern khác nhau (F10); hai "graph môn học" (F19); Dijkstra trên ba graph khác nhau ở 028/031 (F8); Karatsuba nói chữ số nhưng làm bằng bit (F13). Bài 030, 034, 033, 028/031, 029.
- **Thuật ngữ, kỹ thuật dùng trước khi dạy, trong nội bộ phase4**: DP dựa vào D&C và greedy (F3); greedy dùng relax/Prim trước 031/032 (F8); quickselect trước định nghĩa (F14); bitmask DP (027), `>>>` và BigInt bitwise (027/029) trước bài bit manipulation 035 (rủi ro vừa, vì 001 đã dạy bitwise cơ bản).
- **Mermaid label tiếng Anh bị "đánh vần" ký hiệu** (ltlt, "O of n to the d", "n AND neg n"): 029, 035 (F12).
- **Tiếng Việt toán học không theo quy ước phổ thông**: hoán vị/chỉnh hợp (F16), "chia hết cả hai" (F18), vertex/đỉnh, cycle/chu trình (F20). Bài 099, 036, 098, 101.

## Cross-batch notes
- Phase4 cần các nền tảng toán của phase11 (F21): kỳ vọng (100), phản chứng/quy nạp/exchange (097), n!/C(n,k)/Stirling (099), modulo (036/098). Batch xử lý phase2 nên kiểm tra 010 big-o có đủ làm cầu nối không. Hiện 010 nhắc n!, log₂(n!), "average = kỳ vọng" nhưng không định nghĩa.
- Master theorem được dạy hai lần với hai cách phát biểu: 010 L79 so **a với b^d**, 029 §4 so **log_b a với d** và đặt tên "Trường hợp 1/2/3" (029 case 1 = "nặng ở đáy"). Tương đương nhau nhưng không bài nào nói hai cách là một; nên thêm một câu nối.
- "Ước chung / chia hết" (036) và "đồng dư" (036, 098) cùng định nghĩa và nhất quán. Bài 016 hash tables (ngoài batch) dùng modulo trước cả hai.
- 098 §7 nói tới Myhill–Nerode/DFA và 098 §16 nói tới bài toán dừng: link xuôi sang phase12. Người đọc phase11 chưa biết DFA, nhưng đây chỉ là pointer nên rủi ro thấp.
- NP-hard/NP-complete xuất hiện từ 010 và dày đặc ở 028/031/032/033/101. Định nghĩa chính thức có lẽ ở phase12 (CHƯA XÁC MINH vị trí).
- Union-Find được trình bày ba lần (020, 032 §6, 098 §14) và nhất quán.
- Thuật ngữ đồ thị: phase3/4 dùng "đỉnh/edge", 101 dùng "vertex/edge/cạnh". Nên thống nhất trên toàn site.

## Tóm tắt 3 dòng
1. Lỗi nặng nhất về thứ tự chương: phase4 dùng kỳ vọng, phản chứng/quy nạp, Stirling/C(n,k) và modulo như kiến thức đã biết, trong khi phase11 dạy chúng hơn 60 bài sau. Trong phase4, DP lại đứng trước D&C và greedy mà nó dựa vào.
2. Có ba chỗ dạy sai cơ chế: quiz sort q10 (chặn độ sâu bằng "gọi nửa nhỏ trước" thay vì vòng lặp), Prim dùng heap được gọi là tốt cho graph dày, và quan hệ "vừa đối xứng vừa phản đối xứng chỉ là quan hệ đồng nhất". Ngoài ra code `combinations` của bài tổ hợp ra số thập phân, trái với lời dặn của chính bài.
3. Sơ đồ và code không khớp mô hình: power set dùng include/exclude còn code dùng start-index, trace KMP không nói đang dùng ví dụ nào, Karatsuba dùng BigInt `2n` và chia theo bit trong khi lời nói "chữ số". Tiếng Việt toán học (hoán vị/chỉnh hợp, "chia hết cả hai", vertex/đỉnh) cần theo quy ước phổ thông.
