import type { Section } from "../../types";

const SLIDE =
  "https://github.com/in28minutes/course-material/raw/main/14-google-certified-professional-cloud-developer/Course-Presentation-GoogleCloudProfessionalCloudDeveloper-v2.pdf";

export const s10: Section = {
  id: "10-getting-started-with-iaas-paas-and-saas",
  number: "10",
  group: "fundamentals",
  videoCount: 5,
  estMinutes: 35,
  scenarios: [
    { situation: { en: "Deploy a custom application onto virtual machines that you provision yourself.", vi: "Triển khai một ứng dụng tuỳ chỉnh lên các máy ảo do bạn tự cấp." }, answer: { en: "IaaS", vi: "IaaS" }, why: { en: "You provision the VM and are responsible for everything above the infrastructure (OS, runtime, app) — that is Infrastructure as a Service.", vi: "Bạn tự cấp VM và chịu trách nhiệm mọi thứ trên hạ tầng (OS, runtime, app) — đó là Infrastructure as a Service." } },
    { situation: { en: "Run a database directly on a virtual machine you set up and manage.", vi: "Chạy một database trực tiếp trên một máy ảo do bạn tự dựng và quản lý." }, answer: { en: "IaaS", vi: "IaaS" }, why: { en: "A self-hosted DB on a VM means you install/patch the DB software, configure storage, backups and HA yourself — IaaS, not a managed service.", vi: "DB tự host trên VM nghĩa là bạn tự cài/vá phần mềm DB, cấu hình lưu trữ, backup và HA — IaaS, không phải dịch vụ có quản lý." } },
    { situation: { en: "Use a managed cloud service to set up a SQL database (e.g. Cloud SQL / RDS / Azure SQL).", vi: "Dùng một dịch vụ cloud có quản lý để dựng database SQL (vd Cloud SQL / RDS / Azure SQL)." }, answer: { en: "PaaS", vi: "PaaS" }, why: { en: "A managed DB service handles servers, OS patching, backups and availability; you only pick the engine and config and focus on data + schema.", vi: "Dịch vụ DB có quản lý lo server, vá OS, backup và sẵn sàng; bạn chỉ chọn engine, cấu hình và lo dữ liệu + schema." } },
    { situation: { en: "Run a specialized database engine that requires customizing the operating system.", vi: "Chạy một database engine chuyên biệt cần tuỳ biến hệ điều hành." }, answer: { en: "IaaS", vi: "IaaS" }, why: { en: "Needing OS-level customization rules out PaaS (no OS/VM access); you need full control of the OS, which only IaaS gives.", vi: "Cần tuỳ biến mức OS thì loại PaaS (không truy cập OS/VM); bạn cần kiểm soát toàn bộ OS, chỉ IaaS mới cho." } },
    { situation: { en: "Your sales team needs a pre-built tool to track leads and customers, with zero maintenance overhead.", vi: "Đội sales cần một công cụ dựng sẵn để theo dõi lead và khách hàng, không tốn công bảo trì." }, answer: { en: "SaaS", vi: "SaaS" }, why: { en: "You don't want to build or operate anything — you just use a ready-made application (e.g. a CRM), which is Software as a Service.", vi: "Bạn không muốn xây hay vận hành gì — chỉ dùng một ứng dụng dựng sẵn (vd một CRM), đó là Software as a Service." } },
    { situation: { en: "TRUE or FALSE: PaaS services only offer compute.", vi: "ĐÚNG hay SAI: dịch vụ PaaS chỉ cung cấp compute." }, answer: { en: "FALSE — PaaS spans storage, analytics, messaging, ML and more", vi: "SAI — PaaS trải rộng ra lưu trữ, phân tích, nhắn tin, ML và hơn nữa" }, why: { en: "Beyond app/DB compute, managed building blocks include object storage (Cloud Storage/S3), analytics (BigQuery/Redshift) and messaging.", vi: "Ngoài compute cho app/DB, các khối có quản lý còn gồm object storage (Cloud Storage/S3), phân tích (BigQuery/Redshift) và messaging." } },
  ],
  slideLink: SLIDE,
  title: {
    en: "Getting Started with IaaS, PaaS and SaaS",
    vi: "Bắt đầu với IaaS, PaaS và SaaS",
  },
  summary: {
    en: "Cloud is much more than 'someone else's computer'. The three service models differ by how much YOU manage vs the cloud provider. IaaS (Infrastructure as a Service): the provider gives only hardware + virtualization; YOU manage the OS, runtime, scaling, load balancing, availability, durability, patching, monitoring, code and config. Example: run an app or database on a self-managed VM. PaaS (Platform as a Service): the provider also manages OS, runtime, scaling, availability, durability, load balancing and OS patching; you focus only on application code, config and (for databases) schema + data. Examples: App Engine / AWS Elastic Beanstalk / Azure App Service for apps; Cloud SQL / AWS RDS / Azure SQL Database for databases. PaaS is NOT limited to apps/databases — managed building blocks exist for storage (Cloud Storage, S3, Azure Blob), analytics (BigQuery, Redshift, Synapse), messaging, ML, etc. In PaaS you usually have NO access to the OS/VM but CAN configure CPU/memory/storage and availability options. SaaS (Software as a Service): the provider manages everything; you just use the application and own only your data + configuration. Examples: Gmail, Google Docs/Calendar, Microsoft 365. Moving IaaS → PaaS → SaaS: control decreases, ease of use increases.",
    vi: "Cloud không chỉ là 'máy tính của người khác'. Ba mô hình dịch vụ khác nhau ở việc BẠN quản lý bao nhiêu so với nhà cung cấp. IaaS (Hạ tầng như dịch vụ): nhà cung cấp chỉ cấp phần cứng + ảo hóa; BẠN quản lý OS, runtime, mở rộng, cân bằng tải, sẵn sàng, độ bền, vá lỗi, giám sát, code và config. Ví dụ: chạy app hoặc database trên VM tự quản. PaaS (Nền tảng như dịch vụ): nhà cung cấp còn quản lý OS, runtime, mở rộng, sẵn sàng, độ bền, cân bằng tải và vá OS; bạn chỉ lo code ứng dụng, config và (với database) schema + dữ liệu. Ví dụ: App Engine / AWS Elastic Beanstalk / Azure App Service cho app; Cloud SQL / AWS RDS / Azure SQL Database cho database. PaaS KHÔNG giới hạn ở app/database — có các khối dựng có quản lý cho lưu trữ (Cloud Storage, S3, Azure Blob), phân tích (BigQuery, Redshift, Synapse), nhắn tin, ML, v.v. Trong PaaS bạn thường KHÔNG truy cập OS/VM nhưng CÓ THỂ cấu hình CPU/bộ nhớ/lưu trữ và tùy chọn sẵn sàng. SaaS (Phần mềm như dịch vụ): nhà cung cấp quản lý mọi thứ; bạn chỉ dùng ứng dụng và sở hữu dữ liệu + cấu hình. Ví dụ: Gmail, Google Docs/Calendar, Microsoft 365. Đi từ IaaS → PaaS → SaaS: quyền kiểm soát giảm, mức dễ dùng tăng.",
  },
  simpleExplain: {
    en: `Imagine you want to eat pizza. You have three choices.

First choice: buy flour, cheese and an oven, then make everything yourself. You control every topping, but you do all the work and cleaning. That is IaaS - the cloud gives you a bare kitchen (just the machine) and you build and look after everything else.

Second choice: buy frozen pizza dough with sauce already on it, you just add your toppings and bake. Much less work, but you cannot change the dough recipe. That is PaaS - the cloud handles the boring parts (the machine, updates, keeping it running) and you only add your own part: your app code.

Third choice: order a finished pizza and just eat it. Zero work, but you take it as it comes. That is SaaS - a ready-made app like Gmail that you simply use.

The rule to remember: as you go from making it yourself to ordering it done, you lose control but gain convenience.`,
    vi: `Hãy tưởng tượng bạn muốn ăn pizza. Bạn có ba lựa chọn.

Cách một: mua bột, phô mai và cả lò nướng, rồi tự tay làm hết. Bạn kiểm soát từng loại nhân, nhưng phải tự làm và tự dọn dẹp. Đó là IaaS - cloud chỉ đưa bạn một cái bếp trống (chỉ là cái máy), còn lại bạn tự dựng và tự lo hết.

Cách hai: mua sẵn đế bánh đã có sốt, bạn chỉ việc thêm nhân rồi nướng. Đỡ việc hơn nhiều, nhưng bạn không đổi được công thức đế. Đó là PaaS - cloud lo những phần chán (cái máy, cập nhật, giữ cho nó luôn chạy), bạn chỉ thêm phần của riêng mình: code ứng dụng.

Cách ba: đặt một cái pizza làm sẵn rồi chỉ việc ăn. Không tốn công gì, nhưng có sao ăn vậy. Đó là SaaS - một app dùng liền như Gmail, bạn chỉ việc xài.

Quy tắc cần nhớ: càng đi từ tự làm sang đặt sẵn, bạn càng mất quyền kiểm soát nhưng càng tiện lợi.`,
  },
  deepDive: {
    what: {
      en: "IaaS, PaaS and SaaS are the three cloud service models. They differ only by ONE thing: how much of the technology stack the provider manages versus how much you manage. IaaS gives you raw infrastructure (hardware + virtualization) and you manage the OS, runtime, scaling and app. PaaS gives you a ready platform where you only bring code and configuration. SaaS gives you a finished application you simply use.",
      vi: "IaaS, PaaS và SaaS là ba mô hình dịch vụ cloud. Chúng chỉ khác nhau ở MỘT điều: nhà cung cấp quản lý bao nhiêu phần của stack công nghệ so với phần bạn quản lý. IaaS đưa cho bạn hạ tầng thô (phần cứng + ảo hóa) và bạn quản lý OS, runtime, scaling và app. PaaS đưa cho bạn một nền tảng sẵn sàng, bạn chỉ mang code và cấu hình. SaaS đưa cho bạn một ứng dụng hoàn chỉnh, bạn chỉ việc dùng.",
    },
    why: {
      en: "These models exist so you only pay for and operate the layers you actually care about. Not every team wants to patch operating systems or manage servers; many just want to ship features fast. Choosing the right model lets you trade control for convenience deliberately, saving operational effort, cost and time-to-market.",
      vi: "Các mô hình này tồn tại để bạn chỉ trả tiền và vận hành những tầng bạn thực sự quan tâm. Không phải đội nào cũng muốn vá hệ điều hành hay quản lý server; nhiều đội chỉ muốn ra tính năng thật nhanh. Chọn đúng mô hình giúp bạn đánh đổi kiểm soát lấy tiện lợi một cách có chủ đích, tiết kiệm công vận hành, chi phí và thời gian ra thị trường.",
    },
    when: {
      en: "Use IaaS when you need full OS control, a custom or older OS, or are migrating a legacy app. Use PaaS when you just want to deploy code without managing servers, OS patches or scaling. Use SaaS when a ready-made app already solves your need (email, CRM, docs). Avoid IaaS if you do not want operational burden; avoid SaaS if you need deep customization or control over the OS/runtime.",
      vi: "Dùng IaaS khi bạn cần kiểm soát OS đầy đủ, một OS tùy biến hoặc cũ, hoặc đang di dời app legacy. Dùng PaaS khi bạn chỉ muốn deploy code mà không quản server, vá OS hay scaling. Dùng SaaS khi đã có app dựng sẵn giải quyết nhu cầu (email, CRM, tài liệu). Tránh IaaS nếu không muốn gánh nặng vận hành; tránh SaaS nếu cần tùy biến sâu hoặc kiểm soát OS/runtime.",
    },
    how: {
      en: "Decide by asking who must manage each layer (OS, runtime, scaling, availability). For IaaS you provision a VM (e.g. gcloud compute instances create) and install everything yourself. For PaaS you push a code artifact or pick a managed engine (e.g. gcloud app deploy, or create a Cloud SQL instance). For SaaS you simply sign up and configure users and data. Remember the axis: IaaS to PaaS to SaaS means less control but more ease of use.",
      vi: "Quyết định bằng cách hỏi ai phải quản lý từng tầng (OS, runtime, scaling, sẵn sàng). Với IaaS bạn tạo VM (vd gcloud compute instances create) và tự cài mọi thứ. Với PaaS bạn đẩy code artifact hoặc chọn engine có quản lý (vd gcloud app deploy, hoặc tạo instance Cloud SQL). Với SaaS bạn chỉ đăng ký rồi cấu hình người dùng và dữ liệu. Nhớ trục: IaaS đến PaaS đến SaaS là ít kiểm soát hơn nhưng dễ dùng hơn.",
    },
    examples: [
      { en: "Running your own database on a self-managed Compute Engine VM is IaaS because you patch the OS and DB yourself.", vi: "Tự chạy database trên VM Compute Engine tự quản là IaaS vì bạn tự vá OS và DB." },
      { en: "Deploying a Node.js app with gcloud app deploy to App Engine is PaaS — the platform provisions, scales and load-balances it.", vi: "Deploy app Node.js bằng gcloud app deploy lên App Engine là PaaS — nền tảng tự cấp, scale và cân bằng tải." },
      { en: "Creating a managed Cloud SQL (or AWS RDS) instance is database PaaS: you pick the engine and sizing, the provider handles servers and backups.", vi: "Tạo instance Cloud SQL (hoặc AWS RDS) có quản lý là PaaS cho database: bạn chọn engine và cấu hình, nhà cung cấp lo server và backup." },
      { en: "Using Gmail or Microsoft 365 for a 500-person team is SaaS — zero maintenance, you own only your data.", vi: "Dùng Gmail hay Microsoft 365 cho đội 500 người là SaaS — không bảo trì, bạn chỉ sở hữu dữ liệu." },
      { en: "BigQuery and Cloud Storage are PaaS building blocks too, showing PaaS is not limited to apps and databases.", vi: "BigQuery và Cloud Storage cũng là khối PaaS, cho thấy PaaS không chỉ giới hạn ở app và database." },
    ],
  },
  objectives: [
    { en: "Define IaaS, PaaS and SaaS by who is responsible for what.", vi: "Định nghĩa IaaS, PaaS, SaaS theo việc ai chịu trách nhiệm gì." },
    { en: "Compare IaaS vs PaaS using an application and a database example.", vi: "So sánh IaaS vs PaaS qua ví dụ ứng dụng và database." },
    { en: "Map services: App Engine/Beanstalk/App Service (app PaaS); Cloud SQL/RDS/Azure SQL (DB PaaS).", vi: "Ánh xạ dịch vụ: App Engine/Beanstalk/App Service (PaaS app); Cloud SQL/RDS/Azure SQL (PaaS DB)." },
    { en: "Know PaaS extends beyond apps/DBs to storage, analytics, messaging, ML managed services.", vi: "Biết PaaS mở rộng ra ngoài app/DB tới lưu trữ, phân tích, nhắn tin, ML có quản lý." },
    { en: "Recognize SaaS examples (Gmail, Google Docs, Microsoft 365) and the user's narrow responsibility.", vi: "Nhận ra ví dụ SaaS (Gmail, Google Docs, Microsoft 365) và phạm vi trách nhiệm hẹp của người dùng." },
    { en: "Apply the control-vs-ease-of-use tradeoff to choose a model for a scenario.", vi: "Áp dụng đánh đổi kiểm soát-vs-dễ dùng để chọn mô hình cho một kịch bản." },
  ],
  keyConcepts: [
    { term: "IaaS (Infrastructure as a Service)", en: "Provider supplies only hardware + virtualization (+ networking). You manage OS, runtime, scaling, LB, availability, durability, patching, monitoring, code & config. Highest customer responsibility, most control.", vi: "Nhà cung cấp chỉ cấp phần cứng + ảo hóa (+ mạng). Bạn quản lý OS, runtime, mở rộng, cân bằng tải, sẵn sàng, độ bền, vá lỗi, giám sát, code & config. Trách nhiệm khách hàng cao nhất, kiểm soát nhiều nhất." },
    { term: "PaaS (Platform as a Service)", en: "Provider also manages OS, runtime, scaling, availability, durability, LB and OS patching. You focus on app code, config and (DB) schema + data. Usually NO access to OS/VM.", vi: "Nhà cung cấp còn quản lý OS, runtime, mở rộng, sẵn sàng, độ bền, cân bằng tải và vá OS. Bạn lo code, config và (DB) schema + dữ liệu. Thường KHÔNG truy cập OS/VM." },
    { term: "SaaS (Software as a Service)", en: "Centrally hosted software (often subscription/pay-as-you-go). Provider manages everything; you just use it, owning only data + configuration. e.g. Gmail, Google Docs, Microsoft 365.", vi: "Phần mềm host tập trung (thường subscription/trả theo dùng). Nhà cung cấp quản lý mọi thứ; bạn chỉ dùng, sở hữu dữ liệu + cấu hình. Vd Gmail, Google Docs, Microsoft 365." },
    { term: "Shared responsibility", en: "The split of duties between cloud provider and customer. It shifts more toward the provider as you go IaaS → PaaS → SaaS.", vi: "Phân chia trách nhiệm giữa nhà cung cấp và khách hàng. Càng đi IaaS → PaaS → SaaS, càng nghiêng về nhà cung cấp." },
    { term: "App PaaS examples", en: "Google App Engine, AWS Elastic Beanstalk, Azure App Service — upload a code artifact and the platform provisions VMs, OS, deploy, scaling, LB.", vi: "Google App Engine, AWS Elastic Beanstalk, Azure App Service — tải code artifact và nền tảng tự cấp VM, OS, triển khai, mở rộng, cân bằng tải." },
    { term: "Database PaaS examples", en: "Google Cloud SQL, AWS RDS, Azure SQL Database — pick engine (MySQL/PostgreSQL/SQL Server), config CPU/memory/storage, backups, HA; provider handles servers + maintenance.", vi: "Google Cloud SQL, AWS RDS, Azure SQL Database — chọn engine (MySQL/PostgreSQL/SQL Server), cấu hình CPU/bộ nhớ/lưu trữ, backup, HA; nhà cung cấp lo server + bảo trì." },
    { term: "Managed building blocks", en: "PaaS isn't only apps/DBs: object storage (Cloud Storage/S3/Azure Blob), analytics (BigQuery/Redshift/Synapse), plus messaging and ML services.", vi: "PaaS không chỉ app/DB: object storage (Cloud Storage/S3/Azure Blob), phân tích (BigQuery/Redshift/Synapse), cùng dịch vụ nhắn tin và ML." },
    { term: "Control vs ease-of-use", en: "IaaS → PaaS → SaaS: control DECREASES, ease-of-use INCREASES. SaaS = no OS/build control but easiest to use.", vi: "IaaS → PaaS → SaaS: kiểm soát GIẢM, dễ dùng TĂNG. SaaS = không kiểm soát OS/cách dựng nhưng dễ dùng nhất." },
  ],
  handsOn: [
    { en: "IaaS app: create a VM, then you'd install OS/runtime and your app yourself.", vi: "App IaaS: tạo VM, rồi bạn tự cài OS/runtime và app.", cmd: "gcloud compute instances create my-app-vm --zone=us-central1-a --machine-type=e2-small" },
    { en: "PaaS app: deploy code to App Engine — the platform provisions, deploys, scales and load-balances.", vi: "App PaaS: deploy code lên App Engine — nền tảng tự cấp, triển khai, mở rộng, cân bằng tải.", cmd: "gcloud app deploy" },
    { en: "Database PaaS: create a managed Cloud SQL (MySQL) instance — no server/OS management.", vi: "DB PaaS: tạo instance Cloud SQL (MySQL) có quản lý — không quản lý server/OS.", cmd: "gcloud sql instances create demo-mysql --database-version=MYSQL_8_0 --tier=db-f1-micro --region=us-central1" },
    { en: "PaaS beyond apps: create a Cloud Storage bucket (managed object storage building block).", vi: "PaaS ngoài app: tạo bucket Cloud Storage (khối object storage có quản lý).", cmd: "gcloud storage buckets create gs://my-demo-bucket-123 --location=US" },
  ],
  examTips: [
    { en: "Keyword → model: 'full OS control / custom/older OS / legacy migration' = IaaS; 'deploy code, no servers to manage' = PaaS; 'pre-built app, just use it, zero maintenance' = SaaS.", vi: "Từ khóa → mô hình: 'kiểm soát OS đầy đủ / OS tùy biến/cũ / di dời legacy' = IaaS; 'deploy code, không quản server' = PaaS; 'app dựng sẵn, chỉ dùng, không bảo trì' = SaaS." },
    { en: "PaaS traps (all FALSE): customer does OS updates; customer is fully responsible for availability; customer can access VMs / customize OS; PaaS offers only compute. TRUE: customer CAN configure CPU/memory.", vi: "Bẫy PaaS (đều SAI): khách hàng tự cập nhật OS; khách hàng hoàn toàn chịu trách nhiệm sẵn sàng; khách hàng truy cập VM / tùy biến OS; PaaS chỉ có compute. ĐÚNG: khách hàng CÓ THỂ cấu hình CPU/bộ nhớ." },
    { en: "Database on a self-managed VM = IaaS; a managed DB service (Cloud SQL/RDS) = PaaS.", vi: "Database trên VM tự quản = IaaS; dịch vụ DB có quản lý (Cloud SQL/RDS) = PaaS." },
    { en: "Remember the axis: IaaS → PaaS → SaaS = less control, more ease-of-use.", vi: "Nhớ trục: IaaS → PaaS → SaaS = ít kiểm soát hơn, dễ dùng hơn." },
  ],
  mindmap: {
    en: `# IaaS / PaaS / SaaS
## IaaS
- Provider: hardware + virtualization (+ network)
- You manage: OS, runtime, scaling, LB, availability, durability, patching, code, config
- Example: app/DB on self-managed VM
- Most control, most responsibility
## PaaS
- Provider also: OS, runtime, scaling, availability, durability, LB, OS patching
- You: code, config, (DB) schema + data
- No OS/VM access; CAN set CPU/memory/HA
- App: App Engine / Beanstalk / App Service
- DB: Cloud SQL / RDS / Azure SQL
- Also: storage, analytics (BigQuery), messaging, ML
## SaaS
- Provider manages EVERYTHING
- You just use it; own data + config
- Subscription / pay-as-you-go
- Gmail, Google Docs/Calendar, Microsoft 365
## The axis
- IaaS → PaaS → SaaS
- Control decreases ↓
- Ease of use increases ↑`,
    vi: `# IaaS / PaaS / SaaS
## IaaS / Hạ tầng
- Nhà cung cấp: phần cứng + ảo hóa (+ mạng)
- Bạn quản lý: OS, runtime, mở rộng, LB, sẵn sàng, độ bền, vá lỗi, code, config
- Ví dụ: app/DB trên VM tự quản
- Kiểm soát nhiều nhất, trách nhiệm nhiều nhất
## PaaS / Nền tảng
- Nhà cung cấp còn lo: OS, runtime, mở rộng, sẵn sàng, độ bền, LB, vá OS
- Bạn: code, config, (DB) schema + dữ liệu
- Không truy cập OS/VM; CÓ THỂ cấu hình CPU/bộ nhớ/HA
- App: App Engine / Beanstalk / App Service
- DB: Cloud SQL / RDS / Azure SQL
- Còn có: lưu trữ, phân tích (BigQuery), messaging, ML
## SaaS / Phần mềm
- Nhà cung cấp quản lý MỌI THỨ
- Bạn chỉ dùng; sở hữu dữ liệu + config
- Subscription / trả theo dùng
- Gmail, Google Docs/Calendar, Microsoft 365
## Trục
- IaaS → PaaS → SaaS
- Kiểm soát giảm ↓
- Dễ dùng tăng ↑`,
  },
  comparison: {
    title: { en: "IaaS vs PaaS vs SaaS — Responsibilities", vi: "IaaS vs PaaS vs SaaS — Trách nhiệm" },
    columns: [
      { en: "Aspect", vi: "Khía cạnh" },
      { en: "IaaS", vi: "IaaS" },
      { en: "PaaS", vi: "PaaS" },
      { en: "SaaS", vi: "SaaS" },
    ],
    rows: [
      { cells: [{ en: "Provider manages", vi: "Nhà cung cấp quản lý" }, { en: "Hardware + virtualization (+ network) only", vi: "Chỉ phần cứng + ảo hóa (+ mạng)" }, { en: "+ OS, runtime, scaling, availability, durability, LB, OS patching", vi: "+ OS, runtime, mở rộng, sẵn sàng, độ bền, cân bằng tải, vá OS" }, { en: "Everything", vi: "Mọi thứ" }] },
      { cells: [{ en: "You manage", vi: "Bạn quản lý" }, { en: "OS, runtime, scaling, availability, patching, code, config", vi: "OS, runtime, mở rộng, sẵn sàng, vá lỗi, code, config" }, { en: "App code, config, (DB) schema + data", vi: "Code, config, (DB) schema + dữ liệu" }, { en: "Just data + configuration", vi: "Chỉ dữ liệu + cấu hình" }] },
      { cells: [{ en: "OS / VM access", vi: "Truy cập OS / VM" }, { en: "Full", vi: "Đầy đủ" }, { en: "None (but can set CPU/memory/HA)", vi: "Không (nhưng cấu hình được CPU/bộ nhớ/HA)" }, { en: "None", vi: "Không" }] },
      { cells: [{ en: "Examples", vi: "Ví dụ" }, { en: "Compute Engine VM (self-managed app/DB)", vi: "VM Compute Engine (app/DB tự quản)" }, { en: "App Engine, Cloud SQL, BigQuery, Cloud Storage", vi: "App Engine, Cloud SQL, BigQuery, Cloud Storage" }, { en: "Gmail, Google Docs, Microsoft 365", vi: "Gmail, Google Docs, Microsoft 365" }] },
      { cells: [{ en: "Tradeoff", vi: "Đánh đổi" }, { en: "Most control, least ease", vi: "Kiểm soát nhiều nhất, ít dễ nhất" }, { en: "Balanced", vi: "Cân bằng" }, { en: "Least control, most ease", vi: "Kiểm soát ít nhất, dễ nhất" }] },
    ],
  },
  quiz: [
    {
      q: { en: "You must migrate a 10-year-old app that needs a specific older OS version with customization. Which model?", vi: "Bạn phải di dời một app 10 năm tuổi cần phiên bản OS cũ cụ thể có tùy biến. Mô hình nào?" },
      options: [
        { en: "SaaS", vi: "SaaS" },
        { en: "PaaS", vi: "PaaS" },
        { en: "IaaS", vi: "IaaS" },
        { en: "None — it can't run in the cloud", vi: "Không — không chạy được trên cloud" },
      ],
      answer: 2,
      explain: { en: "Needing OS control/customization → IaaS, where you manage the OS yourself.", vi: "Cần kiểm soát/tùy biến OS → IaaS, nơi bạn tự quản OS." },
    },
    {
      q: { en: "A startup wants to deploy a Node.js app immediately with no operations team and no servers to manage. Which model?", vi: "Một startup muốn deploy app Node.js ngay, không có đội vận hành và không quản server. Mô hình nào?" },
      options: [
        { en: "IaaS", vi: "IaaS" },
        { en: "PaaS", vi: "PaaS" },
        { en: "SaaS", vi: "SaaS" },
        { en: "On-premises", vi: "On-premises" },
      ],
      answer: 1,
      explain: { en: "No servers to manage, just deploy code → PaaS (e.g. App Engine).", vi: "Không quản server, chỉ deploy code → PaaS (vd App Engine)." },
    },
    {
      q: { en: "You need email, calendar and document collaboration for 500 employees starting tomorrow, with zero maintenance. Which model?", vi: "Bạn cần email, lịch và cộng tác tài liệu cho 500 nhân viên từ ngày mai, không bảo trì. Mô hình nào?" },
      options: [
        { en: "IaaS", vi: "IaaS" },
        { en: "PaaS", vi: "PaaS" },
        { en: "SaaS", vi: "SaaS" },
        { en: "Build a custom app", vi: "Tự xây app riêng" },
      ],
      answer: 2,
      explain: { en: "Pre-built productivity software you just use (Gmail/Docs/Microsoft 365) = SaaS.", vi: "Phần mềm năng suất dựng sẵn chỉ việc dùng (Gmail/Docs/Microsoft 365) = SaaS." },
    },
    {
      q: { en: "Which statement about PaaS is TRUE?", vi: "Phát biểu nào về PaaS là ĐÚNG?" },
      options: [
        { en: "The customer is responsible for OS updates", vi: "Khách hàng chịu trách nhiệm cập nhật OS" },
        { en: "The customer can usually configure CPU and memory but has no OS/VM access", vi: "Khách hàng thường cấu hình được CPU/bộ nhớ nhưng không truy cập OS/VM" },
        { en: "PaaS offers only compute services", vi: "PaaS chỉ cung cấp dịch vụ compute" },
        { en: "The customer is fully responsible for availability", vi: "Khách hàng hoàn toàn chịu trách nhiệm sẵn sàng" },
      ],
      answer: 1,
      explain: { en: "In PaaS you can configure hardware (CPU/memory) but have no OS/VM access; the platform handles OS patching, availability and offers many service types beyond compute.", vi: "Trong PaaS bạn cấu hình được phần cứng (CPU/bộ nhớ) nhưng không truy cập OS/VM; nền tảng lo vá OS, sẵn sàng và có nhiều loại dịch vụ ngoài compute." },
    },
  ],
  flashcards: [
    { front: { en: "IaaS — who manages what?", vi: "IaaS — ai quản lý gì?" }, back: { en: "Provider: hardware + virtualization only. You: OS, runtime, scaling, availability, patching, code, config.", vi: "Nhà cung cấp: chỉ phần cứng + ảo hóa. Bạn: OS, runtime, mở rộng, sẵn sàng, vá lỗi, code, config." } },
    { front: { en: "PaaS — who manages what?", vi: "PaaS — ai quản lý gì?" }, back: { en: "Provider also handles OS/runtime/scaling/availability/LB/patching. You: code, config, (DB) schema + data.", vi: "Nhà cung cấp còn lo OS/runtime/mở rộng/sẵn sàng/cân bằng tải/vá lỗi. Bạn: code, config, (DB) schema + dữ liệu." } },
    { front: { en: "SaaS — who manages what?", vi: "SaaS — ai quản lý gì?" }, back: { en: "Provider manages everything; you own only data + configuration. e.g. Gmail, Docs, Microsoft 365.", vi: "Nhà cung cấp quản lý mọi thứ; bạn chỉ sở hữu dữ liệu + cấu hình. Vd Gmail, Docs, Microsoft 365." } },
    { front: { en: "App PaaS services", vi: "Dịch vụ PaaS cho app" }, back: { en: "Google App Engine, AWS Elastic Beanstalk, Azure App Service.", vi: "Google App Engine, AWS Elastic Beanstalk, Azure App Service." } },
    { front: { en: "Managed (PaaS) database services", vi: "Dịch vụ database có quản lý (PaaS)" }, back: { en: "Cloud SQL, AWS RDS, Azure SQL Database.", vi: "Cloud SQL, AWS RDS, Azure SQL Database." } },
    { front: { en: "IaaS → PaaS → SaaS axis", vi: "Trục IaaS → PaaS → SaaS" }, back: { en: "Control decreases, ease-of-use increases.", vi: "Kiểm soát giảm, dễ dùng tăng." } },
    { front: { en: "Is PaaS only apps and databases?", vi: "PaaS chỉ có app và database?" }, back: { en: "No — also storage (Cloud Storage), analytics (BigQuery), messaging, ML, etc.", vi: "Không — còn lưu trữ (Cloud Storage), phân tích (BigQuery), nhắn tin, ML, v.v." } },
  ],
};
