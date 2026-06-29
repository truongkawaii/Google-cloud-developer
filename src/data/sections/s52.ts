import type { Section } from "../../types";

const SLIDE =
  "https://github.com/in28minutes/course-material/raw/main/14-google-certified-professional-cloud-developer/Course-Presentation-GoogleCloudProfessionalCloudDeveloper-v2.pdf";

export const s52: Section = {
  id: "52-case-study-google-cloud-certified-professional-cloud-develop",
  number: "52",
  group: "exam",
  videoCount: 3,
  estMinutes: 21,
  slideNotes: [
    { topic: { en: "Slide case studies differ from HipLocal", vi: "Case study trong slide khác HipLocal" }, detail: { en: "These slides walk four architecture-center case studies (Altostrat Media, Cymbal Retail, EHR Healthcare, KnightMotives Automotive) — not the HipLocal developer case. The transferable skill is mapping business/technical requirements to GCP services, plus the Well-Architected Framework as the source of best practices.", vi: "Slide đi qua bốn case study của Architecture Center (Altostrat Media, Cymbal Retail, EHR Healthcare, KnightMotives Automotive) — không phải case HipLocal của Developer. Kỹ năng chung là ánh xạ yêu cầu business/technical sang dịch vụ GCP, cộng với Well-Architected Framework làm nguồn best practice." } },
    { topic: { en: "Case-study mindset & exam tactic", vi: "Tư duy case study & chiến thuật thi" }, detail: { en: "Test yourself as an architect: form your own opinions and challenge recommendations rather than accept them blindly. You can read the case during the exam but should NOT depend on it — get a clear overview beforehand and group questions per case study.", vi: "Tự đặt mình vào vai architect: tự hình thành quan điểm và phản biện khuyến nghị thay vì chấp nhận mù quáng. Trong lúc thi được đọc case nhưng KHÔNG nên phụ thuộc — nắm tổng quan từ trước và gom câu hỏi theo từng case." } },
    { topic: { en: "Scalable hybrid containers → GKE Enterprise (Anthos)", vi: "Container hybrid co giãn → GKE Enterprise (Anthos)" }, detail: { en: "When a case needs container management across cloud + on-prem with consistent policy (EHR, Altostrat), the answer is GKE Enterprise: run clusters anywhere, central Config Management, Service Mesh for observability, and GitOps-style CI/CD that watches a Git repo and applies changes to all clusters.", vi: "Khi case cần quản lý container trên cả cloud + on-prem với policy nhất quán (EHR, Altostrat), đáp án là GKE Enterprise: chạy cluster ở bất kỳ đâu, Config Management tập trung, Service Mesh cho observability, và CI/CD kiểu GitOps theo dõi Git repo rồi áp dụng thay đổi cho mọi cluster." } },
    { topic: { en: "Secure hybrid link → Cloud Interconnect", vi: "Link hybrid an toàn → Cloud Interconnect" }, detail: { en: "Recurring requirement: secure, high-performance, low-latency connection between on-prem and cloud (Altostrat ingestion, EHR insurance interfaces, KnightMotives plants). Map to Cloud (Dedicated) Interconnect — not VPN-over-internet when high speed/low latency is stated.", vi: "Yêu cầu lặp lại: kết nối an toàn, hiệu năng cao, độ trễ thấp giữa on-prem và cloud (ingestion Altostrat, interface bảo hiểm EHR, nhà máy KnightMotives). Ánh xạ sang Cloud (Dedicated) Interconnect — không phải VPN-qua-internet khi đề nêu tốc độ cao/độ trễ thấp." } },
    { topic: { en: "Cloud Run Functions vs Cloud Run Jobs trap", vi: "Bẫy Cloud Run Functions vs Cloud Run Jobs" }, detail: { en: "Altostrat uses Cloud Run Functions for event-driven tasks, but functions have execution-time limits. For heavy, long-running work like video transcoding, switch to Cloud Run Jobs — a classic distractor where the obvious 'functions' answer is wrong for long jobs.", vi: "Altostrat dùng Cloud Run Functions cho tác vụ event-driven, nhưng functions có giới hạn thời gian chạy. Với việc nặng, chạy lâu như transcode video, chuyển sang Cloud Run Jobs — một distractor kinh điển nơi đáp án 'functions' hiển nhiên lại sai cho job dài." } },
    { topic: { en: "Tiered Cloud Storage for cost optimization", vi: "Cloud Storage phân tầng để tối ưu chi phí" }, detail: { en: "When the requirement is 'optimize storage cost' for a large media/data library (Altostrat), the answer is storage classes — Standard, Nearline, Coldline, Archive — chosen by access frequency, ideally via lifecycle/Autoclass rules.", vi: "Khi yêu cầu là 'tối ưu chi phí lưu trữ' cho thư viện media/dữ liệu lớn (Altostrat), đáp án là các storage class — Standard, Nearline, Coldline, Archive — chọn theo tần suất truy cập, lý tưởng qua lifecycle/Autoclass rule." } },
    { topic: { en: "Auditability & explainability → Audit Logs + Explainable AI", vi: "Khả năng kiểm toán & giải thích → Audit Logs + Explainable AI" }, detail: { en: "When a case asks AI to be auditable and explainable (Altostrat harmful-content detection), map auditability to Cloud Audit Logs and explainability to Vertex AI's Explainable AI feature.", vi: "Khi case yêu cầu AI có thể kiểm toán và giải thích (phát hiện nội dung độc hại của Altostrat), ánh xạ auditability sang Cloud Audit Logs và explainability sang tính năng Explainable AI của Vertex AI." } },
    { topic: { en: "AI requirement → service mapping cheatsheet", vi: "Cheatsheet ánh xạ yêu cầu AI → dịch vụ" }, detail: { en: "Content/image filtering → Vision AI & Video AI; auto-summary & metadata → Speech-to-Text + Vertex AI generative models; product search/recommendations → Discovery AI & Vertex AI Search; 24x7 chatbots → Conversational AI Platform (Dialogflow) / Customer Engagement Suite; ML via SQL → BigQuery ML.", vi: "Lọc nội dung/ảnh → Vision AI & Video AI; tóm tắt & trích metadata → Speech-to-Text + mô hình generative Vertex AI; tìm kiếm/gợi ý sản phẩm → Discovery AI & Vertex AI Search; chatbot 24x7 → Conversational AI Platform (Dialogflow) / Customer Engagement Suite; ML bằng SQL → BigQuery ML." } },
    { topic: { en: "Human-in-the-Loop UI → Cloud Run", vi: "UI Human-in-the-Loop → Cloud Run" }, detail: { en: "Cymbal needs a UI for staff to review/reject AI-generated content (HITL). Map a custom review UI to Cloud Run; modernize app hosting with GKE/Cloud Run; choose databases per need: Spanner/AlloyDB/Cloud SQL/Firestore/Memorystore.", vi: "Cymbal cần UI để nhân viên duyệt/từ chối nội dung AI tạo (HITL). Ánh xạ UI review tùy chỉnh sang Cloud Run; hiện đại hóa hosting app bằng GKE/Cloud Run; chọn database theo nhu cầu: Spanner/AlloyDB/Cloud SQL/Firestore/Memorystore." } },
    { topic: { en: "Mainframe modernization → 4 tools (KnightMotives)", vi: "Hiện đại hóa mainframe → 4 công cụ (KnightMotives)" }, detail: { en: "Legacy mainframe path: Mainframe Connector (integrate data/apps), Replatform to run as-is on Compute Engine, Mainframe Assessment Tool (reverse-engineer/explain code), and Gemini Code Assist to rewrite into modern languages — then host on GKE/Cloud Run. Data monetization via API Gateway; central risk view via Security Command Center.", vi: "Lộ trình mainframe cũ: Mainframe Connector (tích hợp data/app), Replatform để chạy as-is trên Compute Engine, Mainframe Assessment Tool (reverse-engineer/giải thích code), và Gemini Code Assist để viết lại sang ngôn ngữ hiện đại — rồi host trên GKE/Cloud Run. Data monetization qua API Gateway; bảng rủi ro tập trung qua Security Command Center." } },
  ],
  scenarios: [
    { situation: { en: "HipLocal's APIs run on individual Compute Engine VMs and must support 10x concurrent users and auto-scale to demand.", vi: "API của HipLocal chạy trên các Compute Engine VM riêng lẻ và phải hỗ trợ 10x người dùng đồng thời và auto-scale theo nhu cầu." }, answer: { en: "Managed Instance Groups (MIG) with autoscaling", vi: "Managed Instance Groups (MIG) có autoscaling" }, why: { en: "MIGs auto-scale VM instances by load and simplify managing many identical VMs — the natural fit when APIs already live on VMs and must grow elastically.", vi: "MIG auto-scale số VM theo tải và đơn giản hoá quản lý nhiều VM giống nhau — phù hợp tự nhiên khi API đã ở trên VM và phải co giãn." } },
    { situation: { en: "HipLocal does risky manual deployments on weekday evenings and wants to standardize the lifecycle and release faster and safer.", vi: "HipLocal deploy thủ công đầy rủi ro vào tối ngày thường và muốn chuẩn hoá vòng đời, release nhanh và an toàn hơn." }, answer: { en: "Cloud Build for CI/CD", vi: "Cloud Build cho CI/CD" }, why: { en: "Manual deploys signal low confidence. Cloud Build automates continuous integration/deployment, standardizing the workflow for faster, more reliable releases.", vi: "Deploy thủ công cho thấy thiếu tự tin. Cloud Build tự động hoá CI/CD, chuẩn hoá quy trình để release nhanh và tin cậy hơn." } },
    { situation: { en: "HipLocal stores application state in a single-instance custom MySQL they manage manually, which is fragile and high-maintenance.", vi: "HipLocal lưu state ứng dụng trong một MySQL custom single-instance họ tự quản lý thủ công, mong manh và tốn công." }, answer: { en: "Cloud SQL (managed MySQL) + Cloud SQL Proxy", vi: "Cloud SQL (MySQL có quản lý) + Cloud SQL Proxy" }, why: { en: "Cloud SQL is managed MySQL — same engine, no manual ops — connected securely via the Cloud SQL Proxy, removing the self-managed single-instance risk.", vi: "Cloud SQL là MySQL có quản lý — cùng engine, không phải vận hành thủ công — kết nối an toàn qua Cloud SQL Proxy, loại bỏ rủi ro single-instance tự quản." } },
    { situation: { en: "HipLocal needs a fast, low-latency state/session store rather than putting session state in MySQL.", vi: "HipLocal cần kho state/session nhanh, độ trễ thấp thay vì để session state trong MySQL." }, answer: { en: "Memorystore (Cloud SQL/Datastore as alternatives)", vi: "Memorystore (Cloud SQL/Datastore là lựa chọn thay thế)" }, why: { en: "Memorystore is the recommended in-memory store for state/session data; Cloud SQL or Datastore work if a managed database is preferred over a cache.", vi: "Memorystore là kho in-memory được khuyến nghị cho state/session; Cloud SQL hoặc Datastore dùng được nếu muốn database có quản lý thay vì cache." } },
    { situation: { en: "HipLocal only has basic uptime checks and lacks consistent logging; they want richer VM/app metrics, centralized logs and actionable alerts.", vi: "HipLocal chỉ có uptime check cơ bản và thiếu logging nhất quán; họ muốn metric VM/app phong phú hơn, log tập trung và cảnh báo có thể hành động." }, answer: { en: "Ops Agent (Cloud Monitoring + Cloud Logging agents)", vi: "Ops Agent (agent Cloud Monitoring + Cloud Logging)" }, why: { en: "The Monitoring agent adds VM metrics and the Logging agent ships app logs to centralized Cloud Logging; Cloud Monitoring then drives uptime checks, log-based metrics and alerts.", vi: "Monitoring agent thêm metric VM và Logging agent đẩy log app về Cloud Logging tập trung; Cloud Monitoring khi đó chạy uptime check, log-based metric và cảnh báo." } },
    { situation: { en: "HipLocal must capture application user-activity metrics, not just infrastructure metrics.", vi: "HipLocal phải thu metric hoạt động người dùng của ứng dụng, không chỉ metric hạ tầng." }, answer: { en: "OpenCensus or the Cloud Monitoring API", vi: "OpenCensus hoặc Cloud Monitoring API" }, why: { en: "Custom user-activity metrics come from instrumenting the app with OpenCensus or pushing them via the Cloud Monitoring API — agents alone only give infrastructure metrics.", vi: "Metric user-activity tuỳ chỉnh đến từ việc instrument app bằng OpenCensus hoặc đẩy qua Cloud Monitoring API — chỉ agent thì chỉ có metric hạ tầng." } },
    { situation: { en: "HipLocal exposes APIs to consumer apps and must authenticate the end users hitting those APIs.", vi: "HipLocal phơi bày API cho các app tiêu dùng và phải xác thực người dùng cuối gọi vào những API đó." }, answer: { en: "Expose via Cloud Endpoints/Apigee/API Gateway; authenticate with Identity-Aware Proxy (IAP)", vi: "Phơi bày qua Cloud Endpoints/Apigee/API Gateway; xác thực bằng Identity-Aware Proxy (IAP)" }, why: { en: "API management products publish/secure the APIs to consumers, while IAP handles end-user authentication/authorization in front of the app.", vi: "Các sản phẩm API management publish/bảo vệ API cho người dùng, còn IAP lo xác thực/uỷ quyền người dùng cuối phía trước app." } },
    { situation: { en: "HipLocal wants to store and analyze large volumes of user-activity data and logs.", vi: "HipLocal muốn lưu và phân tích lượng lớn dữ liệu user-activity và log." }, answer: { en: "BigQuery (with a logging sink/export)", vi: "BigQuery (với logging sink/export)" }, why: { en: "Send user activity directly to BigQuery or export Cloud Logging to BigQuery, then run analytics at scale — the standard analytics warehouse on GCP.", vi: "Gửi user activity trực tiếp vào BigQuery hoặc export Cloud Logging sang BigQuery, rồi phân tích ở quy mô lớn — data warehouse phân tích chuẩn trên GCP." } },
    { situation: { en: "HipLocal needs a secure, high-speed, low-latency private connection between its on-prem data center and Google Cloud.", vi: "HipLocal cần kết nối riêng tư, an toàn, tốc độ cao, độ trễ thấp giữa data center on-prem và Google Cloud." }, answer: { en: "Cloud Interconnect", vi: "Cloud Interconnect" }, why: { en: "Cloud Interconnect gives a high-speed, highly available, low-latency private link from on-prem to GCP — chosen over VPN-over-internet when speed/latency is stated.", vi: "Cloud Interconnect cho link riêng tư tốc độ cao, HA, độ trễ thấp từ on-prem tới GCP — chọn thay vì VPN-qua-internet khi đề nêu tốc độ/độ trễ." } },
    { situation: { en: "HipLocal has weak processes, wants to define SLOs/SLIs and respond to issues quickly while adopting Google best practices.", vi: "HipLocal có quy trình yếu, muốn định nghĩa SLO/SLI và xử lý sự cố nhanh trong khi áp dụng best practice của Google." }, answer: { en: "Adopt SRE / DevOps practices", vi: "Áp dụng thực hành SRE / DevOps" }, why: { en: "SRE/DevOps formalizes SLOs/SLIs, actionable alerting and standardized incident response — the cultural/process layer above the individual GCP services.", vi: "SRE/DevOps chuẩn hoá SLO/SLI, cảnh báo có thể hành động và quy trình xử lý sự cố — lớp văn hoá/quy trình bên trên các dịch vụ GCP riêng lẻ." } },
  ],
  slideLink: SLIDE,
  title: {
    en: "Case Study - HipLocal (Professional Cloud Developer)",
    vi: "Case Study - HipLocal (Professional Cloud Developer)",
  },
  summary: {
    en: "The Professional Cloud Developer exam includes case-study questions, and the official case study is HipLocal — a hyper-local community app launched in Dallas, expanding worldwide and expecting rapid growth. Current architecture: hybrid (on-prem hardware + GCP), APIs on Compute Engine VMs, a single-instance custom MySQL holding state, no consistent logging, and risky manual deployments. Requirements: go global with 10x concurrent users and auto-scaling, comply with local regulations (GDPR), standardize app lifecycle/CI-CD, adopt SRE (SLOs/SLIs), gather richer metrics (incl. user-activity), centralized actionable logging with alerts, and secure on-prem-to-cloud connectivity with proper API auth. The case study is available during the exam, but you should know it beforehand; group all case-study questions together and watch your time (this exam often uses the full 2 hours). Hands-on here is architectural reasoning: map each requirement to GCP services (e.g. Managed Instance Groups for auto-scaling, Cloud Build for CI/CD, Cloud SQL for managed MySQL, Cloud Monitoring/Logging + agents for observability, IAP for API auth, Cloud Interconnect for secure hybrid connectivity).",
    vi: "Đề Professional Cloud Developer có câu hỏi case study, và case study chính thức là HipLocal — một app cộng đồng hyper-local ra mắt ở Dallas, mở rộng toàn cầu và kỳ vọng tăng trưởng nhanh. Kiến trúc hiện tại: hybrid (hardware on-prem + GCP), API chạy trên Compute Engine VM, một MySQL custom single-instance giữ state, không có logging nhất quán, và deploy thủ công đầy rủi ro. Yêu cầu: ra toàn cầu với 10x người dùng đồng thời và auto-scaling, tuân thủ quy định địa phương (GDPR), chuẩn hoá vòng đời app/CI-CD, áp dụng SRE (SLO/SLI), thu metric phong phú hơn (gồm user-activity), logging tập trung có thể hành động kèm cảnh báo, và kết nối on-prem-tới-cloud an toàn với xác thực API đúng. Case study có sẵn trong lúc thi, nhưng nên nắm trước; gom tất cả câu hỏi case study lại làm cùng nhau và canh giờ (đề này thường dùng hết 2 tiếng). Hands-on ở đây là lập luận kiến trúc: ánh xạ mỗi yêu cầu sang dịch vụ GCP (vd Managed Instance Groups cho auto-scaling, Cloud Build cho CI/CD, Cloud SQL cho MySQL có quản lý, Cloud Monitoring/Logging + agent cho observability, IAP cho xác thực API, Cloud Interconnect cho kết nối hybrid an toàn).",
  },
  simpleExplain: {
    en: `A case study is just a story about one made-up company, here called HipLocal, and the exam asks "given their problems, which tool fixes each one?". It is like a doctor reading a patient's chart and prescribing the right medicine.
HipLocal is a small app that suddenly got popular and is straining. Their problems are very normal growing pains: one little database that could crash and take everything down, scary deploys done by hand at night, and almost no way to see what is going wrong.
Your job is matchmaking each problem to a fix. Need to handle 10 times more users automatically? Add more identical helpers that grow and shrink with the crowd (Managed Instance Groups). Tired of risky hand deploys? Use a robot that builds and ships for you (Cloud Build). Fragile homemade database? Let Google babysit it (Cloud SQL). Flying blind? Put in cameras and alarms (Cloud Monitoring and Logging).
The trick is just learning which tool is the medicine for which symptom, plus a calm plan for tackling these story-questions in the test.`,
    vi: `Case study chỉ là một câu chuyện về một công ty giả định, ở đây tên là HipLocal, và đề thi hỏi "với những vấn đề của họ, công cụ nào sửa được từng cái?". Giống như bác sĩ đọc hồ sơ bệnh nhân rồi kê đúng thuốc.
HipLocal là một app nhỏ bỗng nổi tiếng và đang quá tải. Các vấn đề của họ rất bình thường khi lớn nhanh: một cái database bé tí có thể sập và kéo cả hệ thống đi theo, những lần deploy bằng tay ban đêm đầy rủi ro, và gần như không thấy được chỗ nào đang trục trặc.
Việc của bạn là ghép từng vấn đề với một cách sửa. Cần tự động chịu được lượng người dùng gấp 10 lần? Thêm nhiều bản sao giống nhau tự phình ra và co lại theo đám đông (Managed Instance Groups). Ngán cảnh deploy tay đầy rủi ro? Dùng con robot tự build và phát hành giúp (Cloud Build). Database tự chế mong manh? Để Google trông giúp (Cloud SQL). Mù tịt không thấy gì? Lắp camera và chuông báo (Cloud Monitoring và Logging).
Bí quyết chỉ là học xem công cụ nào là thuốc cho triệu chứng nào, cộng với một kế hoạch bình tĩnh để xử lý mấy câu hỏi dạng chuyện này trong bài thi.`,
  },
  deepDive: {
    what: {
      en: "This section is the official case study for the Professional Cloud Developer exam: HipLocal, a hyper-local community app that started in Dallas and is going global. The case describes a strained hybrid architecture (APIs on Compute Engine VMs, a single-instance custom MySQL, no consistent logging, risky manual deploys) and a list of requirements. The core skill is reading those requirements and mapping each one to the right GCP service.",
      vi: "Phần này là case study chính thức của kỳ thi Professional Cloud Developer: HipLocal, một app cộng đồng hyper-local khởi đầu ở Dallas và đang ra toàn cầu. Case mô tả một kiến trúc hybrid đang quá tải (API trên Compute Engine VM, một MySQL custom single-instance, không có logging nhất quán, deploy thủ công đầy rủi ro) cùng một danh sách yêu cầu. Kỹ năng cốt lõi là đọc các yêu cầu đó và ánh xạ từng cái sang dịch vụ GCP phù hợp.",
    },
    why: {
      en: "Several exam questions are based directly on HipLocal, so knowing the case in advance saves time and gives context for those questions. More deeply, it trains the architect mindset the exam wants: don't memorize a service, but match a stated problem (fragile DB, no auto-scaling, blind to failures) to the proper managed solution under the given constraints.",
      vi: "Một số câu hỏi thi dựa trực tiếp vào HipLocal, nên nắm trước case giúp tiết kiệm thời gian và có ngữ cảnh cho những câu đó. Sâu hơn, nó rèn tư duy architect mà đề thi muốn: không học vẹt một dịch vụ, mà ghép một vấn đề nêu ra (DB mong manh, không auto-scale, mù trước sự cố) với giải pháp managed phù hợp theo ràng buộc cho trước.",
    },
    when: {
      en: "Use this when you face any HipLocal-tagged question during the exam: read the case beforehand, then during the test group all case-study questions and answer them together while the context is fresh. Apply the requirement-to-service mapping to any scenario question, not just HipLocal. Do NOT spend the bulk of your time re-reading the whole case for each individual question.",
      vi: "Dùng phần này khi gặp bất kỳ câu hỏi gắn HipLocal trong lúc thi: đọc case từ trước, rồi trong lúc thi gom tất cả câu hỏi case study làm cùng nhau khi ngữ cảnh còn rõ. Áp dụng cách ánh xạ yêu cầu-sang-dịch vụ cho mọi câu tình huống, không chỉ HipLocal. KHÔNG dành phần lớn thời gian đọc lại toàn bộ case cho từng câu riêng lẻ.",
    },
    how: {
      en: "Make a mental cheat sheet: auto-scale APIs on VMs → Managed Instance Groups; risky manual deploys → Cloud Build CI/CD; fragile self-managed MySQL → Cloud SQL (+ Cloud SQL Proxy); state/session → Memorystore; observability → Ops Agent + Cloud Monitoring/Logging, with user-activity metrics via OpenCensus or the Monitoring API; expose APIs → Cloud Endpoints/Apigee/API Gateway with IAP for auth; analytics → BigQuery; secure on-prem link → Cloud Interconnect; weak processes → adopt SRE/DevOps (SLOs/SLIs).",
      vi: "Lập một cheat sheet trong đầu: auto-scale API trên VM → Managed Instance Groups; deploy thủ công rủi ro → Cloud Build CI/CD; MySQL tự quản mong manh → Cloud SQL (+ Cloud SQL Proxy); state/session → Memorystore; observability → Ops Agent + Cloud Monitoring/Logging, với metric user-activity qua OpenCensus hoặc Monitoring API; phơi bày API → Cloud Endpoints/Apigee/API Gateway với IAP để xác thực; analytics → BigQuery; link on-prem an toàn → Cloud Interconnect; quy trình yếu → áp dụng SRE/DevOps (SLO/SLI).",
    },
    examples: [
      { en: "HipLocal's APIs on individual VMs must handle 10x users and auto-scale → Managed Instance Groups with autoscaling.", vi: "API của HipLocal trên các VM riêng lẻ phải chịu 10x người dùng và auto-scale → Managed Instance Groups có autoscaling." },
      { en: "Risky manual weekday-evening deploys → Cloud Build for CI/CD to standardize and release faster/safer.", vi: "Deploy thủ công đầy rủi ro vào tối ngày thường → Cloud Build cho CI/CD để chuẩn hoá và release nhanh/an toàn hơn." },
      { en: "Fragile single-instance custom MySQL → Cloud SQL (managed MySQL) connected via the Cloud SQL Proxy.", vi: "MySQL custom single-instance mong manh → Cloud SQL (MySQL có quản lý) kết nối qua Cloud SQL Proxy." },
      { en: "Only basic uptime checks and inconsistent logging → install the Ops Agent and use Cloud Monitoring/Logging for metrics, centralized logs and alerts.", vi: "Chỉ có uptime check cơ bản và logging không nhất quán → cài Ops Agent và dùng Cloud Monitoring/Logging cho metric, log tập trung và cảnh báo." },
      { en: "Secure, high-speed, low-latency link from the on-prem data center to GCP → Cloud Interconnect, not VPN-over-internet.", vi: "Link an toàn, tốc độ cao, độ trễ thấp từ data center on-prem tới GCP → Cloud Interconnect, không phải VPN-qua-internet." },
    ],
  },
  objectives: [
    { en: "Summarize HipLocal's current architecture and its problems (manual deploys, single MySQL, inconsistent logging).", vi: "Tóm tắt kiến trúc hiện tại của HipLocal và các vấn đề (deploy thủ công, MySQL đơn, logging không nhất quán)." },
    { en: "List HipLocal's key requirements: global scale, auto-scaling, CI/CD, SRE/SLOs, observability, security.", vi: "Liệt kê yêu cầu chính của HipLocal: quy mô toàn cầu, auto-scaling, CI/CD, SRE/SLO, observability, bảo mật." },
    { en: "Map each requirement to appropriate GCP services.", vi: "Ánh xạ mỗi yêu cầu sang dịch vụ GCP phù hợp." },
    { en: "Apply exam strategy for case studies (group questions, manage time, the case is available during the exam).", vi: "Áp dụng chiến lược thi cho case study (gom câu hỏi, canh giờ, case có sẵn trong lúc thi)." },
  ],
  keyConcepts: [
    { term: "HipLocal", en: "The official case study app: a hyper-local community app launched in Dallas, going global, expecting rapid growth. APIs on Compute Engine VMs, single-instance custom MySQL for state, hybrid (on-prem + GCP).", vi: "App case study chính thức: app cộng đồng hyper-local ra mắt ở Dallas, ra toàn cầu, kỳ vọng tăng nhanh. API trên Compute Engine VM, MySQL custom single-instance giữ state, hybrid (on-prem + GCP)." },
    { term: "Auto-scaling APIs", en: "APIs run on individual VMs. Recommendation: Managed Instance Groups (MIGs) to auto-scale VM instances based on load and simplify managing many VMs.", vi: "API chạy trên các VM riêng lẻ. Khuyến nghị: Managed Instance Groups (MIG) để auto-scale số VM theo tải và đơn giản hoá quản lý nhiều VM." },
    { term: "CI/CD", en: "Manual weekday-evening deploys signal low confidence. Recommendation: Cloud Build for continuous integration/continuous deployment to standardize lifecycle and release faster/safer.", vi: "Deploy thủ công vào tối ngày thường = thiếu tự tin. Khuyến nghị: Cloud Build cho CI/CD để chuẩn hoá vòng đời và release nhanh/an toàn hơn." },
    { term: "Managed database", en: "Replace the manual single-instance MySQL with Cloud SQL (managed MySQL), connected via Cloud SQL Proxy. Memorystore is recommended for state/session storage; Datastore is an alternative for state.", vi: "Thay MySQL single-instance thủ công bằng Cloud SQL (MySQL có quản lý), kết nối qua Cloud SQL Proxy. Memorystore được khuyến nghị làm kho state/session; Datastore là lựa chọn thay thế cho state." },
    { term: "Observability (logs/metrics/alerts)", en: "Install the Cloud Monitoring agent (extra VM metrics) and Cloud Logging agent (app logs) on the VMs. Cloud Logging = centralized logs; Cloud Monitoring = uptime checks, alerts, log-based metrics. Capture user-activity metrics with OpenCensus or the Cloud Monitoring API.", vi: "Cài Cloud Monitoring agent (thêm metric VM) và Cloud Logging agent (log app) trên VM. Cloud Logging = log tập trung; Cloud Monitoring = uptime check, cảnh báo, log-based metric. Thu metric user-activity bằng OpenCensus hoặc Cloud Monitoring API." },
    { term: "API exposure & auth", en: "Expose APIs to consumers with Cloud Endpoints, Apigee or API Gateway. Authenticate end users with Identity-Aware Proxy (IAP).", vi: "Phơi bày API cho người dùng bằng Cloud Endpoints, Apigee hoặc API Gateway. Xác thực người dùng cuối bằng Identity-Aware Proxy (IAP)." },
    { term: "Analytics", en: "Store and analyze user-activity and logs in BigQuery (send user activity directly, or export logs from Cloud Logging to BigQuery).", vi: "Lưu và phân tích user-activity và log trong BigQuery (gửi user activity trực tiếp, hoặc export log từ Cloud Logging sang BigQuery)." },
    { term: "Secure hybrid connectivity", en: "For a secure, high-speed, low-latency private connection from on-prem to Google Cloud, use Cloud Interconnect.", vi: "Để kết nối riêng tư, tốc độ cao, độ trễ thấp, an toàn từ on-prem tới Google Cloud, dùng Cloud Interconnect." },
    { term: "SRE / DevOps", en: "HipLocal has weak processes. Adopt SRE/DevOps: define SLOs/SLIs, set up actionable alerting, standardize workflows to respond to issues quickly.", vi: "HipLocal có quy trình yếu. Áp dụng SRE/DevOps: định nghĩa SLO/SLI, lập cảnh báo có thể hành động, chuẩn hoá quy trình để xử lý sự cố nhanh." },
  ],
  handsOn: [
    { en: "Analysis step: download the HipLocal case study (via the exam-guide page) and read it before the exam.", vi: "Bước phân tích: tải case study HipLocal (qua trang exam guide) và đọc trước khi thi.", cmd: "# Google search: 'Professional Cloud Developer exam guide' → HipLocal PDF" },
    { en: "For each requirement, write down a GCP service. Auto-scale APIs → Managed Instance Group.", vi: "Với mỗi yêu cầu, ghi ra một dịch vụ GCP. Auto-scale API → Managed Instance Group.", cmd: "gcloud compute instance-groups managed create hiplocal-api \\\n  --template=api-template --size=3 --region=us-central1\ngcloud compute instance-groups managed set-autoscaling hiplocal-api \\\n  --max-num-replicas=30 --target-cpu-utilization=0.6 --region=us-central1" },
    { en: "Replace manual MySQL with managed Cloud SQL and connect via the Cloud SQL Proxy.", vi: "Thay MySQL thủ công bằng Cloud SQL có quản lý và kết nối qua Cloud SQL Proxy.", cmd: "gcloud sql instances create hiplocal-db --database-version=MYSQL_8_0 \\\n  --tier=db-n1-standard-1 --region=us-central1" },
    { en: "Add observability: enable Cloud Monitoring uptime checks and export logs to BigQuery for analysis.", vi: "Thêm observability: bật uptime check trong Cloud Monitoring và export log sang BigQuery để phân tích.", cmd: "# Install Ops Agent on VMs (logging + monitoring)\n# Create a logging sink to BigQuery for user-activity analytics" },
  ],
  examTips: [
    { en: "Case-study strategy: the case is available DURING the exam but know it beforehand. Group all case-study questions and answer them together; manage time (this exam often uses the full 120 minutes).", vi: "Chiến lược case study: case có sẵn TRONG lúc thi nhưng phải nắm trước. Gom tất cả câu hỏi case study làm cùng nhau; canh giờ (đề này thường dùng hết 120 phút)." },
    { en: "Requirement → service mapping: auto-scale VMs = Managed Instance Groups; CI/CD = Cloud Build; managed MySQL = Cloud SQL (+ Cloud SQL Proxy); centralized logs = Cloud Logging; alerts/uptime/metrics = Cloud Monitoring; API auth = Identity-Aware Proxy; expose APIs = Cloud Endpoints/Apigee/API Gateway; analytics = BigQuery; secure on-prem link = Cloud Interconnect.", vi: "Ánh xạ yêu cầu → dịch vụ: auto-scale VM = Managed Instance Groups; CI/CD = Cloud Build; MySQL có quản lý = Cloud SQL (+ Cloud SQL Proxy); log tập trung = Cloud Logging; cảnh báo/uptime/metric = Cloud Monitoring; xác thực API = Identity-Aware Proxy; phơi bày API = Cloud Endpoints/Apigee/API Gateway; phân tích = BigQuery; kết nối on-prem an toàn = Cloud Interconnect." },
    { en: "Watch constraint words: 'most cost-effective' vs 'most available' change the right answer (e.g. regional vs multi-regional). Eliminate options against the stated constraints.", vi: "Chú ý từ ràng buộc: 'tiết kiệm chi phí nhất' vs 'sẵn sàng nhất' đổi đáp án đúng (vd regional vs multi-regional). Loại đáp án dựa trên ràng buộc nêu trong câu hỏi." },
    { en: "'User-activity metrics' → OpenCensus or Cloud Monitoring API. 'State/session store' → Memorystore (or Cloud SQL/Datastore as alternatives).", vi: "'Metric hoạt động người dùng' → OpenCensus hoặc Cloud Monitoring API. 'Kho state/session' → Memorystore (hoặc Cloud SQL/Datastore thay thế)." },
  ],
  mindmap: {
    en: `# HipLocal Case Study
## Current state
- Hybrid: on-prem + GCP
- APIs on Compute Engine VMs
- Single-instance custom MySQL (state)
- No consistent logging
- Manual deploys (low confidence)
## Requirements
- Global + 10x users + auto-scale
- GDPR / local regulations
- Standardize lifecycle / CI-CD
- SRE: SLOs / SLIs
- Richer metrics (user activity) + actionable logs + alerts
- Secure on-prem↔cloud + API auth
## Service mapping
- Auto-scale → Managed Instance Groups
- CI/CD → Cloud Build
- Managed DB → Cloud SQL (+ Proxy)
- State → Memorystore / Datastore
- Observability → Monitoring + Logging agents, uptime, alerts
- API auth → Identity-Aware Proxy
- Expose APIs → Endpoints / Apigee / API Gateway
- User metrics → OpenCensus / Monitoring API
- Analytics → BigQuery
- Secure hybrid → Cloud Interconnect
## Exam strategy
- Case available during exam, but know it first
- Group case questions, manage time`,
    vi: `# Case Study HipLocal
## Hiện trạng
- Hybrid: on-prem + GCP
- API trên Compute Engine VM
- MySQL custom single-instance (state)
- Không có logging nhất quán
- Deploy thủ công (thiếu tự tin)
## Yêu cầu
- Toàn cầu + 10x người dùng + auto-scale
- GDPR / quy định địa phương
- Chuẩn hoá vòng đời / CI-CD
- SRE: SLO / SLI
- Metric phong phú hơn (user activity) + log có thể hành động + cảnh báo
- Kết nối on-prem↔cloud an toàn + xác thực API
## Ánh xạ dịch vụ
- Auto-scale → Managed Instance Groups
- CI/CD → Cloud Build
- DB có quản lý → Cloud SQL (+ Proxy)
- State → Memorystore / Datastore
- Observability → agent Monitoring + Logging, uptime, cảnh báo
- Xác thực API → Identity-Aware Proxy
- Phơi bày API → Endpoints / Apigee / API Gateway
- User metric → OpenCensus / Monitoring API
- Analytics → BigQuery
- Hybrid an toàn → Cloud Interconnect
## Chiến lược thi
- Case có sẵn trong lúc thi, nhưng phải nắm trước
- Gom câu hỏi case, canh giờ`,
  },
  quiz: [
    {
      q: { en: "HipLocal's APIs run on individual Compute Engine VMs and must auto-scale to 10x users. What do you recommend?", vi: "API của HipLocal chạy trên các Compute Engine VM riêng lẻ và phải auto-scale tới 10x người dùng. Bạn khuyến nghị gì?" },
      options: [
        { en: "A single larger VM", vi: "Một VM lớn hơn duy nhất" },
        { en: "Managed Instance Groups with autoscaling", vi: "Managed Instance Groups có autoscaling" },
        { en: "Cloud Interconnect", vi: "Cloud Interconnect" },
        { en: "BigQuery", vi: "BigQuery" },
      ],
      answer: 1,
      explain: { en: "Managed Instance Groups auto-scale VM instances based on load and simplify managing many VMs.", vi: "Managed Instance Groups auto-scale số VM theo tải và đơn giản hoá quản lý nhiều VM." },
    },
    {
      q: { en: "HipLocal needs a secure, high-speed, low-latency private connection from on-prem to Google Cloud. Which service?", vi: "HipLocal cần kết nối riêng tư, tốc độ cao, độ trễ thấp, an toàn từ on-prem tới Google Cloud. Dịch vụ nào?" },
      options: [
        { en: "Cloud VPN over the public internet only", vi: "Chỉ Cloud VPN qua internet công cộng" },
        { en: "Cloud Interconnect", vi: "Cloud Interconnect" },
        { en: "Cloud Endpoints", vi: "Cloud Endpoints" },
        { en: "Identity Platform", vi: "Identity Platform" },
      ],
      answer: 1,
      explain: { en: "Cloud Interconnect provides a high-speed, highly available, low-latency private connection from on-prem to Google Cloud.", vi: "Cloud Interconnect cung cấp kết nối riêng tư tốc độ cao, HA, độ trễ thấp từ on-prem tới Google Cloud." },
    },
    {
      q: { en: "HipLocal does risky manual deployments and wants to release features faster and more reliably. Best recommendation?", vi: "HipLocal deploy thủ công đầy rủi ro và muốn release tính năng nhanh hơn, tin cậy hơn. Khuyến nghị tốt nhất?" },
      options: [
        { en: "Deploy only on weekends", vi: "Chỉ deploy vào cuối tuần" },
        { en: "Use Cloud Build for CI/CD", vi: "Dùng Cloud Build cho CI/CD" },
        { en: "Add more reviewers to manual deploys", vi: "Thêm người review cho deploy thủ công" },
        { en: "Switch APIs to Cloud Spanner", vi: "Chuyển API sang Cloud Spanner" },
      ],
      answer: 1,
      explain: { en: "Cloud Build implements CI/CD to standardize the lifecycle and enable faster, safer releases.", vi: "Cloud Build triển khai CI/CD để chuẩn hoá vòng đời và release nhanh, an toàn hơn." },
    },
    {
      q: { en: "During the exam, what is the recommended way to handle case-study (HipLocal) questions?", vi: "Trong lúc thi, cách khuyến nghị để xử lý câu hỏi case study (HipLocal) là gì?" },
      options: [
        { en: "Skip them all and answer at the very end randomly", vi: "Bỏ qua hết rồi cuối cùng trả lời ngẫu nhiên" },
        { en: "Group all case-study questions and answer them together while it's fresh", vi: "Gom tất cả câu hỏi case study và trả lời cùng nhau khi còn nhớ rõ" },
        { en: "Memorize the case so you never open it during the exam", vi: "Học thuộc case để không bao giờ mở trong lúc thi" },
        { en: "Spend most of your time re-reading the case for each question", vi: "Dành phần lớn thời gian đọc lại case cho mỗi câu" },
      ],
      answer: 1,
      explain: { en: "Group case-study questions and answer together to keep context fresh; the case is available during the exam, but manage your time (it often takes the full 2 hours).", vi: "Gom câu hỏi case study trả lời cùng nhau để giữ ngữ cảnh; case có sẵn trong lúc thi nhưng phải canh giờ (thường mất hết 2 tiếng)." },
    },
  ],
  flashcards: [
    { front: { en: "What is HipLocal?", vi: "HipLocal là gì?" }, back: { en: "Official case study: hyper-local community app, Dallas → global, APIs on Compute Engine VMs, single MySQL, hybrid", vi: "Case study chính thức: app cộng đồng hyper-local, Dallas → toàn cầu, API trên Compute Engine VM, MySQL đơn, hybrid" } },
    { front: { en: "Auto-scale HipLocal APIs", vi: "Auto-scale API của HipLocal" }, back: { en: "Managed Instance Groups (MIG) with autoscaling", vi: "Managed Instance Groups (MIG) có autoscaling" } },
    { front: { en: "Replace manual MySQL", vi: "Thay MySQL thủ công" }, back: { en: "Cloud SQL (managed MySQL) + Cloud SQL Proxy; Memorystore/Datastore for state", vi: "Cloud SQL (MySQL có quản lý) + Cloud SQL Proxy; Memorystore/Datastore cho state" } },
    { front: { en: "Observability for HipLocal", vi: "Observability cho HipLocal" }, back: { en: "Cloud Logging + Monitoring agents, uptime checks, alerts, log-based metrics; user metrics via OpenCensus/Monitoring API", vi: "Cloud Logging + Monitoring agent, uptime check, cảnh báo, log-based metric; user metric qua OpenCensus/Monitoring API" } },
    { front: { en: "API auth + exposure", vi: "Xác thực + phơi bày API" }, back: { en: "Auth = Identity-Aware Proxy; expose = Cloud Endpoints / Apigee / API Gateway", vi: "Auth = Identity-Aware Proxy; phơi bày = Cloud Endpoints / Apigee / API Gateway" } },
    { front: { en: "Secure on-prem ↔ GCP", vi: "On-prem ↔ GCP an toàn" }, back: { en: "Cloud Interconnect (high-speed, low-latency private connection)", vi: "Cloud Interconnect (kết nối riêng tư tốc độ cao, độ trễ thấp)" } },
    { front: { en: "Case-study exam tip", vi: "Mẹo thi case study" }, back: { en: "Case is available during the exam; group its questions, watch constraint words (cost vs availability)", vi: "Case có sẵn trong lúc thi; gom câu hỏi của nó, để ý từ ràng buộc (chi phí vs sẵn sàng)" } },
  ],
};
