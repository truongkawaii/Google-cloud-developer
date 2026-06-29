import type { Section } from "../../types";

const SLIDE =
  "https://github.com/in28minutes/course-material/raw/main/14-google-certified-professional-cloud-developer/Course-Presentation-GoogleCloudProfessionalCloudDeveloper-v2.pdf";

export const s45: Section = {
  id: "45-operations-in-google-cloud-platform",
  number: "45",
  group: "operations",
  videoCount: 20,
  estMinutes: 140,
  scenarios: [
    {
      situation: { en: "You want to trigger an alert whenever your application becomes unavailable.", vi: "Bạn muốn kích hoạt cảnh báo bất cứ khi nào ứng dụng của bạn không khả dụng." },
      answer: { en: "Cloud Monitoring uptime check + alerting policy.", vi: "Cloud Monitoring uptime check + alerting policy." },
      why: { en: "An uptime check periodically probes the app and an alerting policy notifies you when it's down.", vi: "Uptime check định kỳ thăm dò app và alerting policy báo cho bạn khi nó sập." },
    },
    {
      situation: { en: "You want to identify the prominent exceptions and errors happening for one specific microservice in real time.", vi: "Bạn muốn xác định các exception và lỗi nổi bật đang xảy ra cho một microservice cụ thể theo thời gian thực." },
      answer: { en: "Error Reporting.", vi: "Error Reporting." },
      why: { en: "Error Reporting aggregates exceptions from Cloud Logging and shows top/recent errors with counts and timing.", vi: "Error Reporting gom exception từ Cloud Logging và hiện lỗi top/gần đây kèm số lần và thời điểm." },
    },
    {
      situation: { en: "You need to find out, for one request, which microservices it hits and how much latency each adds.", vi: "Bạn cần tìm xem, với một request, nó đi qua các microservice nào và mỗi cái thêm bao nhiêu độ trễ." },
      answer: { en: "Cloud Trace.", vi: "Cloud Trace." },
      why: { en: "Cloud Trace is distributed tracing — it shows the latency a request spends across each microservice.", vi: "Cloud Trace là tracing phân tán — hiện độ trễ một request tiêu tốn ở từng microservice." },
    },
    {
      situation: { en: "Trace already showed one microservice is slow; now you must find WHY it consumes the most CPU/memory inside that service.", vi: "Trace đã chỉ ra một microservice chậm; giờ bạn phải tìm VÌ SAO nó tốn nhiều CPU/bộ nhớ nhất bên trong dịch vụ đó." },
      answer: { en: "Cloud Profiler.", vi: "Cloud Profiler." },
      why: { en: "Profiler does low-overhead CPU/memory profiling linked to source code to find bottlenecks WITHIN the already-identified slow service.", vi: "Profiler làm profiling CPU/bộ nhớ overhead thấp gắn với mã nguồn để tìm điểm nghẽn TRONG dịch vụ đã xác định là chậm." },
    },
    {
      situation: { en: "An issue happens only in production and you need to inspect local variables or add a log point without redeploying.", vi: "Một lỗi chỉ xảy ra ở production và bạn cần xem biến cục bộ hoặc thêm log point mà không redeploy." },
      answer: { en: "Cloud Debugger.", vi: "Cloud Debugger." },
      why: { en: "Cloud Debugger captures debug snapshots (local vars + call stack) and conditional log points at runtime without a redeploy.", vi: "Cloud Debugger chụp debug snapshot (biến cục bộ + call stack) và log point có điều kiện lúc chạy mà không redeploy." },
    },
    {
      situation: { en: "You must build a dashboard counting how many times a specific substring appears in your application logs.", vi: "Bạn phải làm dashboard đếm số lần một chuỗi con cụ thể xuất hiện trong log ứng dụng." },
      answer: { en: "A logs-based counter metric (Cloud Logging → Cloud Monitoring).", vi: "Một logs-based counter metric (Cloud Logging → Cloud Monitoring)." },
      why: { en: "Create a logs-based counter metric filtering on the substring; it flows automatically into Cloud Monitoring for dashboards and alerts.", vi: "Tạo logs-based counter metric lọc theo chuỗi con; nó tự chảy vào Cloud Monitoring cho dashboard và cảnh báo." },
    },
    {
      situation: { en: "You just need to read and search the logs for one specific request.", vi: "Bạn chỉ cần đọc và tìm log cho một request cụ thể." },
      answer: { en: "Cloud Logging (Logs Explorer).", vi: "Cloud Logging (Logs Explorer)." },
      why: { en: "Cloud Logging stores and lets you search/filter log entries — go to Logs Explorer and query for that request.", vi: "Cloud Logging lưu và cho phép tìm/lọc log entry — vào Logs Explorer và truy vấn request đó." },
    },
  ],
  slideLink: SLIDE,
  title: {
    en: "Operations in Google Cloud (Cloud Operations Suite)",
    vi: "Vận hành (Operations) trong Google Cloud (Cloud Operations Suite)",
  },
  summary: {
    en: "Once apps are in production you need observability. The Cloud Operations suite (formerly 'Stackdriver') covers: Cloud Monitoring (metrics, dashboards, alerting policies, uptime checks; can monitor multiple GCP projects AND AWS accounts via a workspace), Cloud Logging (exabyte-scale managed log store with Logs Explorer, logs-based metrics, and a log router that sends entries to log buckets/sinks), Cloud Trace (distributed tracing — request latency across microservices), Cloud Profiler (low-overhead CPU/memory profiling to find bottlenecks), and Error Reporting (aggregates exceptions in real time). For VMs, default metrics are limited — install the Ops Agent (recommended; logs + metrics) or the older Cloud Monitoring agent (metrics) / Logging agent (logs). Most managed services (GKE, App Engine, Cloud Run, Cloud Functions) send stdout/stderr automatically. Instrument apps with OpenTelemetry/OpenCensus rather than the low-level APIs. Old 'Stackdriver' names may still appear on the exam.",
    vi: "Khi ứng dụng đã chạy production, bạn cần khả năng quan sát (observability). Bộ Cloud Operations (trước gọi là 'Stackdriver') gồm: Cloud Monitoring (metric, dashboard, alerting policy, uptime check; có thể giám sát nhiều project GCP VÀ tài khoản AWS qua một workspace), Cloud Logging (kho log có quản lý quy mô exabyte với Logs Explorer, logs-based metrics, và log router định tuyến entry tới log bucket/sink), Cloud Trace (tracing phân tán — độ trễ request xuyên các microservice), Cloud Profiler (profiling CPU/bộ nhớ overhead thấp để tìm điểm nghẽn) và Error Reporting (gom exception theo thời gian thực). Với VM, metric mặc định hạn chế — cài Ops Agent (khuyến nghị; cả log + metric) hoặc Cloud Monitoring agent cũ (metric) / Logging agent (log). Đa số dịch vụ có quản lý (GKE, App Engine, Cloud Run, Cloud Functions) gửi stdout/stderr tự động. Instrument ứng dụng bằng OpenTelemetry/OpenCensus thay vì API cấp thấp. Tên cũ 'Stackdriver' vẫn có thể xuất hiện trong đề thi.",
  },
  simpleExplain: {
    en: `Imagine your app is like a busy restaurant, and these tools are the cameras and helpers that watch over it.
Cloud Monitoring is like a guard who checks if the lights are on and rings an alarm if the shop suddenly closes (the app goes down).
Cloud Logging is the big notebook where everything that happens gets written down, so you can flip back and read what went wrong for one customer's order.
Cloud Trace is like following a single order from the kitchen to the table to see which station was the slowest.
Cloud Profiler then looks inside that slow station to find out WHY it is slow, like which cook is taking too long.
Cloud Debugger lets you peek at what is happening live without closing the restaurant, and Error Reporting gathers up all the complaints so you see the most common ones first.`,
    vi: `Hãy tưởng tượng ứng dụng của bạn giống một nhà hàng đông khách, còn các công cụ này là camera và người giúp việc trông coi nó.
Cloud Monitoring giống bác bảo vệ kiểm tra xem đèn còn sáng không và bấm chuông báo động nếu quán đột nhiên đóng cửa (app sập).
Cloud Logging là cuốn sổ to ghi lại mọi việc xảy ra, để bạn lật lại xem chuyện gì đã sai với đơn hàng của một khách.
Cloud Trace giống như đi theo một đơn hàng từ bếp ra tới bàn để xem khâu nào chậm nhất.
Cloud Profiler thì soi vào khâu chậm đó để tìm xem VÌ SAO nó chậm, kiểu như anh đầu bếp nào làm lâu quá.
Cloud Debugger cho bạn nhìn vào những gì đang diễn ra ngay lúc đó mà không phải đóng cửa quán, còn Error Reporting gom hết các lời than phiền lại để bạn thấy cái nào hay gặp nhất.`,
  },
  deepDive: {
    what: {
      en: "The Cloud Operations suite (formerly Stackdriver) is a bundle of managed observability services for apps running in production. It includes Cloud Monitoring (metrics, dashboards, alerts, uptime checks), Cloud Logging (store and search logs), Cloud Trace (distributed request latency), Cloud Profiler (CPU/memory profiling) and Error Reporting (aggregated exceptions). Together they tell you whether your app is healthy and, when it is not, where and why.",
      vi: "Bộ Cloud Operations (trước là Stackdriver) là tập hợp các dịch vụ observability có quản lý cho ứng dụng chạy production. Nó gồm Cloud Monitoring (metric, dashboard, cảnh báo, uptime check), Cloud Logging (lưu và tìm log), Cloud Trace (độ trễ request phân tán), Cloud Profiler (profiling CPU/bộ nhớ) và Error Reporting (gom exception). Cùng nhau chúng cho biết app có khoẻ không và khi không khoẻ thì lỗi ở đâu, vì sao.",
    },
    why: {
      en: "Once code is in production you cannot see what is happening inside it without instrumentation; users notice outages before you do. Observability lets you detect problems fast (alerts), debug them (logs, trace) and optimize cost/performance (profiler). It also gives you the audit trail and metrics needed for SLAs and compliance.",
      vi: "Khi code đã lên production, bạn không thể thấy bên trong nó nếu không có instrumentation; người dùng phát hiện sự cố trước cả bạn. Observability giúp phát hiện vấn đề nhanh (cảnh báo), debug (log, trace) và tối ưu chi phí/hiệu năng (profiler). Nó cũng cung cấp audit trail và metric cần cho SLA và tuân thủ.",
    },
    when: {
      en: "Use the matching tool for each need: alert on availability = Monitoring uptime check; read logs for a request = Cloud Logging; find which microservice is slow = Trace; find why one service is slow = Profiler; see top exceptions = Error Reporting. You generally do not need to pick just one — they work together. On VMs you must install an agent for memory/log data; on managed services (GKE, Cloud Run, App Engine) stdout/stderr is collected automatically.",
      vi: "Dùng đúng công cụ cho mỗi nhu cầu: cảnh báo khả dụng = Monitoring uptime check; đọc log cho một request = Cloud Logging; tìm microservice nào chậm = Trace; tìm vì sao một dịch vụ chậm = Profiler; xem exception top = Error Reporting. Thường không phải chọn một cái duy nhất — chúng phối hợp. Trên VM phải cài agent để lấy metric bộ nhớ/log; trên dịch vụ có quản lý (GKE, Cloud Run, App Engine) stdout/stderr được thu tự động.",
    },
    how: {
      en: "Create alerting policies and uptime checks in Cloud Monitoring; build logs-based metrics from a log filter (gcloud logging metrics create); route/export logs with sinks to Cloud Storage, BigQuery or Pub/Sub. Install the Ops Agent on VMs for logs+metrics. Instrument app code with OpenTelemetry/OpenCensus rather than the low-level APIs so you avoid lock-in.",
      vi: "Tạo alerting policy và uptime check trong Cloud Monitoring; xây logs-based metric từ một log filter (gcloud logging metrics create); định tuyến/export log bằng sink tới Cloud Storage, BigQuery hoặc Pub/Sub. Cài Ops Agent trên VM để lấy log+metric. Instrument code bằng OpenTelemetry/OpenCensus thay vì API cấp thấp để tránh lock-in.",
    },
    examples: [
      { en: "An online store creates an uptime check on its checkout URL plus an alerting policy that pages on-call via SMS when it fails.", vi: "Một cửa hàng online tạo uptime check trên URL checkout cùng alerting policy nhắn SMS cho người trực khi nó lỗi." },
      { en: "A team builds a logs-based counter metric on the substring 'payment declined' to chart how often payments fail.", vi: "Một đội xây logs-based counter metric trên chuỗi con 'payment declined' để vẽ biểu đồ tần suất thanh toán thất bại." },
      { en: "Cloud Trace shows a checkout request spends 800 ms in the inventory service; Cloud Profiler then reveals a slow JSON-parsing function inside it.", vi: "Cloud Trace cho thấy request checkout tốn 800 ms ở dịch vụ inventory; Cloud Profiler sau đó chỉ ra một hàm parse JSON chậm bên trong nó." },
      { en: "Error Reporting groups thousands of NullPointerExceptions into one entry so the team fixes the most frequent bug first.", vi: "Error Reporting gom hàng nghìn NullPointerException thành một entry để đội sửa lỗi hay gặp nhất trước." },
      { en: "Auditors require seven-year log retention, so a sink exports audit logs to a cheap Cloud Storage bucket.", vi: "Kiểm toán yêu cầu giữ log bảy năm, nên một sink export audit log tới một Cloud Storage bucket rẻ." },
    ],
  },
  objectives: [
    { en: "Map each operations need to its service (metrics→Monitoring, logs→Logging, latency→Trace, bottlenecks→Profiler, exceptions→Error Reporting, prod debug→Debugger).", vi: "Gán mỗi nhu cầu vận hành với dịch vụ tương ứng (metric→Monitoring, log→Logging, độ trễ→Trace, điểm nghẽn→Profiler, exception→Error Reporting, debug prod→Debugger)." },
    { en: "Use Cloud Monitoring: workspace, dashboards, alerting policies, uptime checks, custom & logs-based metrics.", vi: "Dùng Cloud Monitoring: workspace, dashboard, alerting policy, uptime check, custom & logs-based metric." },
    { en: "Use Cloud Logging: Logs Explorer, log buckets (_Required vs _Default), log router/sinks, exports.", vi: "Dùng Cloud Logging: Logs Explorer, log bucket (_Required vs _Default), log router/sink, export." },
    { en: "Choose the right VM agent: Ops Agent (logs+metrics, recommended) vs Logging agent vs Monitoring agent.", vi: "Chọn đúng agent cho VM: Ops Agent (log+metric, khuyến nghị) vs Logging agent vs Monitoring agent." },
    { en: "Know the four Cloud Audit Log types and how to export logs for long-term/compliance storage.", vi: "Biết bốn loại Cloud Audit Log và cách export log để lưu trữ dài hạn/tuân thủ." },
  ],
  keyConcepts: [
    { term: "Cloud Monitoring", en: "Metrics, dashboards/visualizations, ALERTING POLICIES (condition + notification channel + docs) and uptime checks. A workspace (with a host project) can aggregate MULTIPLE GCP projects AND AWS accounts.", vi: "Metric, dashboard/biểu đồ, ALERTING POLICY (điều kiện + kênh thông báo + tài liệu) và uptime check. Một workspace (có host project) gom được NHIỀU project GCP VÀ tài khoản AWS." },
    { term: "Cloud Logging", en: "Real-time, exabyte-scale, fully managed log management. Logs Explorer (search/filter), logs dashboards, log router. Ingests from any source (apps, GCP services, audit logs).", vi: "Quản lý log thời gian thực, quy mô exabyte, được quản lý hoàn toàn. Logs Explorer (tìm/lọc), logs dashboard, log router. Nạp từ mọi nguồn (app, dịch vụ GCP, audit log)." },
    { term: "Log buckets: _Required vs _Default", en: "_Required holds Admin Activity/System Event/Access Transparency logs — 400-day retention (fixed), free, can't delete. _Default holds everything else — 30-day default (configurable 1 day–10 years), billed, ingestion can be disabled.", vi: "_Required chứa Admin Activity/System Event/Access Transparency — giữ 400 ngày (cố định), miễn phí, không xoá được. _Default chứa phần còn lại — mặc định 30 ngày (chỉnh 1 ngày–10 năm), tính phí, có thể tắt nạp." },
    { term: "Log router & sinks / exports", en: "All logs pass through the log router; rules decide ingest/discard/route. One entry can go to multiple sinks. Export destinations: Cloud Storage (cheap long-term/compliance), BigQuery (SQL queries), Pub/Sub (stream to e.g. Splunk).", vi: "Mọi log qua log router; rule quyết định nạp/bỏ/định tuyến. Một entry có thể tới nhiều sink. Đích export: Cloud Storage (lưu dài hạn/tuân thủ rẻ), BigQuery (truy vấn SQL), Pub/Sub (stream tới vd Splunk)." },
    { term: "Cloud Audit Logs (4 types)", en: "Admin Activity (config changes), Data Access (reads config/data — must be enabled), System Event (Google admin actions e.g. preemption), Policy Denied (access denied). Data Access needs Private Logs Viewer / Owner to read.", vi: "Admin Activity (đổi cấu hình), Data Access (đọc cấu hình/dữ liệu — phải bật), System Event (hành động Google quản trị vd preemption), Policy Denied (bị từ chối truy cập). Data Access cần Private Logs Viewer / Owner mới đọc được." },
    { term: "Logs-based metrics", en: "Metrics generated from log entries that match a filter — usable in dashboards & alerts. Counter (count matching entries) or Distribution (extract numeric values). Only applies to logs generated IN this project.", vi: "Metric sinh từ log entry khớp filter — dùng trong dashboard & alert. Counter (đếm entry khớp) hoặc Distribution (rút giá trị số). Chỉ áp dụng cho log sinh TRONG project này." },
    { term: "Custom metrics & instrumentation", en: "Send app metrics named custom.googleapis.com/... via OpenCensus (recommended) or the low-level Monitoring API. Once ingested, custom metrics behave like built-in ones.", vi: "Gửi metric ứng dụng tên custom.googleapis.com/... qua OpenCensus (khuyến nghị) hoặc Monitoring API cấp thấp. Sau khi nạp, custom metric hoạt động như metric tích hợp sẵn." },
    { term: "VM agents: Ops vs Logging vs Monitoring", en: "Ops Agent = ONE agent for BOTH logs + metrics, higher throughput, RECOMMENDED. Cloud Monitoring agent (collectd) = metrics only. Logging agent (fluentd) = logs only. Default VM metrics (CPU, disk, network, uptime) need no agent.", vi: "Ops Agent = MỘT agent cho CẢ log + metric, throughput cao hơn, KHUYẾN NGHỊ. Cloud Monitoring agent (collectd) = chỉ metric. Logging agent (fluentd) = chỉ log. Metric VM mặc định (CPU, disk, mạng, uptime) không cần agent." },
    { term: "Cloud Trace", en: "Distributed tracing — measures request latency across microservices to find which service is slow and track latency trends. Instrument with OpenTelemetry/OpenCensus/Zipkin (Trace API is low-level).", vi: "Tracing phân tán — đo độ trễ request xuyên các microservice để tìm dịch vụ chậm và theo dõi xu hướng độ trễ. Instrument bằng OpenTelemetry/OpenCensus/Zipkin (Trace API cấp thấp)." },
    { term: "Cloud Profiler", en: "Statistical, low-overhead profiler — continuously gathers CPU/memory from production and links it to source code to find bottlenecks WITHIN a service. Java/Go/Node/Python.", vi: "Profiler thống kê, overhead thấp — liên tục thu CPU/bộ nhớ từ production và liên kết với mã nguồn để tìm điểm nghẽn TRONG một dịch vụ. Java/Go/Node/Python." },
    { term: "Cloud Debugger", en: "Inspect production/test issues live with debug snapshots (local vars + call stack) and debug log points (extra logging without redeploy), supports conditional debugging. Lightweight, App Engine/GKE/Compute Engine.", vi: "Soi lỗi production/test trực tiếp bằng debug snapshot (biến cục bộ + call stack) và debug log point (thêm log mà không redeploy), hỗ trợ debug có điều kiện. Nhẹ, App Engine/GKE/Compute Engine." },
    { term: "Error Reporting", en: "Real-time aggregation of exceptions reported to Cloud Logging; centralized console showing top/recent errors, counts, status, notifications. Auto-supported for Go/Java/.NET/Node/PHP/Python/Ruby.", vi: "Gom exception theo thời gian thực từ Cloud Logging; bảng điều khiển tập trung hiện lỗi top/gần đây, số lần, trạng thái, thông báo. Tự hỗ trợ Go/Java/.NET/Node/PHP/Python/Ruby." },
    { term: "Stackdriver (old names)", en: "The suite was 'Stackdriver': Stackdriver Monitoring→Cloud Monitoring, Logging→Cloud Logging, Trace/Profiler/Error Reporting kept names. Exam may use old names.", vi: "Bộ này từng tên 'Stackdriver': Stackdriver Monitoring→Cloud Monitoring, Logging→Cloud Logging, Trace/Profiler/Error Reporting giữ tên. Đề thi có thể dùng tên cũ." },
  ],
  handsOn: [
    { en: "Read GKE/Cloud Run/Compute logs from the CLI via Cloud Logging.", vi: "Đọc log GKE/Cloud Run/Compute từ CLI qua Cloud Logging.", cmd: "gcloud logging read \"resource.type=cloud_function\" --limit=20 --freshness=1h" },
    { en: "Create a logs-based COUNTER metric that counts log entries matching a filter.", vi: "Tạo một logs-based metric kiểu COUNTER đếm log entry khớp filter.", cmd: "gcloud logging metrics create error_count --description=\"App errors\" --log-filter='severity>=ERROR'" },
    { en: "Create a log SINK exporting matching logs to BigQuery for SQL analysis.", vi: "Tạo một log SINK export log khớp tới BigQuery để phân tích SQL.", cmd: "gcloud logging sinks create to-bq bigquery.googleapis.com/projects/PROJECT/datasets/logs --log-filter='resource.type=gce_instance'" },
    { en: "Install the Ops Agent on a VM (logs + metrics; recommended over the old agents).", vi: "Cài Ops Agent trên VM (log + metric; khuyến nghị thay agent cũ).", cmd: "curl -sSO https://dl.google.com/cloudagents/add-google-cloud-ops-agent-repo.sh\nsudo bash add-google-cloud-ops-agent-repo.sh --also-install" },
    { en: "Create an uptime check from the CLI (alert if an app is down).", vi: "Tạo uptime check từ CLI (cảnh báo khi app sập).", cmd: "gcloud monitoring uptime create my-check --resource-type=uptime-url --resource-labels=host=example.com" },
  ],
  examTips: [
    { en: "Scenario → service: alert when app unavailable = Monitoring UPTIME CHECK; count a substring in logs on a dashboard = LOGS-BASED metric (Logging→Monitoring); prominent exceptions for a microservice = ERROR REPORTING; trace a request across microservices = CLOUD TRACE; find why a service is slow internally = CLOUD PROFILER; debug prod with a conditional log point/snapshot = CLOUD DEBUGGER; view logs for a request = CLOUD LOGGING.", vi: "Tình huống → dịch vụ: cảnh báo khi app không khả dụng = Monitoring UPTIME CHECK; đếm chuỗi con trong log trên dashboard = LOGS-BASED metric (Logging→Monitoring); exception nổi bật của microservice = ERROR REPORTING; trace request xuyên microservice = CLOUD TRACE; tìm vì sao một dịch vụ chậm bên trong = CLOUD PROFILER; debug prod bằng log point/snapshot có điều kiện = CLOUD DEBUGGER; xem log cho một request = CLOUD LOGGING." },
    { en: "Trap: Trace finds WHICH service is slow (across services); Profiler finds WHY one service is slow (within it). They are complementary.", vi: "Bẫy: Trace tìm dịch vụ NÀO chậm (xuyên dịch vụ); Profiler tìm VÌ SAO một dịch vụ chậm (bên trong nó). Hai cái bổ trợ nhau." },
    { en: "VM agents: Ops Agent = logs + metrics (recommended). Logging agent = logs only (fluentd). Monitoring agent = metrics only (collectd). Default VM metrics need no agent (no memory metric by default).", vi: "Agent VM: Ops Agent = log + metric (khuyến nghị). Logging agent = chỉ log (fluentd). Monitoring agent = chỉ metric (collectd). Metric VM mặc định không cần agent (mặc định không có metric bộ nhớ)." },
    { en: "Logging traps: _Required bucket = 400 days, fixed, free, undeletable; _Default = 30 days default (1d–10y). Long-term/compliance cheap export = Cloud Storage; SQL queries on logs = BigQuery; stream out (e.g. Splunk) = Pub/Sub. Data Access audit logs must be enabled and need Private Logs Viewer/Owner.", vi: "Bẫy Logging: bucket _Required = 400 ngày, cố định, miễn phí, không xoá; _Default = mặc định 30 ngày (1 ngày–10 năm). Export dài hạn/tuân thủ rẻ = Cloud Storage; truy vấn SQL trên log = BigQuery; stream ra ngoài (vd Splunk) = Pub/Sub. Data Access audit log phải bật và cần Private Logs Viewer/Owner." },
  ],
  mindmap: {
    en: `# Cloud Operations Suite (Stackdriver)
## Cloud Monitoring
- Metrics + dashboards
- Alerting policies (condition + channel + docs)
- Uptime checks
- Workspace: multi-project + AWS accounts
- Custom metrics: custom.googleapis.com/... via OpenCensus
- Logs-based metrics: counter / distribution
## Cloud Logging
- Exabyte-scale, managed
- Logs Explorer (search/filter)
- Log buckets
  - _Required: 400d, fixed, free
  - _Default: 30d (1d–10y), billed
- Log router → sinks
  - Cloud Storage (compliance, cheap)
  - BigQuery (SQL queries)
  - Pub/Sub (stream → Splunk)
- Cloud Audit Logs (4): Admin Activity / Data Access / System Event / Policy Denied
## Agents (VM)
- Ops Agent = logs + metrics (recommended)
- Logging agent = logs (fluentd)
- Monitoring agent = metrics (collectd)
- Managed services auto-send stdout/stderr
## Other services
- Cloud Trace: latency across microservices (which is slow)
- Cloud Profiler: CPU/mem bottlenecks within a service (why)
- Cloud Debugger: snapshots + log points in prod
- Error Reporting: aggregate exceptions real-time
## Instrumentation
- OpenTelemetry / OpenCensus / Zipkin
- Avoid low-level APIs (no lock-in)`,
    vi: `# Cloud Operations Suite (Stackdriver)
## Cloud Monitoring
- Metric + dashboard
- Alerting policy (điều kiện + kênh + tài liệu)
- Uptime check
- Workspace: nhiều project + tài khoản AWS
- Custom metric: custom.googleapis.com/... qua OpenCensus
- Logs-based metric: counter / distribution
## Cloud Logging
- Quy mô exabyte, có quản lý
- Logs Explorer (tìm/lọc)
- Log bucket
  - _Required: 400 ngày, cố định, miễn phí
  - _Default: 30 ngày (1 ngày–10 năm), tính phí
- Log router → sink
  - Cloud Storage (tuân thủ, rẻ)
  - BigQuery (truy vấn SQL)
  - Pub/Sub (stream → Splunk)
- Cloud Audit Logs (4): Admin Activity / Data Access / System Event / Policy Denied
## Agent (VM)
- Ops Agent = log + metric (khuyến nghị)
- Logging agent = log (fluentd)
- Monitoring agent = metric (collectd)
- Dịch vụ có quản lý tự gửi stdout/stderr
## Dịch vụ khác
- Cloud Trace: độ trễ xuyên các microservice (cái nào chậm)
- Cloud Profiler: điểm nghẽn CPU/bộ nhớ trong một dịch vụ (vì sao)
- Cloud Debugger: snapshot + log point ở production
- Error Reporting: gom exception theo thời gian thực
## Instrumentation
- OpenTelemetry / OpenCensus / Zipkin
- Tránh API cấp thấp (không lock-in)`,
  },
  comparison: {
    title: { en: "Cloud Operations Services — When to Use", vi: "Dịch vụ Cloud Operations — Khi nào dùng" },
    columns: [
      { en: "Service", vi: "Dịch vụ" },
      { en: "Answers / Purpose", vi: "Trả lời / Mục đích" },
      { en: "Use when…", vi: "Dùng khi…" },
    ],
    rows: [
      { cells: [{ en: "Cloud Monitoring", vi: "Cloud Monitoring" }, { en: "Metrics, dashboards, alerts, uptime", vi: "Metric, dashboard, cảnh báo, uptime" }, { en: "Track health/metrics, alert on thresholds, check app availability", vi: "Theo dõi sức khoẻ/metric, cảnh báo ngưỡng, kiểm tra app còn sống" }] },
      { cells: [{ en: "Cloud Logging", vi: "Cloud Logging" }, { en: "Store/search/route logs", vi: "Lưu/tìm/định tuyến log" }, { en: "View logs for a request; export to GCS/BigQuery/Pub-Sub; audit", vi: "Xem log cho một request; export ra GCS/BigQuery/Pub-Sub; audit" }] },
      { cells: [{ en: "Cloud Trace", vi: "Cloud Trace" }, { en: "Distributed request latency", vi: "Độ trễ request phân tán" }, { en: "Find WHICH microservice is slow in a request flow", vi: "Tìm microservice NÀO chậm trong luồng request" }] },
      { cells: [{ en: "Cloud Profiler", vi: "Cloud Profiler" }, { en: "CPU/memory profiling", vi: "Profiling CPU/bộ nhớ" }, { en: "Find WHY a known-slow service consumes resources", vi: "Tìm VÌ SAO một dịch vụ đã biết là chậm tốn tài nguyên" }] },
      { cells: [{ en: "Cloud Debugger", vi: "Cloud Debugger" }, { en: "Live snapshots & log points", vi: "Snapshot & log point trực tiếp" }, { en: "Debug an issue only in test/prod without redeploying", vi: "Debug lỗi chỉ xảy ra ở test/prod mà không redeploy" }] },
      { cells: [{ en: "Error Reporting", vi: "Error Reporting" }, { en: "Aggregate exceptions", vi: "Gom exception" }, { en: "See top/recurring exceptions for a service in real time", vi: "Xem exception top/lặp lại của một dịch vụ theo thời gian thực" }] },
    ],
  },
  quiz: [
    {
      q: { en: "A single request flows through several microservices and is slow. You want to find WHICH service contributes the most latency. Which service?", vi: "Một request đi qua nhiều microservice và bị chậm. Bạn muốn tìm dịch vụ NÀO gây trễ nhiều nhất. Dịch vụ nào?" },
      options: [
        { en: "Cloud Profiler", vi: "Cloud Profiler" },
        { en: "Cloud Trace", vi: "Cloud Trace" },
        { en: "Error Reporting", vi: "Error Reporting" },
        { en: "Cloud Debugger", vi: "Cloud Debugger" },
      ],
      answer: 1,
      explain: { en: "Cloud Trace is distributed tracing — it shows latency per service across a request flow. Profiler then explains WHY the identified service is slow.", vi: "Cloud Trace là tracing phân tán — hiện độ trễ theo từng dịch vụ trong luồng request. Sau đó Profiler giải thích VÌ SAO dịch vụ đã xác định bị chậm." },
    },
    {
      q: { en: "You must build a dashboard showing how many times a specific error substring appears in your app logs. What do you create?", vi: "Bạn phải làm dashboard hiển thị số lần một chuỗi lỗi cụ thể xuất hiện trong log app. Bạn tạo gì?" },
      options: [
        { en: "An uptime check", vi: "Một uptime check" },
        { en: "A logs-based counter metric in Cloud Logging", vi: "Một logs-based counter metric trong Cloud Logging" },
        { en: "A Cloud Trace span", vi: "Một Cloud Trace span" },
        { en: "A debug snapshot", vi: "Một debug snapshot" },
      ],
      answer: 1,
      explain: { en: "Create a logs-based COUNTER metric (filter on the substring); it flows into Cloud Monitoring for dashboards and alerts.", vi: "Tạo logs-based metric kiểu COUNTER (lọc theo chuỗi con); nó chảy vào Cloud Monitoring cho dashboard và cảnh báo." },
    },
    {
      q: { en: "You want both logs AND metrics from a Compute Engine VM with a single, efficient agent. Which agent?", vi: "Bạn muốn cả log VÀ metric từ một VM Compute Engine bằng một agent duy nhất, hiệu quả. Agent nào?" },
      options: [
        { en: "Logging agent (fluentd)", vi: "Logging agent (fluentd)" },
        { en: "Cloud Monitoring agent (collectd)", vi: "Cloud Monitoring agent (collectd)" },
        { en: "Ops Agent", vi: "Ops Agent" },
        { en: "BindPlane", vi: "BindPlane" },
      ],
      answer: 2,
      explain: { en: "The Ops Agent is one agent for both logs and metrics, with higher throughput — Google's recommended choice. The old agents handle only one each.", vi: "Ops Agent là một agent cho cả log và metric, throughput cao hơn — lựa chọn Google khuyến nghị. Các agent cũ chỉ lo một loại." },
    },
    {
      q: { en: "Auditors need your audit logs retained cheaply for years. Which export destination?", vi: "Kiểm toán viên cần giữ audit log rẻ trong nhiều năm. Đích export nào?" },
      options: [
        { en: "BigQuery dataset", vi: "BigQuery dataset" },
        { en: "Cloud Storage bucket", vi: "Cloud Storage bucket" },
        { en: "Pub/Sub topic", vi: "Pub/Sub topic" },
        { en: "Memorystore", vi: "Memorystore" },
      ],
      answer: 1,
      explain: { en: "For cheap long-term/compliance retention, export via a sink to a Cloud Storage bucket and grant auditors Storage Object Viewer. BigQuery is for SQL queries; Pub/Sub for streaming to e.g. Splunk.", vi: "Để lưu dài hạn/tuân thủ rẻ, export qua sink tới Cloud Storage bucket và cấp Storage Object Viewer cho auditor. BigQuery để truy vấn SQL; Pub/Sub để stream tới vd Splunk." },
    },
    {
      q: { en: "An issue occurs only in production and you need to inspect local variables and add a log point WITHOUT redeploying. Which service?", vi: "Lỗi chỉ xảy ra ở production và bạn cần xem biến cục bộ và thêm log point mà KHÔNG redeploy. Dịch vụ nào?" },
      options: [
        { en: "Cloud Profiler", vi: "Cloud Profiler" },
        { en: "Cloud Debugger", vi: "Cloud Debugger" },
        { en: "Cloud Monitoring", vi: "Cloud Monitoring" },
        { en: "Error Reporting", vi: "Error Reporting" },
      ],
      answer: 1,
      explain: { en: "Cloud Debugger captures debug snapshots (local vars + call stack) and debug log points at runtime without redeploying, with low overhead.", vi: "Cloud Debugger chụp debug snapshot (biến cục bộ + call stack) và thêm debug log point lúc chạy mà không redeploy, overhead thấp." },
    },
  ],
  flashcards: [
    { front: { en: "Trace vs Profiler", vi: "Trace vs Profiler" }, back: { en: "Trace = WHICH service is slow (across microservices). Profiler = WHY one service is slow (CPU/mem inside it).", vi: "Trace = dịch vụ NÀO chậm (xuyên microservice). Profiler = VÌ SAO một dịch vụ chậm (CPU/bộ nhớ bên trong)." } },
    { front: { en: "Real-time exception aggregation", vi: "Gom exception thời gian thực" }, back: { en: "Error Reporting (from logs sent to Cloud Logging).", vi: "Error Reporting (từ log gửi tới Cloud Logging)." } },
    { front: { en: "Alert when an app is down", vi: "Cảnh báo khi app sập" }, back: { en: "Cloud Monitoring UPTIME CHECK + alerting policy.", vi: "Cloud Monitoring UPTIME CHECK + alerting policy." } },
    { front: { en: "_Required vs _Default log bucket", vi: "Log bucket _Required vs _Default" }, back: { en: "_Required = 400d fixed/free/undeletable (audit). _Default = 30d default, 1d–10y, billed.", vi: "_Required = 400 ngày cố định/miễn phí/không xoá (audit). _Default = mặc định 30 ngày, 1 ngày–10 năm, tính phí." } },
    { front: { en: "Log export destinations", vi: "Đích export log" }, back: { en: "Cloud Storage (cheap long-term), BigQuery (SQL), Pub/Sub (stream e.g. Splunk).", vi: "Cloud Storage (dài hạn rẻ), BigQuery (SQL), Pub/Sub (stream vd Splunk)." } },
    { front: { en: "VM agents", vi: "Agent cho VM" }, back: { en: "Ops Agent = logs+metrics (recommended); Logging agent = logs; Monitoring agent = metrics.", vi: "Ops Agent = log+metric (khuyến nghị); Logging agent = log; Monitoring agent = metric." } },
    { front: { en: "Four Cloud Audit Log types", vi: "Bốn loại Cloud Audit Log" }, back: { en: "Admin Activity, Data Access (must enable), System Event, Policy Denied.", vi: "Admin Activity, Data Access (phải bật), System Event, Policy Denied." } },
  ],
};
