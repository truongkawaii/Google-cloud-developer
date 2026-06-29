import type { Section } from "../../types";

const SLIDE =
  "https://github.com/in28minutes/course-material/raw/main/14-google-certified-professional-cloud-developer/Course-Presentation-GoogleCloudProfessionalCloudDeveloper-v2.pdf";

export const s15: Section = {
  id: "15-getting-started-with-google-cloud-run",
  number: "15",
  group: "serverless",
  videoCount: 7,
  estMinutes: 60,
  slideNotes: [
    { topic: { en: "Cloud Run builds on App Engine's decade of learnings", vi: "Cloud Run kế thừa hơn một thập kỷ App Engine" }, detail: { en: "Google positions Cloud Run as the newer alternative built upon over a decade of operational learnings from App Engine — both deploy from source or image and both scale to zero (except App Engine Flexible).", vi: "Google định vị Cloud Run là lựa chọn mới hơn, dựng trên hơn một thập kỷ kinh nghiệm vận hành App Engine — cả hai deploy từ source hoặc image và đều scale về 0 (trừ App Engine Flexible)." } },
    { topic: { en: "Cloud Run-only features vs App Engine", vi: "Tính năng riêng Cloud Run so với App Engine" }, detail: { en: "Cloud Run offers features App Engine does NOT: multi-region support and Committed Use Discounts (CUDs), plus faster startup and better cost efficiency for spiky traffic.", vi: "Cloud Run có tính năng App Engine KHÔNG có: hỗ trợ đa region và Committed Use Discounts (CUDs), cùng startup nhanh hơn và hiệu quả chi phí tốt hơn cho traffic giật cục." } },
    { topic: { en: "Compute Engine vs Cloud Run: flexibility vs responsibility", vi: "Compute Engine vs Cloud Run: linh hoạt vs trách nhiệm" }, detail: { en: "Compute Engine (IaaS) gives more flexibility but more responsibility — you choose the image, install software, pick hardware, manage certificates/firewalls/availability. Cloud Run (PaaS) trades flexibility for far less responsibility.", vi: "Compute Engine (IaaS) cho nhiều linh hoạt nhưng nhiều trách nhiệm — bạn chọn image, cài phần mềm, chọn hardware, quản lý certificate/firewall/availability. Cloud Run (PaaS) đánh đổi linh hoạt lấy ít trách nhiệm hơn nhiều." } },
    { topic: { en: "Cloud Run lets it build the image for you", vi: "Cloud Run có thể tự build image" }, detail: { en: "In the containerize step you can package your own image OR let Cloud Run build one from source using a Dockerfile or buildpacks — you don't have to build it yourself first.", vi: "Ở bước đóng container bạn có thể tự đóng image HOẶC để Cloud Run build từ source bằng Dockerfile hoặc buildpack — không bắt buộc tự build trước." } },
    { topic: { en: "Functions = source-to-deploy, no container management", vi: "Functions = source-to-deploy, không quản lý container" }, detail: { en: "Cloud Run Functions follow a source-to-deploy workflow: you deploy code directly and Google handles the underlying container work — ideal for lightweight event-driven logic like thumbnail generation on a Storage upload.", vi: "Cloud Run Functions theo quy trình source-to-deploy: bạn deploy code trực tiếp, Google lo phần container bên dưới — lý tưởng cho logic nhẹ hướng sự kiện như tạo thumbnail khi upload Storage." } },
    { topic: { en: "Worker Pools eliminate endpoint/LB overhead", vi: "Worker Pools loại bỏ chi phí endpoint/LB" }, detail: { en: "Worker Pools have no public HTTP endpoint and pull tasks directly from brokers (Pub/Sub Pull, Kafka), which optimizes cost by eliminating the overhead of public endpoints and load balancers.", vi: "Worker Pools không có endpoint HTTP công khai và kéo task trực tiếp từ broker (Pub/Sub Pull, Kafka), tối ưu chi phí bằng cách bỏ phần overhead của endpoint công khai và load balancer." } },
    { topic: { en: "Jobs integrate with Cloud Scheduler", vi: "Jobs tích hợp Cloud Scheduler" }, detail: { en: "Cloud Run Jobs are run-to-completion (execute a finite set of steps then cleanly shut down) and integrate with Cloud Scheduler for time-based runs like nightly backups or end-of-month reports.", vi: "Cloud Run Jobs là run-to-completion (chạy một loạt bước hữu hạn rồi tắt sạch) và tích hợp Cloud Scheduler để chạy theo lịch như sao lưu đêm hay báo cáo cuối tháng." } },
  ],
  scenarios: [
    { situation: { en: "Which is the newer, more flexible serverless option — App Engine or Cloud Run?", vi: "Đâu là lựa chọn serverless mới hơn, linh hoạt hơn — App Engine hay Cloud Run?" }, answer: { en: "Cloud Run", vi: "Cloud Run" }, why: { en: "Cloud Run is built upon over a decade of operational learnings from App Engine and adds features App Engine lacks (multi-region, CUDs).", vi: "Cloud Run dựng trên hơn một thập kỷ kinh nghiệm vận hành App Engine và bổ sung tính năng App Engine không có (đa region, CUDs)." } },
    { situation: { en: "Migrate an existing containerized application to Google Cloud with minimal effort.", vi: "Di chuyển một ứng dụng container hiện có lên Google Cloud với công sức tối thiểu." }, answer: { en: "Cloud Run", vi: "Cloud Run" }, why: { en: "Cloud Run runs any container with zero infrastructure management, so an existing image deploys directly.", vi: "Cloud Run chạy mọi container mà không cần quản lý hạ tầng, nên image hiện có deploy được ngay." } },
    { situation: { en: "Deploy a Knative-compatible application with zero infrastructure management.", vi: "Deploy một ứng dụng tương thích Knative mà không phải quản lý hạ tầng." }, answer: { en: "Cloud Run", vi: "Cloud Run" }, why: { en: "Cloud Run adheres to the open Knative standard, so Knative workloads run on it without infra ops.", vi: "Cloud Run tuân theo chuẩn mở Knative, nên workload Knative chạy trên đó mà không cần vận hành hạ tầng." } },
    { situation: { en: "Deploy a simple Python app with low or unpredictable traffic cost-effectively, without managing runtimes or web servers.", vi: "Deploy app Python đơn giản với traffic thấp hoặc khó đoán một cách tiết kiệm, không quản lý runtime hay web server." }, answer: { en: "Cloud Run", vi: "Cloud Run" }, why: { en: "Scale-to-zero plus pay-per-use means you pay nothing when idle and Google manages the runtime.", vi: "Scale-to-zero cộng trả-theo-dùng nghĩa là không tốn phí lúc rảnh và Google lo phần runtime." } },
    { situation: { en: "Build a web application, REST API, or handle streaming connections (WebSockets/gRPC).", vi: "Xây web app, REST API, hoặc xử lý kết nối streaming (WebSockets/gRPC)." }, answer: { en: "Cloud Run Service", vi: "Cloud Run Service" }, why: { en: "Services handle HTTP/HTTP2/gRPC/WebSockets with autoscaling and traffic splitting.", vi: "Service xử lý HTTP/HTTP2/gRPC/WebSockets với tự co giãn và chia traffic." } },
    { situation: { en: "Run a scheduled task like a daily cleanup script or report generation.", vi: "Chạy tác vụ theo lịch như script dọn dẹp hằng ngày hoặc tạo báo cáo." }, answer: { en: "Cloud Run Job (via Cloud Scheduler)", vi: "Cloud Run Job (qua Cloud Scheduler)" }, why: { en: "Jobs are run-to-completion and integrate with Cloud Scheduler for time-based runs.", vi: "Job là chạy-tới-hoàn-thành và tích hợp Cloud Scheduler để chạy theo thời gian." } },
    { situation: { en: "Deploy simple, event-driven lightweight logic without managing containers.", vi: "Deploy logic nhẹ hướng sự kiện đơn giản mà không quản lý container." }, answer: { en: "Cloud Run Function", vi: "Cloud Run Function" }, why: { en: "Functions follow a source-to-deploy workflow; Google handles the underlying container work.", vi: "Function theo quy trình source-to-deploy; Google lo phần container bên dưới." } },
  ],
  slideLink: SLIDE,
  title: {
    en: "Getting Started with Google Cloud Run",
    vi: "Bắt đầu với Google Cloud Run",
  },
  summary: {
    en: "Cloud Run is a fully-managed serverless platform that deploys CONTAINERS in seconds, built on the open Knative standard. You bring source code or a container image; Cloud Run builds (Dockerfile or buildpack), deploys, autoscales — including scale-to-zero — and you pay per use (CPU, memory, requests). It's language-neutral (any container), needs minimal ops, and is ideal for spiky traffic at minimum cost. Typical flow: containerize → push to Artifact Registry → deploy → split traffic across revisions. Cloud Run has four resource types — Services (web/APIs, HTTP/gRPC/WebSockets), Functions (event-driven single-purpose code), Jobs (run-to-completion / scheduled batch), and Worker Pools (pull-based background processing from Pub/Sub, Kafka). Hierarchy: Project → Service → Revision → Instance.",
    vi: "Cloud Run là nền tảng serverless được quản lý hoàn toàn, triển khai CONTAINER trong vài giây, dựng trên chuẩn mở Knative. Bạn đưa source code hoặc container image; Cloud Run build (Dockerfile hoặc buildpack), deploy, tự co giãn — kể cả scale-to-zero — và trả theo mức dùng (CPU, bộ nhớ, số request). Trung lập ngôn ngữ (mọi container), vận hành tối thiểu, lý tưởng cho lưu lượng giật cục với chi phí thấp nhất. Quy trình điển hình: đóng container → đẩy lên Artifact Registry → deploy → chia traffic giữa các revision. Cloud Run có bốn loại tài nguyên — Services (web/API, HTTP/gRPC/WebSockets), Functions (code đơn mục đích hướng sự kiện), Jobs (chạy-tới-hoàn-thành / batch theo lịch), và Worker Pools (xử lý nền kiểu pull từ Pub/Sub, Kafka). Phân cấp: Project → Service → Revision → Instance.",
  },
  simpleExplain: {
    en: `Imagine you packed your whole app into a lunchbox that already has everything it needs inside, so it runs the same anywhere. That lunchbox is a "container", and Cloud Run is a service that runs your lunchbox for you in seconds, without you having to own or babysit any computer.
The best part is it only wakes up when someone actually asks for something. No visitors? It goes fully to sleep and you pay zero. A sudden crowd? It instantly makes lots of copies to handle them, then goes back to sleep after. You only pay for the moments it is actually working.
Cloud Run also comes in four flavors depending on the job: one for normal websites and apps people visit, one for tiny tasks that fire when something happens (like making a small thumbnail right after a photo is uploaded), one for jobs that run once and finish (like a nightly cleanup), and one for quiet background workers that keep pulling tasks from a to-do list.`,
    vi: `Hãy hình dung bạn nhét cả ứng dụng vào một hộp cơm đã có sẵn mọi thứ bên trong, nên đặt đâu cũng chạy y hệt nhau. Cái hộp cơm đó gọi là "container", và Cloud Run là dịch vụ chạy hộp cơm của bạn chỉ trong vài giây, mà bạn chẳng cần sở hữu hay trông coi máy chủ nào.
Điểm hay nhất là nó chỉ thức dậy khi thật sự có người cần. Không ai ghé? Nó ngủ hẳn và bạn trả 0 đồng. Đột nhiên đông khách? Nó lập tức nhân ra nhiều bản để phục vụ, xong rồi lại ngủ. Bạn chỉ trả tiền cho đúng những lúc nó làm việc.
Cloud Run còn có bốn kiểu tuỳ việc: một kiểu cho website và app người ta vào xem, một kiểu cho việc nhỏ tự chạy khi có chuyện xảy ra (như tạo ảnh thu nhỏ ngay sau khi ai đó tải ảnh lên), một kiểu cho việc chạy một lần rồi xong (như dọn dẹp lúc nửa đêm), và một kiểu cho mấy "công nhân" thầm lặng chạy nền cứ liên tục lấy việc từ một danh sách.`,
  },
  deepDive: {
    what: {
      en: "Cloud Run is a fully-managed serverless platform that runs any CONTAINER in seconds, built on the open Knative standard. You give it source code or a container image, and it builds, deploys, autoscales (including scale-to-zero), and bills you only for what you use (CPU, memory, requests). It offers four resource types: Services, Functions, Jobs, and Worker Pools.",
      vi: "Cloud Run la nen tang serverless duoc quan ly hoan toan, chay moi CONTAINER trong vai giay, dung tren chuan mo Knative. Ban dua source code hoac container image, no build, deploy, tu co gian (ke ca scale-to-zero), va chi tinh tien theo muc dung (CPU, bo nho, request). No co bon loai tai nguyen: Services, Functions, Jobs va Worker Pools.",
    },
    why: {
      en: "Cloud Run removes all server management while still letting you run any language packaged as a container, so there is no vendor lock-in (Knative is portable). Scale-to-zero means you pay nothing when idle, which is ideal for spiky or unpredictable traffic. Compared to App Engine it adds multi-region support and Committed Use Discounts; compared to Compute Engine it removes almost all operational responsibility.",
      vi: "Cloud Run xoa bo moi viec quan ly server ma van cho ban chay moi ngon ngu duoc dong goi thanh container, nen khong bi khoa nha cung cap (Knative co tinh di dong). Scale-to-zero nghia la khong ton phi luc ranh, ly tuong cho traffic giat cuc hoac kho doan. So voi App Engine no them ho tro da region va Committed Use Discounts; so voi Compute Engine no bo gan het trach nhiem van hanh.",
    },
    when: {
      en: "Use a Service for web apps, REST APIs, or streaming (HTTP/gRPC/WebSockets); a Function for lightweight event-driven logic; a Job for run-to-completion or scheduled batch tasks; a Worker Pool for continuous pull-based background processing from Pub/Sub or Kafka. Pick Cloud Run when you want minimal ops and pay-per-use for containers. Avoid it when you need persistent stateful servers or low-level OS control — Compute Engine or GKE fits better.",
      vi: "Dung Service cho web app, REST API, hoac streaming (HTTP/gRPC/WebSockets); Function cho logic nhe huong su kien; Job cho tac vu chay-toi-hoan-thanh hoac batch theo lich; Worker Pool cho xu ly nen lien tuc kieu pull tu Pub/Sub hoac Kafka. Chon Cloud Run khi muon van hanh toi thieu va tra-theo-dung cho container. Tranh khi can server co trang thai ben vung hoac kiem soat OS muc thap — Compute Engine hoac GKE hop hon.",
    },
    how: {
      en: "The typical flow is: containerize your app (Dockerfile or buildpack) → push to Artifact Registry → deploy → split traffic across revisions. Deploy with gcloud run deploy NAME --image=IMAGE --region=REGION, or let Cloud Run build from source. The hierarchy is Project → Service → Revision → Instance: each deploy creates an immutable revision, and you split traffic between revisions for safe rollout and instant rollback.",
      vi: "Quy trinh dien hinh la: dong container app (Dockerfile hoac buildpack) → day len Artifact Registry → deploy → chia traffic giua cac revision. Deploy bang gcloud run deploy NAME --image=IMAGE --region=REGION, hoac de Cloud Run build tu source. Phan cap la Project → Service → Revision → Instance: moi lan deploy tao mot revision bat bien, va ban chia traffic giua cac revision de rollout an toan va rollback tuc thi.",
    },
    examples: [
      { en: "A startup deploys a containerized REST API as a Cloud Run Service that scales to zero overnight, so they pay nothing while no one is using it.", vi: "Mot startup deploy REST API dang container thanh Cloud Run Service tu scale ve 0 ban dem, nen khong ton phi khi khong ai dung." },
      { en: "A Cloud Run Function generates a thumbnail automatically every time a user uploads a photo to Cloud Storage.", vi: "Mot Cloud Run Function tu tao thumbnail moi khi user upload anh len Cloud Storage." },
      { en: "A nightly database backup runs as a Cloud Run Job triggered by Cloud Scheduler, executing to completion then shutting down.", vi: "Mot ban sao luu database hang dem chay duoi dang Cloud Run Job duoc Cloud Scheduler kich hoat, chay den hoan thanh roi tat." },
      { en: "A Worker Pool continuously pulls order messages from a Pub/Sub queue with no public endpoint or load balancer, optimizing cost.", vi: "Mot Worker Pool lien tuc keo message don hang tu hang doi Pub/Sub ma khong co endpoint cong khai hay load balancer, toi uu chi phi." },
      { en: "Deploying v2 with --no-traffic then update-traffic --to-revisions=LATEST=50 sends half the users to the new revision for a canary rollout.", vi: "Deploy v2 voi --no-traffic roi update-traffic --to-revisions=LATEST=50 gui mot nua user toi revision moi de canary." },
    ],
  },
  objectives: [
    { en: "Define Cloud Run (serverless containers on Knative) and its cost factors (CPU, memory, requests).", vi: "Định nghĩa Cloud Run (container serverless trên Knative) và yếu tố chi phí (CPU, bộ nhớ, request)." },
    { en: "Explain scale-to-zero and why Cloud Run suits spiky traffic at minimal cost.", vi: "Giải thích scale-to-zero và vì sao Cloud Run hợp lưu lượng giật cục với chi phí tối thiểu." },
    { en: "Compare Cloud Run with App Engine and Compute Engine.", vi: "So sánh Cloud Run với App Engine và Compute Engine." },
    { en: "List the typical steps: containerize → Artifact Registry → deploy → split traffic via revisions.", vi: "Liệt kê các bước điển hình: đóng container → Artifact Registry → deploy → chia traffic qua revision." },
    { en: "Choose between Services, Functions, Jobs, and Worker Pools for a workload.", vi: "Chọn giữa Services, Functions, Jobs và Worker Pools cho một workload." },
    { en: "Describe the hierarchy Project → Service → Revision → Instance.", vi: "Mô tả phân cấp Project → Service → Revision → Instance." },
  ],
  keyConcepts: [
    { term: "Cloud Run", en: "Fully-managed serverless platform to run containers, built on Knative. No infra management; pay per use.", vi: "Nền tảng serverless quản lý hoàn toàn để chạy container, dựng trên Knative. Không quản lý hạ tầng; trả theo mức dùng." },
    { term: "Knative", en: "Open standard for deploying & autoscaling containers; Cloud Run adheres to it (portability, no lock-in).", vi: "Chuẩn mở để deploy & tự co giãn container; Cloud Run tuân theo (di động, không khoá nhà cung cấp)." },
    { term: "Scale to zero", en: "When there are no requests, Cloud Run reduces instances to zero → you pay nothing for idle.", vi: "Khi không có request, Cloud Run giảm về 0 instance → không tốn phí lúc rảnh." },
    { term: "Artifact Registry", en: "Where you store container images (multiple versions). Deploy from here to Cloud Run.", vi: "Nơi lưu container image (nhiều phiên bản). Deploy từ đây lên Cloud Run." },
    { term: "Buildpack vs Dockerfile", en: "Cloud Run builds an image from source via a Dockerfile, or via buildpacks for supported languages (no Dockerfile needed).", vi: "Cloud Run dựng image từ source qua Dockerfile, hoặc qua buildpack cho ngôn ngữ được hỗ trợ (không cần Dockerfile)." },
    { term: "Revision", en: "A specific immutable version of a service. Multiple revisions coexist; split traffic between them for safe rollout/rollback.", vi: "Một phiên bản bất biến cụ thể của service. Nhiều revision cùng tồn tại; chia traffic giữa chúng để rollout/rollback an toàn." },
    { term: "Services", en: "For web apps/APIs handling HTTP/HTTP2/gRPC/WebSockets. Autoscale + scale-to-zero + traffic splitting.", vi: "Cho web/API xử lý HTTP/HTTP2/gRPC/WebSockets. Tự co giãn + scale-to-zero + chia traffic." },
    { term: "Functions", en: "Small single-purpose, event-driven code (e.g. respond to a Cloud Storage upload). Focus only on code.", vi: "Code nhỏ đơn mục đích, hướng sự kiện (vd phản hồi khi upload lên Cloud Storage). Chỉ tập trung vào code." },
    { term: "Jobs", en: "Run-to-completion tasks (batch, DB migration, nightly backup). Can be scheduled via Cloud Scheduler.", vi: "Tác vụ chạy-tới-hoàn-thành (batch, migrate DB, sao lưu đêm). Có thể lên lịch qua Cloud Scheduler." },
    { term: "Worker Pools", en: "Continuous background workers that PULL from a message broker (Pub/Sub, Kafka). No public endpoint / load balancer needed.", vi: "Worker nền liên tục, KÉO (pull) từ message broker (Pub/Sub, Kafka). Không cần endpoint công khai / load balancer." },
  ],
  handsOn: [
    { en: "Deploy a sample container as a Cloud Run service (allow unauthenticated for the demo).", vi: "Triển khai container mẫu thành Cloud Run service (cho phép truy cập không xác thực để demo).", cmd: "gcloud run deploy hello --image=gcr.io/cloudrun/hello --region=us-central1 --allow-unauthenticated" },
    { en: "Configure autoscaling with scale-to-zero (min 0, max 10).", vi: "Cấu hình tự co giãn với scale-to-zero (min 0, max 10).", cmd: "gcloud run services update hello --min-instances=0 --max-instances=10 --region=us-central1" },
    { en: "Deploy a new revision and split traffic 50/50 for a canary rollout.", vi: "Triển khai revision mới và chia traffic 50/50 để canary.", cmd: "gcloud run deploy hello --image=gcr.io/cloudrun/hello --region=us-central1 --no-traffic --tag=v2\ngcloud run services update-traffic hello --to-revisions=LATEST=50 --region=us-central1" },
    { en: "Deploy a Cloud Run Job and execute it (run-to-completion).", vi: "Triển khai Cloud Run Job và chạy nó (chạy-tới-hoàn-thành).", cmd: "gcloud run jobs create my-job --image=gcr.io/my-proj/batch --region=us-central1\ngcloud run jobs execute my-job --region=us-central1" },
    { en: "Clean up to avoid charges.", vi: "Dọn dẹp để tránh phát sinh phí.", cmd: "gcloud run services delete hello --region=us-central1" },
  ],
  examTips: [
    { en: "'Newer, more flexible serverless option vs App Engine' / 'spiky traffic at minimum cost' / 'migrate a container with minimal effort' / 'Knative-compatible' → Cloud Run.", vi: "'Lựa chọn serverless mới, linh hoạt hơn App Engine' / 'lưu lượng giật cục chi phí tối thiểu' / 'di chuyển container ít công sức' / 'tương thích Knative' → Cloud Run." },
    { en: "Pick the right resource type: web/API=Service; respond-to-event=Function; run-to-completion/scheduled batch=Job; pull from Pub/Sub/Kafka=Worker Pool.", vi: "Chọn đúng loại tài nguyên: web/API=Service; phản hồi sự kiện=Function; batch chạy-tới-hoàn-thành/theo lịch=Job; kéo từ Pub/Sub/Kafka=Worker Pool." },
    { en: "Compute Engine = IaaS (you manage everything); Cloud Run = PaaS/serverless (least responsibility). App Engine Standard scales to zero; App Engine Flexible needs ≥1 instance.", vi: "Compute Engine = IaaS (bạn quản lý mọi thứ); Cloud Run = PaaS/serverless (ít trách nhiệm nhất). App Engine Standard scale-to-zero; App Engine Flexible cần ≥1 instance." },
    { en: "Remember the hierarchy Project → Service → Revision → Instance; revisions enable traffic splitting & instant rollback.", vi: "Nhớ phân cấp Project → Service → Revision → Instance; revision cho phép chia traffic & rollback tức thì." },
  ],
  mindmap: {
    en: `# Cloud Run
## What
- Serverless containers, built on Knative
- Deploy in seconds, pay per use
- Cost: CPU + memory + requests
- Scale to zero
- Language-neutral, minimal ops
## vs Others
- vs App Engine: newer, faster startup, cheaper for spiky
- vs Compute Engine: PaaS vs IaaS (less responsibility)
## Steps
- 1. Containerize (Dockerfile / buildpack)
- 2. Push to Artifact Registry
- 3. Deploy to Cloud Run
- 4. Split traffic across revisions
## Resource types
- Services → web / APIs (HTTP, gRPC, WS)
- Functions → event-driven single-purpose
- Jobs → run-to-completion / scheduled
- Worker Pools → pull from Pub/Sub, Kafka
## Hierarchy
- Project → Service → Revision → Instance`,
    vi: `# Cloud Run
## Là gì
- Container serverless, dựng trên Knative
- Deploy trong vài giây, trả theo dùng
- Chi phí: CPU + bộ nhớ + request
- Scale về 0
- Trung lập ngôn ngữ, vận hành tối thiểu
## So với cái khác
- vs App Engine: mới hơn, startup nhanh hơn, rẻ hơn cho traffic giật cục
- vs Compute Engine: PaaS vs IaaS (ít trách nhiệm hơn)
## Các bước
- 1. Đóng container (Dockerfile / buildpack)
- 2. Đẩy lên Artifact Registry
- 3. Deploy lên Cloud Run
- 4. Chia traffic giữa các revision
## Loại tài nguyên
- Services → web / API (HTTP, gRPC, WS)
- Functions → đơn mục đích hướng sự kiện
- Jobs → chạy-tới-hoàn-thành / theo lịch
- Worker Pools → kéo từ Pub/Sub, Kafka
## Phân cấp
- Project → Service → Revision → Instance`,
  },
  comparison: {
    title: { en: "Cloud Run resource types", vi: "Các loại tài nguyên Cloud Run" },
    columns: [
      { en: "Type", vi: "Loại" },
      { en: "Use for", vi: "Dùng cho" },
      { en: "Example", vi: "Ví dụ" },
    ],
    rows: [
      { cells: [{ en: "Service", vi: "Service" }, { en: "Web apps, REST APIs, streaming (HTTP/gRPC/WS)", vi: "Web app, REST API, streaming (HTTP/gRPC/WS)" }, { en: "E-commerce backend, microservice", vi: "Backend TMĐT, microservice" }] },
      { cells: [{ en: "Function", vi: "Function" }, { en: "Single-purpose, event-driven logic", vi: "Logic đơn mục đích, hướng sự kiện" }, { en: "Thumbnail on Cloud Storage upload", vi: "Tạo thumbnail khi upload Cloud Storage" }] },
      { cells: [{ en: "Job", vi: "Job" }, { en: "Run-to-completion / scheduled batch", vi: "Chạy-tới-hoàn-thành / batch theo lịch" }, { en: "Nightly backup, DB migration, reports", vi: "Sao lưu đêm, migrate DB, báo cáo" }] },
      { cells: [{ en: "Worker Pool", vi: "Worker Pool" }, { en: "Continuous pull-based background work", vi: "Xử lý nền liên tục kiểu pull" }, { en: "Consume Pub/Sub or Kafka messages", vi: "Tiêu thụ message Pub/Sub hoặc Kafka" }] },
    ],
  },
  quiz: [
    {
      q: { en: "You must host a containerized app with highly spiky traffic at absolute minimum cost, no infra management. Which service?", vi: "Bạn cần host app container với lưu lượng giật cục mạnh, chi phí tối thiểu tuyệt đối, không quản lý hạ tầng. Dịch vụ nào?" },
      options: [
        { en: "Compute Engine", vi: "Compute Engine" },
        { en: "Cloud Run", vi: "Cloud Run" },
        { en: "GKE Standard", vi: "GKE Standard" },
        { en: "App Engine Flexible", vi: "App Engine Flexible" },
      ],
      answer: 1,
      explain: { en: "Scale-to-zero + pay-per-use makes Cloud Run ideal for spiky traffic at minimum cost.", vi: "Scale-to-zero + trả theo dùng khiến Cloud Run lý tưởng cho lưu lượng giật cục, chi phí tối thiểu." },
    },
    {
      q: { en: "You need to run continuous background workers that PULL messages from Pub/Sub. Which Cloud Run resource type?", vi: "Bạn cần worker nền chạy liên tục để KÉO message từ Pub/Sub. Loại tài nguyên Cloud Run nào?" },
      options: [
        { en: "Service", vi: "Service" },
        { en: "Function", vi: "Function" },
        { en: "Job", vi: "Job" },
        { en: "Worker Pool", vi: "Worker Pool" },
      ],
      answer: 3,
      explain: { en: "Worker Pools are for continuous pull-based processing from a message broker — no endpoint/LB needed.", vi: "Worker Pools dành cho xử lý liên tục kiểu pull từ message broker — không cần endpoint/LB." },
    },
    {
      q: { en: "What enables traffic splitting and instant rollback in Cloud Run?", vi: "Điều gì cho phép chia traffic và rollback tức thì trong Cloud Run?" },
      options: [
        { en: "Instances", vi: "Instance" },
        { en: "Revisions", vi: "Revision" },
        { en: "Projects", vi: "Project" },
        { en: "Buildpacks", vi: "Buildpack" },
      ],
      answer: 1,
      explain: { en: "Each deploy creates a revision; multiple revisions coexist and you split traffic between them.", vi: "Mỗi lần deploy tạo một revision; nhiều revision cùng tồn tại và bạn chia traffic giữa chúng." },
    },
    {
      q: { en: "A run-to-completion nightly database backup should use which Cloud Run type?", vi: "Sao lưu database hằng đêm kiểu chạy-tới-hoàn-thành nên dùng loại Cloud Run nào?" },
      options: [
        { en: "Service", vi: "Service" },
        { en: "Job (via Cloud Scheduler)", vi: "Job (qua Cloud Scheduler)" },
        { en: "Worker Pool", vi: "Worker Pool" },
        { en: "Function", vi: "Function" },
      ],
      answer: 1,
      explain: { en: "Run-to-completion + scheduled = Cloud Run Job triggered by Cloud Scheduler.", vi: "Chạy-tới-hoàn-thành + theo lịch = Cloud Run Job kích hoạt bởi Cloud Scheduler." },
    },
  ],
  flashcards: [
    { front: { en: "Cloud Run in one line", vi: "Cloud Run trong một câu" }, back: { en: "Fully-managed serverless platform to run containers (on Knative), pay per use, scale to zero.", vi: "Nền tảng serverless quản lý hoàn toàn để chạy container (trên Knative), trả theo dùng, scale to zero." } },
    { front: { en: "Cloud Run cost factors", vi: "Yếu tố chi phí Cloud Run" }, back: { en: "CPU + memory + number of requests", vi: "CPU + bộ nhớ + số lượng request" } },
    { front: { en: "Typical Cloud Run flow", vi: "Quy trình Cloud Run điển hình" }, back: { en: "Containerize → Artifact Registry → Deploy → Split traffic across revisions", vi: "Đóng container → Artifact Registry → Deploy → Chia traffic qua revision" } },
    { front: { en: "Service vs Function vs Job vs Worker Pool", vi: "Service vs Function vs Job vs Worker Pool" }, back: { en: "Web/API · event-driven · run-to-completion · pull background work", vi: "Web/API · hướng sự kiện · chạy-tới-hoàn-thành · xử lý nền kiểu pull" } },
    { front: { en: "Cloud Run hierarchy", vi: "Phân cấp Cloud Run" }, back: { en: "Project → Service → Revision → Instance", vi: "Project → Service → Revision → Instance" } },
    { front: { en: "Cloud Run vs Compute Engine", vi: "Cloud Run vs Compute Engine" }, back: { en: "Cloud Run = PaaS/serverless (least responsibility); Compute Engine = IaaS (you manage all).", vi: "Cloud Run = PaaS/serverless (ít trách nhiệm nhất); Compute Engine = IaaS (bạn quản lý tất cả)." } },
  ],
};
