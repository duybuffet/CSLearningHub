# Batch 08 — phase10 (Kỹ nghệ phần mềm) + phase13 (Compiler & ngôn ngữ lập trình)

## Coverage
- 090 solid-clean-code — ĐÃ ĐỌC ĐỦ
- 091 testing-cicd — ĐÃ ĐỌC ĐỦ
- 092 git-internals — ĐÃ ĐỌC ĐỦ
- 093 refactoring-techniques — ĐÃ ĐỌC ĐỦ
- 094 debugging-strategies — ĐÃ ĐỌC ĐỦ
- 095 software-architecture-styles — ĐÃ ĐỌC ĐỦ
- 096 agile-and-process — ĐÃ ĐỌC ĐỦ
- 107 lexing-and-parsing — ĐÃ ĐỌC ĐỦ
- 108 abstract-syntax-trees — ĐÃ ĐỌC ĐỦ
- 109 interpreters-and-compilers — ĐÃ ĐỌC ĐỦ
- 110 type-systems — ĐÃ ĐỌC ĐỦ
- 111 programming-paradigms — ĐÃ ĐỌC ĐỦ

Đã kiểm tra thêm: mọi link trong bài (phase2/8/9/12/19/24) đều trỏ tới file có thật; blob SHA `8d0e412…` của `hello git` đúng (`git hash-object`); `actions/checkout@v7`, `setup-node@v7`, `codecov-action@v7` có thật (gh api); hai đoạn TypeScript trong 110 đã chạy thử bằng `tsc --strict` của repo.

## Findings

### F1. Debug: cùng một giả thuyết, prose bảo "xác nhận" nhưng code lại bảo "bác bỏ"
- Mức độ: Cao
- Loại: 5, 3
- Bài/route: Chiến lược debug — /phase/phase10/debugging-strategies
- Vị trí: src/content/vi/phase10/debugging-strategies.json:L31 (§5), code §10 (EN, `Hypothesis A … FALSIFIED`), quiz q2 L126–L133
- Người đọc mắc ở đâu: §5 đưa ra giả thuyết mẫu "tổng sai vì `qty` là string" và thí nghiệm `console.log(typeof item.qty)`: in ra `'string'` là "giả thuyết đứng vững". Sang code §10, dữ liệu vẫn y như vậy (`qty: '2'` từ API) nhưng code ghi "Hypothesis A is FALSIFIED", vì `*` tự ép kiểu. q2 lại khen đúng câu giả thuyết đó là giả thuyết TỐT, "một câu log là đủ để xác nhận hoặc bác bỏ". Bài này dạy phương pháp chính là "giả thuyết bác bỏ được", vậy mà chính ví dụ của nó lại mâu thuẫn. Thêm nữa, `typeof` chỉ kiểm tra *tiền đề* (qty có phải string không), không kiểm tra *quan hệ nhân quả* (string làm tổng sai), nên người học dễ nghĩ cứ thấy tiền đề đúng là đã xác nhận được nguyên nhân.
- Đề xuất sửa: Dùng một giả thuyết thống nhất từ đầu đến cuối và tách rõ hai bước. Ví dụ viết lại §5: "Giả thuyết: *`qty` về dạng string, và có chỗ dùng `+` lên nó nên ra nối chuỗi*. Thí nghiệm 1, `typeof item.qty`, chỉ kiểm tra vế đầu. Thí nghiệm 2, gọi `calcCartTotal` rồi `incrementQty` với `qty: '2'`, mới kiểm tra được vế sau. Nếu `calcCartTotal` vẫn ra đúng thì nó không có lỗi, còn `incrementQty` ra `'21'` là bắt được thủ phạm." Sửa q2 cho câu giả thuyết có thêm vế "…và có chỗ dùng `+`", đồng thời đổi lời giải thích để không còn nói "một câu log là đủ".
- Xác minh kỹ thuật: `'2' * 9.99` ép kiểu về số và `'2' + 1 === '21'` là ngữ nghĩa chuẩn của JS, đã đối chiếu với code của bài.

### F2. Rule of three: bài 090 tự mâu thuẫn và trái với 089/093
- Mức độ: Trung bình
- Loại: 7, 6
- Bài/route: SOLID Principles & Clean Code — /phase/phase10/solid-clean-code
- Vị trí: vi/phase10/solid-clean-code.json:L27 (OCP: "lần thứ hai"), L60 ("cân nhắc tách ở lần lặp *thứ hai*; nhất định tách ở lần *thứ ba*. Trước lần lặp đầu tiên…"), L145 (interview: "khi biến thể thật thứ hai xuất hiện"), L155 (YAGNI: "use case thứ hai"); sơ đồ §14 dùng mốc lần 1/2/3. So với 089 L436–L440 và 093 L368/L187.
- Người đọc mắc ở đâu: Chỉ trong một bài mà ngưỡng đưa abstraction vào đã có 3 phiên bản khác nhau. Bản EN dùng "repetition" (lần *lặp lại*, khác với lần *xuất hiện*), còn bản VI dịch là "lần lặp", trong ngữ cảnh lập trình dễ đọc thành "vòng lặp". Câu "Trước lần lặp đầu tiên, bạn chưa biết…" thì gần như không hiểu được. Bài 089 và 093 nói rõ: tách ở *lần xuất hiện thứ ba*, chỉ tách ở lần thứ hai khi trục biến đổi đã chắc chắn.
- Đề xuất sửa: Thống nhất dùng "lần xuất hiện", ví dụ: "Rule of three: lần xuất hiện đầu cứ viết thẳng; lần thứ hai để ý và chấp nhận trùng lặp; lần thứ ba thì tách. Chỉ tách sớm ở lần thứ hai khi đã chắc trục biến đổi (ví dụ đã ký hợp đồng với nhà cung cấp thứ ba)." Sửa câu OCP, câu interview và câu YAGNI cho khớp, rồi link sang 089.

### F3. Bài testing dạy định nghĩa mock/spy của Meszaros nhưng quiz chấm theo nghĩa của Jest
- Mức độ: Trung bình
- Loại: 5, 6
- Bài/route: Testing & CI/CD — /phase/phase10/testing-cicd
- Vị trí: vi/phase10/testing-cicd.json:L36 (Spy = "một stub đồng thời ghi lại…"; Mock = double có *kỳ vọng*, test fail nếu kỳ vọng không đạt); q3 L142–L149
- Người đọc mắc ở đâu: Theo định nghĩa vừa học thì spy là stub (thay hàm thật), còn mock là thứ kiểm *kỳ vọng*. Đáp án đúng của q3 lại nói "Mock thay implementation … và ghi lại lời gọi; spy bọc implementation thật mà không thay" — tức là nghĩa của `jest.fn` / `jest.spyOn`. Lời giải thích phải chữa bằng một câu trong ngoặc. Người học trả lời theo đúng lý thuyết vừa đọc sẽ bị chấm sai. Danh sách "năm loại" cũng bị một đoạn về JS chen ngang giữa Mock và Fake.
- Đề xuất sửa: Đổi câu hỏi q3 thành "Trong **Jest**, `jest.fn()` khác `jest.spyOn()` thế nào?", hoặc giữ câu hỏi theo Meszaros và đổi đáp án thành "mock kiểm kỳ vọng tương tác; spy ghi lại lời gọi để assert sau". Chuyển đoạn "Trong JavaScript hằng ngày…" xuống sau mục Fake.

### F4. "100% line coverage dù chỉ nhánh if chạy" sai với if/else có thân riêng
- Mức độ: Thấp
- Loại: 5 (kỹ thuật)
- Bài/route: Testing & CI/CD — /phase/phase10/testing-cicd
- Vị trí: vi L78 (§15) và q5 L164–L171. Câu này đến từ bản EN.
- Người đọc mắc ở đâu: Nếu `else` có dòng riêng mà không bao giờ chạy thì line coverage không thể đạt 100%. Ví dụ chuẩn phải là `if` *không có* `else` (nhánh false ngầm), hoặc ternary/điều kiện viết trên một dòng.
- Đề xuất sửa: "`if (x) doA();` không có `else` có thể đạt 100% line coverage chỉ với test x=true, nhưng nhánh *false* (bỏ qua `doA`) chưa bao giờ được chạy. Branch coverage bắt được chỗ thiếu này."
- Xác minh kỹ thuật: dựa trên định nghĩa line/branch coverage của Istanbul. Chưa chạy thử.

### F5. Refactoring: ví dụ Encapsulate Field lén thay đổi hành vi
- Mức độ: Trung bình
- Loại: 4, 5
- Bài/route: Kỹ thuật refactoring — /phase/phase10/refactoring-techniques
- Vị trí: vi/phase10/refactoring-techniques.json:L55 (§10), code §11 (`AccountSafe` throw `RangeError`), q9 L198
- Người đọc mắc ở đâu: Bài định nghĩa refactoring là "không đổi hành vi" (q1). Thế nhưng bản AFTER của Encapsulate Field vừa đóng gói *vừa* thêm validation: `acct.balance = -9999` trước đây chạy được, giờ throw. Đó là thay đổi hành vi, đúng thứ mà mục "hai chiếc mũ" bảo phải tách ra commit riêng. Người học dễ kết luận thêm validation cũng là refactoring.
- Đề xuất sửa: Chia code làm hai bước. Bước 1 "refactor: encapsulate balance": getter/setter chỉ chuyển tiếp, hành vi y nguyên. Bước 2 "feat: reject negative balance": thêm throw vào setter. Thêm một câu: "Bước 2 đổi hành vi nên là commit tính năng, không phải refactoring."

### F6. SOLID: ví dụ DIP không cho thấy chỗ "đảo ngược"; ví dụ SRP và ISP lệch giữa prose và code
- Mức độ: Trung bình
- Loại: 3, 4, 6
- Bài/route: SOLID Principles & Clean Code — /phase/phase10/solid-clean-code
- Vị trí: vi L42 (DIP: "module hạ tầng import (implement) một interface do business logic sở hữu"), code §9; L22 (SRP); L37 (ISP)
- Người đọc mắc ở đâu:
  - DIP: ý cốt lõi là phụ thuộc trong source code đi ngược với luồng điều khiển, nhưng ví dụ JS chỉ có object literal truyền vào constructor. Không có file interface, không có `import`, nên người đọc không thấy mũi tên nào bị đảo. Bài đã thừa nhận JS không có interface nhưng không cho thấy bố cục file.
  - SRP: bản VI bỏ chữ "also" của EN ("UserService *that also*…") nên câu chỉ liệt kê 3 việc mà lại kết luận "ít nhất bốn actor". Code §9 thì dùng một bộ 4 mối quan tâm khác hẳn (`toCsv` users, `hashPassword`) trong khi prose nói hóa đơn PDF và audit log.
  - ISP: mục "Vấn đề" nêu Penguin không bay được, nhưng cách sửa lại cho `Bird` implement `Flyable`, nên Penguin vẫn mắc đúng lỗi cũ.
- Đề xuất sửa:
  - DIP: thêm một sơ đồ file ngắn, ví dụ `orders/payment-gateway.ts` (interface, nằm cạnh `OrderService`) ← `infra/stripe-gateway.ts` (`import type { PaymentGateway } from '../orders/…'`), kèm câu "mũi tên import đi từ hạ tầng *vào* domain, ngược với chiều gọi lúc chạy".
  - SRP: dịch lại "Một `UserService` vừa lưu user vào DB, vừa gửi email…", và cho code dùng đúng 4 mối quan tâm trong prose.
  - ISP: viết "`Sparrow` implement `Flyable`, `Runnable`; `Penguin` chỉ `Swimmable`, `Runnable`".

### F7. SOLID: quy tắc CQS bị chính các ví dụ trong bài vi phạm
- Mức độ: Thấp
- Loại: 5
- Bài/route: /phase/phase10/solid-clean-code
- Vị trí: vi L128 ("Một hàm vừa lưu bản ghi … vừa trả về bản ghi đã lưu … là đang trộn mối quan tâm") so với code §22 (`repo.insert` trả về row, `place()` trả về row) và §23 (`PlaceOrder#call` tạo và trả về `order`)
- Người đọc mắc ở đâu: Vừa học "đừng làm cả hai" thì gặp ngay mẫu "chuẩn" trong cùng bài làm cả hai mà không có lời giải thích. Câu ngoại lệ trong ngoặc chỉ nói về `insert` trả id.
- Đề xuất sửa: Nới câu ngoại lệ thành "các use case/command trả về entity vừa tạo là ngoại lệ thực dụng phổ biến (`repo.insert`, `PlaceOrder#call`)".

### F8. Git: ví dụ merge/rebase đổi kịch bản giữa chừng, và chiều mũi tên trong hai sơ đồ ngược nhau
- Mức độ: Trung bình
- Loại: 3, 5
- Bài/route: Git Internals — /phase/phase10/git-internals
- Vị trí: code §13 (EN), sơ đồ §6 và §8 (EN), vi L31 ("edge đi từ con ngược về cha")
- Người đọc mắc ở đâu:
  - Script §13 vừa `merge --no-ff feature` vào main. Ngay sau đó là `git rebase main` trên `feature`: ở trạng thái này lệnh đó gần như không làm gì, nhưng output in ra lại có commit "3a1b2c3 new main commit" chưa từng được tạo. Câu "Imagine…" chỉ là một comment, dễ bị bỏ qua. Cùng một SHA `abc1234` được dùng cho 3 thứ khác nhau (commit "staged snapshot" ở §10, merge commit, và "wip" trong rebase -i).
  - Prose nói edge đi từ con về cha, sơ đồ §8 vẽ con → cha, nhưng sơ đồ §6 lại vẽ cha → con (A→B, B→M).
- Đề xuất sửa: Mở phần rebase bằng một block riêng: "Kịch bản mới: tạo lại repo; `main` có thêm commit `new main commit` sau khi `feature` tách ra", kèm các lệnh tạo commit đó. Dùng SHA khác nhau cho từng ví dụ. Vẽ lại §6 theo chiều con → cha (hoặc ghi chú chiều mũi tên trong caption).

### F9. Git: các câu tuyệt đối dễ gây hiểu sai (lỗi từ EN)
- Mức độ: Thấp
- Loại: 6, 5
- Bài/route: /phase/phase10/git-internals
- Vị trí: vi L22 ("một hoặc nhiều SHA-1 của commit cha (không có cho commit đầu tiên…)"; EN cũng ghi "one or more … zero for the initial"); L91 (`reset --hard` "là lệnh duy nhất có thể làm mất công việc")
- Người đọc mắc ở đâu: "Một hoặc nhiều" nhưng lại "không có" nghe như mâu thuẫn. Câu về `--hard` bị hiểu là trong toàn bộ Git chỉ có lệnh này làm mất việc, trong khi `git checkout -- file`, `git restore`, `git clean`, `stash drop` cũng làm mất được.
- Đề xuất sửa: Viết "không, một hoặc nhiều SHA cha"; và "trong ba chế độ, chỉ `--hard` ghi đè working directory nên có thể làm mất việc chưa commit".

### F10. Kiến trúc: sơ đồ ACL cho thấy Catalogue "đặt hàng" và "checkout"
- Mức độ: Thấp
- Loại: 5
- Bài/route: Các phong cách kiến trúc phần mềm — /phase/phase10/software-architecture-styles
- Vị trí: sơ đồ §12 (EN) và caption vi L63; prose vi L54 ("một order được đặt trong Order context phải giữ hàng trong Inventory")
- Người đọc mắc ở đâu: Prose nói Order context đặt hàng, nhưng sơ đồ vẽ `Catalogue --order placed--> ACL --> Inventory` và `Catalogue --checkout--> ACL --> Billing`. Shipping context được vẽ ra mà không nối với gì. Người đọc sẽ nghĩ Catalogue (context "không biết gì về giá") là nơi checkout.
- Đề xuất sửa: Thêm node "Order Context" làm nguồn của `order placed` và `checkout`; nối hoặc bỏ Shipping.

### F11. Kiến trúc: Customer/Supplier bị mô tả giống Conformist (lỗi từ EN)
- Mức độ: Thấp
- Loại: 5 (kỹ thuật)
- Bài/route: /phase/phase10/software-architecture-styles
- Vị trí: vi L54, mục Customer/Supplier ("Downstream thích nghi theo upstream, hoặc thương lượng")
- Người đọc mắc ở đâu: Theo Evans, ở Customer/Supplier thì *upstream* đưa nhu cầu của downstream vào kế hoạch của mình. "Downstream tự thích nghi" lại chính là Conformist, mục nằm ngay bên dưới. Hai mục vì vậy không còn phân biệt được với nhau.
- Đề xuất sửa: "Customer/Supplier: downstream là 'khách hàng'; upstream cam kết ưu tiên nhu cầu của downstream trong kế hoạch (thường có test chấp nhận chung)."
- Xác minh kỹ thuật: dựa trên Evans, *Domain-Driven Design* (2003), chương Context Mapping. Chưa mở lại sách để trích nguyên văn.

### F12. Agile: sơ đồ Scrum và thứ tự fail-fast trái với prose
- Mức độ: Thấp
- Loại: 5
- Bài/route: Agile và quy trình kỹ thuật — /phase/phase10/agile-and-process
- Vị trí: sơ đồ §4 (`Sprint Review → Increment`) so với vi L31 ("release bất cứ lúc nào trong Sprint — Sprint Review không phải cổng release"); vi L50 (thứ tự "…integration test, E2E test, build, security scan") so với YAML §10 (job e2e chạy `npm run build` trước) và 091 (build xong mới deploy staging rồi mới E2E); tiêu đề "Kanban làm lộ bottleneck của CI" (L74, EN "CI bottlenecks") nhưng nội dung nói về bottleneck ở review
- Người đọc mắc ở đâu: Sơ đồ cho thấy Increment chỉ ra đời sau Review. Thứ tự "E2E rồi mới build" là không thể làm được, vì E2E cần bản app đã build.
- Đề xuất sửa: Vẽ Increment là sản phẩm của Daily Work, đi *vào* Review. Sửa thứ tự thành "…integration test → build → E2E → security scan", hoặc ghi rõ "E2E chạy trên bản build". Đổi tiêu đề thành "Kanban làm lộ bottleneck ở khâu review".

### F13. Ba bài liên tiếp dùng ba hình dạng AST khác nhau cho cùng câu `let`, không câu nào giải thích
- Mức độ: Trung bình
- Loại: 3, 7
- Bài/route: Lexing và Parsing /phase/phase13/lexing-and-parsing; Abstract Syntax Trees /phase/phase13/abstract-syntax-trees; Interpreter và Compiler /phase/phase13/interpreters-and-compilers
- Vị trí: 107 code §10 (`LetDeclaration{name, init}`, `BinaryExpr{op}`, token `EQ/NUMBER/PLUS`); 108 vi L22/L31 (token `[PUNCT:=] [NUM:1]`, ESTree `VariableDeclaration{declarations:[VariableDeclarator]}`, `BinaryExpression{operator}`); 109 code §4/§7 (`VariableDeclaration{name, init}`, tức lai giữa hai kiểu trên, và `Program.body` chứa trực tiếp `Identifier` thay vì `ExpressionStatement`)
- Người đọc mắc ở đâu: Người đọc theo thứ tự 107→108→109 gặp ba cách đặt tên token và ba shape node mà không được báo đâu là "đồ chơi tự chế", đâu là chuẩn ESTree. Đến 109, tên `VariableDeclaration` của ESTree xuất hiện nhưng shape lại không đúng ESTree, trái với điều 108 vừa dặn: "`declarations` luôn là mảng".
- Đề xuất sửa: Thêm vào đầu code của 107 một dòng: "AST ở đây là định dạng tự chế cho gọn; bài sau giới thiệu chuẩn ESTree". Ở 109, ghi "AST rút gọn, không phải ESTree", hoặc đổi tên node thành `Let` / `ExprStmt`. Ở 108, nói rõ token `PUNCT` / `NUM` là cách gọi khác của `EQ` / `NUMBER` ở bài trước.

### F14. Lỗi "biến chưa khai báo": bài bảo semantic analysis bắt được, nhưng trong JS (và cả interpreter của bài) nó là lỗi runtime
- Mức độ: Trung bình
- Loại: 4
- Bài/route: Lexing và Parsing — /phase/phase13/lexing-and-parsing
- Vị trí: vi L67 (§13: "`let x = y + 1;` khi y chưa từng được khai báo → `ReferenceError` / `Cannot find name 'y'`"), q9 L207–L214 ("Chỉ có phân tích ngữ nghĩa … mới phát hiện được"); code §14 (`evaluate` throw `ReferenceError` lúc *chạy*)
- Người đọc mắc ở đâu: Bài trộn hai thế giới. Với `tsc`, "Cannot find name" là lỗi semantic lúc compile. Với JS, `ReferenceError` chỉ xảy ra khi dòng code chạy tới, và V8 không có bước nào báo lỗi này trước. Chính tree-walk interpreter của bài cũng chỉ phát hiện lúc evaluate. Người học sẽ tưởng JS engine kiểm tra biến chưa khai báo trước khi chạy.
- Đề xuất sửa: Sửa §13: "Lỗi ngữ nghĩa: ngôn ngữ/công cụ có bước phân tích tĩnh (TypeScript, Java, Rust) báo ngay lúc compile ('Cannot find name y'); JavaScript thuần không có bước này nên chỉ ném `ReferenceError` khi dòng đó *chạy*, giống `evaluate()` ở ví dụ dưới." Ghi rõ q9 là "trong một compiler có semantic analysis (ví dụ tsc)".
- Xác minh kỹ thuật: theo ECMAScript, tham chiếu identifier chưa resolve được ném `ReferenceError` lúc runtime (GetValue trên unresolvable reference). Đã đối chiếu kiến thức về spec, chưa trích điều khoản.

### F15. Lexing: bài nói comment bị bỏ ngay ở lexer, rồi lại nói CST giữ comment; sơ đồ CST vẽ phẳng
- Mức độ: Thấp
- Loại: 5
- Bài/route: /phase/phase13/lexing-and-parsing
- Vị trí: vi L22 (bước 5: "Bỏ comment … không được đưa vào token stream"), L58 (§11: "CST lossless … giữ nguyên mọi comment và khoảng trắng"); sơ đồ §12 (CST = 7 token xếp ngang dưới một node)
- Người đọc mắc ở đâu: Nếu lexer đã vứt comment thì CST lấy comment từ đâu ra? Sơ đồ CST lại không có node quy tắc nào (letDecl / expression / term / factor), trái với định nghĩa "ghi lại mọi token **và mọi quy tắc**" và trái với parse tree ở sơ đồ §7.
- Đề xuất sửa: Thêm một câu: "Công cụ cần CST lossless cấu hình lexer giữ lại comment/khoảng trắng dưới dạng 'trivia' gắn vào token." Vẽ lại CST có các node `letDecl → expression → term → factor`.

### F16. Interpreter/Compiler: lý do Go chọn AOT mâu thuẫn với chính bài; nói quá về AOT và WASM
- Mức độ: Thấp
- Loại: 5 (kỹ thuật)
- Bài/route: Interpreter và Compiler — /phase/phase13/interpreters-and-compilers
- Vị trí: vi L46 (Go chọn AOT vì "nhắm tới server và CLI, nơi tốc độ khởi động quan trọng hơn throughput đỉnh") so với L64/L99 ("JIT cho server chạy lâu dài"); L55 ("Binary … không phụ thuộc vào runtime nào ngoài system library", trong khi Go được liệt kê là AOT); L73 ("Rustc/GCC/Clang … khởi động trong vài micro giây"), q8 L190; L73 WASM ("Trình duyệt JIT compile WASM … Về bản chất, WASM là bytecode di động được AOT compile"); L8 "ba chiến lược thuần" so với sơ đồ, caption và bảng là "bốn chiến lược"
- Người đọc mắc ở đâu: Cùng một bài nói server không cần khởi động nhanh, rồi lại lấy server làm lý do cho AOT. "AOT thì không có runtime" sai với Go, vốn có GC và scheduler nhúng sẵn trong binary. Một process khởi động mất khoảng mili giây chứ không phải micro giây. Đoạn WASM vừa nói JIT vừa nói AOT trong hai câu liền nhau.
- Đề xuất sửa: Lý do Go chọn AOT: "deploy một binary duy nhất, khởi động nhanh cho CLI/container, độ trễ dễ đoán". Ghi chú "Go vẫn nhúng runtime riêng (GC, goroutine scheduler) *vào* binary". Đổi thành "khởi động trong cỡ mili giây hoặc ít hơn". WASM: "được compile *trước* từ C/Rust thành bytecode WASM; trình duyệt lại compile bytecode đó sang machine code khi nạp (Liftoff nhanh, sau đó tối ưu)". Thống nhất "bốn chiến lược".
- Xác minh kỹ thuật: Go runtime nhúng trong binary: đã đối chiếu kiến thức về Go runtime. Thời gian khởi động process: CHƯA XÁC MINH bằng đo đạc.

### F17. AST: "Visitor 2" không phải visitor; comment Babel nêu tên node không tồn tại
- Mức độ: Thấp
- Loại: 5, 7
- Bài/route: Abstract Syntax Trees — /phase/phase13/abstract-syntax-trees
- Vị trí: code §10 (explanation: "ba visitor độc lập", nhưng `evalNode` là một `switch` đệ quy, đúng kiểu "nhét logic switch" mà §9 vừa nói Visitor thay thế); §16 code (`// Replace x ** 2 (ExponentiationExpression)`); header Visitor 3 ("flag + used on non-string literals") lệch với nội dung (constant-folding)
- Người đọc mắc ở đâu: Người đọc sẽ hỏi: thế visitor khác switch ở chỗ nào? Trong AST của Babel/ESTree, `**` là `BinaryExpression` có `operator: '**'`. `ExponentiationExpression` chỉ là tên production trong grammar của spec, không phải node type. Ngoài ra Visitor ở bài này ("map type→handler") khác Visitor của GoF đã học ở 081 Composite ("mỗi node nhận một visitor").
- Đề xuất sửa: Đổi tên mục thành "Thao tác 2: interpreter (viết bằng switch, so sánh với visitor)", hoặc viết lại qua `walk` với hook `exit`. Sửa comment thành "(trong AST là `BinaryExpression` với operator `'**'`)". Thêm một câu nối với 081: "Visitor ở đây là biến thể kiểu JS (map theo `type`) của Visitor GoF (double dispatch)".
- Xác minh kỹ thuật: node type của Babel, đã đối chiếu kiến thức về @babel/types (không có `ExponentiationExpression`).

### F18. Type systems: ví dụ "excess property tolerance" thực ra bị TypeScript báo lỗi
- Mức độ: Trung bình
- Loại: 5 (kỹ thuật)
- Bài/route: Type Systems — /phase/phase13/type-systems
- Vị trí: vi/phase13/type-systems.json:L59 (§11: "Nếu một hàm mong đợi `{ name: string }` và bạn truyền `{ name: 'Alice', age: 30 }`, TypeScript chấp nhận…"). Câu này đến từ EN.
- Người đọc mắc ở đâu: Truyền thẳng object literal như trong câu sẽ ra lỗi TS2353 "Object literal may only specify known properties". Chỉ khi gán vào biến trước rồi mới truyền thì TS mới chấp nhận, đúng như code §15 làm. Cụm "với các kiểu không phải literal" quá mơ hồ để người mới hiểu được giới hạn này.
- Đề xuất sửa: "Nếu bạn gán `const user = { name: 'Alice', age: 30 }` rồi gọi `greet(user)`, TypeScript chấp nhận vì `user` có đủ field cần thiết. Nhưng viết thẳng `greet({ name: 'Alice', age: 30 })` thì bị báo lỗi: với object literal *mới tạo*, TS bật **excess property check** để bắt lỗi gõ sai tên field."
- Xác minh kỹ thuật: đã chạy `tsc --strict` (node_modules của repo): dòng gọi thẳng literal báo `TS2353`, dòng truyền qua biến thì qua.

### F19. Type systems: sơ đồ trình tự trộn hai câu chuyện static và dynamic làm một
- Mức độ: Thấp
- Loại: 3
- Bài/route: /phase/phase13/type-systems
- Vị trí: sơ đồ §4 (EN): "Types verified … Program runs correctly", sau đó cùng timeline lại có "TypeError: cannot read .length of null"
- Người đọc mắc ở đâu: Đọc tuần tự thì thấy chương trình đã qua type checker, chạy đúng, rồi vẫn ném TypeError. Người đọc dễ rút ra kết luận ngược với ý của sơ đồ.
- Đề xuất sửa: Tách thành hai sơ đồ, hoặc dùng `alt Static typing … else Dynamic typing` trong sequenceDiagram.

### F20. Paradigms: code gắn nhãn "pure / FP" cho những hàm mà định nghĩa của chính bài coi là impure
- Mức độ: Trung bình
- Loại: 5
- Bài/route: Programming Paradigms — /phase/phase13/programming-paradigms
- Vị trí: code §17 (`#calcSubtotal`, `#applyDiscount` được ghi "FP: pure function", nhưng đọc `this.#items` / `this.#discountCode`, hai giá trị đổi được qua `addItem`/`setDiscount`; `addItem` ghi "immutable update" trong khi gán lại field của object đang tồn tại); code §11 (`makeCounter` ghi "FP-style") so với vi L50 (§9: bộ đếm closure "là state được đóng gói, không phải FP thuần") và code §11 (`withTax` bị coi là impure vì đọc `taxRate` mutable)
- Người đọc mắc ở đâu: Vừa học "đọc state mutable bên ngoài = impure" qua ví dụ `withTax`, rồi gặp `#applyDiscount` đọc `this.#discountCode` mutable lại được gọi là pure. Người mới không còn biết đâu là ranh giới. Nhãn "declarative" cho `summary()` (chỉ là một `.map`) cũng yếu.
- Đề xuất sửa: Viết chúng thành hàm pure thật, nằm ngoài class: `const calcSubtotal = items => …; const applyDiscount = (subtotal, code) => …`, rồi trong class gọi `applyDiscount(calcSubtotal(this.#items), this.#discountCode)`. Thêm comment "pure: chỉ dùng tham số". Đổi nhãn `makeCounter` thành "closure giữ state (không phải FP thuần, xem §9)".

### F21. Thuật ngữ được dùng trước khi được định nghĩa
- Mức độ: Thấp
- Loại: 2
- Bài/route: nhiều bài trong batch
- Vị trí và mô tả:
  - 090 dùng "sprint" (L8), "regression" (L27), `vi.fn()`/`jest.fn()` (L42), "DTO", "monkey-patch", "IoC container", "idempotency key" mà không giải thích. Sprint chỉ được định nghĩa ở 096. vi.fn và jest.fn ở 091.
  - 091 dùng "smoke test", "artefact", "CVE", "SLSA/Sigstore", "OIDC federation", "pod", "merge queue", "contract test" (đáp án q4). Phần lớn chỉ được nêu tên.
  - 093 dùng "cyclomatic complexity", "snapshot/approval test".
  - 107 §16 đưa ra một loạt LR/LALR/GLR/ALL(*)/Earley/PEG. LL(1) đã có ở 104, nhưng các tên còn lại thì không.
  - 109 dùng "back-edge" (q3) và "translation unit"; "IR" chỉ được viết đầy đủ ở 007.
- Đề xuất sửa: Thêm định nghĩa nửa câu ngay tại lần dùng đầu (ví dụ: "smoke test, tức một vài test nhanh kiểm tra app có khởi động và chạy được luồng chính không"), hoặc thu gọn bớt danh sách tên công cụ.

## Recurring patterns in this batch
- Code minh họa nói khác prose, hoặc đổi kịch bản và dữ liệu mà không báo: 090 (concern của SRP, CQS), 092 (kịch bản rebase, SHA dùng lại), 093 (Encapsulate Field), 094 (giả thuyết qty), 108 (Visitor 2), 111 (Cart "pure").
- Mô hình dạy học bị trộn với hành vi của hệ thống thật mà không đánh dấu: 107 (semantic analysis so với ReferenceError lúc runtime của JS; lexer chạy trọn trước so với lexer lazy), 107→108→109 (AST tự chế so với ESTree), 109 (AOT "không runtime").
- Sơ đồ mermaid (chữ tiếng Anh, lấy từ EN) mâu thuẫn với prose: 092 §6 (chiều mũi tên), 095 §12 (Catalogue checkout), 096 §4 (Increment sau Review), 107 §12 (CST phẳng), 110 §4 (static/dynamic trên một timeline).
- Quiz chấm theo một định nghĩa khác với định nghĩa đã dạy: 091 q3 (mock/spy), 094 q2 (giả thuyết), 107 q9 (lỗi semantic).
- Đoạn dồn quá nhiều tên riêng (DORA 2023/2024, V8 Turboshaft, danh sách parser generator) làm loãng ý chính đối với người mới: 091 §17, 107 §16, 109 §14. Không sai, nhưng là chỗ người mới dễ bỏ ngang.

## Cross-batch notes
- Rule of three: 089 (phase9) và 093 thống nhất "tách ở lần xuất hiện thứ ba", còn 090 nói "lần thứ hai" ở ba chỗ (F2). Sửa 090 cho khớp 089.
- Variance: 090 (LSP) nói các ngôn ngữ static typing kiểm tra contravariance tham số giúp bạn, còn 110 cho thấy TypeScript kiểm tham số method theo kiểu bivariant ngay cả với `--strict`. Nên thêm vào 090 câu "…(trừ các ngoại lệ unsound như tham số method trong TypeScript, xem Type Systems)".
- Visitor: 081 Composite mô tả Visitor kiểu GoF (node nhận visitor), 108 mô tả kiểu map theo `type`. Phase9 không có bài Visitor riêng, nên 108 là nơi duy nhất dạy Visitor và nên nối về 081.
- 091 (Testing & CI/CD) nói kỹ deployment strategies (blue/green, canary, rolling) và pipeline, nhưng phase19 cũng có `ci-cd-pipelines` (142) và `deployment-strategies` (143). 091 không link sang hai bài đó. Cần kiểm tra trùng lặp hoặc mâu thuẫn (ví dụ định nghĩa Continuous Delivery = "tự deploy lên staging" ở 091) khi review phase19.
- DORA metrics được định nghĩa ở 091 và nhắc lại ở 096 (link về 091, khớp nhau). Cần đối chiếu với các bài phase19/24 nếu có nhắc.
- Định nghĩa mock/stub/spy ở 091 nên được đối chiếu với 076 Builder (`jest.fn()` được gọi là "mock") và với 171 rails-security-and-testing.
- 107 dựa vào LL(1) và parse tree của 104 (CFG, đã dạy trước, tốt). 109 dựa vào khái niệm IR của 007.

## Tóm tắt 3 dòng
1. Lỗi nặng nhất: bài Debug tự mâu thuẫn ngay ở phương pháp cốt lõi (giả thuyết `qty` string được "xác nhận" ở prose và q2 nhưng bị "bác bỏ" trong code), cùng với quiz mock/spy của bài Testing chấm theo định nghĩa khác với lý thuyết vừa dạy.
2. Phase13 trộn mô hình dạy học với hệ thống thật mà không đánh dấu: ba shape AST khác nhau cho cùng câu `let` qua 107→108→109, "semantic analysis bắt biến chưa khai báo" trong khi JS chỉ báo lúc runtime, ví dụ excess property của TS sai (đã kiểm bằng tsc), và AOT/Go/WASM bị nói quá.
3. Lặp lại nhiều lần: code và sơ đồ gắn nhãn trái với định nghĩa của chính bài (Encapsulate Field đổi hành vi, Cart "pure", Rule of three với 3 ngưỡng khác nhau trong 090 và trái với 089/093, mũi tên DAG ngược chiều).
