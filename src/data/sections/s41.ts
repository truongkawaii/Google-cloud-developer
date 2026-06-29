import type { Section } from "../../types";

const SLIDE =
  "https://github.com/in28minutes/course-material/raw/main/14-google-certified-professional-cloud-developer/Course-Presentation-GoogleCloudProfessionalCloudDeveloper-v2.pdf";

export const s41: Section = {
  id: "41-connecting-to-cloud-sql-instances",
  number: "41",
  group: "databases",
  videoCount: 8,
  estMinutes: 56,
  scenarios: [
    { situation: { en: "Connect from a VM instance inside a VPC to a Cloud SQL instance using its PRIVATE IP address.", vi: "Kết nối từ VM trong VPC tới Cloud SQL bằng PRIVATE IP." }, answer: { en: "Create a Private Service Connection", vi: "Tạo Private Service Connection" }, why: { en: "A VM in a VPC reaches a private-IP Google service via a Private Service Connection (allocate an IP range + create the private connection).", vi: "VM trong VPC tới dịch vụ Google qua private IP bằng Private Service Connection (cấp dải IP + tạo kết nối riêng)." } },
    { situation: { en: "Connect from a serverless environment (Cloud Run, App Engine standard, Cloud Functions) to Cloud SQL using its PRIVATE IP.", vi: "Kết nối từ môi trường serverless (Cloud Run, App Engine standard, Cloud Functions) tới Cloud SQL bằng PRIVATE IP." }, answer: { en: "Use Serverless VPC Access", vi: "Dùng Serverless VPC Access" }, why: { en: "Associate the serverless environment with a Serverless VPC Access connector (same region) to reach the private IP.", vi: "Gắn môi trường serverless với connector Serverless VPC Access (cùng region) để tới private IP." } },
    { situation: { en: "Connect from a serverless environment to Cloud SQL using its PUBLIC IP.", vi: "Kết nối từ môi trường serverless tới Cloud SQL bằng PUBLIC IP." }, answer: { en: "Cloud SQL Auth Proxy is used automatically", vi: "Cloud SQL Auth Proxy được dùng tự động" }, why: { en: "Serverless environments automatically use the Auth Proxy when connecting over public IP — no extra setup, and only private IP needs Serverless VPC Access.", vi: "Môi trường serverless tự động dùng Auth Proxy khi kết nối qua public IP — không cần thiết lập thêm, và chỉ private IP mới cần Serverless VPC Access." } },
    { situation: { en: "Connect from a Compute Engine VM or GKE to Cloud SQL via public IP — but securely.", vi: "Kết nối từ VM Compute Engine hoặc GKE tới Cloud SQL qua public IP — nhưng an toàn." }, answer: { en: "Use the Cloud SQL Auth Proxy (a sidecar container in GKE)", vi: "Dùng Cloud SQL Auth Proxy (sidecar container trong GKE)" }, why: { en: "Direct public-IP connection is possible but not recommended; the proxy encrypts client↔instance traffic. In GKE run it as a sidecar container.", vi: "Kết nối public IP trực tiếp được nhưng không khuyến nghị; proxy mã hoá lưu lượng client↔instance. Trong GKE chạy nó như sidecar container." } },
    { situation: { en: "You cannot use the Auth Proxy or Serverless VPC Access but still need a secure connection.", vi: "Không dùng được Auth Proxy hay Serverless VPC Access nhưng vẫn cần kết nối an toàn." }, answer: { en: "Use self-managed SSL/TLS certificates", vi: "Dùng chứng chỉ SSL/TLS tự quản lý" }, why: { en: "Without the proxy, configure SSL certificates on the Cloud SQL instance; otherwise client↔instance traffic is not secure.", vi: "Không có proxy thì cấu hình chứng chỉ SSL trên instance Cloud SQL; nếu không lưu lượng client↔instance không được bảo mật." } },
  ],
  slideLink: SLIDE,
  title: {
    en: "Connecting to Cloud SQL Instances",
    vi: "Kết nối tới Cloud SQL Instances",
  },
  summary: {
    en: "Connecting securely to Cloud SQL is a heavily tested topic. The Cloud SQL Auth Proxy encrypts traffic with TLS 1.2 (128-bit AES) and manages certificates for you — you install a proxy client next to your app (VM, App Engine, Cloud Run, Cloud Function, GKE sidecar, or local) and connect through it via localhost (127.0.0.1). It works with BOTH public and private IPs. To authorize the proxy, give its identity (the compute env's service account, or a service account key file) the Cloud SQL Client role (cloudsql.instances.connect + cloudsql.instances.get). Networking: to reach a private-IP Cloud SQL from a VM in a VPC, create a Private Service Connection; to reach a private-IP resource from a serverless env (Cloud Functions, Cloud Run, App Engine standard), create a Serverless VPC Access connector. Serverless environments AUTOMATICALLY use the Auth Proxy when connecting via public IP. Golden rules: prefer private IP over public IP; use the Auth Proxy when possible; otherwise use self-managed SSL/TLS certificates. Best practices: connection pooling, exponential backoff, short transactions, many small instances over one big one (Cloud SQL can't scale writes horizontally), and read replicas for reads.",
    vi: "Kết nối an toàn tới Cloud SQL là chủ đề thi rất hay gặp. Cloud SQL Auth Proxy mã hoá lưu lượng bằng TLS 1.2 (AES 128-bit) và tự quản lý chứng chỉ — bạn cài proxy client cạnh ứng dụng (VM, App Engine, Cloud Run, Cloud Function, sidecar GKE, hoặc local) và kết nối qua nó bằng localhost (127.0.0.1). Hoạt động với CẢ public IP lẫn private IP. Để cấp quyền cho proxy, gán cho danh tính của nó (service account của môi trường compute, hoặc file key service account) role Cloud SQL Client (cloudsql.instances.connect + cloudsql.instances.get). Mạng: để VM trong VPC tới Cloud SQL private IP, tạo Private Service Connection; để môi trường serverless (Cloud Functions, Cloud Run, App Engine standard) tới tài nguyên private IP, tạo Serverless VPC Access connector. Môi trường serverless TỰ ĐỘNG dùng Auth Proxy khi kết nối qua public IP. Quy tắc vàng: ưu tiên private IP hơn public IP; dùng Auth Proxy khi có thể; nếu không thì dùng chứng chỉ SSL/TLS tự quản lý. Best practice: connection pooling, exponential backoff, transaction ngắn, nhiều instance nhỏ hơn một instance lớn (Cloud SQL không mở rộng ghi theo chiều ngang), và read replica cho đọc.",
  },
  simpleExplain: {
    en: `Imagine your database is a vault full of valuable stuff, and your app needs to talk to it safely.
The Cloud SQL Auth Proxy is like a trusted security guard who walks with your messages. He locks every message in an armored case (encryption) and shows the right ID badge at the vault, so you never have to mess with locks and keys yourself.
There are two roads to the vault. The public road (public IP) goes through the open internet, and the private road (private IP) stays inside your own walled neighborhood, which is safer and preferred.
If your app lives in a regular computer (a VM) and wants to use the private road, you build a special private bridge (Private Service Connection). If your app is a serverless app (like Cloud Run or Cloud Functions) wanting the private road, you give it a little gate pass (Serverless VPC Access connector).
Golden rule: prefer the private road, and always send the guard (the proxy) with your messages whenever you can.`,
    vi: `Hãy tưởng tượng database của bạn là một cái két sắt chứa đồ quý, và app của bạn cần nói chuyện với nó một cách an toàn.
Cloud SQL Auth Proxy giống như một anh bảo vệ đáng tin đi cùng các tin nhắn của bạn. Anh ấy khoá mọi tin nhắn vào một hộp bọc thép (mã hoá) và xuất trình đúng thẻ căn cước ở cửa két, nên bạn không phải tự loay hoay với ổ khoá và chìa khoá.
Có hai con đường tới két. Đường công cộng (public IP) đi qua internet mở, còn đường riêng (private IP) ở yên trong khu phố có tường bao của bạn, an toàn hơn và được ưu tiên.
Nếu app của bạn ở trong một máy tính thường (một VM) và muốn dùng đường riêng, bạn xây một cây cầu riêng đặc biệt (Private Service Connection). Nếu app của bạn là app serverless (như Cloud Run hay Cloud Functions) muốn đi đường riêng, bạn cấp cho nó một tấm vé qua cổng (Serverless VPC Access connector).
Quy tắc vàng: ưu tiên đường riêng, và luôn cho anh bảo vệ (proxy) đi cùng tin nhắn bất cứ khi nào có thể.`,
  },
  deepDive: {
    what: {
      en: "Connecting to Cloud SQL is about how your application opens a secure network connection to a managed MySQL, PostgreSQL or SQL Server instance. The Cloud SQL Auth Proxy is a small client you run next to your app that encrypts traffic with TLS 1.2 and handles certificates for you. On the networking side, Private Service Connection and Serverless VPC Access are the two ways to reach a Cloud SQL private IP from different kinds of compute.",
      vi: "Kết nối tới Cloud SQL là chuyện ứng dụng của bạn mở một kết nối mạng an toàn tới một instance MySQL, PostgreSQL hay SQL Server có quản lý. Cloud SQL Auth Proxy là một client nhỏ bạn chạy cạnh app, mã hoá lưu lượng bằng TLS 1.2 và tự lo chứng chỉ. Về mạng, Private Service Connection và Serverless VPC Access là hai cách để tới private IP của Cloud SQL từ các loại compute khác nhau.",
    },
    why: {
      en: "A database holds your most sensitive data, so the connection must be encrypted and authenticated. The Auth Proxy saves you from manually managing SSL certificates and rotating them. Choosing the right networking option matters because using public IP exposes the database to the internet, while private IP keeps traffic inside Google's network, which is safer and usually faster.",
      vi: "Database chứa dữ liệu nhạy cảm nhất, nên kết nối phải được mã hoá và xác thực. Auth Proxy giúp bạn khỏi phải tự quản lý và xoay vòng chứng chỉ SSL. Chọn đúng tuỳ chọn mạng rất quan trọng vì dùng public IP làm lộ database ra internet, còn private IP giữ lưu lượng trong mạng của Google, an toàn hơn và thường nhanh hơn.",
    },
    when: {
      en: "Use the Auth Proxy whenever you can, from VMs, GKE (as a sidecar), App Engine, Cloud Run or Cloud Functions. Use Private Service Connection when a VM inside a VPC must reach Cloud SQL by private IP, and Serverless VPC Access when a serverless environment must reach a private IP. Do not bother with Serverless VPC Access if a serverless app connects over public IP, because the Auth Proxy is then used automatically.",
      vi: "Dùng Auth Proxy bất cứ khi nào có thể, từ VM, GKE (dạng sidecar), App Engine, Cloud Run hay Cloud Functions. Dùng Private Service Connection khi một VM trong VPC phải tới Cloud SQL bằng private IP, và Serverless VPC Access khi môi trường serverless phải tới private IP. Đừng bận tâm Serverless VPC Access nếu app serverless kết nối qua public IP, vì khi đó Auth Proxy được dùng tự động.",
    },
    how: {
      en: "Enable the Cloud SQL Admin API, then run the proxy with the instance connection name (PROJECT:REGION:INSTANCE) and connect through localhost 127.0.0.1. Grant the Cloud SQL Client role (cloudsql.instances.connect and cloudsql.instances.get) to the compute environment's service account. For private IP, create a Private Service Connection (allocate an IP range, then create the connection) or a Serverless VPC Access connector in the same region as the function.",
      vi: "Bật Cloud SQL Admin API, rồi chạy proxy với instance connection name (PROJECT:REGION:INSTANCE) và kết nối qua localhost 127.0.0.1. Cấp role Cloud SQL Client (cloudsql.instances.connect và cloudsql.instances.get) cho service account của môi trường compute. Với private IP, tạo Private Service Connection (cấp dải IP rồi tạo kết nối) hoặc Serverless VPC Access connector cùng region với function.",
    },
    examples: [
      { en: "A Compute Engine VM in a VPC reaches Cloud SQL over private IP after you set up a Private Service Connection.", vi: "Một VM Compute Engine trong VPC tới Cloud SQL qua private IP sau khi bạn thiết lập Private Service Connection." },
      { en: "A Cloud Function uses a Serverless VPC Access connector to query a Cloud SQL instance on its private IP.", vi: "Một Cloud Function dùng Serverless VPC Access connector để truy vấn Cloud SQL trên private IP của nó." },
      { en: "In GKE, the Auth Proxy runs as a sidecar container so the app connects to the database via localhost.", vi: "Trong GKE, Auth Proxy chạy như sidecar container để app kết nối database qua localhost." },
      { en: "A Cloud Run service connecting to Cloud SQL over public IP automatically uses the Auth Proxy with no extra setup.", vi: "Một Cloud Run service kết nối Cloud SQL qua public IP tự động dùng Auth Proxy mà không cần thiết lập thêm." },
      { en: "When the proxy cannot be used, you configure self-managed SSL/TLS certificates on the instance to keep traffic secure.", vi: "Khi không dùng được proxy, bạn cấu hình chứng chỉ SSL/TLS tự quản lý trên instance để giữ lưu lượng an toàn." },
    ],
  },
  objectives: [
    { en: "Explain the Cloud SQL Auth Proxy: TLS 1.2 encryption, managed certs, simple connection mgmt.", vi: "Giải thích Cloud SQL Auth Proxy: mã hoá TLS 1.2, quản lý chứng chỉ, kết nối đơn giản." },
    { en: "Authorize the proxy with the Cloud SQL Client role (or its two IAM permissions).", vi: "Cấp quyền cho proxy bằng role Cloud SQL Client (hoặc hai quyền IAM của nó)." },
    { en: "Choose Private Service Connection (VM in VPC → private-IP Cloud SQL).", vi: "Chọn Private Service Connection (VM trong VPC → Cloud SQL private IP)." },
    { en: "Choose Serverless VPC Access (serverless env → private-IP resource in VPC).", vi: "Chọn Serverless VPC Access (môi trường serverless → tài nguyên private IP trong VPC)." },
    { en: "Apply the golden rules for connecting to Cloud SQL across scenarios.", vi: "Áp dụng quy tắc vàng khi kết nối Cloud SQL theo từng tình huống." },
    { en: "List Cloud SQL connectivity best practices (pooling, backoff, short tx, scale).", vi: "Liệt kê best practice kết nối Cloud SQL (pooling, backoff, tx ngắn, mở rộng)." },
  ],
  keyConcepts: [
    { term: "Cloud SQL Auth Proxy", en: "A proxy client installed next to your app. Encrypts traffic with TLS 1.2 (128-bit AES) and manages certificates — no manual SSL config. Connect via localhost (127.0.0.1). Works with public AND private IP.", vi: "Proxy client cài cạnh ứng dụng. Mã hoá TLS 1.2 (AES 128-bit) và tự quản chứng chỉ — không cần cấu hình SSL thủ công. Kết nối qua localhost (127.0.0.1). Dùng được CẢ public lẫn private IP." },
    { term: "Where the proxy runs", en: "On a Compute Engine VM, App Engine, Cloud Run, Cloud Functions, your local machine, or as a SIDECAR container in GKE. App Engine standard / Cloud Run enable it via simple config (app.yaml / a flag).", vi: "Trên VM Compute Engine, App Engine, Cloud Run, Cloud Functions, máy local, hoặc làm container SIDECAR trong GKE. App Engine standard / Cloud Run bật bằng cấu hình đơn giản (app.yaml / một cờ)." },
    { term: "Proxy authorization", en: "Needs the Cloud SQL Admin API enabled + the Cloud SQL Client role on its identity = permissions cloudsql.instances.connect and cloudsql.instances.get. Give it to the env's service account, or pass a service-account key file.", vi: "Cần bật Cloud SQL Admin API + role Cloud SQL Client cho danh tính của nó = quyền cloudsql.instances.connect và cloudsql.instances.get. Gán cho service account của môi trường, hoặc truyền file key service account." },
    { term: "App credentials", en: "Besides connecting, the app needs DB user / password / DB name. Supply via environment variables (DB_USER, DB_PASS, DB_NAME) or Kubernetes Secrets.", vi: "Ngoài kết nối, ứng dụng cần DB user / password / tên DB. Cấp qua biến môi trường (DB_USER, DB_PASS, DB_NAME) hoặc Kubernetes Secrets." },
    { term: "Private Service Connection", en: "Lets a VM inside a VPC reach a Cloud SQL (or Memorystore, etc.) instance via PRIVATE IP. Allocate an IP range, then create a private connection to Google's network. Service Networking API required.", vi: "Cho phép VM trong VPC tới instance Cloud SQL (hay Memorystore...) qua PRIVATE IP. Cấp dải IP, rồi tạo kết nối riêng tới mạng của Google. Cần Service Networking API." },
    { term: "Serverless VPC Access", en: "A connector that lets Cloud Functions / Cloud Run / App Engine standard reach VPC resources (Cloud SQL, Compute VMs, Memorystore, GKE, internal LBs) via PRIVATE IP. Connector must be in the same region as the function.", vi: "Connector cho phép Cloud Functions / Cloud Run / App Engine standard tới tài nguyên VPC (Cloud SQL, VM, Memorystore, GKE, internal LB) qua PRIVATE IP. Connector phải cùng region với function." },
    { term: "Serverless auto-proxy", en: "Serverless environments AUTOMATICALLY use the Cloud SQL Auth Proxy when connecting via PUBLIC IP. Only when connecting via PRIVATE IP do you also need Serverless VPC Access.", vi: "Môi trường serverless TỰ ĐỘNG dùng Cloud SQL Auth Proxy khi kết nối qua PUBLIC IP. Chỉ khi kết nối qua PRIVATE IP mới cần thêm Serverless VPC Access." },
    { term: "Golden rules", en: "Prefer private IP over public. Use the Auth Proxy when possible (or self-managed SSL/TLS certs otherwise). From GCE/GKE use the proxy for both public and private IP.", vi: "Ưu tiên private IP hơn public. Dùng Auth Proxy khi có thể (hoặc chứng chỉ SSL/TLS tự quản lý nếu không). Từ GCE/GKE dùng proxy cho cả public lẫn private IP." },
    { term: "Connectivity best practices", en: "Connection pooling + exponential backoff on API errors; keep transactions short/small; prefer many small instances over one big one (no horizontal write scaling); use read replicas to offload reads.", vi: "Connection pooling + exponential backoff khi lỗi API; transaction ngắn/nhỏ; ưu tiên nhiều instance nhỏ hơn một instance lớn (không mở rộng ghi ngang); dùng read replica để gánh tải đọc." },
  ],
  handsOn: [
    { en: "Enable the Cloud SQL Admin API (required by the proxy).", vi: "Bật Cloud SQL Admin API (proxy cần).", cmd: "gcloud services enable sqladmin.googleapis.com" },
    { en: "Download and start the Cloud SQL Auth Proxy using the instance connection name.", vi: "Tải và chạy Cloud SQL Auth Proxy bằng instance connection name.", cmd: "# instance connection name = PROJECT:REGION:INSTANCE (xem trên trang Overview)\n./cloud-sql-proxy PROJECT:us-central1:my-first-mysql --port 3306" },
    { en: "Connect through the proxy via localhost (traffic is now encrypted).", vi: "Kết nối qua proxy bằng localhost (lưu lượng đã được mã hoá).", cmd: "mysql -u root -p --host 127.0.0.1" },
    { en: "Grant the Cloud SQL Client role to the compute env's service account.", vi: "Cấp role Cloud SQL Client cho service account của môi trường compute.", cmd: "gcloud projects add-iam-policy-binding PROJECT --member=serviceAccount:SA@PROJECT.iam.gserviceaccount.com --role=roles/cloudsql.client" },
    { en: "Create a Serverless VPC Access connector to reach a private-IP Cloud SQL from serverless.", vi: "Tạo Serverless VPC Access connector để tới Cloud SQL private IP từ serverless.", cmd: "gcloud compute networks vpc-access connectors create my-connector --region=us-central1 --network=default --range=10.8.0.0/28" },
  ],
  examTips: [
    { en: "VM in a VPC → private-IP Cloud SQL = PRIVATE SERVICE CONNECTION. Serverless (Functions/Run/App Engine std) → private-IP resource = SERVERLESS VPC ACCESS. Don't swap these.", vi: "VM trong VPC → Cloud SQL private IP = PRIVATE SERVICE CONNECTION. Serverless (Functions/Run/App Engine std) → tài nguyên private IP = SERVERLESS VPC ACCESS. Đừng nhầm hai cái." },
    { en: "Serverless envs AUTO-use the Auth Proxy on PUBLIC IP. From GCE VMs / GKE, explicitly use the Auth Proxy (sidecar in GKE) for public OR private IP.", vi: "Serverless TỰ dùng Auth Proxy với PUBLIC IP. Từ VM GCE / GKE, dùng Auth Proxy tường minh (sidecar trong GKE) cho public HOẶC private IP." },
    { en: "The minimum role for the Auth Proxy is Cloud SQL Client (cloudsql.instances.connect + .get). Don't over-grant Editor/Admin.", vi: "Role tối thiểu cho Auth Proxy là Cloud SQL Client (cloudsql.instances.connect + .get). Đừng cấp thừa Editor/Admin." },
    { en: "Trap: Cloud SQL can't scale writes horizontally → prefer many small instances; use read replicas only for reads. Always prefer private IP + Auth Proxy / SSL.", vi: "Bẫy: Cloud SQL không mở rộng ghi ngang → ưu tiên nhiều instance nhỏ; read replica chỉ cho đọc. Luôn ưu tiên private IP + Auth Proxy / SSL." },
  ],
  mindmap: {
    en: `# Connecting to Cloud SQL
## Auth Proxy
- TLS 1.2, 128-bit AES
- Manages certificates for you
- Connect via localhost 127.0.0.1
- Works public AND private IP
- Runs on VM / App Engine / Run / Functions / local
- GKE: run as SIDECAR container
## Authorization
- Enable Cloud SQL Admin API
- Role: Cloud SQL Client
  - cloudsql.instances.connect
  - cloudsql.instances.get
- Use env service account OR key file
- App creds: env vars / K8s Secrets
## Networking
- VM in VPC → private IP Cloud SQL
  - Private Service Connection
  - allocate IP range + connect
- Serverless → private IP resource
  - Serverless VPC Access connector
  - same region as function
- Serverless + public IP → auto Auth Proxy
## Golden rules
- Prefer private IP over public
- Use Auth Proxy when possible
- Else self-managed SSL/TLS
## Best practices
- Connection pooling
- Exponential backoff
- Short / small transactions
- Many small instances > one big
- No horizontal write scaling
- Read replicas for reads`,
    vi: `# Kết nối tới Cloud SQL
## Auth Proxy
- TLS 1.2, AES 128-bit
- Tự quản lý chứng chỉ cho bạn
- Kết nối qua localhost 127.0.0.1
- Dùng được CẢ public lẫn private IP
- Chạy trên VM / App Engine / Run / Functions / local
- GKE: chạy như container SIDECAR
## Cấp quyền
- Bật Cloud SQL Admin API
- Role: Cloud SQL Client
  - cloudsql.instances.connect
  - cloudsql.instances.get
- Dùng service account môi trường HOẶC file key
- Thông tin xác thực app: biến môi trường / K8s Secrets
## Mạng
- VM trong VPC → Cloud SQL private IP
  - Private Service Connection
  - cấp dải IP + kết nối
- Serverless → tài nguyên private IP
  - Serverless VPC Access connector
  - cùng region với function
- Serverless + public IP → tự động Auth Proxy
## Quy tắc vàng
- Ưu tiên private IP hơn public
- Dùng Auth Proxy khi có thể
- Nếu không, dùng SSL/TLS tự quản lý
## Best practice
- Connection pooling
- Exponential backoff
- Transaction ngắn / nhỏ
- Nhiều instance nhỏ > một instance lớn
- Không mở rộng ghi theo chiều ngang
- Read replica cho đọc`,
  },
  quiz: [
    {
      q: { en: "A Compute Engine VM inside a VPC must connect to a Cloud SQL instance using its PRIVATE IP. What do you set up?", vi: "Một VM Compute Engine trong VPC phải kết nối Cloud SQL bằng PRIVATE IP. Bạn thiết lập gì?" },
      options: [
        { en: "Serverless VPC Access", vi: "Serverless VPC Access" },
        { en: "A Private Service Connection", vi: "Private Service Connection" },
        { en: "A public IP firewall rule", vi: "Quy tắc tường lửa cho public IP" },
        { en: "Cloud NAT", vi: "Cloud NAT" },
      ],
      answer: 1,
      explain: { en: "VM in a VPC → private-IP Google service = Private Service Connection (allocate IP range + private connection).", vi: "VM trong VPC → dịch vụ Google qua private IP = Private Service Connection (cấp dải IP + kết nối riêng)." },
    },
    {
      q: { en: "A Cloud Function needs to reach a Cloud SQL instance over its PRIVATE IP. What is required?", vi: "Một Cloud Function cần tới Cloud SQL qua PRIVATE IP. Cần gì?" },
      options: [
        { en: "Private Service Connection", vi: "Private Service Connection" },
        { en: "Serverless VPC Access connector", vi: "Serverless VPC Access connector" },
        { en: "Nothing — serverless always uses private IP", vi: "Không cần gì — serverless luôn dùng private IP" },
        { en: "A read replica", vi: "Một read replica" },
      ],
      answer: 1,
      explain: { en: "Serverless (Functions/Run/App Engine standard) reaching VPC private IPs needs a Serverless VPC Access connector (same region as the function).", vi: "Serverless (Functions/Run/App Engine standard) tới private IP trong VPC cần Serverless VPC Access connector (cùng region với function)." },
    },
    {
      q: { en: "What is the minimum recommended IAM role for the Cloud SQL Auth Proxy?", vi: "Role IAM tối thiểu được khuyến nghị cho Cloud SQL Auth Proxy là gì?" },
      options: [
        { en: "Editor", vi: "Editor" },
        { en: "Cloud SQL Admin", vi: "Cloud SQL Admin" },
        { en: "Cloud SQL Client", vi: "Cloud SQL Client" },
        { en: "Owner", vi: "Owner" },
      ],
      answer: 2,
      explain: { en: "Cloud SQL Client grants cloudsql.instances.connect + cloudsql.instances.get — exactly what the proxy needs. Editor/Admin over-grant.", vi: "Cloud SQL Client cấp cloudsql.instances.connect + cloudsql.instances.get — đúng thứ proxy cần. Editor/Admin là thừa." },
    },
    {
      q: { en: "Which statement about the Cloud SQL Auth Proxy is TRUE?", vi: "Phát biểu nào về Cloud SQL Auth Proxy là ĐÚNG?" },
      options: [
        { en: "It only works with public IP", vi: "Chỉ dùng với public IP" },
        { en: "It encrypts traffic with TLS and manages certificates for you", vi: "Mã hoá lưu lượng bằng TLS và tự quản chứng chỉ" },
        { en: "It requires manual SSL certificate setup on client and server", vi: "Cần cấu hình chứng chỉ SSL thủ công trên client và server" },
        { en: "It cannot run in GKE", vi: "Không chạy được trong GKE" },
      ],
      answer: 1,
      explain: { en: "The proxy encrypts with TLS 1.2 and handles certs automatically; it works with public AND private IP and can run as a GKE sidecar.", vi: "Proxy mã hoá TLS 1.2 và tự lo chứng chỉ; dùng được cả public lẫn private IP và chạy được như sidecar GKE." },
    },
  ],
  flashcards: [
    { front: { en: "Cloud SQL Auth Proxy purpose", vi: "Mục đích Cloud SQL Auth Proxy" }, back: { en: "Secure (TLS 1.2) connections + managed certificates + simple connection mgmt; connect via localhost.", vi: "Kết nối an toàn (TLS 1.2) + tự quản chứng chỉ + kết nối đơn giản; kết nối qua localhost." } },
    { front: { en: "Auth Proxy required role", vi: "Role cần cho Auth Proxy" }, back: { en: "Cloud SQL Client = cloudsql.instances.connect + cloudsql.instances.get.", vi: "Cloud SQL Client = cloudsql.instances.connect + cloudsql.instances.get." } },
    { front: { en: "VM in VPC → private-IP Cloud SQL", vi: "VM trong VPC → Cloud SQL private IP" }, back: { en: "Private Service Connection", vi: "Private Service Connection" } },
    { front: { en: "Serverless → private-IP VPC resource", vi: "Serverless → tài nguyên private IP trong VPC" }, back: { en: "Serverless VPC Access connector (same region as function)", vi: "Serverless VPC Access connector (cùng region với function)" } },
    { front: { en: "Serverless + public IP to Cloud SQL", vi: "Serverless + public IP tới Cloud SQL" }, back: { en: "Auth Proxy is used automatically — no extra setup.", vi: "Tự động dùng Auth Proxy — không cần thiết lập thêm." } },
    { front: { en: "Golden rules for connecting", vi: "Quy tắc vàng khi kết nối" }, back: { en: "Prefer private IP; use Auth Proxy when possible; else self-managed SSL/TLS.", vi: "Ưu tiên private IP; dùng Auth Proxy khi có thể; nếu không dùng SSL/TLS tự quản lý." } },
    { front: { en: "Cloud SQL scaling best practice", vi: "Best practice mở rộng Cloud SQL" }, back: { en: "Many small instances over one big (no horizontal write scaling); read replicas for reads.", vi: "Nhiều instance nhỏ hơn một lớn (không mở rộng ghi ngang); read replica cho đọc." } },
  ],
};
