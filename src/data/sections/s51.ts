import type { Section } from "../../types";

const SLIDE =
  "https://github.com/in28minutes/course-material/raw/main/14-google-certified-professional-cloud-developer/Course-Presentation-GoogleCloudProfessionalCloudDeveloper-v2.pdf";

export const s51: Section = {
  id: "51-course-updates-new-exam-guide-october-2022",
  number: "51",
  group: "exam",
  videoCount: 5,
  estMinutes: 35,
  slideNotes: [
    { topic: { en: "AI Hypercomputer", vi: "AI Hypercomputer" }, detail: { en: "A supercomputing architecture optimized for AI that combines Google's custom TPUs with NVIDIA GPUs (run via GKE or GCE) and supports PyTorch, JAX and Keras. It removes the networking/compute bottlenecks of traditional data centers for training large generative AI models.", vi: "Kiến trúc siêu máy tính tối ưu cho AI, kết hợp TPU tuỳ chỉnh của Google với GPU NVIDIA (chạy qua GKE hoặc GCE) và hỗ trợ PyTorch, JAX, Keras. Nó loại bỏ nút thắt mạng/compute của data center truyền thống khi huấn luyện mô hình Gen AI lớn." } },
    { topic: { en: "Gemini Code Assist vs Cloud Assist", vi: "Gemini Code Assist vs Cloud Assist" }, detail: { en: "Gemini Code Assist is an AI coding partner that lives in your IDE (VS Code, JetBrains) for code generation, refactoring and bug fixing. Gemini Cloud Assist is an AI operations expert helping across the lifecycle: design, deployment, troubleshooting and cost optimization.", vi: "Gemini Code Assist là đối tác lập trình AI nằm trong IDE (VS Code, JetBrains) để sinh code, refactor và sửa bug. Gemini Cloud Assist là chuyên gia vận hành AI hỗ trợ toàn vòng đời: thiết kế, triển khai, khắc phục sự cố và tối ưu chi phí." } },
    { topic: { en: "Dialogflow virtual agents", vi: "Virtual agent của Dialogflow" }, detail: { en: "Dialogflow builds conversational virtual agents that handle complex multi-turn conversations (e.g. ordering a pizza, checking a balance) via a drag-and-drop visual flow builder, deployable to web, mobile and phone channels to resolve customer issues without a human.", vi: "Dialogflow xây virtual agent hội thoại xử lý các cuộc trò chuyện nhiều lượt phức tạp (vd đặt pizza, kiểm tra số dư) qua trình thiết kế luồng kéo-thả, triển khai lên kênh web, mobile và điện thoại để giải quyết vấn đề khách hàng không cần con người." } },
    { topic: { en: "Customer Engagement Suite (CCaaS)", vi: "Customer Engagement Suite (CCaaS)" }, detail: { en: "An AI-first contact center suite with Conversational Agents (24/7 AI), Agent Assist (AI 'whispers' answers to human agents in real time), and Conversational Insights (sentiment/trend analytics). CCaaS delivers all contact-center functions — voice, chat, email, AI, analytics — over the internet.", vi: "Bộ contact center ưu tiên AI gồm Conversational Agents (AI 24/7), Agent Assist (AI 'nhắc' câu trả lời cho nhân viên theo thời gian thực) và Conversational Insights (phân tích cảm xúc/xu hướng). CCaaS cung cấp mọi chức năng contact center — thoại, chat, email, AI, analytics — qua internet." } },
    { topic: { en: "Gemini Enterprise & grounding", vi: "Gemini Enterprise & grounding" }, detail: { en: "Gemini Enterprise provides AI Agents that take action and automate multi-step workflows (not just chat) and NotebookLM, a research assistant grounded in YOUR documents. 'Grounded' means answers come only from the sources you provide; your data stays private and is never used to train public models.", vi: "Gemini Enterprise cung cấp AI Agent biết hành động và tự động hoá quy trình nhiều bước (không chỉ chat) và NotebookLM, trợ lý nghiên cứu grounded trên TÀI LIỆU của bạn. 'Grounded' nghĩa là câu trả lời chỉ dựa trên nguồn bạn cung cấp; dữ liệu của bạn riêng tư và không bao giờ dùng để huấn luyện mô hình công khai." } },
    { topic: { en: "Grounding keeps generic AI relevant", vi: "Grounding giúp AI chung trở nên phù hợp" }, detail: { en: "The recurring problem the slide raises is that generic AI doesn't know your company's data or workflows. Enterprise-grade tools solve this by grounding responses in your own data, giving accurate, context-specific answers while keeping data private.", vi: "Vấn đề lặp lại slide nêu là AI chung không biết dữ liệu hay quy trình của công ty bạn. Công cụ cấp doanh nghiệp giải quyết bằng cách grounding câu trả lời trên dữ liệu của chính bạn, cho câu trả lời chính xác, đúng ngữ cảnh mà vẫn giữ dữ liệu riêng tư." } },
  ],
  scenarios: [
    { situation: { en: "An app running on a Compute Engine VM needs permission to read and write objects in a Cloud Storage bucket.", vi: "Một app chạy trên Compute Engine VM cần quyền đọc và ghi object trong một bucket Cloud Storage." }, answer: { en: "Cloud IAM (service account attached to the VM)", vi: "Cloud IAM (service account gắn vào VM)" }, why: { en: "This is workload access to a GCP resource, not end-user login. Cloud IAM with a service account grants the resource permissions; Identity Platform is only for your app's end users.", vi: "Đây là workload truy cập tài nguyên GCP, không phải đăng nhập người dùng cuối. Cloud IAM với service account cấp quyền tài nguyên; Identity Platform chỉ dành cho người dùng cuối của app." } },
    { situation: { en: "Your e-commerce web app must let customers sign up and log in with email/password or their Facebook account, with MFA.", vi: "App web thương mại của bạn phải cho khách hàng đăng ký và đăng nhập bằng email/mật khẩu hoặc tài khoản Facebook, có MFA." }, answer: { en: "Identity Platform (CIAM)", vi: "Identity Platform (CIAM)" }, why: { en: "End-user authentication for your application (sign-up/sign-in, social login, MFA) is exactly CIAM. It is the upgrade from Firebase Authentication Legacy and integrates with IAP.", vi: "Xác thực người dùng cuối cho ứng dụng của bạn (sign-up/sign-in, social login, MFA) chính là CIAM. Đây là bản nâng cấp từ Firebase Authentication Legacy và tích hợp IAP." } },
    { situation: { en: "Every time a file lands in a Cloud Storage bucket, you must run image-processing code on Cloud Run, with no servers to manage.", vi: "Mỗi khi một file đáp vào bucket Cloud Storage, bạn phải chạy code xử lý ảnh trên Cloud Run, không phải quản lý server." }, answer: { en: "Eventarc (direct trigger from Cloud Storage → Cloud Run)", vi: "Eventarc (trigger trực tiếp từ Cloud Storage → Cloud Run)" }, why: { en: "Eventarc wires an event provider to a destination, backed by Pub/Sub. Cloud Storage object-finalize is a direct event, giving loose coupling and no infrastructure to manage.", vi: "Eventarc nối event provider tới destination, dựa trên Pub/Sub. Object-finalize của Cloud Storage là event trực tiếp, cho loose coupling và không phải quản lý hạ tầng." } },
    { situation: { en: "You must trigger a workflow whenever someone deletes a Compute Engine instance, but Compute Engine has no direct Eventarc event for delete.", vi: "Bạn phải trigger một workflow mỗi khi ai đó xoá một instance Compute Engine, nhưng Compute Engine không có event Eventarc trực tiếp cho thao tác xoá." }, answer: { en: "Eventarc indirect trigger via Cloud Audit Logs", vi: "Eventarc trigger gián tiếp qua Cloud Audit Logs" }, why: { en: "Almost all GCP services lack direct events but emit Cloud Audit Logs. Eventarc listens on the audit-log entry (e.g. v1.compute.instances.delete) to fire the trigger.", vi: "Gần như mọi dịch vụ GCP không có event trực tiếp nhưng đều phát Cloud Audit Logs. Eventarc lắng nghe bản ghi audit-log (vd v1.compute.instances.delete) để kích hoạt trigger." } },
    { situation: { en: "Your microservices run partly on GCP and partly in your own data center; you want one standard to collect logs, metrics and traces from all of them.", vi: "Các microservice của bạn chạy một phần trên GCP và một phần trong data center riêng; bạn muốn một chuẩn để thu logs, metrics và traces từ tất cả." }, answer: { en: "OpenTelemetry (instrument code + libraries)", vi: "OpenTelemetry (instrument code + thư viện)" }, why: { en: "OpenTelemetry (CNCF) is the single open standard for the three observability pillars across any cloud or on-prem and any language; CloudEvents standardizes event format, not telemetry.", vi: "OpenTelemetry (CNCF) là chuẩn mở duy nhất cho ba trụ cột observability xuyên mọi cloud hoặc on-prem và mọi ngôn ngữ; CloudEvents chuẩn hoá định dạng event, không phải telemetry." } },
    { situation: { en: "The movie service must call the customer service without hard-coding its URL, even when the customer service moves location.", vi: "Movie service phải gọi customer service mà không hard-code URL, kể cả khi customer service đổi vị trí." }, answer: { en: "Service Directory (managed service discovery)", vi: "Service Directory (service discovery có quản lý)" }, why: { en: "Service Directory is GCP's single place to publish, discover and connect services (DNS/HTTP/gRPC), removing hard-coded URLs so services find each other dynamically.", vi: "Service Directory là một nơi duy nhất của GCP để publish, discover và kết nối dịch vụ (DNS/HTTP/gRPC), loại bỏ URL hard-code để các dịch vụ tìm nhau động." } },
  ],
  slideLink: SLIDE,
  title: {
    en: "Course Updates - New Exam Guide (October 2022)",
    vi: "Cập nhật khoá học - Exam Guide mới (10/2022)",
  },
  summary: {
    en: "The October 2022 exam-guide update adds several services to know. Identity Platform is Customer IAM (CIAM): authentication/authorization for END USERS of your web/mobile apps (SAML, OIDC, email/password, phone, social logins, MFA, sign-up/sign-in) — distinct from Cloud IAM, which controls employees/partners accessing Google Cloud RESOURCES. It is the upgrade from Firebase Authentication Legacy and integrates with Identity-Aware Proxy. Event-driven architecture lets microservices react to events for loose coupling, flexible orchestration, resiliency (retries) and async processing; CloudEvents (a CNCF spec) standardizes event format across platforms/languages. Eventarc implements event-driven architectures on GCP: it connects an event provider (direct from a service like Cloud Storage/Pub/Sub, or indirect via Cloud Audit Logs) to an event destination (Cloud Functions, Cloud Run, GKE, Workflows) using Pub/Sub under the hood. Observability = measuring internal state from outputs (logs, metrics, traces); OpenTelemetry (CNCF) is the open standard to collect/export them across clouds. Service Directory is GCP's managed service discovery — one place to publish, discover and connect services (DNS/HTTP/gRPC).",
    vi: "Bản cập nhật exam guide tháng 10/2022 bổ sung vài dịch vụ cần biết. Identity Platform là Customer IAM (CIAM): xác thực/uỷ quyền cho NGƯỜI DÙNG CUỐI của app web/mobile (SAML, OIDC, email/mật khẩu, số điện thoại, đăng nhập social, MFA, sign-up/sign-in) — khác Cloud IAM vốn kiểm soát nhân viên/đối tác truy cập TÀI NGUYÊN Google Cloud. Nó là bản nâng cấp từ Firebase Authentication Legacy và tích hợp với Identity-Aware Proxy. Kiến trúc hướng sự kiện cho phép microservice phản ứng theo event để loose coupling, điều phối linh hoạt, resiliency (retry) và xử lý bất đồng bộ; CloudEvents (spec của CNCF) chuẩn hoá định dạng event xuyên nền tảng/ngôn ngữ. Eventarc triển khai kiến trúc hướng sự kiện trên GCP: nối event provider (trực tiếp từ dịch vụ như Cloud Storage/Pub/Sub, hoặc gián tiếp qua Cloud Audit Logs) tới event destination (Cloud Functions, Cloud Run, GKE, Workflows), dùng Pub/Sub bên dưới. Observability = đo trạng thái nội bộ từ output (logs, metrics, traces); OpenTelemetry (CNCF) là chuẩn mở để thu/xuất chúng xuyên cloud. Service Directory là service discovery có quản lý của GCP — một nơi để publish, discover và kết nối dịch vụ (DNS/HTTP/gRPC).",
  },
  simpleExplain: {
    en: `Imagine your app is a big amusement park.
There are two totally different kinds of "who are you?" checks. One is for the staff who run the rides (employees) being allowed into the control rooms — that is Cloud IAM. The other is for the customers buying tickets at the gate (your app users logging in with email, Google, or Facebook) — that is Identity Platform. Same idea (proving who you are), but different crowds.
Now, "event-driven" just means the rides do not stand around phoning each other; instead a little bell rings ("a photo got uploaded!") and whoever cares jumps into action. Eventarc is the park's bell-and-wire system that connects "something happened here" to "so do that there", and it never gets stuck even if one ride is busy.
Observability is like having cameras, thermometers, and a logbook all over the park so you can spot trouble early; OpenTelemetry is the one standard plug so every gadget speaks the same language.
And Service Directory is the park map and info desk: instead of memorizing where every booth is, you just ask the desk and it tells you the current spot.`,
    vi: `Hãy tưởng tượng app của bạn là một công viên giải trí lớn.
Có hai kiểu kiểm tra "bạn là ai?" hoàn toàn khác nhau. Một kiểu dành cho nhân viên vận hành trò chơi được phép vào phòng điều khiển — đó là Cloud IAM. Kiểu kia dành cho khách mua vé ở cổng (người dùng app của bạn đăng nhập bằng email, Google hay Facebook) — đó là Identity Platform. Cùng ý tưởng (chứng minh bạn là ai), nhưng khác đối tượng.
"Hướng sự kiện" nghĩa là các trò chơi không đứng gọi điện cho nhau, mà cứ có chuông reng lên ("vừa có ảnh được tải lên!") thì ai quan tâm sẽ nhảy vào làm việc. Eventarc là hệ thống chuông-và-dây của công viên, nối "có chuyện xảy ra ở đây" với "vậy thì làm việc kia ở đó", và không bao giờ kẹt dù một trò đang bận.
Observability giống như gắn camera, nhiệt kế và sổ ghi chép khắp công viên để phát hiện sự cố sớm; OpenTelemetry là cái phích cắm chuẩn để mọi thiết bị nói cùng một ngôn ngữ.
Còn Service Directory là tấm bản đồ kèm quầy thông tin: thay vì phải nhớ mọi gian hàng ở đâu, bạn chỉ cần hỏi quầy và nó cho biết vị trí hiện tại.`,
  },
  deepDive: {
    what: {
      en: "This section covers the services added by the October 2022 exam-guide update: Identity Platform (Customer IAM for your app's end users), event-driven architecture with CloudEvents and Eventarc, observability with OpenTelemetry, and Service Directory for managed service discovery. It is a synthesis of newer GCP building blocks that the refreshed exam expects you to recognize by keyword.",
      vi: "Phần này nói về các dịch vụ được thêm trong bản cập nhật exam guide tháng 10/2022: Identity Platform (Customer IAM cho người dùng cuối của app), kiến trúc hướng sự kiện với CloudEvents và Eventarc, observability với OpenTelemetry, và Service Directory cho service discovery có quản lý. Đây là tổng hợp các thành phần GCP mới hơn mà đề thi cập nhật mong bạn nhận diện được qua từ khoá.",
    },
    why: {
      en: "Each service solves a distinct modern problem: Identity Platform handles customer sign-in (social, MFA) so you don't build auth yourself; Eventarc lets microservices react to events with loose coupling and no servers to manage; OpenTelemetry gives one observability standard across any cloud or language; Service Directory removes hard-coded URLs. The exam tests whether you pick the right tool, and especially whether you can tell Cloud IAM apart from Identity Platform.",
      vi: "Mỗi dịch vụ giải một bài toán hiện đại riêng: Identity Platform lo đăng nhập khách hàng (social, MFA) để bạn không phải tự xây auth; Eventarc cho microservice phản ứng theo event với loose coupling và không phải quản lý server; OpenTelemetry cho một chuẩn observability xuyên mọi cloud hay ngôn ngữ; Service Directory loại bỏ URL hard-code. Đề thi kiểm tra bạn chọn đúng công cụ, đặc biệt là phân biệt được Cloud IAM với Identity Platform.",
    },
    when: {
      en: "Use Identity Platform when your APP's end users log in (not for workload-to-resource access — that is Cloud IAM with a service account). Use Eventarc when something happening in one service must trigger Cloud Run/Functions/GKE/Workflows. Use OpenTelemetry when you need logs/metrics/traces across hybrid or multi-cloud, and Service Directory when services must find each other dynamically. Do NOT reach for Identity Platform to grant a VM access to a bucket.",
      vi: "Dùng Identity Platform khi NGƯỜI DÙNG CUỐI của app đăng nhập (không phải cho workload truy cập tài nguyên — đó là Cloud IAM với service account). Dùng Eventarc khi một sự việc ở dịch vụ này phải trigger Cloud Run/Functions/GKE/Workflows. Dùng OpenTelemetry khi cần logs/metrics/traces xuyên hybrid hoặc multi-cloud, và Service Directory khi các dịch vụ phải tìm nhau động. KHÔNG dùng Identity Platform để cấp cho VM quyền truy cập bucket.",
    },
    how: {
      en: "Enable Identity Platform and add providers (email, Google, Facebook, SAML/OIDC) with MFA, integrating with Identity-Aware Proxy. Create Eventarc triggers with gcloud eventarc triggers create, choosing a direct event filter (e.g. storage object finalized) or an indirect one via Cloud Audit Logs (serviceName + methodName). For observability, add OpenTelemetry libraries and instrument your code so any compatible backend shows the telemetry. For discovery, register namespaces/services in Service Directory and resolve them via DNS/HTTP/gRPC.",
      vi: "Bật Identity Platform và thêm provider (email, Google, Facebook, SAML/OIDC) kèm MFA, tích hợp với Identity-Aware Proxy. Tạo Eventarc trigger bằng gcloud eventarc triggers create, chọn event filter trực tiếp (vd storage object finalized) hoặc gián tiếp qua Cloud Audit Logs (serviceName + methodName). Cho observability, thêm thư viện OpenTelemetry và instrument code để backend tương thích nào cũng hiển thị telemetry. Cho discovery, đăng ký namespace/service trong Service Directory và resolve qua DNS/HTTP/gRPC.",
    },
    examples: [
      { en: "An e-commerce app needs customers to sign up with email/password or Facebook plus MFA → Identity Platform (CIAM).", vi: "Một app thương mại điện tử cần khách hàng đăng ký bằng email/mật khẩu hoặc Facebook kèm MFA → Identity Platform (CIAM)." },
      { en: "A VM-based app needs read/write on a Cloud Storage bucket → Cloud IAM with a service account attached to the VM, not Identity Platform.", vi: "Một app trên VM cần đọc/ghi một bucket Cloud Storage → Cloud IAM với service account gắn vào VM, không phải Identity Platform." },
      { en: "Run image processing on Cloud Run every time a file lands in a bucket → Eventarc direct trigger (storage object finalized).", vi: "Chạy xử lý ảnh trên Cloud Run mỗi khi một file đáp vào bucket → Eventarc trigger trực tiếp (storage object finalized)." },
      { en: "Trigger a workflow when a Compute Engine instance is deleted (no direct event) → Eventarc indirect trigger via Cloud Audit Logs (v1.compute.instances.delete).", vi: "Trigger workflow khi một instance Compute Engine bị xoá (không có event trực tiếp) → Eventarc trigger gián tiếp qua Cloud Audit Logs (v1.compute.instances.delete)." },
      { en: "Collect logs, metrics and traces from services running both on GCP and on-prem with one standard → OpenTelemetry; one place to find a service without hard-coding its URL → Service Directory.", vi: "Thu logs, metrics và traces từ dịch vụ chạy cả trên GCP và on-prem bằng một chuẩn → OpenTelemetry; một nơi để tìm dịch vụ mà không hard-code URL → Service Directory." },
    ],
  },
  objectives: [
    { en: "Distinguish Cloud IAM (employees/partners → GCP resources) from Identity Platform (end users → your apps).", vi: "Phân biệt Cloud IAM (nhân viên/đối tác → tài nguyên GCP) với Identity Platform (người dùng cuối → app của bạn)." },
    { en: "Explain event-driven architecture benefits and the role of CloudEvents.", vi: "Giải thích lợi ích kiến trúc hướng sự kiện và vai trò của CloudEvents." },
    { en: "Describe Eventarc: event provider (direct vs indirect/Audit Logs) → destination, backed by Pub/Sub.", vi: "Mô tả Eventarc: event provider (trực tiếp vs gián tiếp/Audit Logs) → destination, dựa trên Pub/Sub." },
    { en: "Define observability (logs/metrics/traces) and OpenTelemetry as the open collection standard.", vi: "Định nghĩa observability (logs/metrics/traces) và OpenTelemetry là chuẩn thu thập mở." },
    { en: "Identify Service Directory as GCP's managed service-discovery solution.", vi: "Nhận diện Service Directory là giải pháp service discovery có quản lý của GCP." },
  ],
  keyConcepts: [
    { term: "Identity Platform (CIAM)", en: "Customer Identity and Access Management: authentication/authorization for END USERS of your web/mobile apps. Methods: SAML, OIDC, email/password, phone, social (Google/Facebook/Twitter), MFA, sign-up/sign-in. Upgrade from Firebase Authentication Legacy; integrates with Identity-Aware Proxy.", vi: "Quản lý định danh & truy cập khách hàng: xác thực/uỷ quyền cho NGƯỜI DÙNG CUỐI của app web/mobile. Phương thức: SAML, OIDC, email/mật khẩu, số điện thoại, social (Google/Facebook/Twitter), MFA, sign-up/sign-in. Nâng cấp từ Firebase Authentication Legacy; tích hợp Identity-Aware Proxy." },
    { term: "Cloud IAM vs Identity Platform", en: "Cloud IAM = employees/partners accessing Google Cloud RESOURCES (members, roles, policies, service accounts). Identity Platform = your application's END USERS. App-on-VM needs Cloud Storage → Cloud IAM (service account). Manage app sign-up/login/social → Identity Platform.", vi: "Cloud IAM = nhân viên/đối tác truy cập TÀI NGUYÊN Google Cloud (member, role, policy, service account). Identity Platform = NGƯỜI DÙNG CUỐI của ứng dụng. App-trên-VM cần Cloud Storage → Cloud IAM (service account). Quản lý sign-up/login/social của app → Identity Platform." },
    { term: "Event-driven architecture", en: "Microservices react to events instead of calling each other directly. Benefits: loose coupling (services don't know each other), flexible orchestration (many services consume one event), resiliency (events retried on failure), asynchronous (publisher doesn't wait).", vi: "Microservice phản ứng theo event thay vì gọi trực tiếp nhau. Lợi ích: loose coupling (dịch vụ không biết nhau), điều phối linh hoạt (nhiều dịch vụ tiêu thụ một event), resiliency (event được retry khi lỗi), bất đồng bộ (bên publish không phải chờ)." },
    { term: "CloudEvents", en: "A CNCF spec for describing event data in a standard way across platforms (AWS/Azure/GCP/on-prem) and languages. Benefits: consistency, standardization (common tooling/libraries), portability.", vi: "Spec của CNCF mô tả dữ liệu event theo cách chuẩn xuyên nền tảng (AWS/Azure/GCP/on-prem) và ngôn ngữ. Lợi ích: nhất quán, chuẩn hoá (tooling/thư viện chung), portability." },
    { term: "Eventarc", en: "GCP service for event-driven architectures, adhering to CloudEvents. Connects an event provider to an event destination using Pub/Sub topics under the hood. Provider can be DIRECT (from service: Cloud Storage, Pub/Sub) or INDIRECT (via Cloud Audit Logs — almost all services). Destinations: Cloud Functions, Cloud Run, GKE, Workflows.", vi: "Dịch vụ GCP cho kiến trúc hướng sự kiện, tuân theo CloudEvents. Nối event provider tới event destination, dùng Pub/Sub topic bên dưới. Provider có thể TRỰC TIẾP (từ dịch vụ: Cloud Storage, Pub/Sub) hoặc GIÁN TIẾP (qua Cloud Audit Logs — gần như mọi dịch vụ). Destination: Cloud Functions, Cloud Run, GKE, Workflows." },
    { term: "Observability", en: "Measuring the internal state of a system by examining its outputs, to proactively find and fix problems. Three pillars: logs, metrics, traces.", vi: "Đo trạng thái nội bộ của hệ thống qua các output để chủ động phát hiện và sửa lỗi. Ba trụ cột: logs, metrics, traces." },
    { term: "OpenTelemetry", en: "CNCF open standard / set of technologies to collect and export logs, metrics and traces with one standard across all platforms and languages. Steps: add OpenTelemetry libraries + instrument your code; then any compatible cloud shows the telemetry in its tools.", vi: "Chuẩn mở / bộ công nghệ của CNCF để thu thập và xuất logs, metrics, traces theo một chuẩn xuyên mọi nền tảng và ngôn ngữ. Bước: thêm thư viện OpenTelemetry + instrument code; sau đó cloud tương thích nào cũng hiển thị telemetry trong công cụ của nó." },
    { term: "Service Directory", en: "Managed service-discovery: a single place to publish, discover and connect services. Highly available/scalable (millions of requests). Supports DNS, HTTP, gRPC; client libraries for many languages; workloads anywhere (GCP, on-prem, other clouds). Provides audit + request/response logs.", vi: "Service discovery có quản lý: một nơi để publish, discover và kết nối dịch vụ. HA/scalable (hàng triệu request). Hỗ trợ DNS, HTTP, gRPC; thư viện client cho nhiều ngôn ngữ; workload ở bất kỳ đâu (GCP, on-prem, cloud khác). Có audit + log request/response." },
  ],
  handsOn: [
    { en: "Conceptual: decide Cloud IAM vs Identity Platform for a scenario (resource access vs end-user login).", vi: "Khái niệm: chọn Cloud IAM vs Identity Platform cho một tình huống (truy cập tài nguyên vs đăng nhập người dùng cuối).", cmd: "# App user sign-up/social login → Identity Platform\n# VM/app needs a GCP resource → Cloud IAM service account" },
    { en: "Create an Eventarc trigger from Cloud Storage to a Cloud Run service (direct event).", vi: "Tạo Eventarc trigger từ Cloud Storage tới một Cloud Run service (event trực tiếp).", cmd: "gcloud eventarc triggers create my-bucket-trigger \\\n  --destination-run-service=my-service \\\n  --event-filters=\"type=google.cloud.storage.object.v1.finalized\" \\\n  --event-filters=\"bucket=my-bucket\" \\\n  --location=us-central1" },
    { en: "Create an indirect Eventarc trigger via Cloud Audit Logs (e.g. Compute Engine instance delete).", vi: "Tạo Eventarc trigger gián tiếp qua Cloud Audit Logs (vd xoá instance Compute Engine).", cmd: "gcloud eventarc triggers create vm-delete-trigger \\\n  --destination-run-service=my-service \\\n  --event-filters=\"type=google.cloud.audit.log.v1.written\" \\\n  --event-filters=\"serviceName=compute.googleapis.com\" \\\n  --event-filters=\"methodName=v1.compute.instances.delete\" \\\n  --location=us-central1" },
    { en: "Register a service endpoint in Service Directory for discovery.", vi: "Đăng ký một endpoint dịch vụ trong Service Directory để discover.", cmd: "gcloud service-directory namespaces create my-ns --location=us-central1\ngcloud service-directory services create customer-svc --namespace=my-ns --location=us-central1" },
  ],
  examTips: [
    { en: "Keyword → service: 'end-user / app login / social / SAML-OIDC for your app' = Identity Platform; 'employee/partner access to GCP resources' = Cloud IAM.", vi: "Từ khoá → dịch vụ: 'người dùng cuối / đăng nhập app / social / SAML-OIDC cho app của bạn' = Identity Platform; 'nhân viên/đối tác truy cập tài nguyên GCP' = Cloud IAM." },
    { en: "'Event-driven on GCP / trigger on Cloud Storage upload / fan-out to Cloud Run/Functions' = Eventarc. Remember it uses Pub/Sub underneath and triggers can be direct OR via Cloud Audit Logs.", vi: "'Hướng sự kiện trên GCP / trigger khi upload Cloud Storage / fan-out tới Cloud Run/Functions' = Eventarc. Nhớ nó dùng Pub/Sub bên dưới và trigger có thể trực tiếp HOẶC qua Cloud Audit Logs." },
    { en: "'Standard event format across clouds/languages' = CloudEvents; 'standard to collect logs/metrics/traces across platforms' = OpenTelemetry. Both are CNCF.", vi: "'Định dạng event chuẩn xuyên cloud/ngôn ngữ' = CloudEvents; 'chuẩn thu logs/metrics/traces xuyên nền tảng' = OpenTelemetry. Cả hai thuộc CNCF." },
    { en: "'Service discovery / publish-discover-connect services / DNS-HTTP-gRPC' = Service Directory.", vi: "'Service discovery / publish-discover-connect dịch vụ / DNS-HTTP-gRPC' = Service Directory." },
  ],
  mindmap: {
    en: `# New Exam Guide Services
## Identity Platform (CIAM)
- End users of YOUR apps
- SAML / OIDC / email / phone / social / MFA
- Upgrade of Firebase Auth Legacy
- Integrates with IAP
- vs Cloud IAM = employees/partners → GCP resources
## Event-driven
- React to events (not direct calls)
- Loose coupling, flexible orchestration
- Resiliency (retry), async
- CloudEvents (CNCF) = standard event format
## Eventarc
- Provider → Destination
  - Direct: Cloud Storage, Pub/Sub
  - Indirect: Cloud Audit Logs (almost all)
- Destinations: Functions / Cloud Run / GKE / Workflows
- Uses Pub/Sub under the hood
## Observability
- Pillars: logs / metrics / traces
- OpenTelemetry (CNCF) = open standard
  - Add libraries + instrument code
## Service Directory
- Managed service discovery
- Publish / discover / connect
- DNS / HTTP / gRPC, audit logs`,
    vi: `# Dịch vụ Exam Guide mới
## Identity Platform (CIAM)
- Người dùng cuối của app CỦA BẠN
- SAML / OIDC / email / phone / social / MFA
- Bản nâng cấp của Firebase Auth Legacy
- Tích hợp với IAP
- vs Cloud IAM = nhân viên/đối tác → tài nguyên GCP
## Hướng sự kiện
- Phản ứng theo event (không gọi trực tiếp)
- Loose coupling, điều phối linh hoạt
- Resiliency (retry), bất đồng bộ
- CloudEvents (CNCF) = định dạng event chuẩn
## Eventarc
- Provider → Destination
  - Trực tiếp: Cloud Storage, Pub/Sub
  - Gián tiếp: Cloud Audit Logs (gần như mọi dịch vụ)
- Destination: Functions / Cloud Run / GKE / Workflows
- Dùng Pub/Sub bên dưới
## Observability
- Trụ cột: logs / metrics / traces
- OpenTelemetry (CNCF) = chuẩn mở
  - Thêm thư viện + instrument code
## Service Directory
- Service discovery có quản lý
- Publish / discover / connect
- DNS / HTTP / gRPC, audit logs`,
  },
  quiz: [
    {
      q: { en: "You're building a mobile app and need users to sign in with Google or Facebook, with MFA. Which service?", vi: "Bạn xây app mobile và cần người dùng đăng nhập bằng Google hoặc Facebook, có MFA. Dịch vụ nào?" },
      options: [
        { en: "Cloud IAM", vi: "Cloud IAM" },
        { en: "Identity Platform", vi: "Identity Platform" },
        { en: "Service Directory", vi: "Service Directory" },
        { en: "Eventarc", vi: "Eventarc" },
      ],
      answer: 1,
      explain: { en: "End-user authentication for your apps (social login, MFA, sign-up/sign-in) = Identity Platform (CIAM). Cloud IAM is for accessing GCP resources.", vi: "Xác thực người dùng cuối cho app của bạn (social login, MFA, sign-up/sign-in) = Identity Platform (CIAM). Cloud IAM là để truy cập tài nguyên GCP." },
    },
    {
      q: { en: "When an object is uploaded to a Cloud Storage bucket you want to trigger a Cloud Run service. What do you use?", vi: "Khi một object được upload vào bucket Cloud Storage, bạn muốn trigger một Cloud Run service. Bạn dùng gì?" },
      options: [
        { en: "Service Directory", vi: "Service Directory" },
        { en: "Identity Platform", vi: "Identity Platform" },
        { en: "Eventarc", vi: "Eventarc" },
        { en: "OpenTelemetry", vi: "OpenTelemetry" },
      ],
      answer: 2,
      explain: { en: "Eventarc connects event providers (Cloud Storage) to destinations (Cloud Run), backed by Pub/Sub. Cloud Storage upload is a direct event.", vi: "Eventarc nối event provider (Cloud Storage) tới destination (Cloud Run), dựa trên Pub/Sub. Upload Cloud Storage là event trực tiếp." },
    },
    {
      q: { en: "You want one standard to collect logs, metrics and traces across AWS, Azure and Google Cloud. What is it?", vi: "Bạn muốn một chuẩn để thu logs, metrics và traces xuyên AWS, Azure và Google Cloud. Đó là gì?" },
      options: [
        { en: "CloudEvents", vi: "CloudEvents" },
        { en: "OpenTelemetry", vi: "OpenTelemetry" },
        { en: "Service Directory", vi: "Service Directory" },
        { en: "Cloud Audit Logs", vi: "Cloud Audit Logs" },
      ],
      answer: 1,
      explain: { en: "OpenTelemetry (CNCF) is the open standard to collect/export the three observability pillars across platforms. CloudEvents standardizes event format, not telemetry.", vi: "OpenTelemetry (CNCF) là chuẩn mở để thu/xuất ba trụ cột observability xuyên nền tảng. CloudEvents chuẩn hoá định dạng event, không phải telemetry." },
    },
    {
      q: { en: "A microservice needs to find the current location of another service without hard-coding its URL. Which GCP service helps?", vi: "Một microservice cần tìm vị trí hiện tại của dịch vụ khác mà không hard-code URL. Dịch vụ GCP nào giúp?" },
      options: [
        { en: "Service Directory", vi: "Service Directory" },
        { en: "Eventarc", vi: "Eventarc" },
        { en: "Identity Platform", vi: "Identity Platform" },
        { en: "Cloud Build", vi: "Cloud Build" },
      ],
      answer: 0,
      explain: { en: "Service Directory is managed service discovery: publish, discover and connect services (DNS/HTTP/gRPC), avoiding hard-coded URLs.", vi: "Service Directory là service discovery có quản lý: publish, discover và kết nối dịch vụ (DNS/HTTP/gRPC), tránh hard-code URL." },
    },
  ],
  flashcards: [
    { front: { en: "Cloud IAM vs Identity Platform", vi: "Cloud IAM vs Identity Platform" }, back: { en: "Cloud IAM = employees/partners → GCP resources. Identity Platform = end users → your apps (CIAM)", vi: "Cloud IAM = nhân viên/đối tác → tài nguyên GCP. Identity Platform = người dùng cuối → app của bạn (CIAM)" } },
    { front: { en: "Identity Platform replaces...", vi: "Identity Platform thay thế..." }, back: { en: "Firebase Authentication Legacy; integrates with Identity-Aware Proxy", vi: "Firebase Authentication Legacy; tích hợp với Identity-Aware Proxy" } },
    { front: { en: "Event-driven benefits", vi: "Lợi ích hướng sự kiện" }, back: { en: "Loose coupling, flexible orchestration, resiliency (retry), asynchronous", vi: "Loose coupling, điều phối linh hoạt, resiliency (retry), bất đồng bộ" } },
    { front: { en: "CloudEvents vs OpenTelemetry", vi: "CloudEvents vs OpenTelemetry" }, back: { en: "CloudEvents = standard event format. OpenTelemetry = standard to collect logs/metrics/traces. Both CNCF", vi: "CloudEvents = chuẩn định dạng event. OpenTelemetry = chuẩn thu logs/metrics/traces. Cả hai thuộc CNCF" } },
    { front: { en: "Eventarc provider types", vi: "Loại provider của Eventarc" }, back: { en: "Direct (from service e.g. Cloud Storage/Pub/Sub) or Indirect (via Cloud Audit Logs). Destinations: Functions/Cloud Run/GKE/Workflows. Uses Pub/Sub", vi: "Trực tiếp (từ dịch vụ vd Cloud Storage/Pub/Sub) hoặc Gián tiếp (qua Cloud Audit Logs). Destination: Functions/Cloud Run/GKE/Workflows. Dùng Pub/Sub" } },
    { front: { en: "Three pillars of observability", vi: "Ba trụ cột observability" }, back: { en: "Logs, metrics, traces", vi: "Logs, metrics, traces" } },
    { front: { en: "Service Directory", vi: "Service Directory" }, back: { en: "Managed service discovery: publish/discover/connect services; DNS, HTTP, gRPC", vi: "Service discovery có quản lý: publish/discover/connect dịch vụ; DNS, HTTP, gRPC" } },
  ],
};
