import type { Bilingual } from "../types";

// Dữ liệu cho trang "Bức tranh tổng thể" — tổng hợp toàn hệ thống GCP cho Cloud Developer.
// Mỗi service trỏ tới section qua `num` (số thứ tự) để tránh phụ thuộc slug.

export interface OverviewService {
  name: string;
  role: Bilingual;
  num?: string; // số section để link (tra trong CATALOG)
}

export interface OverviewLayer {
  id: string;
  icon: string;
  title: Bilingual;
  subtitle: Bilingual; // tầng này trả lời câu hỏi gì
  color: string; // viền + nền nhạt
  badge: string; // màu chip dịch vụ
  services: OverviewService[];
}

// 4 câu hỏi lớn mà mọi Cloud Developer phải trả lời
export interface BigQuestion {
  icon: string;
  q: Bilingual;
  a: Bilingual;
}

export const BIG_QUESTIONS: BigQuestion[] = [
  {
    icon: "🏃",
    q: { en: "Where do I RUN my code?", vi: "Chạy code Ở ĐÂU?" },
    a: { en: "Compute: VM → Kubernetes → App Engine → Cloud Run → Functions (more control ↔ less ops).", vi: "Compute: VM → Kubernetes → App Engine → Cloud Run → Functions (nhiều kiểm soát ↔ ít vận hành)." },
  },
  {
    icon: "💾",
    q: { en: "Where do I STORE data?", vi: "Lưu DỮ LIỆU ở đâu?" },
    a: { en: "Storage & DB: Cloud Storage, Cloud SQL, Spanner, Firestore, Bigtable, BigQuery, Memorystore.", vi: "Lưu trữ & DB: Cloud Storage, Cloud SQL, Spanner, Firestore, Bigtable, BigQuery, Memorystore." },
  },
  {
    icon: "🔌",
    q: { en: "How do parts CONNECT?", vi: "Các phần KẾT NỐI thế nào?" },
    a: { en: "Load Balancing routes traffic; Pub/Sub & Cloud Tasks connect services asynchronously.", vi: "Load Balancing định tuyến traffic; Pub/Sub & Cloud Tasks nối các service bất đồng bộ." },
  },
  {
    icon: "🛡️",
    q: { en: "How do I OPERATE & SECURE it?", vi: "VẬN HÀNH & BẢO MẬT ra sao?" },
    a: { en: "Cloud Build/CI-CD ships it; Monitoring/Logging watches it; IAM/KMS/IAP protect it.", vi: "Cloud Build/CI-CD giao hàng; Monitoring/Logging giám sát; IAM/KMS/IAP bảo vệ." },
  },
];

export const LAYERS: OverviewLayer[] = [
  {
    id: "ops",
    icon: "📊",
    title: { en: "6. Operate & Observe", vi: "6. Vận hành & Giám sát" },
    subtitle: { en: "Is it healthy? What broke and where?", vi: "Có khoẻ không? Hỏng gì, ở đâu?" },
    color: "border-lime-300 bg-lime-50",
    badge: "bg-lime-100 text-lime-800 hover:bg-lime-200",
    services: [
      { name: "Cloud Monitoring", role: { en: "Metrics, dashboards, alerting policies, uptime checks.", vi: "Metric, dashboard, cảnh báo, uptime check." }, num: "45" },
      { name: "Cloud Logging", role: { en: "Central logs, log-based metrics, export sinks.", vi: "Log tập trung, metric từ log, export sink." }, num: "45" },
      { name: "Trace / Profiler / Error Reporting", role: { en: "Latency traces, CPU/mem profiling, error grouping.", vi: "Lần vết độ trễ, hồ sơ CPU/bộ nhớ, gom lỗi." }, num: "45" },
      { name: "SRE: SLI / SLO / SLA", role: { en: "Reliability targets and error budgets.", vi: "Mục tiêu độ tin cậy và error budget." }, num: "34" },
    ],
  },
  {
    id: "cicd",
    icon: "🔁",
    title: { en: "5. Build & Ship (CI/CD)", vi: "5. Đóng gói & Giao hàng (CI/CD)" },
    subtitle: { en: "Turn source code into a running release, safely.", vi: "Biến source code thành bản chạy thật, an toàn." },
    color: "border-emerald-300 bg-emerald-50",
    badge: "bg-emerald-100 text-emerald-800 hover:bg-emerald-200",
    services: [
      { name: "Cloud Build", role: { en: "Serverless CI/CD: build, test, push, deploy.", vi: "CI/CD serverless: build, test, push, deploy." }, num: "35" },
      { name: "Artifact Registry", role: { en: "Stores container images & packages.", vi: "Lưu container image & package." }, num: "17" },
      { name: "Release Management", role: { en: "Rolling, blue/green, canary deployments.", vi: "Rolling, blue/green, canary." }, num: "48" },
    ],
  },
  {
    id: "connect",
    icon: "🔌",
    title: { en: "4. Connect & Communicate", vi: "4. Kết nối & Giao tiếp" },
    subtitle: { en: "Route traffic in; let services talk to each other.", vi: "Đưa traffic vào; cho các service nói chuyện với nhau." },
    color: "border-cyan-300 bg-cyan-50",
    badge: "bg-cyan-100 text-cyan-800 hover:bg-cyan-200",
    services: [
      { name: "Cloud Load Balancing", role: { en: "One global IP, routes to healthy backends.", vi: "Một IP toàn cầu, định tuyến tới backend khoẻ." }, num: "8" },
      { name: "Pub/Sub", role: { en: "Async messaging — decouple producers & consumers.", vi: "Hàng đợi bất đồng bộ — tách bên gửi & bên nhận." }, num: "44" },
      { name: "Cloud Tasks", role: { en: "Queue of explicit tasks for workers to run.", vi: "Hàng đợi tác vụ tường minh cho worker xử lý." }, num: "44" },
      { name: "Cloud APIs & Client Libraries", role: { en: "How your code calls every GCP service.", vi: "Cách code gọi mọi dịch vụ GCP." }, num: "38" },
    ],
  },
  {
    id: "data",
    icon: "💾",
    title: { en: "3. Store Data", vi: "3. Lưu dữ liệu" },
    subtitle: { en: "Pick storage by shape, scale, latency & transactions.", vi: "Chọn theo dạng dữ liệu, quy mô, độ trễ & giao dịch." },
    color: "border-amber-300 bg-amber-50",
    badge: "bg-amber-100 text-amber-800 hover:bg-amber-200",
    services: [
      { name: "Cloud Storage", role: { en: "Objects/files (images, backups). Storage classes.", vi: "Object/file (ảnh, backup). Có storage class." }, num: "30" },
      { name: "Cloud SQL", role: { en: "Relational, regional (MySQL/PG/SQL Server).", vi: "Quan hệ, theo region (MySQL/PG/SQL Server)." }, num: "40" },
      { name: "Cloud Spanner", role: { en: "Relational, GLOBAL, unlimited scale.", vi: "Quan hệ, TOÀN CẦU, mở rộng vô hạn." }, num: "42" },
      { name: "Firestore / Datastore", role: { en: "NoSQL document, serverless, mobile/web.", vi: "NoSQL document, serverless, mobile/web." }, num: "43" },
      { name: "Cloud Bigtable", role: { en: "NoSQL wide-column, IoT/time-series, PB-scale.", vi: "NoSQL wide-column, IoT/time-series, quy mô PB." }, num: "43" },
      { name: "BigQuery", role: { en: "Analytics warehouse (OLAP), petabyte queries.", vi: "Data warehouse phân tích (OLAP), truy vấn petabyte." }, num: "39" },
      { name: "Memorystore", role: { en: "In-memory cache (Redis/Memcached), µs latency.", vi: "Cache trong bộ nhớ (Redis/Memcached), độ trễ µs." }, num: "39" },
    ],
  },
  {
    id: "compute",
    icon: "🏃",
    title: { en: "2. Run Code (Compute)", vi: "2. Chạy code (Compute)" },
    subtitle: { en: "Spectrum: more control (IaaS) ↔ less ops (serverless).", vi: "Dải: nhiều kiểm soát (IaaS) ↔ ít vận hành (serverless)." },
    color: "border-indigo-300 bg-indigo-50",
    badge: "bg-indigo-100 text-indigo-800 hover:bg-indigo-200",
    services: [
      { name: "Compute Engine (VM)", role: { en: "IaaS — full control of the virtual machine.", vi: "IaaS — toàn quyền với máy ảo." }, num: "47" },
      { name: "GKE (Kubernetes)", role: { en: "Run/orchestrate containers at scale.", vi: "Chạy/điều phối container quy mô lớn." }, num: "19" },
      { name: "App Engine", role: { en: "PaaS — deploy app, Google runs it.", vi: "PaaS — deploy app, Google lo phần chạy." }, num: "13" },
      { name: "Cloud Run", role: { en: "Serverless containers, scale to zero.", vi: "Container serverless, scale về 0." }, num: "15" },
      { name: "Cloud Run Functions", role: { en: "Event-driven snippets of code.", vi: "Mẩu code chạy theo sự kiện." }, num: "16" },
    ],
  },
  {
    id: "foundation",
    icon: "🧱",
    title: { en: "1. Foundation", vi: "1. Nền tảng" },
    subtitle: { en: "Where things live, who can touch them, how they network.", vi: "Mọi thứ nằm ở đâu, ai được đụng, nối mạng thế nào." },
    color: "border-slate-300 bg-slate-100",
    badge: "bg-slate-200 text-slate-800 hover:bg-slate-300",
    services: [
      { name: "Resource Hierarchy", role: { en: "Organization → Folder → Project → Resource.", vi: "Organization → Folder → Project → Resource." }, num: "37" },
      { name: "Regions & Zones", role: { en: "Physical locations for availability & latency.", vi: "Vị trí vật lý cho HA & độ trễ." }, num: "3" },
      { name: "VPC Network", role: { en: "Private network: subnets, firewall, routes.", vi: "Mạng riêng: subnet, firewall, route." }, num: "36" },
      { name: "gcloud CLI", role: { en: "The command-line tool to drive everything.", vi: "Công cụ dòng lệnh điều khiển mọi thứ." }, num: "9" },
    ],
  },
];

// Lớp bảo mật xuyên suốt (đứng dọc, áp lên mọi tầng)
export const SECURITY_SERVICES: OverviewService[] = [
  { name: "Cloud IAM", role: { en: "Who can do what on which resource.", vi: "Ai được làm gì trên tài nguyên nào." }, num: "31" },
  { name: "Cloud KMS", role: { en: "Manage encryption keys (CMEK/CSEK).", vi: "Quản lý khoá mã hoá (CMEK/CSEK)." }, num: "29" },
  { name: "Identity-Aware Proxy", role: { en: "Identity-based access to apps (BeyondCorp).", vi: "Truy cập app dựa trên danh tính (BeyondCorp)." }, num: "33" },
  { name: "Security tooling", role: { en: "Cloud Armor, Secret Manager, SCC, Binary Auth…", vi: "Cloud Armor, Secret Manager, SCC, Binary Auth…" }, num: "46" },
];

// Luồng làm việc điển hình của một Cloud Developer
export interface FlowStep {
  icon: string;
  label: Bilingual;
  detail: Bilingual;
}

export const FLOW: FlowStep[] = [
  { icon: "💻", label: { en: "Write code", vi: "Viết code" }, detail: { en: "App in any language, in a Git repo.", vi: "App bằng ngôn ngữ bất kỳ, trong repo Git." } },
  { icon: "🏗️", label: { en: "Cloud Build", vi: "Cloud Build" }, detail: { en: "Build & test, package into a container image.", vi: "Build & test, đóng thành container image." } },
  { icon: "📦", label: { en: "Artifact Registry", vi: "Artifact Registry" }, detail: { en: "Store the versioned image.", vi: "Lưu image theo phiên bản." } },
  { icon: "🚀", label: { en: "Deploy", vi: "Triển khai" }, detail: { en: "To Cloud Run / GKE / App Engine.", vi: "Lên Cloud Run / GKE / App Engine." } },
  { icon: "⚖️", label: { en: "Load Balancer", vi: "Load Balancer" }, detail: { en: "Routes user requests to healthy instances.", vi: "Định tuyến request người dùng tới instance khoẻ." } },
  { icon: "💾", label: { en: "Data layer", vi: "Tầng dữ liệu" }, detail: { en: "Read/write DB + Storage; cache in Memorystore.", vi: "Đọc/ghi DB + Storage; cache ở Memorystore." } },
  { icon: "📨", label: { en: "Async work", vi: "Việc nền" }, detail: { en: "Offload jobs via Pub/Sub / Cloud Tasks.", vi: "Đẩy việc nền qua Pub/Sub / Cloud Tasks." } },
  { icon: "📊", label: { en: "Observe", vi: "Giám sát" }, detail: { en: "Monitoring, Logging, Trace watch it live.", vi: "Monitoring, Logging, Trace theo dõi trực tiếp." } },
];

// Gợi ý chọn nhanh
export interface QuickPick {
  when: Bilingual;
  pick: Bilingual;
}

export const COMPUTE_PICKS: QuickPick[] = [
  { when: { en: "Full OS control / legacy / specific hardware", vi: "Cần toàn quyền OS / app cũ / phần cứng riêng" }, pick: { en: "Compute Engine", vi: "Compute Engine" } },
  { when: { en: "Containers + fine control, many services", vi: "Container + kiểm soát kỹ, nhiều service" }, pick: { en: "GKE", vi: "GKE" } },
  { when: { en: "Containers, spiky traffic, minimal ops", vi: "Container, traffic giật cục, ít vận hành" }, pick: { en: "Cloud Run", vi: "Cloud Run" } },
  { when: { en: "Respond to a single event", vi: "Phản hồi một sự kiện đơn lẻ" }, pick: { en: "Cloud Run Functions", vi: "Cloud Run Functions" } },
];

export const DB_PICKS: QuickPick[] = [
  { when: { en: "Relational, regional, a few TB", vi: "Quan hệ, theo region, vài TB" }, pick: { en: "Cloud SQL", vi: "Cloud SQL" } },
  { when: { en: "Relational, global, huge scale", vi: "Quan hệ, toàn cầu, quy mô lớn" }, pick: { en: "Cloud Spanner", vi: "Cloud Spanner" } },
  { when: { en: "NoSQL, mobile/web, flexible schema", vi: "NoSQL, mobile/web, schema linh hoạt" }, pick: { en: "Firestore", vi: "Firestore" } },
  { when: { en: "IoT / time-series, PB-scale", vi: "IoT / time-series, quy mô PB" }, pick: { en: "Bigtable", vi: "Bigtable" } },
  { when: { en: "Analytics over huge data", vi: "Phân tích trên dữ liệu khổng lồ" }, pick: { en: "BigQuery", vi: "BigQuery" } },
  { when: { en: "Cache to speed up reads", vi: "Cache để tăng tốc đọc" }, pick: { en: "Memorystore", vi: "Memorystore" } },
];
