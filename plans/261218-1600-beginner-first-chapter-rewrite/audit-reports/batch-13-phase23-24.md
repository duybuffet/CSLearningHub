# Batch 13 — phase23 (Ruby on Rails Backend) + phase24 (Senior Engineering & Leadership)

## Coverage
- 163 ruby-core-idioms — ĐÃ ĐỌC ĐỦ
- 164 ruby-object-model-and-metaprogramming — ĐÃ ĐỌC ĐỦ (đối chiếu EN cho q7)
- 165 ruby-concurrency-gvl-threads-fibers — ĐÃ ĐỌC ĐỦ
- 166 rails-request-lifecycle-and-rack — ĐÃ ĐỌC ĐỦ (đối chiếu EN + guide Rails on Rack)
- 167 activerecord-querying-and-n-plus-one — ĐÃ ĐỌC ĐỦ
- 168 activerecord-transactions-locking-callbacks — ĐÃ ĐỌC ĐỦ
- 169 rails-background-jobs-sidekiq — ĐÃ ĐỌC ĐỦ
- 170 rails-performance-caching-scaling — ĐÃ ĐỌC ĐỦ
- 171 rails-security-and-testing — ĐÃ ĐỌC ĐỦ
- 172 domain-driven-design — ĐÃ ĐỌC ĐỦ
- 173 design-docs-and-technical-decisions — ĐÃ ĐỌC ĐỦ (đối chiếu EN cho F4)
- 174 technical-debt-and-legacy-modernization — ĐÃ ĐỌC ĐỦ
- 175 incident-management-and-postmortems — ĐÃ ĐỌC ĐỦ
- 176 conflict-resolution-at-work — ĐÃ ĐỌC ĐỦ (đọc 2 lượt vì file dài)
- 177 tech-lead-skills — ĐÃ ĐỌC ĐỦ
- 178 soft-skills-interview-question-bank — ĐÃ ĐỌC ĐỦ

Nhận xét chung: phần Việt hoá của 16 bài trôi chảy, không thấy chỗ dịch sai làm lệch nghĩa. Phần lớn các claim về version/hành vi Ruby/Rails mình kiểm tra đều đúng (Rack middleware stack, `max_connections` ở Rails 8.1 — đã xem template `8-1-stable`, `enqueue_after_transaction_commit` theo CHANGELOG 8.1, code Ruby/TS tự tính lại output). Lỗi thật sự nằm ở: (a) điều kiện tiên quyết của cả phase23, (b) vài chỗ prose mâu thuẫn với diagram/quiz/ví dụ, (c) con số ví dụ không khớp nhau.

## Findings

### F1. Phase 23 mặc định người đọc đã biết Ruby và Rails, nhưng không bài nào trước đó dạy
- Mức độ: Cao (với người tự học chưa dùng Ruby; với chính chủ repo, vốn mạnh Rails, chỉ ở mức Trung bình)
- Loại: 1, 2, 7
- Bài/route: Ruby Core Idioms — /phase/phase23/ruby-core-idioms; Object model & metaprogramming — /phase/phase23/ruby-object-model-and-metaprogramming
- Vị trí: src/content/vi/phase23/ruby-core-idioms.json:L8 ("Bạn viết Ruby hằng ngày, nên chương này bỏ qua phần 'block là gì'…"); ruby-object-model-and-metaprogramming.json:L8, L22 (mở đầu bằng `has_many`, `validates`, `before_action`)
- Người đọc mắc ở đâu: grep 162 bài trước không có bài nào dạy cú pháp Ruby (`def…end`, `@ivar`, `:symbol`, block `{ |x| }`, `||=`) hay Rails cơ bản (model/controller/ActiveRecord, `has_many`, `params`). Thế mà 163/164 đi thẳng vào `@user ||= find_user`, `proc` return, `&:name`, `class << self`, và 164 lấy các macro Rails làm ví dụ mở bài. Rails chỉ được giải thích "từ đầu" ở bài 166, tức sau hai bài đã dùng nó. Người chưa biết Ruby sẽ bị mất mạch ngay đoạn intro của 163.
- Đề xuất sửa: thêm vào intro 163 một khối "Bạn cần biết trước" và một bảng cú pháp mini (khoảng 10 dòng), hoặc link sang tài liệu ngoài. Ở 164, chèn một câu nói rõ Rails là gì. Ví dụ: *"Bài này giả định bạn đọc được Ruby cơ bản: `def ten(arg) … end` định nghĩa method, `@x` là instance variable, `:x` là symbol, `{ |x| … }` là block truyền vào method, `a ||= b` nghĩa là 'gán nếu a đang nil/false'. Nếu chưa quen, hãy đọc 30 phút 'Ruby in Twenty Minutes' trên ruby-lang.org trước. Các ví dụ Rails (`has_many`, `params`) sẽ được giải thích kỹ ở bài Vòng đời request và ActiveRecord; ở đây bạn chỉ cần biết Rails là web framework viết bằng Ruby."*

### F2. Giải thích quiz q7 sai: `instance_eval` không đặt `self` thành singleton class
- Mức độ: Trung bình
- Loại: 5
- Bài/route: Object model & metaprogramming — /phase/phase23/ruby-object-model-and-metaprogramming
- Vị trí: vi …/ruby-object-model-and-metaprogramming.json:L203; EN src/content/phase23/ruby-object-model-and-metaprogramming.json:L238 (EN cũng sai)
- Người đọc mắc ở đâu: lời giải viết "`instance_eval` đặt cả `self` lẫn definee thành singleton class của receiver". Bảng ở §14 (L74) và key takeaway L121 của chính bài lại nói đúng: `self` = receiver (`Comment`), chỉ definee là singleton class. Ai học theo lời giải sẽ nghĩ `self` bên trong block là `#<Class:Comment>`.
- Đề xuất sửa: *"`instance_eval` đặt `self` là chính receiver (`Comment`) và definee là singleton class của nó, nên `def` tạo ra `Comment.table_name`."*
- Xác minh kỹ thuật: đối chiếu với bảng §14 của chính bài và tài liệu Ruby (`BasicObject#instance_eval`: self = receiver).

### F3. Câu về ShowExceptions bị đảo chiều "trên/dưới", mâu thuẫn với sequence diagram của bài
- Mức độ: Trung bình
- Loại: 4, 5
- Bài/route: Vòng đời request trong Rails & Rack — /phase/phase23/rails-request-lifecycle-and-rack
- Vị trí: vi …/rails-request-lifecycle-and-rack.json:L41 (gạch đầu dòng ShowExceptions / DebugExceptions); EN cùng chỗ cũng sai
- Người đọc mắc ở đâu: bài vừa in stack theo thứ tự "ngoài cùng trước", rồi viết "Middleware nằm *trên* ShowExceptions thấy exception dưới dạng lỗi được raise, middleware nằm *dưới* nó chỉ thấy một response 500". Thực tế ngược lại: ShowExceptions rescue mọi lỗi từ các tầng bên trong. Vì vậy middleware ở dưới (bên trong, ví dụ Cookies, ETag) thấy exception bay qua, còn middleware ở trên (bên ngoài, ví dụ Logger, RequestId) chỉ nhận một response 500. Sequence diagram §8 của bài ("SE: rescues anything raised below") vẽ đúng, nên prose và diagram đang mâu thuẫn nhau.
- Đề xuất sửa: *"Middleware nằm **dưới** ShowExceptions (gần app hơn) thấy exception bay qua; middleware nằm **trên** nó (ngoài hơn, như Logger, RequestId) chỉ nhận một response 500 bình thường."*
- Xác minh kỹ thuật: đã đối chiếu guides.rubyonrails.org/rails_on_rack.html ("rescues any exception returned by the application") và thứ tự stack trong guide.

### F4. "p99 latency" bị dịch thành "cứ 20 khách thì 1 người", mà 1/20 là p95; số liệu trong ví dụ cũng tự mâu thuẫn
- Mức độ: Trung bình
- Loại: 5, 3
- Bài/route: Design Doc và quyết định kỹ thuật — /phase/phase24/design-docs-and-technical-decisions
- Vị trí: vi …/design-docs-and-technical-decisions.json:L84 (§16); code stakeholder email và template design doc (code [L?] trong EN: "Checkout p99 is 2.8 s", "1 in 20 shoppers waits more than 3 seconds"); EN có cùng lỗi
- Người đọc mắc ở đâu: p99 nghĩa là 1/100 request chậm hơn ngưỡng, còn 1/20 là p95. Ngoài ra, nếu p99 = 2.8 s thì không thể có 1/20 khách chờ quá 3 s. Người mới học percentile (bài 041 / SRE) sẽ hiểu sai khái niệm ngay trong bài dạy cách "dịch số liệu cho PM".
- Đề xuất sửa: đổi thành *"Thay 'p95 latency 3,2 s' bằng 'cứ 20 khách thì 1 người chờ hơn 3 giây'"*, hoặc giữ p99 và viết "cứ 100 khách thì 1 người chờ hơn 2,8 giây". Sửa template và email cho cùng một con số.

### F5. Quy tắc "sai tiền = blocker cứng" mâu thuẫn với chính ví dụ mẫu ship bug sai tiền
- Mức độ: Trung bình
- Loại: 5
- Bài/route: Giải quyết xung đột (Dev, QA, PM) — /phase/phase24/conflict-resolution-at-work
- Vị trí: vi …/conflict-resolution-at-work.json:L50 ("Hỏng dữ liệu, bảo mật hoặc sai tiền thường là blocker cứng"); diagram §10 ("Data loss, security or money wrong? → Hard blocker"); diagram §8 và câu trả lời mẫu L108 (bug sai tổng tiền được xếp Major, ship sau flag); rubric code ("S1 … money wrong at scale")
- Người đọc mắc ở đâu: cùng một bug "export sai tổng tiền" vừa thuộc nhánh "Hard blocker – fix or delay" của diagram, vừa được câu trả lời mẫu xếp Major và ship. Chỉ khi đọc kỹ rubric (chữ "at scale" và "workaround exists") mới gỡ được mâu thuẫn này.
- Đề xuất sửa: trong §9 và diagram §10, đổi điều kiện thành "Sai tiền **trên diện rộng / không có workaround**". Thêm một câu nối ở §8: *"Bug này sai tiền nhưng chỉ ở ~40 đơn/ngày và có workaround, nên theo rubric là S2 Major, không phải blocker."*

### F6. Bài Tech Lead dặn "lead tránh critical path", nhưng câu trả lời mẫu lại để lead giữ phần rủi ro trên critical path; con số estimate cũng không cộng ra
- Mức độ: Trung bình
- Loại: 5, 3
- Bài/route: Kỹ năng Tech Lead — /phase/phase24/tech-lead-skills
- Vị trí: vi …/tech-lead-skills.json:L113 (câu trả lời mẫu "I kept the riskiest piece for myself — the batched upsert" và đoạn "Để ý: … lead giữ phần rủi ro nằm ngoài critical path"); code breakdown §7 (slice 4 "Me", cut line "Ship slices 1-4"; "Total: 15-22 dev days -> … 4-6 weeks for 2.5 people"); quiz q1 L138, q9 L226
- Người đọc mắc ở đâu: (1) Slice 4 (batched upsert 500k rows) nằm trong cut line bắt buộc phải ship, tức là đang trên critical path. Quiz q1/q9 lại chấm sai đúng hành vi đó ("Giữ việc trên critical path… là nút thắt kinh điển"). (2) 15–22 dev-day × 1,25 ÷ 2,5 người ≈ 1,5–2,2 tuần, không phải 4–6 tuần. Câu trả lời mẫu còn nói "five to six weeks" với 3 engineer. Người đọc kiểm lại phép tính sẽ mất niềm tin vào cách estimate mà bài đang dạy.
- Đề xuất sửa: hoặc đổi đoạn "Để ý" thành *"lead giữ phần rủi ro nhất nhưng làm spike ngay tuần 1, trước khi nó chặn ai"* và sửa q1/q9 cho nhất quán, hoặc giao slice 4 cho người khác và cho lead pair. Sửa con số cho cộng ra được, ví dụ "15–22 dev-day theo critical path tuần tự… ≈ 4–6 tuần lịch", hoặc giảm tổng thời gian còn 2–3 tuần.

### F7. Ví dụ incident gọi status page lúc 14:24 là "muộn", trái với quy tắc 15 phút bài vừa nêu
- Mức độ: Thấp
- Loại: 5
- Bài/route: Quản lý incident và postmortem — /phase/phase24/incident-management-and-postmortems
- Vị trí: vi …/incident-management-and-postmortems.json:L51 ("bài đầu tiên trong khoảng 15 phút sau khi declare"); L61 (declare 14:16, status 14:24 "như vậy là muộn")
- Người đọc mắc ở đâu: 14:24 chỉ cách lúc declare 8 phút, tức là đạt quy tắc. Postmortem lại đo 19 phút tính từ lúc ảnh hưởng bắt đầu. Người đọc không biết mốc tính là lúc declare hay lúc sự cố bắt đầu.
- Đề xuất sửa: ghi rõ *"muộn vì khách đã gặp lỗi 19 phút trước khi có thông báo; mục tiêu nên tính từ lúc ảnh hưởng bắt đầu, không chỉ từ lúc declare"*, hoặc sửa quy tắc ở L51 cho khớp.

### F8. Thuật ngữ vận hành được dùng trước bài giải thích nó, và không có gloss tại chỗ
- Mức độ: Thấp
- Loại: 2
- Bài/route: 163, 164 (Puma, Ractor, singleton method, YJIT); 166–170 (PgBouncer transaction pooling, APM, RSS, jemalloc, OOM, p99)
- Vị trí: ruby-core-idioms.json:L32 ("process Puma", "Ractor.make_shareable"), L32/L37 ("singleton method", định nghĩa ở 164); ruby-object-model…json:L22, L93 (Puma, YJIT, copy-on-write; Puma chỉ được giải thích ở 165)
- Người đọc mắc ở đâu: Puma xuất hiện ở 163/164 như thứ ai cũng biết, nhưng phải đến 165 mới được giải thích. "Singleton method" dùng ở 163 trong khi 164 mới định nghĩa. Từng chỗ thì nhỏ, nhưng dồn lại khiến mỗi đoạn văn chứa 3–5 tên lạ.
- Đề xuất sửa: chú thích ngắn ngay lần đầu, ví dụ "Puma (web server mặc định của Rails, chạy nhiều thread/process — chi tiết ở bài Concurrency)". Lần đầu nhắc "singleton method" ở 163 thì thêm "(method chỉ gắn vào một object — xem bài kế tiếp)".

### F9. Tham chiếu chéo dùng tên tiếng Anh, không có link, và có chỗ trỏ tới bài sau thay vì bài trước
- Mức độ: Thấp
- Loại: 7
- Bài/route: 172, 176, 177, 178 (và "chương SQL / chương isolation / chương transaction" ở 167–168)
- Vị trí: domain-driven-design.json:L36 ("strangler fig trong chương Technical Debt", tức bài 174, trong khi strangler fig đã có ở 093 refactoring-techniques); soft-skills…json:L31 ("chương Resolving Conflict", trong khi tên vi là "Giải quyết xung đột (Dev, QA, PM)"); conflict-resolution…json:L59, L93; tech-lead-skills.json:L98
- Người đọc mắc ở đâu: tìm "Resolving Conflict" trên sidebar tiếng Việt thì không thấy. Một số tham chiếu đẩy người đọc tới bài chưa học, trong khi khái niệm đã có ở bài trước.
- Đề xuất sửa: đổi thành link `/phase/...` như các bài 166–171 đã làm; ở 172, trỏ strangler fig về `/phase/phase10/refactoring-techniques`.

## Recurring patterns in this batch
- **Mật độ "senior interview" rất cao**: mỗi đoạn nhồi 5–10 tên tool, version và config key (YJIT, jemalloc, PgBouncer, Kamal, Thruster, Zeitwerk…). Đúng và có ích để ôn interview, nhưng không có ví dụ nhỏ làm nền trước khi vào chi tiết. Ảnh hưởng: 163–171.
- **Prose mâu thuẫn với diagram, quiz hoặc ví dụ cùng bài** (lỗi có ở cả EN): 164 (q7), 166 (ShowExceptions), 173 (p99), 176 (blocker sai tiền), 177 (critical path và estimate), 175 (mốc 15 phút).
- **Template, code block và diagram hiển thị tiếng Anh trên trang vi** (do render: code/mermaid lấy từ EN). Ở phase24 đây là chủ ý (câu nói để luyện interview, ADR, email stakeholder), và các bài 176–178 có dịch trong ngoặc. Riêng 173 (email stakeholder) và 175 (status page, postmortem template) không có bản dịch đi kèm. Ảnh hưởng nhỏ.
- **Tham chiếu "xem chương X" không có link**: 167, 168, 169 ("chương ở phase 8"), 172, 174, 176–178.

## Cross-batch notes
- Phase 23 phụ thuộc vào các khái niệm đã dạy ở batch khác (đã grep, đều xuất hiện trước): N+1 (047), ACID/isolation/MVCC (048, 051), process/thread/copy-on-write (037), OWASP/CSRF (127), caching & CDN (058), message queue/at-least-once (059), SRE/blameless (146), STAR (155), mock interview (157), refactoring/strangler (093), architecture styles/bounded context (095). Không bài nào trước 163 dạy cú pháp Ruby hay Rails cơ bản (xem F1).
- Có hai thang "severity" khác nhau: SEV1–SEV4 (incident, bài 175) và S1–S4 + P0–P3 (bug, bài 176). Bài 175 §3 lại nhắc mâu thuẫn "QA gọi critical, dev gọi minor" như thể cùng một thang. Nên có một câu nói rõ hai thang này dùng cho hai việc khác nhau.
- Số thread Puma mặc định được nói nhất quán là 3 (từ Rails 7.2) ở 165/166/170. Quiz 165 q9 và 169 dùng ví dụ 5 thread nhưng không sai.
- Key `max_connections` (Rails 8.1) được dùng ở 165/169/170, còn 166 vẫn dùng `pool:` trong quiz. Cả hai đều đúng (đã đối chiếu template railties 8-1-stable), nhưng nên ghi chú một lần ở 166.
- CHƯA XÁC MINH (không ảnh hưởng hiểu bài): TruffleRuby "34 (2026)"; quy trình phát hành Node "từ 27 mỗi năm một major, đều LTS"; Rails 8.2 có CSRF theo `Sec-Fetch-Site`; API `Sidekiq.testing!(:fake)` ở Sidekiq 8.1; Devise 5.x.

## Tóm tắt 3 dòng
1. Phase 23 bắt đầu từ mức "bạn viết Ruby hằng ngày", và 164 dùng các macro Rails trước khi có bài nào dạy Ruby/Rails cơ bản. Đây là rào cản lớn nhất cho người tự học (F1).
2. Có ba lỗi kỹ thuật/khái niệm thật, đều nằm cả trong bản EN: lời giải quiz `instance_eval` (F2), câu ShowExceptions trên/dưới bị đảo (F3), và p99 bị dịch thành "1/20 khách" (F4).
3. Phase 24 viết tốt nhưng ví dụ tự mâu thuẫn với quy tắc của chính bài: sai tiền là blocker hay không (F5), lead có nên ở trên critical path không và estimate không cộng ra (F6), mốc 15 phút của status page (F7).
