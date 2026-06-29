import type { Section } from "../../types";

const SLIDE =
  "https://github.com/in28minutes/course-material/raw/main/14-google-certified-professional-cloud-developer/Course-Presentation-GoogleCloudProfessionalCloudDeveloper-v2.pdf";

export const s26: Section = {
  id: "26-exploring-observability-for-gke-opentelemetry-and-more",
  number: "26",
  group: "kubernetes",
  videoCount: 4,
  estMinutes: 28,
  slideNotes: [
    { topic: { en: "Observability starts from a 'something is wrong but where?' scenario", vi: "Observability bắt đầu từ tình huống 'có gì đó sai nhưng ở đâu?'" }, detail: { en: "The motivating slide scenario: an app runs slowly or returns errors and you know something is wrong but not where or why. Observability answers the 'where/why' from external signals rather than guessing.", vi: "Tình huống khởi đầu trên slide: ứng dụng chạy chậm hoặc trả lỗi và bạn biết có gì đó sai nhưng không biết ở đâu hay vì sao. Observability trả lời 'ở đâu/vì sao' từ tín hiệu bên ngoài thay vì đoán mò." } },
    { topic: { en: "Centralized visibility across many microservices", vi: "Quan sát tập trung trên nhiều microservice" }, detail: { en: "A key value is monitoring many microservices in ONE place and correlating logs, metrics and events together — this correlation is what makes troubleshooting faster.", vi: "Một giá trị cốt lõi là theo dõi nhiều microservice ở MỘT nơi và tương quan logs, metrics và events cùng nhau — chính sự tương quan này giúp gỡ lỗi nhanh hơn." } },
    { topic: { en: "What signals GKE captures by default", vi: "Tín hiệu GKE thu mặc định" }, detail: { en: "By default GKE collects system AND application logs plus pod and node metrics, and ships pre-configured dashboards for cluster utilization, pod health and app performance — you only customize dashboards/alerts as needed.", vi: "Mặc định GKE thu log hệ thống VÀ ứng dụng cùng metric của pod và node, và cung cấp dashboard dựng sẵn cho mức sử dụng cluster, sức khoẻ pod và hiệu năng ứng dụng — bạn chỉ tuỳ biến dashboard/alert khi cần." } },
    { topic: { en: "Default routing of each data type", vi: "Định tuyến mặc định của từng loại dữ liệu" }, detail: { en: "Built-in integration routes system/app/audit logs → Cloud Logging, system metrics → Cloud Monitoring, and Prometheus metrics → Managed Service for Prometheus, giving unified observability without setup.", vi: "Tích hợp sẵn định tuyến log hệ thống/ứng dụng/audit → Cloud Logging, metric hệ thống → Cloud Monitoring, và metric Prometheus → Managed Service for Prometheus, cho observability thống nhất không cần thiết lập." } },
    { topic: { en: "OpenTelemetry solves the tool/format fragmentation problem", vi: "OpenTelemetry giải quyết phân mảnh công cụ/định dạng" }, detail: { en: "The slide frames OTel as the answer to a specific challenge: different tools and formats for logs, metrics and traces. OTel gives one standard set of APIs/SDKs that works across cloud platforms and most programming languages.", vi: "Slide đặt OTel là lời giải cho một thách thức cụ thể: công cụ và định dạng khác nhau cho logs, metrics, traces. OTel cung cấp một bộ API/SDK chuẩn hoạt động trên mọi nền tảng cloud và hầu hết ngôn ngữ lập trình." } },
    { topic: { en: "SLOs track reliability targets from collected metrics", vi: "SLO theo dõi mục tiêu độ tin cậy từ metric thu được" }, detail: { en: "A scenario on the slide: to track whether services meet reliability targets, create SLOs (Service Level Objectives) in Cloud Monitoring built on the GKE metrics already collected.", vi: "Một tình huống trên slide: để theo dõi service có đạt mục tiêu độ tin cậy không, tạo SLO (Service Level Objectives) trong Cloud Monitoring dựa trên metric GKE đã thu sẵn." } },
  ],
  scenarios: [
    { situation: { en: "You want to solve a production issue using logs and metrics together.", vi: "Bạn muốn xử lý một sự cố production bằng cách dùng kết hợp logs và metrics." }, answer: { en: "Cloud Logging + Cloud Monitoring dashboards", vi: "Dashboard Cloud Logging + Cloud Monitoring" }, why: { en: "Correlating pod logs (Cloud Logging) with system metrics (Cloud Monitoring) on dashboards lets you detect the root cause instead of guessing.", vi: "Tương quan log pod (Cloud Logging) với metric hệ thống (Cloud Monitoring) trên dashboard giúp tìm nguyên nhân gốc thay vì đoán mò." } },
    { situation: { en: "You want to be alerted when pods fail or CPU usage spikes.", vi: "Bạn muốn được cảnh báo khi pod hỏng hoặc CPU tăng vọt." }, answer: { en: "Alerting policies in Cloud Monitoring", vi: "Alerting policy trong Cloud Monitoring" }, why: { en: "GKE system metrics already flow to Cloud Monitoring, so you just define alerting policies on those metrics to be notified of failures or spikes.", vi: "Metric hệ thống GKE đã đổ về Cloud Monitoring, nên bạn chỉ cần định nghĩa alerting policy trên các metric đó để được báo khi có lỗi hoặc tăng vọt." } },
    { situation: { en: "You want a central view of workload health across the whole cluster.", vi: "Bạn muốn một góc nhìn tập trung về sức khoẻ workload trên toàn cluster." }, answer: { en: "Pre-configured (or custom) observability dashboards", vi: "Dashboard observability dựng sẵn (hoặc tuỳ biến)" }, why: { en: "GKE ships pre-configured dashboards for cluster utilization, pod health and app performance; you can also build custom ones to monitor deployments.", vi: "GKE cung cấp dashboard dựng sẵn cho mức dùng cluster, sức khoẻ pod và hiệu năng app; bạn cũng có thể dựng dashboard tuỳ biến để theo dõi deployment." } },
    { situation: { en: "You want to track whether your services meet their reliability targets.", vi: "Bạn muốn theo dõi xem các service có đạt mục tiêu độ tin cậy không." }, answer: { en: "SLOs in Cloud Monitoring", vi: "SLO trong Cloud Monitoring" }, why: { en: "Create Service Level Objectives in Cloud Monitoring built on the GKE metrics already collected, to measure performance goals over time.", vi: "Tạo Service Level Objectives trong Cloud Monitoring dựa trên metric GKE đã thu sẵn, để đo mục tiêu hiệu năng theo thời gian." } },
    { situation: { en: "You need to trigger real-time alerts and complex automation based on logs.", vi: "Bạn cần kích hoạt cảnh báo real-time và tự động hoá phức tạp dựa trên log." }, answer: { en: "Export logs to Pub/Sub", vi: "Xuất log sang Pub/Sub" }, why: { en: "Streaming logs to Pub/Sub enables real-time pipelines that drive automation and alerts; BigQuery is for analytics/reporting, not real-time reaction.", vi: "Stream log sang Pub/Sub cho phép pipeline real-time điều khiển tự động hoá và alert; BigQuery dùng cho phân tích/báo cáo, không phải phản ứng real-time." } },
  ],
  slideLink: SLIDE,
  title: {
    en: "Exploring Observability for GKE - OpenTelemetry and more",
    vi: "Khám phá Observability cho GKE - OpenTelemetry và hơn thế",
  },
  summary: {
    en: "Observability is the ability to understand what's happening inside a system from external signals: LOGS, METRICS and TRACES. In Kubernetes lots can go wrong (service, deployment, replica set, node, control plane), and in microservices a request crosses many services, so you need cluster-health visibility, application insights, tracing, dashboards and alerting without building it yourself. In GKE, monitoring and logging are ENABLED BY DEFAULT — system/app/audit logs flow to Cloud Logging, system metrics to Cloud Monitoring, with pre-configured dashboards and no agents to install. Observability for GKE integrates with Cloud Monitoring, Cloud Logging and Managed Service for Prometheus, and you can add metric packages (control-plane metrics, kube-state metrics) and Prometheus exporters for third-party apps (MongoDB, Redis, MySQL, Nginx). OpenTelemetry is a single CNCF standard (APIs/SDKs, vendor- and language-neutral) for collecting logs, metrics and traces; Managed OpenTelemetry for GKE collects OTLP telemetry and exports metrics→Cloud Monitoring, logs→Cloud Logging, traces→Cloud Trace. You can also export observability data to Pub/Sub (real-time pipelines) and BigQuery (analytics/reporting).",
    vi: "Observability là khả năng hiểu điều gì đang xảy ra bên trong hệ thống từ các tín hiệu bên ngoài: LOGS, METRICS và TRACES. Trong Kubernetes có rất nhiều thứ có thể hỏng (service, deployment, replica set, node, control plane), và trong microservices một request đi qua nhiều service, nên bạn cần khả năng quan sát sức khoẻ cluster, insight ứng dụng, tracing, dashboard và alerting mà không phải tự xây. Trong GKE, monitoring và logging được BẬT MẶC ĐỊNH — log hệ thống/ứng dụng/audit đổ về Cloud Logging, metric hệ thống về Cloud Monitoring, có dashboard dựng sẵn và không cần cài agent. Observability cho GKE tích hợp với Cloud Monitoring, Cloud Logging và Managed Service for Prometheus, và bạn có thể thêm gói metric (control-plane metrics, kube-state metrics) và Prometheus exporter cho ứng dụng bên thứ ba (MongoDB, Redis, MySQL, Nginx). OpenTelemetry là một chuẩn duy nhất của CNCF (API/SDK, trung lập nhà cung cấp và ngôn ngữ) để thu thập logs, metrics, traces; Managed OpenTelemetry for GKE thu telemetry OTLP và xuất metrics→Cloud Monitoring, logs→Cloud Logging, traces→Cloud Trace. Bạn cũng có thể xuất dữ liệu observability sang Pub/Sub (pipeline real-time) và BigQuery (phân tích/báo cáo).",
  },
  simpleExplain: {
    en: `Imagine your app is a patient at the doctor. The doctor cannot see inside you, so they watch outside signals to figure out what is wrong. Observability is exactly that: watching signals to understand what is happening inside your system.

There are three signals. LOGS are like the patient's diary ("at 3pm I felt dizzy") - text notes of events. METRICS are numbers like temperature and heart rate (CPU, speed, error count). TRACES follow one request as it travels through many services, like tracking a package across every delivery hub.

The good news: in GKE this health-monitoring is turned ON automatically, no setup needed. Logs go to Cloud Logging, metrics go to Cloud Monitoring, traces go to Cloud Trace - each signal has its own home.

OpenTelemetry is just one common language everyone agrees to speak, so any app and any tool can understand each other.`,
    vi: `Hãy tưởng tượng ứng dụng của bạn là một bệnh nhân đi khám. Bác sĩ không nhìn được vào trong cơ thể bạn, nên họ quan sát các dấu hiệu bên ngoài để đoán bệnh. Observability đúng là vậy: quan sát tín hiệu để hiểu chuyện gì đang xảy ra bên trong hệ thống.

Có ba tín hiệu. LOGS giống như nhật ký của bệnh nhân ("3 giờ chiều tôi thấy chóng mặt") - ghi chú dạng chữ về các sự kiện. METRICS là các con số như nhiệt độ và nhịp tim (CPU, tốc độ, số lỗi). TRACES theo dõi một request khi nó đi qua nhiều dịch vụ, giống như lần theo một bưu kiện qua từng trạm giao hàng.

Tin vui: trong GKE việc theo dõi sức khoẻ này được BẬT tự động, không cần thiết lập. Logs về Cloud Logging, metrics về Cloud Monitoring, traces về Cloud Trace - mỗi tín hiệu có một ngôi nhà riêng.

OpenTelemetry chỉ là một ngôn ngữ chung mà mọi người đồng ý nói, để mọi ứng dụng và mọi công cụ hiểu được nhau.`,
  },
  deepDive: {
    what: {
      en: "Observability is the ability to understand what is happening inside a system from its external signals: LOGS (text events), METRICS (numbers like CPU, latency, errors) and TRACES (a request's path across microservices). In GKE this monitoring is built-in and enabled by default. OpenTelemetry (OTel) is a single CNCF standard with APIs/SDKs to collect all three signals in a vendor- and language-neutral way.",
      vi: "Observability là khả năng hiểu điều gì đang xảy ra bên trong hệ thống từ các tín hiệu bên ngoài: LOGS (sự kiện dạng chữ), METRICS (con số như CPU, độ trễ, lỗi) và TRACES (đường đi của request qua các microservice). Trong GKE việc theo dõi này tích hợp sẵn và bật mặc định. OpenTelemetry (OTel) là một chuẩn duy nhất của CNCF với API/SDK để thu cả ba tín hiệu, trung lập nhà cung cấp và ngôn ngữ.",
    },
    why: {
      en: "In Kubernetes and microservices a lot can go wrong (service, deployment, replica set, node, control plane) and a single request crosses many services, so guessing the root cause is hopeless. Observability lets you correlate logs, metrics and traces in one place to detect, diagnose and fix problems fast. OpenTelemetry exists because different tools and formats fragment telemetry; one standard removes that lock-in.",
      vi: "Trong Kubernetes và microservices có rất nhiều thứ có thể hỏng (service, deployment, replica set, node, control plane) và một request đi qua nhiều service, nên đoán nguyên nhân gốc là vô vọng. Observability cho phép tương quan logs, metrics và traces ở một nơi để phát hiện, chẩn đoán và sửa lỗi nhanh. OpenTelemetry ra đời vì công cụ và định dạng khác nhau làm phân mảnh telemetry; một chuẩn duy nhất loại bỏ sự lệ thuộc đó.",
    },
    when: {
      en: "Use built-in Observability for GKE whenever you run workloads on GKE and want visibility without installing agents. Add metric packages (control-plane, kube-state) or Prometheus exporters when you need deeper or third-party metrics. Use OpenTelemetry when you want vendor-neutral instrumentation across many languages. Export to Pub/Sub for real-time reaction and BigQuery for analytics — not the other way around.",
      vi: "Dùng Observability for GKE tích hợp sẵn bất cứ khi nào bạn chạy workload trên GKE và muốn quan sát mà không cần cài agent. Thêm gói metric (control-plane, kube-state) hoặc Prometheus exporter khi cần metric sâu hơn hoặc của bên thứ ba. Dùng OpenTelemetry khi muốn trang bị trung lập nhà cung cấp trên nhiều ngôn ngữ. Xuất sang Pub/Sub để phản ứng real-time và BigQuery để phân tích — không làm ngược lại.",
    },
    how: {
      en: "GKE clusters have logging & monitoring on by default; just open the pre-configured dashboards in Cloud Monitoring. Each signal routes automatically: metrics→Cloud Monitoring, logs→Cloud Logging, traces→Cloud Trace. To go further, run gcloud container clusters update --monitoring to add metric packages, instrument apps with the OpenTelemetry SDK emitting OTLP, define SLOs and alerting policies, and create a log sink with gcloud logging sinks create to stream to Pub/Sub or BigQuery.",
      vi: "Cluster GKE bật sẵn logging & monitoring; chỉ cần mở dashboard dựng sẵn trong Cloud Monitoring. Mỗi tín hiệu tự định tuyến: metrics→Cloud Monitoring, logs→Cloud Logging, traces→Cloud Trace. Để nâng cao, chạy gcloud container clusters update --monitoring để thêm gói metric, trang bị app bằng OpenTelemetry SDK phát OTLP, định nghĩa SLO và alerting policy, và tạo log sink bằng gcloud logging sinks create để stream sang Pub/Sub hoặc BigQuery.",
    },
    examples: [
      { en: "An app is suddenly slow; you open the GKE dashboard and correlate a CPU spike (metric) with error logs (log) to find the failing pod.", vi: "Một app đột nhiên chậm; bạn mở dashboard GKE và tương quan CPU tăng vọt (metric) với log lỗi (log) để tìm pod bị lỗi." },
      { en: "A trace shows a request spent 2 seconds in the payment service, pinpointing the bottleneck across microservices.", vi: "Một trace cho thấy request mất 2 giây ở service thanh toán, định vị nút thắt giữa các microservice." },
      { en: "You enable a Prometheus exporter so Redis metrics flow into Managed Service for Prometheus with no custom code.", vi: "Bạn bật một Prometheus exporter để metric Redis đổ vào Managed Service for Prometheus mà không cần code tuỳ chỉnh." },
      { en: "A log sink streams k8s_container logs to Pub/Sub, triggering an automated function the moment a fatal error appears.", vi: "Một log sink stream log k8s_container sang Pub/Sub, kích hoạt một function tự động ngay khi xuất hiện lỗi nghiêm trọng." },
      { en: "You create an SLO in Cloud Monitoring targeting 99.9% availability, built on GKE metrics already collected.", vi: "Bạn tạo một SLO trong Cloud Monitoring nhắm 99.9% khả dụng, dựa trên metric GKE đã thu sẵn." },
    ],
  },
  objectives: [
    { en: "Define observability and its three signals: logs, metrics, traces.", vi: "Định nghĩa observability và ba tín hiệu: logs, metrics, traces." },
    { en: "Explain why observability is critical in Kubernetes/microservices (many failure points, cross-service requests).", vi: "Giải thích vì sao observability quan trọng trong Kubernetes/microservices (nhiều điểm lỗi, request xuyên service)." },
    { en: "List the built-in GKE integrations: Cloud Monitoring, Cloud Logging, Managed Service for Prometheus.", vi: "Liệt kê tích hợp sẵn của GKE: Cloud Monitoring, Cloud Logging, Managed Service for Prometheus." },
    { en: "Explain OpenTelemetry as a single standard and Managed OpenTelemetry for GKE.", vi: "Giải thích OpenTelemetry là một chuẩn duy nhất và Managed OpenTelemetry for GKE." },
    { en: "Map each signal to its Google Cloud destination (metrics→Monitoring, logs→Logging, traces→Trace).", vi: "Ánh xạ mỗi tín hiệu tới đích Google Cloud (metrics→Monitoring, logs→Logging, traces→Trace)." },
    { en: "Know how to export observability data to Pub/Sub and BigQuery.", vi: "Biết cách xuất dữ liệu observability sang Pub/Sub và BigQuery." },
  ],
  keyConcepts: [
    { term: "Observability", en: "Understanding what's happening inside a system from external signals: logs, metrics, traces. Lets you detect, diagnose and find the root cause of problems.", vi: "Hiểu điều gì xảy ra bên trong hệ thống từ tín hiệu bên ngoài: logs, metrics, traces. Giúp phát hiện, chẩn đoán và tìm nguyên nhân gốc của lỗi." },
    { term: "Logs / Metrics / Traces", en: "The three signals. Logs = text events; Metrics = numeric measurements (CPU, latency, errors); Traces = a request's path across microservices.", vi: "Ba tín hiệu. Logs = sự kiện dạng văn bản; Metrics = số đo (CPU, độ trễ, lỗi); Traces = đường đi của một request qua các microservice." },
    { term: "Observability for GKE", en: "Monitoring & logging are enabled by default — system/app/audit logs + metrics captured automatically, with pre-configured dashboards, no agents needed. Centralized visibility across microservices.", vi: "Monitoring & logging bật mặc định — log hệ thống/ứng dụng/audit + metric thu tự động, có dashboard dựng sẵn, không cần agent. Quan sát tập trung trên nhiều microservice." },
    { term: "Cloud Monitoring", en: "Where you view metrics, build dashboards and create alerts. GKE system metrics flow here automatically.", vi: "Nơi xem metric, dựng dashboard và tạo alert. Metric hệ thống GKE đổ về đây tự động." },
    { term: "Cloud Logging", en: "Centralized log collection. GKE system, application and audit logs are sent here by default.", vi: "Thu thập log tập trung. Log hệ thống, ứng dụng và audit của GKE gửi về đây mặc định." },
    { term: "Managed Service for Prometheus", en: "Managed way to gather and visualize Prometheus-style metrics. GKE provides built-in Prometheus exporters for third-party apps (MongoDB, Redis, MySQL, Nginx).", vi: "Cách có quản lý để thu và trực quan hoá metric kiểu Prometheus. GKE cung cấp Prometheus exporter sẵn cho ứng dụng bên thứ ba (MongoDB, Redis, MySQL, Nginx)." },
    { term: "Metric packages", en: "Optional extra metrics: control-plane metrics (API server, scheduler, controller manager) and kube-state metrics (deployments, pods, nodes).", vi: "Gói metric thêm tuỳ chọn: control-plane metrics (API server, scheduler, controller manager) và kube-state metrics (deployment, pod, node)." },
    { term: "OpenTelemetry (OTel)", en: "A single open-source CNCF standard with APIs/SDKs to collect logs, metrics and traces. Vendor-neutral and language-neutral; integrate the SDK into your apps.", vi: "Một chuẩn mã nguồn mở duy nhất của CNCF với API/SDK để thu logs, metrics, traces. Trung lập nhà cung cấp và ngôn ngữ; tích hợp SDK vào ứng dụng." },
    { term: "Managed OpenTelemetry for GKE", en: "Collects telemetry sent via the OpenTelemetry protocol (OTLP) and exports it: metrics→Cloud Monitoring, logs→Cloud Logging, traces→Cloud Trace.", vi: "Thu telemetry gửi qua giao thức OpenTelemetry (OTLP) và xuất: metrics→Cloud Monitoring, logs→Cloud Logging, traces→Cloud Trace." },
  ],
  handsOn: [
    { en: "Confirm a GKE cluster has logging & monitoring enabled (it's on by default) and open the pre-configured dashboards.", vi: "Xác nhận cluster GKE đã bật logging & monitoring (mặc định bật) và mở các dashboard dựng sẵn.", cmd: "gcloud container clusters describe demo-cluster --region=us-central1 \\\n  --format='value(loggingConfig,monitoringConfig)'" },
    { en: "Enable an additional metric package, e.g. control-plane (API server) metrics.", vi: "Bật một gói metric bổ sung, vd metric control-plane (API server).", cmd: "gcloud container clusters update demo-cluster --region=us-central1 \\\n  --monitoring=SYSTEM,API_SERVER,SCHEDULER,CONTROLLER_MANAGER" },
    { en: "Instrument your microservice with the OpenTelemetry SDK so it emits logs/metrics/traces via OTLP.", vi: "Trang bị OpenTelemetry SDK cho microservice để phát logs/metrics/traces qua OTLP.", cmd: "# vd Python\npip install opentelemetry-sdk opentelemetry-exporter-otlp\n# export OTEL_EXPORTER_OTLP_ENDPOINT tới collector cua Managed OpenTelemetry for GKE" },
    { en: "Create a log sink to stream logs to Pub/Sub (real-time) or BigQuery (analytics).", vi: "Tạo log sink để stream log sang Pub/Sub (real-time) hoặc BigQuery (phân tích).", cmd: "gcloud logging sinks create gke-bq-sink \\\n  bigquery.googleapis.com/projects/MY_PROJECT/datasets/gke_logs \\\n  --log-filter='resource.type=\"k8s_container\"'" },
  ],
  examTips: [
    { en: "Signal → destination: metrics → Cloud Monitoring, logs → Cloud Logging, traces → Cloud Trace. Remember the 3 signals = logs, metrics, traces.", vi: "Tín hiệu → đích: metrics → Cloud Monitoring, logs → Cloud Logging, traces → Cloud Trace. Nhớ 3 tín hiệu = logs, metrics, traces." },
    { en: "In GKE, monitoring & logging are ON BY DEFAULT — no agents to install. 'visibility without manual setup' points to Observability for GKE.", vi: "Trong GKE, monitoring & logging BẬT MẶC ĐỊNH — không cần cài agent. 'quan sát mà không cần thiết lập thủ công' chỉ tới Observability for GKE." },
    { en: "'Single, vendor/language-neutral standard for logs+metrics+traces' = OpenTelemetry. Managed OpenTelemetry for GKE collects OTLP and exports to Monitoring/Logging/Trace.", vi: "'Một chuẩn duy nhất, trung lập nhà cung cấp/ngôn ngữ cho logs+metrics+traces' = OpenTelemetry. Managed OpenTelemetry for GKE thu OTLP và xuất sang Monitoring/Logging/Trace." },
    { en: "Export targets: 'real-time reaction on logs' → Pub/Sub; 'advanced analytics/reporting on logs' → BigQuery. Prometheus metrics → Managed Service for Prometheus; third-party app metrics → built-in Prometheus exporters.", vi: "Đích xuất: 'phản ứng real-time theo log' → Pub/Sub; 'phân tích/báo cáo nâng cao theo log' → BigQuery. Metric Prometheus → Managed Service for Prometheus; metric ứng dụng bên thứ ba → Prometheus exporter sẵn." },
  ],
  mindmap: {
    en: `# Observability for GKE
## What
- Understand system from external signals
- 3 signals: Logs, Metrics, Traces
## Why in K8s
- Many failure points: service, deployment, RS, node, control plane
- Microservice request crosses services -> trace it
- Need cluster health + app insights + alerting
## Built-in GKE
- Monitoring & logging ON by default, no agents
- Pre-configured dashboards
- Integrations
  - Cloud Monitoring (metrics, dashboards, alerts)
  - Cloud Logging (system/app/audit logs)
  - Managed Service for Prometheus
- Extra: control-plane metrics, kube-state metrics
- Third-party: Prometheus exporters (MongoDB, Redis, MySQL, Nginx)
## OpenTelemetry
- Single CNCF standard, APIs/SDKs
- Vendor- & language-neutral
- Managed OpenTelemetry for GKE (OTLP)
  - metrics -> Cloud Monitoring
  - logs -> Cloud Logging
  - traces -> Cloud Trace
## Export
- Pub/Sub: real-time pipelines, trigger automation/alerts
- BigQuery: analytics & reporting`,
    vi: `# Observability cho GKE
## Là gì
- Hiểu hệ thống từ các tín hiệu bên ngoài
- 3 tín hiệu: Logs, Metrics, Traces
## Vì sao trong K8s
- Nhiều điểm lỗi: service, deployment, RS, node, control plane
- Request microservice đi xuyên service -> trace nó
- Cần sức khoẻ cluster + insight app + alerting
## Sẵn trong GKE
- Monitoring & logging BẬT mặc định, không cần agent
- Dashboard dựng sẵn
- Tích hợp
  - Cloud Monitoring (metric, dashboard, alert)
  - Cloud Logging (log hệ thống/app/audit)
  - Managed Service for Prometheus
- Thêm: control-plane metrics, kube-state metrics
- Bên thứ ba: Prometheus exporter (MongoDB, Redis, MySQL, Nginx)
## OpenTelemetry
- Một chuẩn CNCF duy nhất, API/SDK
- Trung lập nhà cung cấp & ngôn ngữ
- Managed OpenTelemetry for GKE (OTLP)
  - metrics -> Cloud Monitoring
  - logs -> Cloud Logging
  - traces -> Cloud Trace
## Xuất ra
- Pub/Sub: pipeline real-time, kích hoạt tự động hoá/alert
- BigQuery: phân tích & báo cáo`,
  },
  quiz: [
    {
      q: { en: "What are the three external signals of observability?", vi: "Ba tín hiệu bên ngoài của observability là gì?" },
      options: [
        { en: "CPU, memory, disk", vi: "CPU, bộ nhớ, đĩa" },
        { en: "Logs, metrics, traces", vi: "Logs, metrics, traces" },
        { en: "Pods, deployments, services", vi: "Pods, deployments, services" },
        { en: "Alerts, dashboards, reports", vi: "Alert, dashboard, báo cáo" },
      ],
      answer: 1,
      explain: { en: "Observability is understanding a system from logs, metrics and traces.", vi: "Observability là hiểu hệ thống qua logs, metrics và traces." },
    },
    {
      q: { en: "In Managed OpenTelemetry for GKE, where are TRACES exported to?", vi: "Trong Managed OpenTelemetry for GKE, TRACES được xuất tới đâu?" },
      options: [
        { en: "Cloud Monitoring", vi: "Cloud Monitoring" },
        { en: "Cloud Logging", vi: "Cloud Logging" },
        { en: "Cloud Trace", vi: "Cloud Trace" },
        { en: "BigQuery", vi: "BigQuery" },
      ],
      answer: 2,
      explain: { en: "Metrics→Cloud Monitoring, logs→Cloud Logging, traces→Cloud Trace.", vi: "Metrics→Cloud Monitoring, logs→Cloud Logging, traces→Cloud Trace." },
    },
    {
      q: { en: "You want a single, vendor- and language-neutral standard to collect logs, metrics and traces from your microservices. What is it?", vi: "Bạn muốn một chuẩn duy nhất, trung lập nhà cung cấp và ngôn ngữ để thu logs, metrics, traces từ microservice. Đó là gì?" },
      options: [
        { en: "Cloud Monitoring", vi: "Cloud Monitoring" },
        { en: "OpenTelemetry", vi: "OpenTelemetry" },
        { en: "Prometheus exporter", vi: "Prometheus exporter" },
        { en: "Pub/Sub", vi: "Pub/Sub" },
      ],
      answer: 1,
      explain: { en: "OpenTelemetry is the single CNCF standard (APIs/SDKs) for all three signals.", vi: "OpenTelemetry là chuẩn duy nhất của CNCF (API/SDK) cho cả ba tín hiệu." },
    },
    {
      q: { en: "You need to stream GKE logs to trigger real-time automation and alerts. Which service should the logs be exported to?", vi: "Bạn cần stream log GKE để kích hoạt tự động hoá và alert real-time. Nên xuất log tới dịch vụ nào?" },
      options: [
        { en: "BigQuery", vi: "BigQuery" },
        { en: "Pub/Sub", vi: "Pub/Sub" },
        { en: "Cloud Trace", vi: "Cloud Trace" },
        { en: "Managed Service for Prometheus", vi: "Managed Service for Prometheus" },
      ],
      answer: 1,
      explain: { en: "Stream logs to Pub/Sub for real-time pipelines (trigger automation/alerts). BigQuery is for analytics/reporting.", vi: "Stream log sang Pub/Sub cho pipeline real-time (kích hoạt tự động/alert). BigQuery dùng cho phân tích/báo cáo." },
    },
  ],
  flashcards: [
    { front: { en: "Three observability signals", vi: "Ba tín hiệu observability" }, back: { en: "Logs, Metrics, Traces.", vi: "Logs, Metrics, Traces." } },
    { front: { en: "GKE logging/monitoring default?", vi: "Logging/monitoring GKE mặc định?" }, back: { en: "Enabled by default — logs+metrics captured automatically, no agents needed.", vi: "Bật mặc định — log+metric thu tự động, không cần agent." } },
    { front: { en: "Signal → Google Cloud destination", vi: "Tín hiệu → đích Google Cloud" }, back: { en: "Metrics→Cloud Monitoring, Logs→Cloud Logging, Traces→Cloud Trace.", vi: "Metrics→Cloud Monitoring, Logs→Cloud Logging, Traces→Cloud Trace." } },
    { front: { en: "What is OpenTelemetry?", vi: "OpenTelemetry là gì?" }, back: { en: "A single CNCF standard (APIs/SDKs) to collect logs/metrics/traces; vendor- and language-neutral.", vi: "Một chuẩn CNCF duy nhất (API/SDK) thu logs/metrics/traces; trung lập nhà cung cấp và ngôn ngữ." } },
    { front: { en: "Managed OpenTelemetry for GKE", vi: "Managed OpenTelemetry for GKE" }, back: { en: "Collects OTLP telemetry and exports to Cloud Monitoring/Logging/Trace.", vi: "Thu telemetry OTLP và xuất sang Cloud Monitoring/Logging/Trace." } },
    { front: { en: "Third-party app metrics (MongoDB, Redis...)", vi: "Metric ứng dụng bên thứ ba (MongoDB, Redis...)" }, back: { en: "Use GKE's built-in Prometheus exporters → Managed Service for Prometheus.", vi: "Dùng Prometheus exporter sẵn của GKE → Managed Service for Prometheus." } },
    { front: { en: "Export logs to Pub/Sub vs BigQuery", vi: "Xuất log sang Pub/Sub vs BigQuery" }, back: { en: "Pub/Sub = real-time pipelines/automation; BigQuery = analytics/reporting.", vi: "Pub/Sub = pipeline/tự động real-time; BigQuery = phân tích/báo cáo." } },
  ],
};
