# Batch 11 — phase18 (Cloud & hạ tầng), phase19 (DevOps & Observability), phase20 (Nền tảng AI/ML)

## Coverage
- 136 cloud-computing-fundamentals — ĐÃ ĐỌC ĐỦ
- 137 compute-storage-networking — ĐÃ ĐỌC ĐỦ
- 138 docker-and-containers — ĐÃ ĐỌC ĐỦ
- 139 kubernetes-orchestration — ĐÃ ĐỌC ĐỦ (kể cả walkthrough 7 bước)
- 140 infrastructure-as-code — ĐÃ ĐỌC ĐỦ
- 141 serverless-computing — ĐÃ ĐỌC ĐỦ
- 142 ci-cd-pipelines — ĐÃ ĐỌC ĐỦ (dump gắn `[L?]` cho §13–quiz dù text là tiếng Việt; đã kiểm tra: file vi có đủ 21 section + 10 quiz, chỉ là lỗi dò số dòng của dump, không phải lỗi overlay)
- 143 deployment-strategies — ĐÃ ĐỌC ĐỦ (kể cả walkthrough canary)
- 144 monitoring-and-metrics — ĐÃ ĐỌC ĐỦ
- 145 logging-and-distributed-tracing — ĐÃ ĐỌC ĐỦ (kể cả walkthrough trace)
- 146 sre-and-reliability — ĐÃ ĐỌC ĐỦ
- 147 machine-learning-basics — ĐÃ ĐỌC ĐỦ
- 148 neural-networks-intro — ĐÃ ĐỌC ĐỦ
- 149 how-llms-work — ĐÃ ĐỌC ĐỦ
- 150 ml-systems-in-production — ĐÃ ĐỌC ĐỦ

Đã chạy lại bằng node các đoạn code có output in sẵn: linear regression (147), XOR (148), attention/softmax/token estimate (149), PSI + flagged rate (150). Tất cả cho đúng output trong comment. Các phép tính trong prose (chi phí Lambda, HPA, error budget, đếm tham số, KV-cache, temperature) đều đã tính lại và khớp.

## Findings

### F1. Sơ đồ quy trình ML dạy đúng cái lỗi mà bài cấm: đánh giá trên test set rồi quay lại train
- Mức độ: Cao
- Loại: 5, 4
- Bài/route: Machine Learning Basics — /phase/phase20/machine-learning-basics
- Vị trí: src/content/vi/phase20/machine-learning-basics.json:L12 (caption); mermaid ở EN src/content/phase20/machine-learning-basics.json:L16
- Người đọc mắc ở đâu / hiểu sai gì: Sơ đồ đầu bài vẽ `Test Set → Evaluation → "Good enough?" -No→ Model Training`. Nghĩa là dùng test set để quyết định train lại, đúng thứ §4 (L27) gọi là "overfit vào tập test". Sơ đồ không có validation set, và "Feature Engineering" lại nằm *trước* bước chia dữ liệu, tức đúng ví dụ data leakage ở callout §17 (normalise trên toàn bộ dataset). Caption còn nói thêm "tập test… không bao giờ ảnh hưởng tới việc cập nhật tham số", trái với vòng lặp trong hình. Người mới sẽ nhớ hình chứ không nhớ đoạn văn.
- Đề xuất sửa: Vẽ lại thành `Raw Data → Split (train/val/test) → Feature engineering (fit trên train) → Training ⇄ Validation (tune) → Final eval trên Test (một lần) → Deploy`. Vòng "No" quay về từ Validation, không quay về từ Test. Ví dụ caption: "Chia dữ liệu trước mọi thứ. Vòng thử–sửa chỉ dùng tập validation; tập test chỉ được chạm một lần ở cuối, nên trong hình không có mũi tên nào đi từ Test quay ngược lại."

### F2. Công thức PromQL tỷ lệ lỗi không có `sum()` trả về kết quả sai, và "tỷ lệ lỗi" mang hai nghĩa
- Mức độ: Cao
- Loại: 5, 6
- Bài/route: Monitoring & Metrics — /phase/phase19/monitoring-and-metrics
- Vị trí: vi L31 (§5: "Tổng tỷ lệ lỗi trên mọi route: `rate(http_requests_total{status_code=~"5.."}[5m])`"), comment trong code §10 (EN L63: `Errors = rate(...5..) / rate(...)`), giải thích q3 L140 (`rate(requests{status=~'5..'}[5m]) / rate(requests[5m])`). Phần §6 L36 và §12 thì dùng `sum(...)/sum(...)`, đúng.
- Người đọc mắc ở đâu / hiểu sai gì: (a) Khi chia hai vector không có `sum`, PromQL ghép từng series có cùng bộ label. Mỗi series 5xx (status_code="500") chỉ ghép được với chính nó ở mẫu số, nên mọi kết quả đều = 1 (100%) chứ không phải tỷ lệ lỗi. Người học chép công thức trong quiz hoặc comment code sẽ có alert sai. (b) Dòng gọi là "Tổng tỷ lệ lỗi trên mọi route" thật ra không có `sum`, nên trả về từng series theo route/method, và giá trị là *số lỗi/giây* chứ không phải *tỷ lệ phần trăm*. Tiếng Việt dùng "tỷ lệ lỗi" cho cả error rate (lỗi/giây) lẫn error ratio (phần trăm), nên người đọc không phân biệt được.
- Đề xuất sửa: Thống nhất dùng `sum(rate(...{status_code=~"5.."}[5m])) / sum(rate(...[5m]))` ở mọi chỗ (comment code, q3). Đổi tên dòng §5 thành "Số lỗi 5xx mỗi giây (theo từng series)" và thêm `sum(...)` nếu muốn tổng. Thêm một câu ở §6: "**tốc độ lỗi** = số lỗi/giây; **tỷ lệ lỗi** = lỗi ÷ tổng request. Khi chia hai vector trong PromQL, phải `sum` (hoặc `sum by`) cả hai vế trước, nếu không phép chia ghép từng series với chính nó."
- Xác minh kỹ thuật: đối chiếu cơ chế vector matching one-to-one của PromQL (khớp theo toàn bộ label set). Kết luận suy ra từ ngữ nghĩa, chưa chạy thử trên Prometheus thật.

### F3. "Flame graph" ở bài tracing mâu thuẫn với "flame graph" ở bài profiling Node.js
- Mức độ: Trung bình
- Loại: 7, 6
- Bài/route: Logging & Distributed Tracing — /phase/phase19/logging-and-distributed-tracing
- Vị trí: vi L41 ("Flame graph (trên giao diện trace còn gọi là waterfall view hay Gantt chart)… Mỗi span là một thanh ngang đặt trên trục thời gian"), cùng key takeaways L120, L122. Bài 161 (phase22 nodejs-production-debugging) dạy "đọc flame graph theo độ rộng (trục ngang **không phải** thời gian)".
- Người đọc mắc ở đâu / hiểu sai gì: Hai bài định nghĩa cùng một thuật ngữ theo hai cách ngược nhau: trục ngang là thời gian, hay trục ngang không phải thời gian. Waterfall/Gantt của trace và CPU flame graph là hai kiểu hình khác nhau.
- Đề xuất sửa: Ở bài 145 gọi đúng tên là **waterfall/timeline view** (trục ngang = thời gian thật). Thêm một câu: "Một số UI có thêm chế độ *flame graph* gộp span theo độ rộng; đừng nhầm với CPU flame graph ở bài profiling, nơi trục ngang không phải thời gian."

### F4. Quiz q4 đổi mô hình tuần tự thành song song
- Mức độ: Trung bình
- Loại: 5
- Bài/route: Logging & Distributed Tracing — /phase/phase19/logging-and-distributed-tracing
- Vị trí: vi L163 (câu hỏi), L170 (giải thích); EN L455
- Người đọc mắc ở đâu / hiểu sai gì: Diagram §8 và walkthrough bước 2–3 dạy rằng Inventory chạy *trước*, Payment *tuần tự* sau, và inventory "cũng nằm trên critical path". Quiz lại viết "Order gọi **song song** Inventory và Payment", với số liệu khác (300/280/30/240/200). Phương án A ("Inventory… chạy trước và chặn payment") đúng với mô hình đã dạy nhưng bị chấm sai. Người học sẽ không biết nên tin quiz hay walkthrough.
- Đề xuất sửa: Hoặc giữ ví dụ tuần tự của bài (Inventory 20–55ms, Payment 60–240ms, INSERT 110ms) và hỏi "span nào có đòn bẩy lớn nhất". Hoặc nếu muốn hỏi về song song thì ghi rõ trong đề: "*Khác với ví dụ trong bài*, ở đây hai lời gọi chạy song song…".

### F5. Bài deployment nói "dark launch" khác shadow, bài ML production lại coi là một
- Mức độ: Trung bình
- Loại: 7
- Bài/route: Hệ thống ML trên production — /phase/phase20/ml-systems-in-production (so với Deployment Strategies — /phase/phase19/deployment-strategies)
- Vị trí: 150 vi L69 ("**Shadow mode (dark launch)**: … dự đoán **không được serve cho người dùng**"); 143 vi L89 (dark launch = flag bật cho nhân viên nội bộ, code chạy thật cho họ), 143 q6 L202–209 (phương án "chạy ở chế độ shadow… bỏ response" là đáp án **sai** của câu "Dark launch là gì"), 143 callout L125 (Shadow = traffic mirroring, một strategy riêng).
- Người đọc mắc ở đâu / hiểu sai gì: Người vừa làm quiz 143 (shadow ≠ dark launch) sang bài 150 lại đọc "Shadow mode (dark launch)".
- Đề xuất sửa: Ở bài 150 đổi thành "**Shadow mode** (traffic mirroring; xem bài Deployment Strategies)", bỏ "(dark launch)". Có thể thêm: "Khác với dark launch bằng feature flag, ở shadow mode *không ai* thấy output của model mới."

### F6. Bài neural network gọi mini-batch là "SGD", ngược với định nghĩa ở bài ngay trước
- Mức độ: Trung bình
- Loại: 7
- Bài/route: Nhập môn Neural Network — /phase/phase20/neural-networks-intro
- Vị trí: 148 vi L45 ("Chu trình chạy trên các mini-batch… khiến nó trở thành stochastic gradient descent (SGD)"), caption L49 "Mini-batch SGD"; 147 vi L50 định nghĩa SGD = "cập nhật sau **từng ví dụ một**" và tách riêng "Mini-batch gradient descent (tiêu chuẩn)".
- Người đọc mắc ở đâu / hiểu sai gì: Hai bài liên tiếp định nghĩa SGD khác nhau. Ngoài ra code XOR của 148 thực chất cập nhật theo từng ví dụ (đúng "SGD" theo nghĩa của 147), nên người đọc càng rối.
- Đề xuất sửa: Ở 148 viết: "Trong thực tế người ta chạy trên mini-batch (32–512 ví dụ). Nhiều framework vẫn gọi chung là 'SGD' (tên optimizer), dù theo định nghĩa chặt ở bài trước thì SGD là batch = 1. Code XOR bên dưới dùng batch = 1." Hoặc sửa 147 để nói rõ rằng trong thực hành, "SGD" thường chỉ mini-batch.

### F7. Bài 147–148 cần đạo hàm, đạo hàm riêng và chain rule nhưng chương trình chưa từng dạy
- Mức độ: Trung bình
- Loại: 1, 2
- Bài/route: Machine Learning Basics (/phase/phase20/machine-learning-basics) và Nhập môn Neural Network (/phase/phase20/neural-networks-intro)
- Vị trí: 147 L50 (`W ← W − α × (∂Loss/∂W)`), giải thích code §11 ("tính gradient của MSE bằng giải tích: dLoss/dw = (2/n)Σ…"); 148 L45 (`dL/dW₁ = dL/da₂ · da₂/dz₂ …`), L59 ("quy tắc của giải tích năm nhất"). Grep dumps 001–146: không có bài nào dạy đạo hàm hay chain rule (chỉ 023 nhắc chữ "đạo hàm" ngoài lề).
- Người đọc mắc ở đâu / hiểu sai gì: Phần trực giác "dốc đồi" ở 147 khá tốt, nhưng công thức gradient của MSE và chuỗi `dL/da·da/dz…` xuất hiện mà không có bước dẫn. Người học tự học mà không có giải tích sẽ chỉ chép công thức. Bài cũng không có mục "cần biết trước".
- Đề xuất sửa: Thêm ở đầu 147 một khung "Bạn cần biết": "Đạo hàm f'(x) = độ dốc: nếu tăng x một chút thì f thay đổi bao nhiêu. ∂Loss/∂w = độ dốc của loss khi chỉ nhích w." Kèm một ví dụ số nhỏ: loss = (w·2 − 4)², w = 1 → đạo hàm = 2·(2w−4)·2 = −8, nên tăng w. Ở 148, thêm một ví dụ chain rule bằng số với 2 hàm trước khi đưa ra công thức nhiều tầng.

### F8. Thuật ngữ trong 147 được dùng trước khi định nghĩa (epoch, mini-batch, weight, activation, gradient descent)
- Mức độ: Thấp
- Loại: 2
- Bài/route: Machine Learning Basics — /phase/phase20/machine-learning-basics
- Vị trí: §4 L27 ("gradient descent chạy trên dữ liệu này"), §6 L36 ("Dropout… activation của neuron… mỗi mini-batch", "Train thêm epoch", "weight có giá trị lớn"); các khái niệm này chỉ được giải thích ở §8–§10 (L45–L54) hoặc ở bài 148. RLHF (L17) không được viết đầy đủ cho tới bài 149.
- Đề xuất sửa: Chuyển khối "Loss function" và "Gradient descent" (§8–§9) lên trước §6. Hoặc chú thích ngắn tại chỗ, ví dụ "epoch = một lượt đi hết dữ liệu training", và ghi rằng Dropout thuộc về neural network ở bài sau.

### F9. Diagram Shared Responsibility tô màu trái với caption, với diagram trước đó và với YAML
- Mức độ: Trung bình
- Loại: 5
- Bài/route: Nền tảng điện toán đám mây — /phase/phase18/cloud-computing-fundamentals
- Vị trí: caption vi L54; mermaid EN L61
- Người đọc mắc ở đâu / hiểu sai gì: Hình tô `Runtime + Middleware` và `Application Code` màu xanh lá, được giải thích là "mọi khách hàng (IaaS/PaaS/SaaS) đều sở hữu". Nhưng khách hàng SaaS không sở hữu code ứng dụng, và khách hàng PaaS không sở hữu runtime. Diagram §6 ("PaaS: You manage App + Data") và YAML §14 (runtime/middleware nằm trong `additionally_for_iaas`) đều nói ngược lại. Câu cuối caption "PaaS bắt đầu từ tầng ứng dụng" cũng mâu thuẫn với chính màu trong hình.
- Đề xuất sửa: Dùng 3–4 màu theo đúng ranh giới: provider (A–D); IaaS-only (Guest OS, Runtime); IaaS+PaaS (Application Code); mọi khách hàng (Data, cấu hình, IAM). Caption: "xanh lá chỉ còn Data + IAM/config, là phần mà cả khách hàng SaaS cũng phải tự lo."

### F10. Câu về giá trị mặc định khiến người đọc tưởng rolling update mặc định không có downtime
- Mức độ: Trung bình
- Loại: 5, 3
- Bài/route: Kubernetes Orchestration — /phase/phase18/kubernetes-orchestration
- Vị trí: vi L41 (đoạn Rolling update). Key takeaway L154 ("`maxUnavailable: 0` đảm bảo deploy không downtime") và q2 L176–183 mâu thuẫn với callout L146 ("cần ba thứ…, 502 thường do thiếu xử lý shutdown").
- Người đọc mắc ở đâu / hiểu sai gì: Thứ tự trong đoạn là: ví dụ maxSurge 1 / maxUnavailable 0, rồi chèn ngoặc "(mặc định 25%/25%)", rồi "Số replica… không bao giờ tụt xuống dưới giá trị đã khai báo". Câu cuối bám vào câu mặc định ngay trước, trong khi với mặc định 25% thì capacity *có* giảm. Ngoài ra takeaway và quiz nói chỉ cần `maxUnavailable: 0` là đủ zero-downtime, còn callout của chính bài nói phải có thêm readiness probe và graceful shutdown.
- Đề xuất sửa: Đưa câu mặc định xuống cuối và nói rõ hệ quả: "Nếu bạn không đặt gì, mặc định là 25%/25%, tức có lúc chỉ còn 75% replica sẵn sàng." Sửa takeaway: "`maxUnavailable: 0` giữ capacity; *không downtime* còn cần readiness probe thực chất và graceful shutdown (preStop + SIGTERM)."

### F11. `my-api-svc` vừa là LoadBalancer vừa được gọi là "ClusterIP Service from earlier"; CNI chưa bao giờ được giải thích
- Mức độ: Thấp
- Loại: 5, 2
- Bài/route: Kubernetes Orchestration — /phase/phase18/kubernetes-orchestration
- Vị trí: code §10 (EN L365, `type: LoadBalancer`) và code §13 (EN L382, comment `# the ClusterIP Service from earlier`). "CNI" xuất hiện ở 138 L31, 139 L27/L142 nhưng không bài nào viết đầy đủ (grep "Container Network Interface": 0 kết quả). Thêm: §3 L22 nói node bị đánh dấu "NotReady", §14 L104 và giải thích q5 nói Ready = `Unknown`.
- Đề xuất sửa: Đổi Service ở §10 thành ClusterIP (Gateway đứng trước), hoặc sửa comment ở §13. Lần đầu nhắc CNI thì giải thích: "CNI (Container Network Interface) = plugin cấp IP cho Pod và nối mạng giữa các node". Ghi chú: "kubectl hiển thị NotReady khi điều kiện Ready là Unknown".

### F12. Ví dụ liveness probe dùng "goroutine" trong một bài viết toàn Node.js
- Mức độ: Thấp
- Loại: 4
- Bài/route: Kubernetes Orchestration — /phase/phase18/kubernetes-orchestration
- Vị trí: vi L109 ("mọi goroutine đều bị block")
- Đề xuất sửa: Dùng ví dụ của Node, ví dụ "event loop bị một vòng lặp đồng bộ chặn vô hạn, hoặc deadlock giữa các worker".

### F13. Diagram layer Docker: CMD dạng shell (trái với khuyến nghị của bài) và "mỗi lệnh tạo một layer"
- Mức độ: Thấp
- Loại: 5, 4
- Bài/route: Docker và Container — /phase/phase18/docker-and-containers
- Vị trí: §3 vi L22 ("Mỗi lệnh trong Dockerfile tạo ra một layer mới"); mermaid EN L31 ("Layer 6: CMD node server.js", "Layer 2: WORKDIR")
- Người đọc mắc ở đâu / hiểu sai gì: Chỉ `RUN`/`COPY`/`ADD` tạo layer filesystem. `CMD`/`ENV`/`EXPOSE` chỉ ghi metadata. Hình còn vẽ `CMD` ở dạng shell, đúng dạng mà §9/§19/q9 bảo đừng dùng.
- Đề xuất sửa: "Các lệnh thay đổi filesystem (`RUN`, `COPY`, `ADD`) tạo layer; `CMD`, `ENV`… chỉ ghi vào cấu hình image". Trong hình, đổi L6 thành metadata `CMD ["node","server.js"]` (không phải layer).
- Xác minh kỹ thuật: đã đối chiếu tài liệu Docker (best practices: "Only RUN, COPY, ADD create layers"). Đây là kiến thức nền, chưa mở lại tài liệu trong phiên này.

### F14. "Container resolve nhau theo tên" không đúng trên default bridge
- Mức độ: Trung bình
- Loại: 4
- Bài/route: Docker và Container — /phase/phase18/docker-and-containers
- Vị trí: vi L78 ("Mặc định, mọi container trên cùng một bridge… Docker cũng chạy một DNS server nhúng để các container có thể resolve nhau theo tên service"); diagram EN L95 dùng IP 172.17.0.x (dải của default bridge)
- Người đọc mắc ở đâu / hiểu sai gì: DNS nhúng chỉ hoạt động trên **user-defined network**, và Compose tự tạo một network như vậy. Trên default bridge (`docker run` hai lần), container chỉ gọi nhau được bằng IP. Người học thử `docker run` thủ công sẽ thấy `ping db` thất bại mà không hiểu vì sao.
- Đề xuất sửa: "Compose tự tạo một user-defined bridge network cho project, và trên network đó Docker có DNS nhúng theo tên service. Default bridge (khi `docker run` không kèm `--network`) **không** có DNS theo tên." Đổi IP trong hình sang dải của network Compose, hoặc ghi "IP minh họa".
- Xác minh kỹ thuật: theo tài liệu Docker networking (default bridge không có automatic DNS resolution). Kiến thức nền, chưa mở tài liệu trong phiên.

### F15. Diagram VM vs container gợi ý rằng trên cloud hai thứ chạy cạnh nhau, không lồng nhau
- Mức độ: Thấp
- Loại: 4
- Bài/route: Compute, Storage và Networking — /phase/phase18/compute-storage-networking
- Vị trí: caption vi L31, mermaid EN L36; key takeaway L94 ("mật độ gấp 10 lần VM")
- Người đọc mắc ở đâu / hiểu sai gì: Hình đặt Hypervisor và Host OS Kernel cạnh nhau trên một host, container chạy thẳng trên host kernel. Bài 137 không nói rằng trên EC2/EKS, container chạy *bên trong* VM (worker node là VM). Phải đến 138 §7 mới nói điều này.
- Đề xuất sửa: Thêm một câu ở §4: "Trên cloud, 'host' của container gần như luôn là một VM: Pod chạy trong EC2, EC2 chạy trên Nitro." Có thể vẽ thêm nhánh `Hypervisor → VM (worker node) → container runtime → containers`.

### F16. Code Terraform (HCL) xuất hiện trước bài IaC mà không giới thiệu
- Mức độ: Thấp
- Loại: 2, 3
- Bài/route: Compute, Storage và Networking — /phase/phase18/compute-storage-networking
- Vị trí: code §15 (label L79, explanation [L?])
- Người đọc mắc ở đâu / hiểu sai gì: Người mới chưa biết `resource "aws_lb" "app" {…}`, `aws_lb.app.arn` là gì (bài 140 mới dạy).
- Đề xuất sửa: Thêm một câu vào explanation: "Đây là Terraform (HCL), cú pháp mô tả hạ tầng sẽ học ở bài Infrastructure as Code. Đọc mỗi khối `resource` như 'tôi muốn có một ALB với các thuộc tính này'." Kèm link.

### F17. Sơ đồ IaC: plan chạy *sau khi merge*, trái với quy trình PR mà bài dạy; thiếu ví dụ nhỏ
- Mức độ: Trung bình
- Loại: 5, 3
- Bài/route: Infrastructure as Code — /phase/phase18/infrastructure-as-code
- Vị trí: caption vi L12, mermaid EN L16 ("CI triggers on merge → terraform plan → human reviews → apply"), so với §14 L74 và diagram §15 L78 (plan trên PR, apply sau merge); code §7 L41
- Người đọc mắc ở đâu / hiểu sai gì: (a) Hai sơ đồ trong cùng một bài mâu thuẫn về thời điểm chạy `plan`. (b) Ví dụ code đầu tiên là một stack "production" dài khoảng 130 dòng, phụ thuộc vào `aws_security_group.alb`, `aws_lb.main`, một VPC có sẵn… ("defined elsewhere"). Người học không chạy được và không thấy tận mắt idempotency (lần apply thứ hai cho "No changes").
- Đề xuất sửa: Sửa diagram §1: `PR opened → CI: terraform plan → plan đăng lên PR → review → merge → CI: apply (saved plan)`. Thêm trước §7 một ví dụ 8 dòng (1 S3 bucket) kèm output `plan` (`+ create`), `apply`, rồi chạy `plan` lần hai ra "No changes", rồi đổi một tag thấy `~ update in-place`.

### F18. Lambda gọi môi trường chạy là "container" nhưng ngay sau đó nói là micro-VM Firecracker
- Mức độ: Trung bình
- Loại: 4, 7
- Bài/route: Serverless Computing — /phase/phase18/serverless-computing
- Vị trí: vi L22 (Bước 2–5: "container warm", "tạo micro-VM (Firecracker…)"), caption L12, q1 L114
- Người đọc mắc ở đâu / hiểu sai gì: Bài 137–138 vừa định nghĩa container = process dùng chung kernel host (namespace + cgroup), khác hẳn VM. Bài 141 dùng "container" cho một thứ thực chất là micro-VM có kernel riêng, mà không nói đây là cách gọi tắt.
- Đề xuất sửa: Thêm một câu ở Bước 2: "AWS gọi đây là *execution environment*. Mỗi môi trường chạy trong một micro-VM Firecracker (có kernel riêng, cách ly như VM nhưng khởi động nhanh). Bài này gọi tắt là 'container' theo thói quen của cộng đồng."

### F19. "Stateless = không có race condition" dễ khiến người học tưởng Lambda tự loại bỏ race
- Mức độ: Thấp
- Loại: 4
- Bài/route: Serverless Computing — /phase/phase18/serverless-computing
- Vị trí: vi L59 ("Không có state mutable dùng chung = không có race condition = bản thân hàm không cần distributed lock"); EN L69
- Người đọc mắc ở đâu / hiểu sai gì: Hai invocation đồng thời cùng trừ tồn kho trong DynamoDB vẫn race. Chính bài cũng phải dùng ConditionExpression/transaction ở dưới.
- Đề xuất sửa: "…nên *bộ nhớ trong hàm* không có race. Race vẫn xảy ra ở state bên ngoài (DynamoDB, RDS): hãy dùng conditional write hoặc transaction như ở phần Idempotency/Transaction bên dưới."

### F20. Số liệu cold start không thống nhất giữa các phần
- Mức độ: Thấp
- Loại: 5
- Bài/route: Serverless Computing — /phase/phase18/serverless-computing
- Vị trí: §5 L31 (Node 100–300ms, Java 1–3s), diagram §6 (EN: "Node ~50ms, Java ~500ms"), q10 L213 (Java 500ms–2s), q8 L191 (100ms–2s); bài 136 L88 (100ms–2s)
- Đề xuất sửa: Chọn một bộ khoảng giá trị (ví dụ Node/Python 100–300ms, Java 0.5–3s không SnapStart) và dùng nó ở mọi chỗ. Diagram chỉ nên ghi thời gian *runtime startup* và ghi rõ điều đó.

### F21. Matrix build: prose nói 4 job (22 và 24), code chạy 6 job, quiz nói 3 job
- Mức độ: Thấp
- Loại: 5
- Bài/route: CI/CD Pipelines — /phase/phase19/ci-cd-pipelines
- Vị trí: explanation §12 vi (dump [L209]) "(ở đây là 22 và 24)… tức bốn job"; code EN L75 `node-version: [22, 24, 26]` × 2 OS = 6 job; giải thích q9 "`[22, 24, 26]` tạo ra ba job song song" (bỏ qua chiều OS)
- Đề xuất sửa: Sửa explanation thành "3 version × 2 OS = 6 job". Giải thích q9: "3 version Node × 2 hệ điều hành = 6 job song song".

### F22. Câu q10 về strategy: đề nói "ngân sách vừa phải", đáp án lại là blue-green (+100%)
- Mức độ: Trung bình
- Loại: 5
- Bài/route: Deployment Strategies — /phase/phase19/deployment-strategies
- Vị trí: vi L246 (đề), L253 (giải thích "Ngân sách cho phép chi phí hạ tầng gấp 2"); EN L552
- Người đọc mắc ở đâu / hiểu sai gì: Bảng so sánh trong bài ghi blue-green "+100% infra", canary "+5–10%" và "Seconds (scale 0)". Người học áp đúng bảng sẽ thấy "chi phí vừa phải + rollback tức thì" khớp với canary hơn. Lời giải thích lại tự sửa đề thành "ngân sách cho phép gấp 2".
- Đề xuất sửa: Đổi đề thành "Team **chấp nhận chạy gấp đôi hạ tầng trong lúc deploy** nhưng cần chuyển 100% traffic nguyên tử và rollback tức thì". Hoặc giữ đề và đưa canary vào làm đáp án đúng.

### F23. Code feature flag: gọi hashing là "consistent hashing" (trùng tên với bài 061); comment "dark launch" không khớp config
- Mức độ: Trung bình
- Loại: 7, 5
- Bài/route: Deployment Strategies — /phase/phase19/deployment-strategies
- Vị trí: explanation code §12 (EN L371 "The consistent hashing in `_hashUser`…"), comment `// Rule 2: percentage rollout (consistent hashing)`, `// Dark launch: only internal users see new flow` + config `rolloutPercentage: 10`
- Người đọc mắc ở đâu / hiểu sai gì: Bài 061 (phase8) đã dạy "consistent hashing" là kỹ thuật vòng băm (ring) để phân phối key khi thêm hoặc bớt node. Ở đây chỉ là *hash tất định* (deterministic bucketing), nên người đọc sẽ nhầm khái niệm. Ngoài ra, với config 10% thì 10% *toàn bộ* người dùng thấy luồng mới, không phải "chỉ nhân viên nội bộ". Rule 2 còn `return` sớm nên Rule 3 (môi trường) không bao giờ chạy khi đã có `rolloutPercentage`.
- Đề xuất sửa: Gọi là "**hash tất định** (deterministic bucketing): cùng user → cùng bucket". Sửa comment thành "10% user + allowlist nội bộ". Thêm một dòng ghi rằng thứ tự rule quyết định kết quả.

### F24. Bài 146: ngưỡng 6× vừa là "page" vừa là "P2 investigate"; ví dụ SLO dùng p90 nhưng phần giải thích lại nói p50
- Mức độ: Thấp
- Loại: 5
- Bài/route: SRE & Reliability — /phase/phase19/sre-and-reliability
- Vị trí: §7 L41 ("Burn rate ≥ 6 trong 6 giờ → **page**"), diagram §19 (EN: "gt 6x → P2 Alert: investigate"), code §14 log "`[PAGE] slow burn… investigate within the hour`"; §4 L27 ("'90% request < 100ms, 99% < 500ms'… p50 bắt sự chậm chạp…")
- Đề xuất sửa: Thống nhất "6× trong 6h = page (mức ưu tiên thấp hơn 14.4×)". Sửa câu percentile thành "ngưỡng 90% bắt sự chậm toàn hệ thống, ngưỡng 99% bắt phần đuôi".

### F25. Bài LLM: hai diagram dùng hai mô hình vị trí khác nhau mà không nói; dùng KV-cache và prefill trước khi định nghĩa
- Mức độ: Thấp
- Loại: 4, 2
- Bài/route: LLM hoạt động thế nào — /phase/phase20/how-llms-work
- Vị trí: diagram §1 (EN L16 "Embedding Layer + Positional Encoding") và §4 ("+ Positional Encoding") theo Transformer gốc; diagram §7 L40 ("RoPE inside attention", RMSNorm) theo Llama. §6 L36 dùng "KV-cache" và "prefill", đến §14 L73 mới giải thích.
- Người đọc mắc ở đâu / hiểu sai gì: Người đọc không biết diagram nào mô tả model hiện đại.
- Đề xuất sửa: Caption §1/§4 thêm "(kiểu Transformer gốc 2017; model hiện đại như Llama dùng RoPE bên trong attention, xem §7)". Ở §6 thêm một câu ngắn: "KV-cache = nơi lưu K, V của các token đã xử lý (giải thích ở phần Inference)".

### F26. Quiz LLM: q4 nói O(n²) cho *mỗi* token; q6 bỏ bước SFT
- Mức độ: Thấp
- Loại: 5
- Bài/route: LLM hoạt động thế nào — /phase/phase20/how-llms-work
- Vị trí: giải thích q4 vi L165 ("O(n²) công việc cho mỗi token mới"; EN L194) trái với §14 L73 ("tạo ra một câu trả lời dài sẽ tốn O(n²)…", tức tổng cả câu trả lời); giải thích q6 L187 ("Sau đó RLHF fine-tune base model") trái với diagram §12 (base → SFT → preference/RL)
- Đề xuất sửa: q4: "không có cache, mỗi token mới phải tính lại K, V của n token trước (O(n) mỗi bước, O(n²) cho cả câu trả lời)". q6: "…base model → SFT → RLHF fine-tune model SFT…".

### F27. Code XOR dùng sigmoid ở hidden layer mà không giải thích, ngay sau khi bài nói "hiếm dùng ở hidden layer"
- Mức độ: Thấp
- Loại: 4
- Bài/route: Nhập môn Neural Network — /phase/phase20/neural-networks-intro
- Vị trí: §5 L31 ("Sigmoid… Ngày nay hiếm khi được dùng ở hidden layer"); code §10 (comment "2 inputs → 3 hidden (sigmoid)")
- Đề xuất sửa: Thêm vào explanation: "Ở đây hidden layer dùng sigmoid cho đạo hàm gọn (s·(1−s)) và vì network chỉ có 1 hidden layer nên vanishing gradient không thành vấn đề. Network sâu thì dùng ReLU."

### F28. Một số chi tiết nhỏ có thể làm người đọc khựng lại
- Mức độ: Thấp
- Loại: 5, 6
- Bài/route: nhiều bài
- Vị trí và đề xuất:
  - 137 L36: "Mỗi object được định danh bằng một key duy nhất toàn cục". Thực tế key chỉ duy nhất *trong bucket*, còn tên bucket mới duy nhất toàn cục (EN cũng viết vậy). Sửa: "key duy nhất trong bucket (tên bucket là duy nhất toàn cầu)".
  - 137 code §10: tạo SG `--group-name web-sg` nhưng sau đó dùng `--group-id sg-web`/`sg-db` (sg-db chưa hề được tạo). Thêm comment "ID minh họa".
  - 144 key takeaway L97: "cho phép tính percentile **chính xác** bằng `histogram_quantile()`", trong khi §3 nói "percentile **xấp xỉ**", phụ thuộc cách bố trí bucket. Sửa thành "xấp xỉ, gộp được qua nhiều replica".
  - 141 q7 nói hai t3.large tốn "$130–200/tháng", prose L54 nói "~$120". Thống nhất một con số (có hoặc không tính LB).
  - 150 L69 đặt "Shadow mode" và "dark launch" ngang nhau (xem F5).

## Recurring patterns in this batch
- **Diagram (lấy từ EN) mâu thuẫn với prose hoặc caption tiếng Việt**: hình chính vẽ ra thực hành sai hoặc lệch so với lời giải thích. Bài bị ảnh hưởng: 136 (màu shared responsibility), 138 (CMD shell, mọi lệnh tạo layer, IP default bridge), 140 (plan sau merge), 141 (cold-start số khác), 146 (6× page vs P2), 147 (vòng test→train), 149 (positional encoding vs RoPE).
- **Quiz hoặc lời giải thích quiz đổi giả định so với bài**: 143 q10 (ngân sách), 145 q4 (song song vs tuần tự), 142 q9 (số job), 149 q4/q6, 144 q3 (PromQL thiếu `sum`), 139 q2/takeaway (maxUnavailable 0 = đủ zero-downtime).
- **Code "production-grade" dài, phụ thuộc thứ "defined elsewhere", đưa ra trước khi có ví dụ nhỏ chạy được**: 137 (HCL), 140 (main.tf khoảng 130 dòng), 141 (serverless.yml với `!Ref`/`!GetAtt` không giải thích), 139 (manifest 3 resource).
- **Dùng một thuật ngữ cho hai khái niệm, hoặc hai bài định nghĩa ngược nhau**: SGD (147 vs 148), flame graph (145 vs 161), dark launch/shadow (143 vs 150), consistent hashing (143 vs 061), container (137/138 vs 141), "tỷ lệ lỗi" (rate vs ratio, 144).
- **Thiếu điều kiện tiên quyết toán học** cho phase20 (đạo hàm, chain rule, tích vô hướng, log). Các bài chưa có mục "cần biết trước".

## Cross-batch notes
- Lời dẫn của phase20 không nói rằng cần giải tích và đại số tuyến tính. Grep dumps 001–146 không thấy bài nào dạy đạo hàm, chain rule hay tích vô hướng ở mức dùng được (029 chỉ nhắc chữ "tích vô hướng"). Cần quyết định ở cấp curriculum: thêm một bài "toán tối thiểu cho ML" hoặc thêm hộp nền tảng trong 147.
- **Trùng nội dung, có thể lệch nhau**: 064 (phase8 observability-basics) đã dạy RED/USE/SLI/SLO/error budget/W3C trace; 091 (phase10 testing-cicd) đã dạy CI vs Continuous Delivery vs Deployment, blue-green, canary, feature flag. Phase19 dạy lại sâu hơn mà không nhắc là đã học. Kiểm tra nhanh không thấy mâu thuẫn định nghĩa CD (091 L410 khớp 142), nhưng nên có câu "ôn lại từ bài X" để người đọc không tưởng đây là khái niệm mới.
- **Consistent hashing**: 061 dạy theo nghĩa vòng băm; 143 dùng tên này cho hash tất định. Batch nào sở hữu 061 nên biết về xung đột này.
- **Flame graph**: 161 (phase22) định nghĩa trục ngang không phải thời gian; 145 nói ngược lại. Batch phase22 nên đối chiếu.
- **Link xuôi** (bài trước link tới bài sau): 143 → 146 (SLO/burn rate), 141 → 145 (structured logging), 136 → 141. Link chạy được, nhưng 143 dùng "SLO và error budget" trước 146. Người học có thể đã gặp các khái niệm này ở 064.
- **K8s/Pod/CNI** được nhắc trong 138 (trước 139): Pod, CoreDNS, CNI, grace period 30s. CNI không bao giờ được viết đầy đủ trong toàn bộ dumps.
- **ingress-nginx** bị khai tử 3/2026 (139, 143), gp3 nâng trần 9/2025 (137), tính tiền pha INIT của Lambda từ 1/8/2025 (141), TorchServe bị archive (150), OpenTofu gia nhập CNCF (140): các mốc này khớp với hiểu biết của tôi nhưng CHƯA XÁC MINH bằng web trong phiên này.

## Tóm tắt 3 dòng
1. Hai lỗi Cao: sơ đồ đầu bài ML Basics (147) vẽ đúng anti-pattern mà bài cấm (dùng test set rồi quay lại train, làm feature engineering trước khi chia dữ liệu); công thức PromQL tỷ lệ lỗi không có `sum()` (144: q3, comment code, §5) cho ra kết quả sai và nhập nhằng giữa rate và ratio.
2. Nhiều quiz và diagram mâu thuẫn với chính bài của chúng: 143 q10, 145 q4, 142 matrix, 139 maxUnavailable, 136 màu shared responsibility, 140 plan sau merge, 138 CMD/DNS default bridge.
3. Có thuật ngữ mà hai bài định nghĩa ngược nhau (SGD 147↔148, flame graph 145↔161, dark launch/shadow 143↔150, consistent hashing 143↔061, "container" Lambda). Phase20 cũng giả định người học đã biết giải tích (đạo hàm, chain rule) mà curriculum chưa dạy.
