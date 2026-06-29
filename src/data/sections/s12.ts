import type { Section } from "../../types";

const SLIDE =
  "https://github.com/in28minutes/course-material/raw/main/14-google-certified-professional-cloud-developer/Course-Presentation-GoogleCloudProfessionalCloudDeveloper-v2.pdf";

export const s12: Section = {
  id: "12-exploring-google-cloud-managed-services-for-compute",
  number: "12",
  group: "serverless",
  videoCount: 2,
  estMinutes: 14,
  slideNotes: [
    { topic: { en: "IaaS vs PaaS responsibility split", vi: "Phân chia trách nhiệm IaaS vs PaaS" }, detail: { en: "The slide walks the same task two ways: setting up an app in IaaS means you provision VMs, install software, deploy code, configure ops and patch the OS yourself; in PaaS you just pick a platform and upload code — the platform provisions VMs, installs the OS and handles scaling/LB.", vi: "Slide làm cùng một việc theo hai cách: dựng app kiểu IaaS nghĩa là bạn tự tạo VM, cài phần mềm, deploy code, cấu hình ops và vá OS; còn PaaS bạn chỉ chọn nền tảng và tải code lên — nền tảng tạo VM, cài OS và lo scaling/LB." } },
    { topic: { en: "PaaS DB example: customer keeps hardware sizing", vi: "Ví dụ DB PaaS: khách hàng vẫn chọn cấu hình phần cứng" }, detail: { en: "A subtle quiz point: in PaaS you do NOT manage OS patches, VM access or full availability, BUT you CAN still configure hardware needs (CPU, memory, storage size). For a managed SQL DB you choose the engine, then CPU/memory/storage and turn on built-in backups + HA.", vi: "Điểm bẫy trong quiz: với PaaS bạn KHÔNG quản lý vá OS, truy cập VM hay toàn bộ availability, NHƯNG vẫn CHỌN được cấu hình phần cứng (CPU, memory, dung lượng). Với SQL DB có quản lý, bạn chọn engine rồi CPU/memory/storage và bật backup + HA dựng sẵn." } },
    { topic: { en: "PaaS is not just apps and DBs", vi: "PaaS không chỉ là app và DB" }, detail: { en: "PaaS managed services also cover building blocks like storage (Cloud Storage / S3 / Blob) and analytics (BigQuery / Synapse / Redshift), not only running apps and databases.", vi: "Dịch vụ PaaS có quản lý còn gồm các khối nền tảng như storage (Cloud Storage / S3 / Blob) và analytics (BigQuery / Synapse / Redshift), không chỉ chạy app và database." } },
    { topic: { en: "IaaS → PaaS → SaaS trend", vi: "Xu hướng IaaS → PaaS → SaaS" }, detail: { en: "As you move from IaaS to PaaS to SaaS, control DECREASES and ease of use INCREASES. SaaS (Gmail, Office 365, Google Docs) is centrally hosted software sold by subscription where the customer's only responsibility is content and configuration (users/permissions).", vi: "Khi chuyển từ IaaS sang PaaS sang SaaS, mức kiểm soát GIẢM và độ dễ dùng TĂNG. SaaS (Gmail, Office 365, Google Docs) là phần mềm host tập trung bán theo thuê bao, trách nhiệm duy nhất của khách hàng là nội dung và cấu hình (người dùng/quyền)." } },
    { topic: { en: "Scenario decision rules", vi: "Quy tắc chọn theo tình huống" }, detail: { en: "From the scenario slides: legacy app needing a specific/customized older OS → IaaS; startup wanting to deploy a NodeJS app fast with no ops team → PaaS; needing email/calendar/docs for 500 staff tomorrow or a CRM with zero maintenance → SaaS.", vi: "Từ slide tình huống: app legacy cần OS cũ tuỳ biến → IaaS; startup muốn deploy app NodeJS nhanh, không đội ops → PaaS; cần email/lịch/tài liệu cho 500 nhân viên ngay hoặc CRM không bảo trì → SaaS." } },
    { topic: { en: "Cloud Run needs NO cluster", vi: "Cloud Run KHÔNG cần cluster" }, detail: { en: "The service table stresses Cloud Run builds and deploys highly scalable containerized apps but does NOT need a cluster — that's the key difference from GKE, which needs advanced cluster configuration and monitoring.", vi: "Bảng dịch vụ nhấn mạnh Cloud Run build và deploy ứng dụng container mở rộng cao nhưng KHÔNG cần cluster — đó là khác biệt chính so với GKE vốn cần cấu hình và giám sát cluster nâng cao." } },
    { topic: { en: "App Engine & Cloud Run both tagged Serverless", vi: "App Engine & Cloud Run đều gắn nhãn Serverless" }, detail: { en: "On the categorization slide, both App Engine and Cloud Run are PaaS labeled (Containers, Serverless), while Cloud Run functions is PaaS (Functions, Serverless) — useful for matching the exact wording an exam might use.", vi: "Trên slide phân loại, cả App Engine và Cloud Run đều là PaaS gắn (Containers, Serverless), còn Cloud Run functions là PaaS (Functions, Serverless) — hữu ích để khớp đúng cách diễn đạt mà đề thi có thể dùng." } },
  ],
  scenarios: [
    { situation: { en: "How do you create virtual machines in Google Cloud?", vi: "Làm sao tạo máy ảo (VM) trong Google Cloud?" }, answer: { en: "Compute Engine", vi: "Compute Engine" }, why: { en: "Compute Engine is the IaaS service for creating VMs in the cloud.", vi: "Compute Engine là dịch vụ IaaS để tạo VM trên cloud." } },
    { situation: { en: "How do you create a group of similar VMs?", vi: "Làm sao tạo một nhóm VM tương tự nhau?" }, answer: { en: "Managed Instance Groups (Compute Engine)", vi: "Managed Instance Groups (Compute Engine)" }, why: { en: "Still Compute Engine, but the concept is Managed Instance Groups, which create a group of similar VMs.", vi: "Vẫn là Compute Engine, nhưng khái niệm là Managed Instance Groups, giúp tạo một nhóm VM tương tự." } },
    { situation: { en: "How do you distribute load among several VMs?", vi: "Làm sao phân phối tải giữa nhiều VM?" }, answer: { en: "Cloud Load Balancing", vi: "Cloud Load Balancing" }, why: { en: "When you have multiple VMs and want to spread requests between them, you use a load balancer — Cloud Load Balancing.", vi: "Khi có nhiều VM và muốn chia request giữa chúng, bạn dùng load balancer — Cloud Load Balancing." } },
    { situation: { en: "What is the easiest way to run a single container-based application in Google Cloud?", vi: "Cách dễ nhất để chạy một ứng dụng dạng container trong Google Cloud là gì?" }, answer: { en: "Cloud Run", vi: "Cloud Run" }, why: { en: "App Engine can run containers too, but Google recommends Cloud Run as the more modern service for a single container with no cluster.", vi: "App Engine cũng chạy được container, nhưng Google khuyên dùng Cloud Run vì hiện đại hơn, chạy một container mà không cần cluster." } },
    { situation: { en: "How do you orchestrate containers in Google Cloud?", vi: "Làm sao điều phối (orchestrate) container trong Google Cloud?" }, answer: { en: "Google Kubernetes Engine (GKE)", vi: "Google Kubernetes Engine (GKE)" }, why: { en: "For container orchestration you go for GKE, Google's managed Kubernetes for microservices.", vi: "Để điều phối container bạn chọn GKE, Kubernetes có quản lý của Google cho microservices." } },
    { situation: { en: "You want to execute a function whenever an object is uploaded to object storage.", vi: "Bạn muốn chạy một hàm mỗi khi một object được upload lên object storage." }, answer: { en: "Cloud Run functions", vi: "Cloud Run functions" }, why: { en: "Cloud Run functions builds serverless, event-driven functions; you configure a trigger so the function runs when the event happens.", vi: "Cloud Run functions tạo hàm serverless, hướng sự kiện; bạn cấu hình trigger để hàm chạy khi sự kiện xảy ra." } },
  ],
  slideLink: SLIDE,
  title: {
    en: "Exploring Google Cloud Managed Services for Compute",
    vi: "Khám phá các dịch vụ Compute có quản lý của Google Cloud",
  },
  summary: {
    en: "A 10,000-foot overview of GCP's managed compute services across IaaS and PaaS. Compute Engine is IaaS — you create VMs (and groups of similar VMs with Managed Instance Groups) and manage OS, runtime, availability and scaling yourself. Everything else is PaaS, where the cloud handles OS/runtime/availability/scaling for you. App Engine is one of the earliest GCP services: give it your code and it builds, deploys and scales a highly scalable app on a fully managed platform; it can also run containers. Cloud Run is the modern way to run containerized apps serverlessly with no cluster to manage — and where an app fits both App Engine and Cloud Run, Google recommends Cloud Run. Cloud Run functions runs event-driven code (e.g. when an object is uploaded) and is serverless, scaling automatically to millions of events. GKE (Google Kubernetes Engine) is the most complex option: managed Kubernetes for container orchestration of microservices.",
    vi: "Tổng quan 10.000 feet về các dịch vụ compute có quản lý của GCP, trải dài IaaS và PaaS. Compute Engine là IaaS — bạn tạo VM (và nhóm VM tương tự bằng Managed Instance Groups) và tự quản lý OS, runtime, availability và scaling. Mọi dịch vụ còn lại là PaaS, nơi cloud lo OS/runtime/availability/scaling giúp bạn. App Engine là một trong những dịch vụ GCP sớm nhất: đưa code và nó build, deploy và scale ứng dụng có khả năng mở rộng cao trên nền tảng được quản lý hoàn toàn; cũng chạy được container. Cloud Run là cách hiện đại để chạy ứng dụng container theo kiểu serverless, không cần quản lý cluster — và nếu ứng dụng hợp cả App Engine lẫn Cloud Run, Google khuyên dùng Cloud Run. Cloud Run functions chạy code hướng sự kiện (vd khi một object được upload) và là serverless, tự scale tới hàng triệu sự kiện. GKE (Google Kubernetes Engine) là lựa chọn phức tạp nhất: Kubernetes có quản lý để điều phối container cho microservices.",
  },
  simpleExplain: {
    en: `Think of Google Cloud as a giant toolbox for running apps, and each tool fits a different job.

Compute Engine is a plain empty computer in the cloud (a virtual machine). You install everything and look after it yourself - the most freedom, but the most work. Need a whole row of identical computers? A Managed Instance Group stamps out copies for you, and a Load Balancer is the traffic cop that splits visitors evenly across them so none gets overwhelmed.

Then there are the easy tools where the cloud does the chores. App Engine: just hand over your code and it runs. Cloud Run: hand over your app packed in a box (a container) and it runs, no setup of machines needed - this is Google's favorite for new apps. Cloud Run functions: a tiny piece of code that wakes up only when something happens, like a doorbell that rings when a file is uploaded. GKE is the heavy-duty tool for running lots of these boxes together at once - powerful but the trickiest to handle.

The trick on a test: match the keyword to the tool. "Make a VM" means Compute Engine; "run one container easily" means Cloud Run; "run code when something happens" means Cloud Run functions; "manage many containers" means GKE.`,
    vi: `Hãy coi Google Cloud như một hộp đồ nghề khổng lồ để chạy app, mỗi món hợp với một việc khác nhau.

Compute Engine là một cái máy tính trống trên cloud (máy ảo). Bạn tự cài mọi thứ và tự chăm sóc - tự do nhất nhưng cũng cực nhất. Cần cả dãy máy giống hệt nhau? Managed Instance Group dập ra các bản sao cho bạn, còn Load Balancer là chú cảnh sát giao thông chia đều khách vào từng máy để không máy nào quá tải.

Rồi có những món dễ dùng, cloud làm phần việc vặt giúp bạn. App Engine: chỉ cần đưa code là nó chạy. Cloud Run: đưa app đã đóng vào hộp (container) là nó chạy, khỏi phải dựng máy móc - đây là món Google thích nhất cho app mới. Cloud Run functions: một đoạn code nhỏ chỉ thức dậy khi có chuyện xảy ra, như cái chuông cửa reo lên khi có ai đó tải file lên. GKE là món hạng nặng để chạy thật nhiều hộp đó cùng lúc - mạnh nhưng khó xài nhất.

Mẹo khi thi: khớp từ khóa với món đồ. "Tạo VM" là Compute Engine; "chạy một container dễ dàng" là Cloud Run; "chạy code khi có sự kiện" là Cloud Run functions; "quản nhiều container" là GKE.`,
  },
  deepDive: {
    what: {
      en: "This is a map of Google Cloud's managed compute options. Compute Engine is IaaS: you create virtual machines and manage the OS yourself. Everything else is PaaS: App Engine (give code, it runs), Cloud Run (run a single container with no cluster), Cloud Run functions (event-driven serverless code) and GKE (managed Kubernetes for orchestrating many containers).",
      vi: "Đây là bản đồ các lựa chọn compute có quản lý của Google Cloud. Compute Engine là IaaS: bạn tạo máy ảo và tự quản OS. Mọi thứ còn lại là PaaS: App Engine (đưa code, nó chạy), Cloud Run (chạy một container không cần cluster), Cloud Run functions (code serverless hướng sự kiện) và GKE (Kubernetes có quản lý để điều phối nhiều container).",
    },
    why: {
      en: "GCP offers several compute services because no single tool fits every workload. A legacy app needing OS control needs a VM; a simple web app wants a serverless platform; a fleet of microservices needs orchestration. Knowing each service's strengths lets you pick the simplest option that meets the need, minimizing operational cost and complexity.",
      vi: "GCP có nhiều dịch vụ compute vì không một công cụ nào hợp mọi workload. App legacy cần kiểm soát OS thì cần VM; web app đơn giản thì muốn nền tảng serverless; một đội microservices thì cần điều phối. Hiểu thế mạnh từng dịch vụ giúp bạn chọn lựa chọn đơn giản nhất đáp ứng nhu cầu, tối thiểu chi phí và độ phức tạp vận hành.",
    },
    when: {
      en: "Use Compute Engine when you need full VM/OS control. Use App Engine or Cloud Run to run apps without managing servers — prefer Cloud Run for new containerized apps. Use Cloud Run functions for short event-driven tasks (e.g. react to an upload). Use GKE only when you genuinely need Kubernetes orchestration. Avoid GKE for a single container — Cloud Run is simpler and cheaper to operate.",
      vi: "Dùng Compute Engine khi cần kiểm soát VM/OS đầy đủ. Dùng App Engine hoặc Cloud Run để chạy app mà không quản server — ưu tiên Cloud Run cho app container mới. Dùng Cloud Run functions cho tác vụ ngắn hướng sự kiện (vd phản ứng khi upload). Dùng GKE chỉ khi thực sự cần điều phối Kubernetes. Tránh GKE cho một container đơn lẻ — Cloud Run đơn giản và rẻ vận hành hơn.",
    },
    how: {
      en: "Match the scenario keyword to a service. Create a VM with gcloud compute instances create; deploy a container with gcloud run deploy; deploy an event function with gcloud functions deploy and a trigger; create a cluster with gcloud container clusters create-auto. For load across VMs use Cloud Load Balancing, and for a group of identical VMs use Managed Instance Groups.",
      vi: "Khớp từ khóa tình huống với dịch vụ. Tạo VM bằng gcloud compute instances create; deploy container bằng gcloud run deploy; deploy hàm sự kiện bằng gcloud functions deploy kèm trigger; tạo cluster bằng gcloud container clusters create-auto. Để chia tải giữa các VM dùng Cloud Load Balancing, và cho nhóm VM giống hệt nhau dùng Managed Instance Groups.",
    },
    examples: [
      { en: "Need to create virtual machines? Compute Engine (IaaS).", vi: "Cần tạo máy ảo? Compute Engine (IaaS)." },
      { en: "Easiest way to run a single container with no cluster? Cloud Run.", vi: "Cách dễ nhất chạy một container không cần cluster? Cloud Run." },
      { en: "Run code whenever an object is uploaded to storage? Cloud Run functions.", vi: "Chạy code mỗi khi một object được upload lên storage? Cloud Run functions." },
      { en: "Orchestrate many microservice containers on Kubernetes? GKE.", vi: "Điều phối nhiều container microservice trên Kubernetes? GKE." },
      { en: "Distribute incoming requests across several VMs? Cloud Load Balancing.", vi: "Phân phối request đến giữa nhiều VM? Cloud Load Balancing." },
    ],
  },
  objectives: [
    { en: "List GCP's main managed compute services and classify each as IaaS or PaaS.", vi: "Liệt kê các dịch vụ compute có quản lý chính của GCP và phân loại IaaS hay PaaS." },
    { en: "Know Compute Engine = VMs (IaaS) and Managed Instance Groups = groups of similar VMs.", vi: "Biết Compute Engine = VM (IaaS) và Managed Instance Groups = nhóm VM tương tự." },
    { en: "Describe App Engine, Cloud Run, Cloud Run functions and GKE at a high level.", vi: "Mô tả App Engine, Cloud Run, Cloud Run functions và GKE ở mức tổng quan." },
    { en: "Pick the right service from a scenario keyword (run a container, event-driven, orchestration, etc.).", vi: "Chọn đúng dịch vụ từ từ khoá tình huống (chạy container, hướng sự kiện, điều phối, v.v.)." },
    { en: "Remember Google recommends Cloud Run over App Engine for new containerized apps.", vi: "Nhớ Google khuyên dùng Cloud Run thay vì App Engine cho ứng dụng container mới." },
  ],
  keyConcepts: [
    { term: "Compute Engine (IaaS)", en: "Create VMs in the cloud; you manage OS, runtime, availability, scaling. Managed Instance Groups create a group of similar VMs.", vi: "Tạo VM trên cloud; bạn quản lý OS, runtime, availability, scaling. Managed Instance Groups tạo nhóm VM tương tự." },
    { term: "App Engine (PaaS)", en: "One of the earliest GCP services. Provide code → it builds, deploys and scales a highly scalable app. Fully managed; can also run containers. Flexible serverless way to deploy.", vi: "Một trong các dịch vụ GCP sớm nhất. Đưa code → nó build, deploy và scale ứng dụng mở rộng cao. Quản lý hoàn toàn; cũng chạy được container. Cách serverless linh hoạt để deploy." },
    { term: "Cloud Run (PaaS)", en: "Modern serverless service for containerized apps. Provide a container image; it deploys and scales with no cluster to manage. Recommended over App Engine when both fit.", vi: "Dịch vụ serverless hiện đại cho ứng dụng container. Đưa container image; nó deploy và scale, không cần quản lý cluster. Được khuyên dùng thay App Engine khi cả hai đều hợp." },
    { term: "Cloud Run functions (PaaS)", en: "Serverless, event-driven functions (e.g. run code when an object is uploaded to storage). Scales automatically to millions of events.", vi: "Hàm serverless, hướng sự kiện (vd chạy code khi object được upload lên storage). Tự scale tới hàng triệu sự kiện." },
    { term: "GKE (PaaS)", en: "Google Kubernetes Engine — managed Kubernetes for container orchestration of microservices. The most complex compute option.", vi: "Google Kubernetes Engine — Kubernetes có quản lý để điều phối container cho microservices. Lựa chọn compute phức tạp nhất." },
    { term: "IaaS vs PaaS", en: "IaaS = use only infrastructure, customer manages OS/runtime/availability/scaling (Compute Engine). PaaS = use a full platform, cloud manages most of it (App Engine, Cloud Run, functions, GKE).", vi: "IaaS = chỉ dùng hạ tầng, khách hàng quản lý OS/runtime/availability/scaling (Compute Engine). PaaS = dùng nền tảng đầy đủ, cloud lo phần lớn (App Engine, Cloud Run, functions, GKE)." },
  ],
  handsOn: [
    { en: "Create a VM with Compute Engine (IaaS baseline).", vi: "Tạo VM bằng Compute Engine (nền tảng IaaS).", cmd: "gcloud compute instances create demo-vm --zone=us-central1-a --machine-type=e2-micro" },
    { en: "Deploy a container to Cloud Run (modern, recommended).", vi: "Deploy container lên Cloud Run (hiện đại, được khuyên dùng).", cmd: "gcloud run deploy demo --image=us-docker.pkg.dev/PROJECT_ID/repo/app:1.0 --region=us-central1 --allow-unauthenticated" },
    { en: "Deploy an event-driven function with Cloud Run functions.", vi: "Deploy hàm hướng sự kiện bằng Cloud Run functions.", cmd: "gcloud functions deploy on-upload --gen2 --runtime=python312 --trigger-event-filters=\"type=google.cloud.storage.object.v1.finalized\" --trigger-event-filters=\"bucket=my-bucket\"" },
    { en: "Create a GKE Autopilot cluster for orchestration.", vi: "Tạo cluster GKE Autopilot để điều phối.", cmd: "gcloud container clusters create-auto demo-gke --region=us-central1" },
  ],
  examTips: [
    { en: "Scenario keywords: 'create VMs'→Compute Engine; 'group of similar VMs'→Managed Instance Groups; 'distribute load among VMs'→Cloud Load Balancing; 'easiest way to run a single container'→Cloud Run; 'orchestrate containers'→GKE; 'event-driven function'→Cloud Run functions.", vi: "Từ khoá tình huống: 'tạo VM'→Compute Engine; 'nhóm VM tương tự'→Managed Instance Groups; 'phân phối tải giữa VM'→Cloud Load Balancing; 'cách dễ nhất chạy một container'→Cloud Run; 'điều phối container'→GKE; 'hàm hướng sự kiện'→Cloud Run functions." },
    { en: "Compute Engine = IaaS; App Engine, Cloud Run, Cloud Run functions and GKE = PaaS.", vi: "Compute Engine = IaaS; App Engine, Cloud Run, Cloud Run functions và GKE = PaaS." },
    { en: "When an app could run on both App Engine and Cloud Run, Google recommends Cloud Run (more modern). App Engine can also run containers, but prefer Cloud Run for new apps.", vi: "Khi ứng dụng chạy được cả App Engine lẫn Cloud Run, Google khuyên Cloud Run (hiện đại hơn). App Engine cũng chạy được container, nhưng ưu tiên Cloud Run cho app mới." },
    { en: "GKE is the most complex (manages Kubernetes); the others are simpler/serverless. Match complexity to the scenario.", vi: "GKE phức tạp nhất (quản lý Kubernetes); các dịch vụ còn lại đơn giản/serverless hơn. Khớp độ phức tạp với tình huống." },
  ],
  mindmap: {
    en: `# GCP Managed Compute
## IaaS
- Compute Engine: VMs
  - Managed Instance Groups: group of similar VMs
  - You manage OS/runtime/availability/scaling
## PaaS
- App Engine
  - Earliest service, give code → build/deploy/scale
  - Can run containers too
- Cloud Run
  - Modern, serverless containers
  - No cluster to manage
  - Recommended over App Engine
- Cloud Run functions
  - Event-driven, serverless
  - Scales to millions of events
- GKE (Google Kubernetes Engine)
  - Managed Kubernetes
  - Most complex; container orchestration
## Scenario keywords
- VMs → Compute Engine
- Group of VMs → Managed Instance Groups
- Load among VMs → Cloud Load Balancing
- Run a container easily → Cloud Run
- Orchestrate containers → GKE
- Event-driven function → Cloud Run functions`,
    vi: `# Compute có quản lý GCP
## IaaS
- Compute Engine: VM
  - Managed Instance Groups: nhóm VM tương tự
  - Bạn quản lý OS/runtime/availability/scaling
## PaaS
- App Engine
  - Dịch vụ sớm nhất, đưa code → build/deploy/scale
  - Cũng chạy được container
- Cloud Run
  - Hiện đại, container serverless
  - Không cần quản lý cluster
  - Được khuyên dùng thay App Engine
- Cloud Run functions
  - Hướng sự kiện, serverless
  - Scale tới hàng triệu sự kiện
- GKE (Google Kubernetes Engine)
  - Kubernetes có quản lý
  - Phức tạp nhất; điều phối container
## Từ khoá tình huống
- VM → Compute Engine
- Nhóm VM → Managed Instance Groups
- Tải giữa các VM → Cloud Load Balancing
- Chạy một container dễ dàng → Cloud Run
- Điều phối container → GKE
- Hàm hướng sự kiện → Cloud Run functions`,
  },
  comparison: {
    title: { en: "GCP Managed Compute Services", vi: "Các dịch vụ Compute có quản lý GCP" },
    columns: [
      { en: "Service", vi: "Dịch vụ" },
      { en: "Model", vi: "Mô hình" },
      { en: "Best for", vi: "Hợp nhất cho" },
      { en: "Notes", vi: "Lưu ý" },
    ],
    rows: [
      { cells: [{ en: "Compute Engine", vi: "Compute Engine" }, { en: "IaaS", vi: "IaaS" }, { en: "VMs, full control of OS/runtime", vi: "VM, toàn quyền OS/runtime" }, { en: "Managed Instance Groups for groups of VMs", vi: "Managed Instance Groups cho nhóm VM" }] },
      { cells: [{ en: "App Engine", vi: "App Engine" }, { en: "PaaS", vi: "PaaS" }, { en: "Simple apps from code; can run containers", vi: "Ứng dụng đơn giản từ code; chạy được container" }, { en: "Earliest service; prefer Cloud Run for new apps", vi: "Dịch vụ sớm nhất; ưu tiên Cloud Run cho app mới" }] },
      { cells: [{ en: "Cloud Run", vi: "Cloud Run" }, { en: "PaaS / serverless", vi: "PaaS / serverless" }, { en: "Run a single containerized app easily", vi: "Chạy một ứng dụng container dễ dàng" }, { en: "Modern, no cluster; Google's recommendation", vi: "Hiện đại, không cần cluster; Google khuyên dùng" }] },
      { cells: [{ en: "Cloud Run functions", vi: "Cloud Run functions" }, { en: "PaaS / serverless", vi: "PaaS / serverless" }, { en: "Event-driven functions (e.g. on object upload)", vi: "Hàm hướng sự kiện (vd khi upload object)" }, { en: "Scales automatically to millions of events", vi: "Tự scale tới hàng triệu sự kiện" }] },
      { cells: [{ en: "GKE", vi: "GKE" }, { en: "PaaS", vi: "PaaS" }, { en: "Container orchestration for microservices", vi: "Điều phối container cho microservices" }, { en: "Managed Kubernetes; most complex", vi: "Kubernetes có quản lý; phức tạp nhất" }] },
    ],
  },
  quiz: [
    {
      q: { en: "What is the easiest way to run a single container-based application in Google Cloud?", vi: "Cách dễ nhất để chạy một ứng dụng dạng container trên Google Cloud là gì?" },
      options: [
        { en: "Compute Engine", vi: "Compute Engine" },
        { en: "Cloud Run", vi: "Cloud Run" },
        { en: "GKE", vi: "GKE" },
        { en: "Cloud Load Balancing", vi: "Cloud Load Balancing" },
      ],
      answer: 1,
      explain: { en: "Cloud Run runs a single container serverlessly with no cluster. App Engine can run containers too, but Google recommends Cloud Run.", vi: "Cloud Run chạy một container theo kiểu serverless, không cần cluster. App Engine cũng chạy được container nhưng Google khuyên Cloud Run." },
    },
    {
      q: { en: "You want to run a function whenever an object is uploaded to storage. Which service?", vi: "Bạn muốn chạy một hàm mỗi khi một object được upload lên storage. Dịch vụ nào?" },
      options: [
        { en: "App Engine", vi: "App Engine" },
        { en: "Cloud Run functions", vi: "Cloud Run functions" },
        { en: "GKE", vi: "GKE" },
        { en: "Compute Engine", vi: "Compute Engine" },
      ],
      answer: 1,
      explain: { en: "Cloud Run functions builds serverless, event-driven code triggered by events such as object uploads.", vi: "Cloud Run functions tạo code serverless, hướng sự kiện, được kích hoạt bởi sự kiện như upload object." },
    },
    {
      q: { en: "How do you orchestrate containers (run many microservices on Kubernetes) in Google Cloud?", vi: "Làm sao để điều phối container (chạy nhiều microservices trên Kubernetes) trong Google Cloud?" },
      options: [
        { en: "Cloud Run", vi: "Cloud Run" },
        { en: "Google Kubernetes Engine (GKE)", vi: "Google Kubernetes Engine (GKE)" },
        { en: "App Engine standard", vi: "App Engine standard" },
        { en: "Managed Instance Groups", vi: "Managed Instance Groups" },
      ],
      answer: 1,
      explain: { en: "GKE is managed Kubernetes for container orchestration of microservices.", vi: "GKE là Kubernetes có quản lý để điều phối container cho microservices." },
    },
    {
      q: { en: "Which service is IaaS (you manage OS, runtime, availability and scaling)?", vi: "Dịch vụ nào là IaaS (bạn quản lý OS, runtime, availability và scaling)?" },
      options: [
        { en: "Compute Engine", vi: "Compute Engine" },
        { en: "Cloud Run", vi: "Cloud Run" },
        { en: "App Engine", vi: "App Engine" },
        { en: "Cloud Run functions", vi: "Cloud Run functions" },
      ],
      answer: 0,
      explain: { en: "Compute Engine is IaaS — you create VMs and manage the rest. The others are PaaS.", vi: "Compute Engine là IaaS — bạn tạo VM và quản lý phần còn lại. Các dịch vụ khác là PaaS." },
    },
  ],
  flashcards: [
    { front: { en: "Compute Engine", vi: "Compute Engine" }, back: { en: "IaaS: create VMs; Managed Instance Groups for groups of similar VMs.", vi: "IaaS: tạo VM; Managed Instance Groups cho nhóm VM tương tự." } },
    { front: { en: "App Engine", vi: "App Engine" }, back: { en: "PaaS: give code → build/deploy/scale; can also run containers. Earliest GCP service.", vi: "PaaS: đưa code → build/deploy/scale; chạy được cả container. Dịch vụ GCP sớm nhất." } },
    { front: { en: "Cloud Run", vi: "Cloud Run" }, back: { en: "Modern serverless containers, no cluster. Recommended over App Engine when both fit.", vi: "Container serverless hiện đại, không cần cluster. Được khuyên dùng thay App Engine khi cả hai đều hợp." } },
    { front: { en: "Cloud Run functions", vi: "Cloud Run functions" }, back: { en: "Serverless event-driven functions; scales to millions of events.", vi: "Hàm serverless hướng sự kiện; scale tới hàng triệu sự kiện." } },
    { front: { en: "GKE", vi: "GKE" }, back: { en: "Managed Kubernetes for container orchestration; most complex compute option.", vi: "Kubernetes có quản lý để điều phối container; lựa chọn compute phức tạp nhất." } },
    { front: { en: "Distribute load among VMs", vi: "Phân phối tải giữa các VM" }, back: { en: "Cloud Load Balancing", vi: "Cloud Load Balancing" } },
  ],
};
