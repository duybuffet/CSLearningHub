# Batch phase9 (Design Patterns, 073–089)

## Coverage
- 073 singleton — ĐÃ ĐỌC ĐỦ
- 074 factory-method — ĐÃ ĐỌC ĐỦ
- 075 abstract-factory — ĐÃ ĐỌC ĐỦ
- 076 builder — ĐÃ ĐỌC ĐỦ
- 077 adapter — ĐÃ ĐỌC ĐỦ
- 078 decorator — ĐÃ ĐỌC ĐỦ
- 079 facade — ĐÃ ĐỌC ĐỦ
- 080 proxy — ĐÃ ĐỌC ĐỦ
- 081 composite — ĐÃ ĐỌC ĐỦ
- 082 observer — ĐÃ ĐỌC ĐỦ
- 083 strategy — ĐÃ ĐỌC ĐỦ
- 084 command — ĐÃ ĐỌC ĐỦ
- 085 state — ĐÃ ĐỌC ĐỦ
- 086 iterator — ĐÃ ĐỌC ĐỦ
- 087 template-method — ĐÃ ĐỌC ĐỦ
- 088 design-patterns-in-the-wild — ĐÃ ĐỌC ĐỦ
- 089 anti-patterns-and-tradeoffs — ĐÃ ĐỌC ĐỦ

Nhận xét chung: code trong cả phase đều là JavaScript, hoặc là TypeScript có ghi nhãn `(typescript)`. Tôi không thấy chỗ nào phần giải thích nói một ngôn ngữ mà code lại viết bằng ngôn ngữ khác mà không báo trước (khác với kiểu lỗi MIPS/x86). Output của các ví dụ đã được tính tay lại và đều đúng (Command undo/redo, Decorator $3.85, Composite 177/678 KB, Strategy sort, Iterator accumulator…). Lỗi thật chủ yếu nằm ở **quiz/phần giải thích mâu thuẫn với chính nội dung bài**, ở **thuật ngữ SOLID/YAGNI dùng trước khi được dạy**, và ở **cùng một API nhưng mỗi bài gắn nhãn pattern khác nhau**.

## Findings

### F1. Quiz Singleton chấm đáp án DIP, trong khi bài chỉ dạy "vi phạm SRP" và chưa từng giải thích DIP
- Mức độ: Cao
- Loại: 2, 5
- Bài/route: Singleton Pattern — /phase/phase9/singleton
- Vị trí: src/content/vi/phase9/singleton.json:L170–L177 (q7). Phần thân bài ở L73 (mục "3. Vi phạm Single Responsibility Principle").
- Người đọc mắc ở đâu: §14 liệt kê rõ "Vi phạm SRP". Đến q7 ("vi phạm trực tiếp nhất nguyên tắc SOLID nào?") thì SRP lại không có trong 4 lựa chọn, còn đáp án đúng là Dependency Inversion Principle. DIP không được định nghĩa ở bài này hay ở bất kỳ bài nào trước 090 (bài OOP 012 chỉ link tới SOLID ở Phase 10). Người học chỉ đoán được, hoặc sẽ nghĩ mình đã đọc sót.
- Đề xuất sửa: hoặc đổi đáp án đúng thành SRP (bỏ DIP ra khỏi các lựa chọn), hoặc thêm một đoạn ngắn vào §14/§16. Ví dụ viết lại: "**DIP (Dependency Inversion Principle — chữ D trong SOLID, học kỹ ở Phase 10):** code nghiệp vụ nên phụ thuộc vào một *abstraction được truyền vào* (interface, tham số constructor), không phụ thuộc vào một object cụ thể mà nó tự đi lấy. `Database.getInstance()` gọi sâu trong method là tự đi lấy, tức là vi phạm DIP; `constructor(db)` là được truyền vào." Thêm SRP vào các lựa chọn để quiz phân biệt được hai nguyên tắc.
- Xác minh kỹ thuật: đã đối chiếu nội dung dump (grep cho thấy "Dependency Inversion" không xuất hiện ở bất kỳ dump nào trước 073; bài 012 không có).

### F2. "Một trong 23 creational pattern gốc của GoF" là sai sự thật
- Mức độ: Trung bình
- Loại: 6, 2
- Bài/route: Factory Method Pattern — /phase/phase9/factory-method
- Vị trí: src/content/vi/phase9/factory-method.json:L8 (đoạn 4). EN: src/content/phase9/factory-method.json:L12 ("one of the original 23 Gang of Four (GoF) creational patterns"). Câu tiếng Anh vốn đã dễ hiểu sai, bản dịch thì chốt hẳn nghĩa sai.
- Người đọc mắc ở đâu: người học sẽ ghi nhớ "có 23 creational pattern". Thực tế GoF có 23 pattern, chia thành 5 creational, 7 structural và 11 behavioral.
- Đề xuất sửa: "Pattern này là một trong 23 pattern gốc của GoF, thuộc nhóm 5 pattern *creational* (khởi tạo)." Sửa cả bản EN.
- Xác minh kỹ thuật: theo cách phân loại của sách GoF (1994) — kiến thức chuẩn, chưa mở lại sách.

### F3. Adapter: test mẫu kỳ vọng `createCharge({ amount: 100, currency: 'USD' })`, trái với chính code adapter
- Mức độ: Trung bình
- Loại: 5
- Bài/route: Adapter Pattern — /phase/phase9/adapter
- Vị trí: src/content/vi/phase9/adapter.json:L50 (đoạn "Tách riêng, bạn có thể test StripeAdapter…"). So với code §6 (`Math.round(amount * 100)`, `currency.toLowerCase()`) và sequence diagram §4 (`amount: 10000, currency: "usd"`).
- Người đọc mắc ở đâu: bài vừa nhấn mạnh rằng việc dịch (đô la sang cent, chữ thường) chính là thứ cần test, nhưng ví dụ test lại kỳ vọng giá trị *chưa dịch*. Người học sẽ không biết test đúng phải kỳ vọng gì.
- Đề xuất sửa: "…kiểm tra rằng `charge(100, 'USD', 'note')` dẫn đến `createCharge({ amount: 10000, currency: 'usd', description: 'note', … })`, tức là đúng phép dịch đô la → cent và chữ hoa → chữ thường."
- Xác minh kỹ thuật: đã đối chiếu code trong cùng bài.

### F4. Adapter: `idempotencyKey: \`order_${note}\`` là một bug thanh toán thật, và comment ngay bên cạnh lại mâu thuẫn với dòng code
- Mức độ: Trung bình
- Loại: 4, 5
- Bài/route: Adapter Pattern — /phase/phase9/adapter
- Vị trí: code §6 (EN adapter.json, khối code StripeAdapter, dòng `idempotencyKey`). Intro ở L8 nhắc `idempotencyKey: uuid()`.
- Người đọc mắc ở đâu: `note` có dạng "Order: Pro Subscription", nên mọi khách mua cùng một món sẽ dùng chung một key. Với Stripe, request thứ hai sẽ bị coi là bản lặp của request đầu (không tạo charge mới). Comment nói "dùng key ổn định theo từng đơn, ví dụ order ID", nhưng code lại dùng tên món hàng. Người học dễ chép nguyên mẫu này. Ngoài ra intro mô tả một SDK `makePayment({ total, curr, idempotencyKey })` không bao giờ được cài đặt (code chuyển sang Stripe/PayPal mà không báo); q2 vẫn dùng `makePayment`.
- Đề xuất sửa: thêm tham số `orderId` vào `charge(...)` và dùng `idempotencyKey: \`order_${orderId}\``. Nếu muốn giữ chữ ký 3 tham số thì comment phải ghi rõ: "chỉ để minh họa — `note` KHÔNG phải key hợp lệ". Thêm một câu nối ở §6: "SDK `makePayment` ở phần mở đầu chỉ là ví dụ dẫn dắt; code dưới đây dùng Stripe/PayPal."
- Xác minh kỹ thuật: hành vi idempotency của Stripe (cùng key thì trả lại kết quả của request đầu) — đối chiếu theo kiến thức tài liệu Stripe, CHƯA XÁC MINH lại trực tiếp.

### F5. Command/Redux: bài khẳng định "action là Command" trong khi chính nó dạy rằng Command khác event và không được replay
- Mức độ: Trung bình
- Loại: 5, 7
- Bài/route: Command Pattern — /phase/phase9/command; Design pattern ngoài thực tế — /phase/phase9/design-patterns-in-the-wild
- Vị trí: command.json:L55 (event sourcing: "Bạn replay event, không bao giờ replay command"), L64 (command = mệnh lệnh, có thể thất bại; event = sự thật đã xảy ra), L73 (Redux action là Command + Redux Style Guide khuyên mô hình hóa action như *event*), q7 L170–L177 (chấm "Redux action là Command; dispatch là Invoker"). design-patterns-in-the-wild.json:L17 ("Time-travel hoạt động được *vì* action là Command có thể replay"), L36, q2/q9.
- Người đọc mắc ở đâu: theo đúng định nghĩa bài dạy, `todoAdded` là event (thì quá khứ), không phải command. Vậy mà quiz bắt chọn "Command", và bài 088 giải thích time-travel bằng việc "replay command", điều mà bài 084 vừa cấm. Người học sẽ lẫn lộn command/event, đúng chỗ mà bài muốn họ phân biệt cho được.
- Đề xuất sửa: viết lại q7 và đoạn Redux theo hướng: "Redux action *có hình dạng* của Command (object dữ liệu serialize được, có Invoker là `dispatch` và Receiver là reducer), nhưng Redux khuyên đặt tên action như **event** (`todoAdded`). Time-travel replay được vì reducer là pure (không side effect), chứ không phải vì action là 'lệnh'." Ở bài 088 đổi "vì action là Command có thể replay" thành "vì action là dữ liệu serialize được và reducer là pure".
- Xác minh kỹ thuật: đã đối chiếu Redux Style Guide ("Model Actions as Events, Not Setters") theo kiến thức; CHƯA mở lại trang.

### F6. State: quiz lấy TCP stack của hệ điều hành làm "ví dụ kinh điển của State pattern", trong khi callout nói Linux dùng switch chứ không dùng object state
- Mức độ: Trung bình
- Loại: 5, 4
- Bài/route: State Pattern — /phase/phase9/state
- Vị trí: state.json:L87 (callout: "Linux cài đặt… bằng switch thay vì các object state"), q9 L197–L204 (đáp án: "được cài đặt trong networking stack của hệ điều hành" và "ví dụ thực tế kinh điển của State pattern"), q10 L208–L215 (useReducer "tương đương State pattern"). Cùng kiểu nhập nhằng ở design-patterns-in-the-wild.json:L12 (diagram xếp "State Machine — Promise" vào nhóm behavioural của GoF).
- Người đọc mắc ở đâu: phần đầu bài chê chính cách `switch(status)` (§3), rồi quiz lại gọi một cài đặt bằng switch là "State pattern". Người học sẽ không còn phân biệt được *khái niệm state machine* với *State pattern của GoF* (một class cho mỗi state).
- Đề xuất sửa: đổi câu hỏi q9 thành "ví dụ thực tế của **state machine**", và trong giải thích thêm: "GoF dùng TCP làm ví dụ cho State pattern, nhưng Linux cài đặt cùng state machine đó bằng một field + switch — tức là cùng một *khái niệm*, khác *cách cài đặt*." Thêm vào phần mở đầu bài một câu định nghĩa: "State machine = mô hình (state, event, transition); State pattern = một cách cài đặt state machine bằng object."
- Xác minh kỹ thuật: Linux `sk->sk_state` + `tcp_states.h` — đối chiếu theo kiến thức source kernel, CHƯA mở lại.

### F7. Iterator: "yield … dừng toàn bộ call stack" là sai và gây hiểu lầm
- Mức độ: Trung bình
- Loại: 4
- Bài/route: Iterator Pattern — /phase/phase9/iterator
- Vị trí: src/content/vi/phase9/iterator.json:L41 ("dừng toàn bộ call stack"), q2 explanation L133 ("lưu lại toàn bộ call stack"). EN cũng sai giống vậy ("pausing the entire call stack").
- Người đọc mắc ở đâu: nếu cả call stack bị dừng thì `next()` làm sao trả về cho bên gọi? Thực tế generator chỉ tạm dừng **frame của chính nó** (generator là coroutine "nông"), còn bên gọi chạy tiếp ngay. Hiểu sai chỗ này thì sẽ hiểu sai luôn async/await ở §18 (`await` chỉ treo hàm async hiện tại, không chặn event loop).
- Đề xuất sửa: "…rồi **tạm dừng**: chỉ *frame của generator* được cất lại (vị trí đang dừng + mọi biến cục bộ); quyền điều khiển trả ngay về nơi gọi `next()`. Vì vậy `yield` chỉ dùng được trực tiếp trong thân `function*`, không dùng được trong một callback lồng bên trong." Sửa q2 theo cùng nghĩa.
- Xác minh kỹ thuật: theo ngữ nghĩa generator của ECMAScript (generator chỉ dừng execution context của chính nó) — kiến thức spec, CHƯA mở lại.

### F8. Iterator: comment "chỉ tồn tại 0, 1, 1, 144" đặt ngay sau một pipeline vừa tìm đủ 5 kết quả
- Mức độ: Thấp
- Loại: 3, 5
- Bài/route: Iterator Pattern — /phase/phase9/iterator
- Vị trí: code §12 (EN iterator.json, comment "Caveat: … first 5 Fibonacci squares: only 0, 1, 1, 144 exist") và explanation L64.
- Người đọc mắc ở đâu: pipeline phía trên tính "bình phương của số Fibonacci" (0,1,1,4,9) và chạy ra đủ 5 kết quả. Comment kế đó lại nói về "số Fibonacci là số chính phương" (chỉ có 0,1,1,144), tức đã đổi bài toán mà không báo. Người đọc sẽ tưởng hai câu mâu thuẫn nhau.
- Đề xuất sửa: "Ví dụ khác: nếu lọc *các số Fibonacci tự nó là số chính phương* (`filter(isPerfectSquare)`) rồi `take(5)`, vòng lặp sẽ chạy mãi vì chỉ có 0, 1, 1, 144."
- Xác minh kỹ thuật: định lý Cohn (số Fibonacci chính phương chỉ có 0, 1, 144) — kiến thức toán.

### F9. Thuật ngữ SOLID, YAGNI, KISS, DRY được dùng (và hỏi trong quiz) trước khi được định nghĩa
- Mức độ: Trung bình
- Loại: 2, 7
- Bài/route: nhiều bài (xem phần Recurring)
- Vị trí: YAGNI có ở strategy.json (§15, q9), command.json (§16, q10), iterator.json q10, nhưng chỉ được định nghĩa ở anti-patterns-and-tradeoffs.json:L50 (§9), mà chính bài 089 cũng đã dùng ở L12/L17 trước đó. KISS xuất hiện ở builder.json:L64 và iterator q10. DRY xuất hiện ở anti-patterns q5/q10 mà không có định nghĩa. ISP/DIP là đáp án nhiễu ở factory-method q2, adapter q4, proxy q4, strategy q6, template-method q6, và được dùng như khái niệm đã biết ở observer.json:L27 ("Đây là **Dependency Inversion Principle** trong thực tế"), adapter §16 (Hexagonal).
- Người đọc mắc ở đâu: SOLID chỉ được dạy ở Phase 10 (bài 090, sau phase này). Người tự học gặp DIP/ISP như từ đã biết.
- Đề xuất sửa: ngay lần đầu xuất hiện trong mỗi bài, gloss một dòng kèm link [SOLID & Clean Code](/phase/phase10/solid-clean-code). Ví dụ (Observer §4): "Đây là **Dependency Inversion Principle** (DIP — chữ D của SOLID: phụ thuộc vào abstraction thay vì class cụ thể; học kỹ ở Phase 10)." Đưa định nghĩa YAGNI/KISS lên lần dùng đầu tiên (Builder §12 với KISS, Strategy §15 với YAGNI).
- Xác minh kỹ thuật: không áp dụng (đã grep thứ tự xuất hiện trong các dump).

### F10. Ba nhóm pattern GoF (creational/structural/behavioural) không được giới thiệu khi bắt đầu phase
- Mức độ: Thấp
- Loại: 1, 2
- Bài/route: Singleton (073) → Design pattern ngoài thực tế (088)
- Vị trí: singleton.json:L8 ("creational (khởi tạo)"), adapter.json:L8 (có định nghĩa structural), strategy.json:L8 và state.json:L91 ("behavioural pattern", không định nghĩa). Cả ba nhóm chỉ được định nghĩa cùng nhau ở design-patterns-in-the-wild.json:L12, tức bài áp chót.
- Người đọc mắc ở đâu: người mới không có bản đồ để biết mình đang học gì và vì sao các tuần lại chia như vậy; "behavioural" không bao giờ có gloss tiếng Việt cho tới bài 088.
- Đề xuất sửa: thêm vào intro bài Singleton (bài đầu phase) một đoạn: "GoF có 23 pattern, chia 3 nhóm: *creational* (cách tạo object — tuần 32), *structural* (cách ghép object — tuần 33), *behavioural* (cách object giao tiếp và chia việc — tuần 34)." Ở Observer/Strategy thì gloss "behavioural (hành vi)".

### F11. Cùng một thứ (middleware, Vue reactivity, `Array.from`) nhưng mỗi bài gắn nhãn pattern khác nhau
- Mức độ: Trung bình
- Loại: 7
- Bài/route: Decorator, Proxy, Observer, Factory Method, Adapter, In the wild
- Vị trí:
  - Middleware: decorator.json:L64 (Koa = Decorator, Express = Chain of Responsibility); proxy.json:L79 ("pipeline middleware của Express/Koa là một mô thức giống Proxy"); design-patterns-in-the-wild.json:L22 (Express = CoR, Koa = CoR + Decorator).
  - Vue reactivity: proxy.json:L64 ("Toàn bộ hệ thống reactivity là một proxy caching/thông báo", rồi cuối cùng đoạn đó lại nói "reactivity của Vue gần với Observer hơn"), proxy q6 + takeaway L106; observer.json q9 (Vue = Observer với tracking tự động).
  - `Array.from()`: factory-method.json:L36 (static factory method); adapter.json:L73 ("adapter dạng hàm").
- Người đọc mắc ở đâu: học xong 3 bài, người học không biết middleware *là* pattern gì, và quiz ở các bài khác nhau chấm theo các nhãn khác nhau.
- Đề xuất sửa: thống nhất một câu chuẩn rồi lặp lại ở mọi bài: "`new Proxy()` là *cơ chế*; Vue dùng cơ chế đó để cài đặt *Observer* (theo dõi dependency)." Ở Proxy §15, sửa đoạn middleware thành: "Middleware Express gần Chain of Responsibility, Koa gần Decorator (xem bài Decorator); điểm chung với Proxy chỉ là việc chặn lời gọi." Với `Array.from`, thêm một câu: "Một API có thể khớp nhiều pattern tùy góc nhìn: là static factory (tạo Array) và đồng thời adapt iterable → Array."

### F12. Factory Method: registry được coi là "đúng tinh thần Factory Method", nhưng factory function lại bị gạt ra là "không phải GoF"
- Mức độ: Thấp
- Loại: 5
- Bài/route: Factory Method Pattern — /phase/phase9/factory-method
- Vị trí: factory-method.json:L55 (§10 registry), q4 L143–L150 (registry: "Có"), §14 L74 + q8 L187 (factory function/`createElement` "không phải GoF Factory Method"). Bài 089 lại gọi một hàm `switch` 3 nhánh là "Factory JUSTIFIED" (anti-patterns-and-tradeoffs.json, code §6), trong khi bài 074 nói switch là simple factory và vi phạm OCP.
- Người đọc mắc ở đâu: registry thực chất là một map chứa các factory function. Người học không rõ ranh giới: khi phỏng vấn được hỏi thì nên gọi registry là gì?
- Đề xuất sửa: thêm vào §10 một câu: "Theo định nghĩa GoF chặt chẽ, registry *không* phải Factory Method (không có subclass override); nó đạt cùng *mục tiêu* (OCP, tách tạo khỏi dùng) bằng cơ chế khác. Khi phỏng vấn, hãy gọi là 'factory registry'." Ở bài 089 ghi rõ "simple factory (switch) là đủ ở đây vì tập kiểu nhỏ và đóng".

### F13. Abstract Factory: ví dụ đổi họ/loại product ba lần mà không báo, và Tooltip mâu thuẫn
- Mức độ: Thấp
- Loại: 3
- Bài/route: Abstract Factory Pattern — /phase/phase9/abstract-factory
- Vị trí: intro L8 (Button/Checkbox/Dialog/Tooltip, Mac/Win), diagram §1 (đã có `createTooltip`), code §7 (Light/Dark/HC với Button/Input/Card), §12 L64 ("giả sử cần **thêm** Tooltip" như một loại product mới). Ngoài ra §13 L69 đánh số "Hiểu lầm 1, 3, 4, 5", thiếu số 2 (EN cũng thiếu).
- Người đọc mắc ở đâu: phần trade-off về "thêm loại product mới" dùng Tooltip làm ví dụ, trong khi diagram đầu bài đã có sẵn Tooltip. Người đọc thắc mắc thì Tooltip đã có hay chưa.
- Đề xuất sửa: bỏ `createTooltip` khỏi diagram §1 (hoặc đổi ví dụ ở §12 thành `createModal`). Thêm câu nối trước code §7: "Để dễ chạy thử, ví dụ chuyển từ Mac/Windows sang theme Light/Dark/HighContrast với ba loại Button/Input/Card." Đánh số lại các mục Hiểu lầm.

### F14. Builder: định nghĩa "telescoping constructor" lệch so với nguồn gốc, và quiz q8 hẹp hơn bài dạy
- Mức độ: Thấp
- Loại: 4, 5
- Bài/route: Builder Pattern — /phase/phase9/builder
- Vị trí: builder.json:L22 (Cách 1 "overload" và Cách 2 "telescoping theo vị trí"), q8 L183–L190 (đáp án "2-3 tham số") so với §12 L64 ("options object… là lựa chọn mặc định **bất kể số lượng tham số**"). Ngoài ra §14 L74 gọi `base.clone()` trên `QueryBuilder`, nhưng class `QueryBuilder` ở §13 không có `clone()` (chỉ `HttpRequestBuilder` có).
- Người đọc mắc ở đâu: theo *Effective Java* (Item 2), "telescoping constructor" chính là chuỗi constructor overload, mỗi cái thêm một tham số, tức là Cách 1 chứ không phải Cách 2. Quiz q8 còn khiến người học nghĩ options object chỉ dùng được với 2–3 tham số.
- Đề xuất sửa: "Telescoping constructor (Bloch) = một chuỗi constructor 'kéo dài' dần: `(url)`, `(url, method)`, `(url, method, body)`… Gọi cái dài nhất là phải điền null theo vị trí." Sửa q8 thành "…khi mọi cấu hình đã biết từ đầu, không cần kiểm tra liên field và không cần preset Director".
- Xác minh kỹ thuật: Effective Java 3rd ed., Item 2 — kiến thức, CHƯA mở lại.

### F15. Dùng "lúc compile" cho kế thừa trong ngữ cảnh JavaScript
- Mức độ: Thấp
- Loại: 4
- Bài/route: Strategy — /phase/phase9/strategy; Decorator — /phase/phase9/decorator
- Vị trí: strategy.json:L92 (takeaway), L125 (q3), L151 (q5); decorator.json:L22 ("kế thừa được gắn kết lúc compile"), L55.
- Người đọc mắc ở đâu: các bài đều dạy bằng JS, nơi `class X extends Y` được đánh giá lúc runtime. Người học sẽ hỏi "JS có compile đâu?". Bài Template Method (diagram §11) đã dùng cách nói đúng hơn: "Fixed at class-definition time".
- Đề xuất sửa: thay "lúc compile" bằng "cố định khi định nghĩa class / khi tạo object (không đổi được trên một object đang sống)".

### F16. Proxy: Virtual Proxy "trả `getSize()` = 0" được dạy như một trade-off chấp nhận được
- Mức độ: Thấp
- Loại: 4
- Bài/route: Proxy Pattern — /phase/phase9/proxy
- Vị trí: proxy.json:L31 (§5), q3 L137–L144.
- Người đọc mắc ở đâu: trả về 0 là một câu trả lời *sai*, không phải "câu trả lời một phần rẻ tiền". Người mới có thể hiểu rằng proxy được phép nói dối về dữ liệu.
- Đề xuất sửa: cho proxy lưu metadata (ví dụ kích thước lấy từ `fs.stat`) rồi trả giá trị đó. Nếu giữ số 0 thì phải nói rõ "0 = 'chưa biết' theo hợp đồng đã ghi trong tài liệu"; tốt hơn là trả `null`.

### F17. Các mâu thuẫn nhỏ giữa prose và code dễ làm người đọc khựng lại
- Mức độ: Thấp
- Loại: 5
- Vị trí và cách sửa:
  - Facade: intro L8 nói 6 subsystem, diagram L12 nói 4, §3 L22 "stub năm service", caption L35 "năm tương tác". Nên thống nhất là 4 subsystem trong ví dụ.
  - Template Method: §16 L83 dặn "luôn gọi `super.hookMethod()`", nhưng chính code §6 (`HtmlReport.beforeWrite`, `PdfReport.afterWrite`) không gọi super. Nên thêm `super.beforeWrite()` vào code.
  - Composite: §10 L55 cảnh báo `Math.max()` trên danh sách rỗng trả `-Infinity` và phải thêm `0`, nhưng đáp án nhiễu "hợp lệ" trong q6 (L154) lại dùng đúng dạng thiếu `0`. §12 L64 gọi Java Swing là "safe Composite", nhưng `JComponent extends Container` nên mọi widget Swing đều có `add()`, tức gần với transparent hơn (CHƯA XÁC MINH bằng tài liệu, dựa trên kiến thức Javadoc).
  - Observer: intro L8 gọi Observer "còn gọi là Publish/Subscribe ở mức object", trong khi callout §18 L92 lại tách bạch Observer với Pub/Sub. Nên thêm: "(cách gọi trong sách GoF; khác với Pub/Sub qua broker, xem cuối bài)".
  - Command: §10/§11 coi Worker là bên gọi `execute()`, còn §14 L73 lại gọi `Queue` là Invoker và Worker là "logic Receiver". Nên chọn một cách ánh xạ và dùng thống nhất.

## Recurring patterns in this batch
- Thuật ngữ nguyên tắc (SRP/OCP/LSP/ISP/DIP, YAGNI, KISS, DRY) được dùng như kiến thức sẵn có, thậm chí làm đáp án quiz, trước khi được dạy (SOLID ở 090, YAGNI/KISS ở 089) — affected lessons: singleton, factory-method, adapter, observer, proxy, strategy, command, iterator, template-method, builder, anti-patterns.
- Quiz hoặc phần giải thích chấm theo một nhãn trái với chính bài (DIP và SRP; Redux action Command và event; TCP stack State pattern và switch) — affected lessons: singleton, command, state, design-patterns-in-the-wild.
- Gán nhãn pattern cho API ngoài đời không nhất quán giữa các bài (middleware, Vue reactivity, `Array.from`, "Factory" lúc là simple factory, lúc là GoF Factory Method) — affected lessons: decorator, proxy, observer, factory-method, adapter, design-patterns-in-the-wild, anti-patterns.
- Lẫn "state machine" (khái niệm) với "State pattern" (cài đặt bằng object theo GoF) — affected lessons: state, design-patterns-in-the-wild (Promise được xếp vào "State Machine" trong nhóm behavioural GoF).
- Ví dụ dẫn dắt ở intro không được dùng lại trong code, đổi ví dụ mà không báo — affected lessons: adapter (makePayment → Stripe/PayPal), abstract-factory (Mac/Win → theme → DB), observer (OrderStore → TemperatureSensor; mức nhẹ).
- Tiếng Việt: chất lượng dịch nhìn chung tốt, không có chỗ dịch sai làm lệch nghĩa ngoài F2. Lỗi nhỏ lặp lại: gọi bài là "chương" (strategy §10, in-the-wild §6/§17, "[chương]" trong link) trong khi app gọi là "bài"; "behavioural" không có gloss tiếng Việt.

## Cross-batch notes
- SOLID (090, phase10) được dùng dày đặc trong toàn bộ phase9. Bài OOP 012 chỉ giải thích LSP và nhắc OCP. Batch phase10 nên kiểm tra xem bài 090 có nói "bạn đã gặp DIP/OCP ở Phase 9" không. Nếu có thể, nên chuyển một bản tóm tắt SOLID ngắn lên trước phase9.
- Chain of Responsibility chỉ được dạy ở 088 ("chỉ được dạy ở chương này"), nhưng đã được dùng làm thuật ngữ ở 078 (Express middleware), 084 (§12) và 087 (§17).
- Bài 089 dẫn link tới Rule of Three ở /phase/phase10/refactoring-techniques (093) — bài sau. Link hợp lệ, nhưng khái niệm được dạy trước ở 089.
- Saga, idempotency, transactional outbox (dùng ở facade q4, adapter, command) đã được dạy ở phase8 (063/067/068); không có vấn đề về thứ tự.
- Cần đối chiếu với phase8/phase10: Hexagonal/Ports & Adapters (adapter §16) và "Architecture Patterns" (055); IoC/DI container (089, 088) và phase10 software-architecture-styles (095). Hãy kiểm tra xem các bài đó có mô tả DIP/IoC khác với phase9 không.

## Tóm tắt 3 dòng
1. Quiz và phần giải thích mâu thuẫn với chính bài: Singleton q7 chấm DIP (chưa từng dạy) trong khi bài dạy SRP; Redux action được chấm là "Command" dù bài dạy command khác event và cấm replay command; State q9 gọi TCP stack (cài bằng switch) là State pattern.
2. Thuật ngữ SOLID/YAGNI/KISS dùng trước khi dạy (SOLID ở Phase 10), ba nhóm GoF không được giới thiệu ở đầu phase, và có lỗi sự thật "23 creational pattern".
3. Lỗi kỹ thuật/ví dụ dễ chép theo: test Adapter kỳ vọng giá trị chưa dịch, idempotency key theo tên món hàng, "yield dừng toàn bộ call stack"; cùng một API (middleware, Vue reactivity) bị gắn nhãn pattern khác nhau giữa các bài.
