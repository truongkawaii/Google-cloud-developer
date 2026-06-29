import type { Section } from "../../types";

const SLIDE =
  "https://github.com/in28minutes/course-material/raw/main/14-google-certified-professional-cloud-developer/Course-Presentation-GoogleCloudProfessionalCloudDeveloper-v2.pdf";

export const s13: Section = {
  id: "13-getting-started-with-app-engine",
  number: "13",
  group: "serverless",
  videoCount: 7,
  estMinutes: 49,
  slideNotes: [
    { topic: { en: "Deploy without containerizing", vi: "Deploy mà không cần đóng gói container" }, detail: { en: "The opening scenario stresses App Engine lets you deploy an app quickly even WITHOUT containerizing it (Standard uses pre-configured runtimes) — a contrast with Cloud Run which always expects a container image.", vi: "Tình huống mở đầu nhấn mạnh App Engine cho phép deploy app nhanh dù KHÔNG đóng gói container (Standard dùng runtime dựng sẵn) — khác Cloud Run vốn luôn cần một container image." } },
    { topic: { en: "Compute Engine vs App Engine trade-off", vi: "Đánh đổi Compute Engine vs App Engine" }, detail: { en: "The slide frames it as a trade-off: Compute Engine (IaaS) gives MORE flexibility (choose image, install software, pick hardware, fine-grained certs/firewalls) but MORE responsibility; App Engine (PaaS, serverless) gives LESS responsibility but LOWER flexibility.", vi: "Slide đóng khung như một đánh đổi: Compute Engine (IaaS) cho NHIỀU linh hoạt hơn (chọn image, cài phần mềm, chọn hardware, cert/firewall chi tiết) nhưng NHIỀU trách nhiệm hơn; App Engine (PaaS, serverless) ít trách nhiệm hơn nhưng kém linh hoạt hơn." } },
    { topic: { en: "Standard = full isolation from OS/disk", vi: "Standard = cô lập hoàn toàn khỏi OS/đĩa" }, detail: { en: "Standard sandboxes give COMPLETE isolation from the OS, disk, etc. The slide gives two ideal use cases: run apps at very low cost (scale to 0 when no traffic), OR handle sudden and extreme traffic spikes needing immediate scaling.", vi: "Sandbox Standard cô lập HOÀN TOÀN khỏi OS, đĩa, v.v. Slide nêu hai trường hợp lý tưởng: chạy app chi phí rất thấp (scale về 0 khi không có traffic), HOẶC xử lý lưu lượng tăng vọt đột ngột cần scale ngay." } },
    { topic: { en: "Flexible runs on GCE VMs with full access", vi: "Flexible chạy trên VM GCE với toàn quyền truy cập" }, detail: { en: "Flexible explicitly makes use of GCE (Compute Engine) VMs, supports ANY runtime with built-in support for the common languages, and crucially gives access to SSH, background processes and local disks — which Standard cannot.", vi: "Flexible dùng rõ ràng VM GCE (Compute Engine), hỗ trợ MỌI runtime với hỗ trợ sẵn cho các ngôn ngữ phổ biến, và quan trọng là cho truy cập SSH, tiến trình nền và đĩa cục bộ — điều Standard không có." } },
    { topic: { en: "Standard vs Flexible cheat sheet", vi: "Bảng so sánh nhanh Standard vs Flexible" }, detail: { en: "Comparison table essentials: GCE VMs (No vs Yes), scale to zero (Yes vs No, min 1), startup (Seconds vs Minutes), rapid scaling (Yes vs No), SSH for debugging (No vs Yes). Pricing: Standard by instance hours, Flexible by vCPU + memory + persistent disks.", vi: "Tinh tuý bảng so sánh: VM GCE (Không vs Có), scale về 0 (Có vs Không, tối thiểu 1), khởi động (Vài giây vs Vài phút), scale nhanh (Có vs Không), SSH để debug (Không vs Có). Giá: Standard theo giờ instance, Flexible theo vCPU + memory + persistent disk." } },
    { topic: { en: "Services were formerly called Modules", vi: "Services trước đây gọi là Modules" }, detail: { en: "In the hierarchy slide, each Service is a microservice/app component with its own settings, and was EARLIER called a 'Module' — a renaming worth remembering for older docs/exams.", vi: "Trong slide cây phân cấp, mỗi Service là một microservice/thành phần ứng dụng có cấu hình riêng, và TRƯỚC ĐÂY gọi là 'Module' — một thay đổi tên đáng nhớ cho tài liệu/đề thi cũ." } },
    { topic: { en: "Regional service, region cannot change", vi: "Dịch vụ theo region, không đổi được region" }, detail: { en: "App Engine is regional: services deploy in one region across multiple zones, and you CANNOT change an application's region once set. It's a good fit for simple microservices made of multiple services.", vi: "App Engine theo region: service deploy trong một region trải nhiều zone, và bạn KHÔNG đổi được region của application sau khi đã đặt. Hợp với microservices đơn giản gồm nhiều service." } },
    { topic: { en: "Scenario answers to memorize", vi: "Đáp án tình huống cần nhớ" }, detail: { en: "From the scenario slide: minimize operations → App Engine (over Compute Engine); max apps per project → One; want rapid scaling → Standard; scale to zero → Standard; multiple versions of a microservice → one Service per microservice, each Service holding multiple Versions.", vi: "Từ slide tình huống: tối thiểu vận hành → App Engine (hơn Compute Engine); số app tối đa mỗi project → Một; muốn scale nhanh → Standard; scale về 0 → Standard; nhiều version của một microservice → mỗi microservice một Service, mỗi Service chứa nhiều Version." } },
  ],
  scenarios: [
    { situation: { en: "Which minimizes operations — App Engine or Compute Engine?", vi: "Cái nào tối thiểu hoá vận hành — App Engine hay Compute Engine?" }, answer: { en: "App Engine", vi: "App Engine" }, why: { en: "With App Engine you only provide code or a container and it deploys and scales automatically, so operations are minimal.", vi: "Với App Engine bạn chỉ cần đưa code hoặc container và nó tự deploy và scale, nên vận hành là tối thiểu." } },
    { situation: { en: "What is the maximum number of App Engine applications you can create in a project?", vi: "Số lượng tối đa application App Engine bạn tạo được trong một project là bao nhiêu?" }, answer: { en: "One", vi: "Một" }, why: { en: "A Google Cloud project can hold at most one App Engine application (tied to a fixed region).", vi: "Một project Google Cloud chỉ chứa tối đa một application App Engine (gắn với một region cố định)." } },
    { situation: { en: "You want rapid scaling for spiky traffic — App Engine Standard or Flexible?", vi: "Bạn cần scale nhanh cho lưu lượng đột biến — App Engine Standard hay Flexible?" }, answer: { en: "Standard", vi: "Standard" }, why: { en: "Flexible uses Compute Engine VMs in the background so scaling is slower; Standard launches a new instance in seconds.", vi: "Flexible dùng VM Compute Engine ở phía sau nên scale chậm hơn; Standard khởi động instance mới trong vài giây." } },
    { situation: { en: "Which supports scaling to zero — App Engine Standard or Flexible?", vi: "Cái nào hỗ trợ scale về 0 — App Engine Standard hay Flexible?" }, answer: { en: "Standard", vi: "Standard" }, why: { en: "Flexible needs at least one instance running at all times; only Standard can scale down to zero.", vi: "Flexible cần ít nhất một instance luôn chạy; chỉ Standard mới scale được về 0." } },
    { situation: { en: "You want to deploy multiple versions of a microservice on App Engine — what's the structure?", vi: "Bạn muốn deploy nhiều version của một microservice trên App Engine — cấu trúc thế nào?" }, answer: { en: "Application → one Service per microservice → multiple Versions", vi: "Application → mỗi microservice một Service → nhiều Version" }, why: { en: "At the top is one application; create one service per microservice, and under each service you can run multiple versions.", vi: "Trên cùng là một application; tạo một service cho mỗi microservice, và dưới mỗi service bạn có thể chạy nhiều version." } },
  ],
  slideLink: SLIDE,
  title: {
    en: "Getting Started with App Engine",
    vi: "Bắt đầu với App Engine",
  },
  summary: {
    en: "App Engine is a fully managed, serverless PaaS for deploying highly scalable apps without managing infrastructure — you focus only on code and configuration. It offers two environments. Standard runs your app in language-specific sandboxes with pre-configured runtimes (Go, Java, .NET, Node.js, PHP, Python, Ruby); instances start in seconds, you can scale to zero, and it suits low cost and spiky/sudden traffic — but you can't customize the OS and there's no SSH. Flexible runs your app inside containers on Compute Engine VMs in the background, supports any language (bring a container image), gives SSH/background-process/local-disk access, but CANNOT scale to zero (minimum one instance) and scales more slowly — best for containerized apps with consistent traffic. App Engine gives auto scaling, load balancing, app versioning, traffic splitting and health monitoring. Its component hierarchy is Application (one per project, tied to a region that can't be changed) → Services (one per microservice; formerly 'modules') → Versions (multiple can coexist, split traffic, roll back) → Instances. App Engine is a regional service.",
    vi: "App Engine là PaaS serverless được quản lý hoàn toàn để deploy ứng dụng mở rộng cao mà không phải quản lý hạ tầng — bạn chỉ lo code và cấu hình. Có hai môi trường. Standard chạy ứng dụng trong sandbox theo ngôn ngữ với runtime dựng sẵn (Go, Java, .NET, Node.js, PHP, Python, Ruby); instance khởi động trong vài giây, scale được về 0, hợp chi phí thấp và lưu lượng đột biến/tăng vọt — nhưng không tuỳ biến được OS và không có SSH. Flexible chạy ứng dụng trong container trên VM Compute Engine ở phía sau, hỗ trợ mọi ngôn ngữ (mang container image), cho truy cập SSH/tiến trình nền/đĩa cục bộ, nhưng KHÔNG scale về 0 (tối thiểu một instance) và scale chậm hơn — hợp ứng dụng container có lưu lượng ổn định. App Engine cung cấp auto scaling, cân bằng tải, versioning ứng dụng, chia tách lưu lượng và giám sát sức khoẻ. Cây thành phần là Application (một cái mỗi project, gắn với một region không đổi được) → Services (một cái mỗi microservice; trước gọi là 'modules') → Versions (nhiều bản cùng tồn tại, chia tải, roll back) → Instances. App Engine là dịch vụ theo region.",
  },
  simpleExplain: {
    en: `App Engine is like renting a fully serviced apartment for your app. You just move in your furniture (your code) and the building staff handle cleaning, repairs and the elevator (running, scaling, balancing traffic). You do not touch the plumbing.

It comes in two styles. Standard is a furnished studio: you can only bring certain types of furniture (specific languages like Python or Java), but you move in within seconds, and if you go on holiday the rent drops to zero (it scales down to nothing when nobody visits). Great for sudden crowds and for saving money. Flexible is a bigger apartment where you bring any furniture you like (any language, in your own box) and you even get a key to the basement (SSH, background tasks, disk). But there is always at least one room kept lit, so you always pay something, and moving in takes a few minutes.

One more thing to remember about how it is organized, like a family tree: at the top is one Application per project (it lives in one city and can never move). Under it are Services (one per mini-app). Under each Service are Versions (v1, v2 can run side by side, so you can send half the visitors to the new version and roll back instantly if it breaks). At the bottom are the actual running Instances.`,
    vi: `App Engine giống như thuê một căn hộ có đầy đủ dịch vụ cho app của bạn. Bạn chỉ việc dọn đồ đạc vào (code của bạn), còn ban quản lý tòa nhà lo dọn dẹp, sửa chữa và thang máy (chạy, scale, chia đều lưu lượng). Bạn không phải đụng tới đường ống nước.

Nó có hai kiểu. Standard là phòng studio có sẵn nội thất: bạn chỉ được mang vài loại đồ nhất định (một số ngôn ngữ như Python hay Java), nhưng dọn vào trong vài giây, và nếu đi vắng thì tiền thuê về 0 (không ai ghé thì nó co về không tốn gì). Rất hợp khi khách đông đột ngột và để tiết kiệm tiền. Flexible là căn hộ lớn hơn, bạn mang bất kỳ đồ đạc nào tùy thích (mọi ngôn ngữ, trong hộp của riêng bạn) và còn được cả chìa khóa tầng hầm (SSH, tác vụ chạy nền, ổ đĩa). Nhưng luôn có ít nhất một phòng để đèn sáng, nên bạn luôn phải trả chút tiền, và dọn vào mất vài phút.

Còn một điều cần nhớ về cách sắp xếp, giống như cây gia phả: trên cùng là một Application mỗi project (nó ở một thành phố và không bao giờ dời đi được). Dưới nó là các Service (mỗi mini-app một cái). Dưới mỗi Service là các Version (v1, v2 chạy song song được, nên bạn có thể đẩy nửa số khách sang bản mới và quay về bản cũ ngay nếu hỏng). Dưới cùng là các Instance đang chạy thật.`,
  },
  deepDive: {
    what: {
      en: "App Engine is a fully managed, serverless PaaS for deploying highly scalable apps without touching infrastructure — you bring only code and configuration. It has two environments: Standard runs your app in language-specific sandboxes with pre-configured runtimes, and Flexible runs your app in containers on Compute Engine VMs. Its hierarchy is Application then Service then Version then Instance.",
      vi: "App Engine là PaaS serverless, quản lý hoàn toàn để deploy ứng dụng mở rộng cao mà không đụng tới hạ tầng — bạn chỉ mang code và cấu hình. Có hai môi trường: Standard chạy app trong sandbox theo ngôn ngữ với runtime dựng sẵn, và Flexible chạy app trong container trên VM Compute Engine. Cây phân cấp là Application rồi Service rồi Version rồi Instance.",
    },
    why: {
      en: "App Engine minimizes operations: it handles deploy, auto scaling, load balancing, versioning, traffic splitting and health monitoring for you, so a team with no ops staff can ship a scalable app. The two environments let you trade speed and cost (Standard) against flexibility and full runtime control (Flexible). Versions enable safe, zero-downtime releases with instant rollback.",
      vi: "App Engine tối thiểu hóa vận hành: nó lo deploy, auto scaling, cân bằng tải, versioning, chia tải và giám sát sức khỏe giúp bạn, nên đội không có nhân sự ops vẫn ra được app mở rộng. Hai môi trường cho bạn đánh đổi tốc độ và chi phí (Standard) với linh hoạt và kiểm soát runtime đầy đủ (Flexible). Version cho phép phát hành an toàn, không gián đoạn với rollback tức thì.",
    },
    when: {
      en: "Use Standard when your language is supported, you want scale-to-zero, rapid scaling for spiky traffic and low cost — but no SSH or OS customization. Use Flexible when you need any language via a container, SSH, background processes or local disk, and have consistent traffic. Avoid Flexible if you need scale-to-zero (it keeps minimum one instance) or very fast scaling (it boots in minutes, not seconds).",
      vi: "Dùng Standard khi ngôn ngữ được hỗ trợ, bạn muốn scale về 0, scale nhanh cho lưu lượng đột biến và chi phí thấp — nhưng không có SSH hay tùy biến OS. Dùng Flexible khi cần ngôn ngữ bất kỳ qua container, SSH, tiến trình nền hoặc đĩa cục bộ, và có lưu lượng ổn định. Tránh Flexible nếu cần scale về 0 (nó giữ tối thiểu một instance) hoặc scale rất nhanh (khởi động vài phút, không phải vài giây).",
    },
    how: {
      en: "Set your project with gcloud config set project, then deploy with gcloud app deploy from a directory holding app.yaml and your code. Deploy a new version with gcloud app deploy --version=v2 while the old one keeps serving, then split traffic with gcloud app services set-traffic to do gradual rollouts or roll back. Remember: one Application per project, region fixed forever, one Service per microservice.",
      vi: "Đặt project bằng gcloud config set project, rồi deploy bằng gcloud app deploy từ thư mục có app.yaml và code. Deploy version mới bằng gcloud app deploy --version=v2 trong khi bản cũ vẫn phục vụ, rồi chia tải bằng gcloud app services set-traffic để rollout dần hoặc rollback. Nhớ: một Application mỗi project, region cố định mãi mãi, một Service mỗi microservice.",
    },
    examples: [
      { en: "A Python app with sudden traffic spikes that should cost nothing when idle fits App Engine Standard (seconds to start, scales to zero).", vi: "App Python có lưu lượng tăng vọt đột ngột và nên không tốn phí khi nhàn rỗi hợp với App Engine Standard (khởi động vài giây, scale về 0)." },
      { en: "An app needing SSH access and a custom runtime in a container fits App Engine Flexible (min 1 instance, slower scaling).", vi: "App cần truy cập SSH và runtime tùy biến trong container hợp với App Engine Flexible (tối thiểu 1 instance, scale chậm hơn)." },
      { en: "You can create at most one App Engine application per project, tied to a region you cannot change.", vi: "Bạn chỉ tạo được tối đa một application App Engine mỗi project, gắn với một region không đổi được." },
      { en: "Deploying v2 alongside v1 and sending 50% of traffic to each is done with versions plus traffic splitting under a service.", vi: "Deploy v2 song song với v1 và đẩy 50% lưu lượng cho mỗi bản được làm bằng versions cộng chia tải dưới một service." },
      { en: "A microservice with several releases maps to one Service holding multiple Versions, each Version having multiple Instances.", vi: "Một microservice có nhiều bản phát hành ánh xạ thành một Service chứa nhiều Version, mỗi Version có nhiều Instance." },
    ],
  },
  objectives: [
    { en: "Describe App Engine as a serverless, fully managed PaaS (focus on code + config).", vi: "Mô tả App Engine là PaaS serverless, quản lý hoàn toàn (chỉ lo code + cấu hình)." },
    { en: "Compare Standard vs Flexible environments (runtimes, scaling, SSH, scale-to-zero, billing).", vi: "So sánh môi trường Standard vs Flexible (runtime, scaling, SSH, scale về 0, tính phí)." },
    { en: "Explain the component hierarchy: Application → Service → Version → Instance.", vi: "Giải thích cây thành phần: Application → Service → Version → Instance." },
    { en: "Know App Engine is regional and the application region cannot be changed; one application per project.", vi: "Biết App Engine theo region và region của application không đổi được; một application mỗi project." },
    { en: "Use versions for zero-downtime releases, traffic splitting and rollback.", vi: "Dùng versions để phát hành không gián đoạn, chia tách lưu lượng và rollback." },
  ],
  keyConcepts: [
    { term: "App Engine", en: "Serverless, fully managed PaaS. Provide code (Standard) or a container image (Flexible); App Engine handles deploy, scaling, load balancing, versioning, traffic splitting, health monitoring.", vi: "PaaS serverless, quản lý hoàn toàn. Đưa code (Standard) hoặc container image (Flexible); App Engine lo deploy, scaling, cân bằng tải, versioning, chia tải, giám sát sức khoẻ." },
    { term: "Standard environment", en: "Apps run in language-specific sandboxes with pre-configured runtimes (Go/Java/.NET/Node.js/PHP/Python/Ruby). Starts in seconds, scales to zero, low cost, great for spiky traffic. No OS customization, no SSH.", vi: "Ứng dụng chạy trong sandbox theo ngôn ngữ với runtime dựng sẵn (Go/Java/.NET/Node.js/PHP/Python/Ruby). Khởi động trong vài giây, scale về 0, chi phí thấp, hợp lưu lượng đột biến. Không tuỳ biến OS, không SSH." },
    { term: "Flexible environment", en: "App instances run in containers on Compute Engine VMs. Any language (bring a container image). SSH + background processes + local disk access. CANNOT scale to zero (min 1 instance), slower scaling. Best for consistent traffic.", vi: "Instance ứng dụng chạy trong container trên VM Compute Engine. Mọi ngôn ngữ (mang container image). Truy cập SSH + tiến trình nền + đĩa cục bộ. KHÔNG scale về 0 (tối thiểu 1 instance), scale chậm hơn. Hợp lưu lượng ổn định." },
    { term: "Application", en: "Top of the hierarchy. Exactly ONE per Google Cloud project, tied to a single region that CANNOT be changed once set.", vi: "Đỉnh cây. Đúng MỘT cái mỗi project Google Cloud, gắn với một region và KHÔNG đổi được sau khi đã đặt." },
    { term: "Service", en: "Represents a microservice/app component under the application. Formerly called a 'module'. You create one service per microservice.", vi: "Đại diện cho một microservice/thành phần ứng dụng dưới application. Trước gọi là 'module'. Tạo một service mỗi microservice." },
    { term: "Version", en: "Under a service. Multiple versions can coexist (e.g. v1 + v2), enabling traffic splitting (e.g. 75/25) and rollback to a previous version.", vi: "Nằm dưới service. Nhiều version cùng tồn tại (vd v1 + v2), cho phép chia tải (vd 75/25) và rollback về version trước." },
    { term: "Instance", en: "Under a version. The running compute units; a version can have many instances.", vi: "Nằm dưới version. Các đơn vị compute đang chạy; một version có thể có nhiều instance." },
    { term: "Regional service", en: "App Engine is regional: services live in one region (instances across multiple zones). Region is fixed for the application's life.", vi: "App Engine theo region: các service nằm trong một region (instance trải qua nhiều zone). Region cố định suốt vòng đời application." },
  ],
  handsOn: [
    { en: "Set the project and deploy a Standard Python app from its app.yaml + main.py.", vi: "Đặt project và deploy ứng dụng Python Standard từ app.yaml + main.py.", cmd: "gcloud config set project MY_APPENGINE_PROJECT_ID\ncd default-service\ngcloud app deploy" },
    { en: "Deploy a second version with an explicit label (v1 stays serving during release — zero downtime).", vi: "Deploy version thứ hai với nhãn rõ ràng (v1 vẫn phục vụ khi phát hành — không gián đoạn).", cmd: "gcloud app deploy --version=v2" },
    { en: "Split traffic 50/50 between two versions of a service.", vi: "Chia tải 50/50 giữa hai version của một service.", cmd: "gcloud app services set-traffic default --splits=v1=.5,v2=.5" },
    { en: "Browse the deployed app URL and inspect services/versions/instances in the console.", vi: "Truy cập URL ứng dụng đã deploy và xem services/versions/instances trên console.", cmd: "gcloud app browse" },
  ],
  examTips: [
    { en: "Need scale-to-zero or rapid scaling for spiky traffic, supported language, no SSH needed → App Engine STANDARD (starts in seconds).", vi: "Cần scale về 0 hoặc scale nhanh cho lưu lượng đột biến, ngôn ngữ được hỗ trợ, không cần SSH → App Engine STANDARD (khởi động trong vài giây)." },
    { en: "Need any language via a container, SSH/background processes/local disk, consistent traffic → App Engine FLEXIBLE. Trap: Flexible CANNOT scale to zero (min 1 instance) and scales slower (uses Compute Engine VMs).", vi: "Cần ngôn ngữ bất kỳ qua container, SSH/tiến trình nền/đĩa cục bộ, lưu lượng ổn định → App Engine FLEXIBLE. Bẫy: Flexible KHÔNG scale về 0 (tối thiểu 1 instance) và scale chậm hơn (dùng VM Compute Engine)." },
    { en: "Hierarchy: Application (ONE per project, region fixed) → Service (per microservice, formerly 'module') → Version (coexist, split traffic, rollback) → Instance.", vi: "Cây: Application (MỘT cái mỗi project, region cố định) → Service (mỗi microservice, trước là 'module') → Version (cùng tồn tại, chia tải, rollback) → Instance." },
    { en: "Standard billing = instance hours; Flexible billing = vCPU + memory + persistent disk of its Compute Engine VMs. App Engine is regional and the region can't be changed.", vi: "Tính phí Standard = giờ instance; Flexible = vCPU + bộ nhớ + persistent disk của VM Compute Engine. App Engine theo region và không đổi được region." },
  ],
  mindmap: {
    en: `# App Engine
## What
- Serverless, fully managed PaaS
- Focus on code + config
- Auto scaling, LB, versioning, traffic split, health monitoring
- Regional service (region fixed)
## Standard
- Language-specific sandboxes (Go/Java/.NET/Node/PHP/Python/Ruby)
- Starts in seconds
- Scale to ZERO
- Low cost, spiky traffic
- No OS customization, no SSH
- Billing: instance hours
## Flexible
- Containers on Compute Engine VMs
- Any language (container image)
- SSH + background processes + local disk
- CANNOT scale to zero (min 1 instance)
- Slower scaling, consistent traffic
- Billing: vCPU + memory + disk
## Hierarchy
- Application (ONE per project, region fixed)
- Service (per microservice, ex-'module')
- Version (coexist, split traffic, rollback)
- Instance`,
    vi: `# App Engine
## Là gì
- PaaS serverless, quản lý hoàn toàn
- Chỉ lo code + config
- Auto scaling, LB, versioning, chia tải, giám sát sức khoẻ
- Dịch vụ theo region (region cố định)
## Standard
- Sandbox theo ngôn ngữ (Go/Java/.NET/Node/PHP/Python/Ruby)
- Khởi động trong vài giây
- Scale về 0
- Chi phí thấp, lưu lượng đột biến
- Không tuỳ biến OS, không SSH
- Tính phí: giờ instance
## Flexible
- Container trên VM Compute Engine
- Mọi ngôn ngữ (container image)
- SSH + tiến trình nền + đĩa cục bộ
- KHÔNG scale về 0 (tối thiểu 1 instance)
- Scale chậm hơn, lưu lượng ổn định
- Tính phí: vCPU + bộ nhớ + đĩa
## Cây thành phần
- Application (MỘT cái mỗi project, region cố định)
- Service (mỗi microservice, trước là 'module')
- Version (cùng tồn tại, chia tải, rollback)
- Instance`,
  },
  comparison: {
    title: { en: "App Engine Standard vs Flexible", vi: "App Engine Standard vs Flexible" },
    columns: [
      { en: "Aspect", vi: "Khía cạnh" },
      { en: "Standard", vi: "Standard" },
      { en: "Flexible", vi: "Flexible" },
    ],
    rows: [
      { cells: [{ en: "Runtime", vi: "Runtime" }, { en: "Pre-configured language sandboxes", vi: "Sandbox ngôn ngữ dựng sẵn" }, { en: "Any language via container image", vi: "Mọi ngôn ngữ qua container image" }] },
      { cells: [{ en: "Backed by", vi: "Chạy trên" }, { en: "Sandbox (NOT Compute Engine VMs)", vi: "Sandbox (KHÔNG dùng VM Compute Engine)" }, { en: "Containers on Compute Engine VMs", vi: "Container trên VM Compute Engine" }] },
      { cells: [{ en: "Scale to zero", vi: "Scale về 0" }, { en: "Yes", vi: "Có" }, { en: "No (min 1 instance)", vi: "Không (tối thiểu 1 instance)" }] },
      { cells: [{ en: "Startup / scaling", vi: "Khởi động / scaling" }, { en: "Seconds — great for spiky traffic", vi: "Vài giây — hợp lưu lượng đột biến" }, { en: "Slower (minutes) — consistent traffic", vi: "Chậm hơn (vài phút) — lưu lượng ổn định" }] },
      { cells: [{ en: "SSH / background processes / local disk", vi: "SSH / tiến trình nền / đĩa cục bộ" }, { en: "No", vi: "Không" }, { en: "Yes", vi: "Có" }] },
      { cells: [{ en: "Billing", vi: "Tính phí" }, { en: "Instance hours", vi: "Giờ instance" }, { en: "vCPU + memory + persistent disk", vi: "vCPU + bộ nhớ + persistent disk" }] },
    ],
  },
  quiz: [
    {
      q: { en: "Your app has sudden, extreme traffic spikes, uses Python, and you want to pay nothing when idle. Which App Engine environment?", vi: "Ứng dụng có lưu lượng tăng vọt đột ngột, dùng Python, và bạn muốn không trả phí khi nhàn rỗi. Môi trường App Engine nào?" },
      options: [
        { en: "Flexible", vi: "Flexible" },
        { en: "Standard", vi: "Standard" },
        { en: "Neither — use Compute Engine", vi: "Không cái nào — dùng Compute Engine" },
        { en: "Both behave identically", vi: "Cả hai như nhau" },
      ],
      answer: 1,
      explain: { en: "Standard starts instances in seconds (great for spikes) and can scale to zero (no cost when idle). Flexible can't scale to zero and scales slower.", vi: "Standard khởi động instance trong vài giây (hợp đột biến) và scale về 0 (không tốn khi nhàn rỗi). Flexible không scale về 0 và scale chậm hơn." },
    },
    {
      q: { en: "Which is TRUE about App Engine Flexible?", vi: "Điều nào ĐÚNG về App Engine Flexible?" },
      options: [
        { en: "It can scale to zero instances", vi: "Có thể scale về 0 instance" },
        { en: "It runs containers on Compute Engine VMs and supports SSH; minimum 1 instance", vi: "Chạy container trên VM Compute Engine và hỗ trợ SSH; tối thiểu 1 instance" },
        { en: "It only supports pre-configured language sandboxes", vi: "Chỉ hỗ trợ sandbox ngôn ngữ dựng sẵn" },
        { en: "Instances start in a few seconds", vi: "Instance khởi động trong vài giây" },
      ],
      answer: 1,
      explain: { en: "Flexible uses Compute Engine VMs (so SSH/background processes/local disk are available), cannot scale to zero, and scales more slowly.", vi: "Flexible dùng VM Compute Engine (nên có SSH/tiến trình nền/đĩa cục bộ), không scale về 0, và scale chậm hơn." },
    },
    {
      q: { en: "What is the maximum number of App Engine applications you can create in one Google Cloud project?", vi: "Số lượng tối đa application App Engine bạn có thể tạo trong một project Google Cloud?" },
      options: [
        { en: "Unlimited", vi: "Không giới hạn" },
        { en: "One", vi: "Một" },
        { en: "One per region", vi: "Một mỗi region" },
        { en: "Five", vi: "Năm" },
      ],
      answer: 1,
      explain: { en: "Exactly one App Engine application per project, tied to a region that cannot be changed.", vi: "Đúng một application App Engine mỗi project, gắn với một region không đổi được." },
    },
    {
      q: { en: "You deploy v2 of a service while v1 is live, then send 50% of traffic to each. Which App Engine concept enables this?", vi: "Bạn deploy v2 của một service trong khi v1 đang chạy, rồi đẩy 50% lưu lượng cho mỗi bản. Khái niệm App Engine nào hỗ trợ điều này?" },
      options: [
        { en: "Multiple applications", vi: "Nhiều application" },
        { en: "Versions + traffic splitting under a service", vi: "Versions + chia tách lưu lượng dưới một service" },
        { en: "Multiple regions", vi: "Nhiều region" },
        { en: "Managed Instance Groups", vi: "Managed Instance Groups" },
      ],
      answer: 1,
      explain: { en: "A service can host multiple coexisting versions; App Engine splits traffic between them and lets you roll back — all with zero downtime.", vi: "Một service chứa nhiều version cùng tồn tại; App Engine chia tải giữa chúng và cho rollback — tất cả không gián đoạn." },
    },
  ],
  flashcards: [
    { front: { en: "App Engine in one line", vi: "App Engine trong một câu" }, back: { en: "Serverless, fully managed PaaS — provide code/container, it deploys/scales/load-balances. Regional.", vi: "PaaS serverless, quản lý hoàn toàn — đưa code/container, nó deploy/scale/cân bằng tải. Theo region." } },
    { front: { en: "Standard environment", vi: "Môi trường Standard" }, back: { en: "Language sandboxes, starts in seconds, scales to zero, spiky traffic, no SSH, billed by instance hours.", vi: "Sandbox ngôn ngữ, khởi động vài giây, scale về 0, lưu lượng đột biến, không SSH, tính theo giờ instance." } },
    { front: { en: "Flexible environment", vi: "Môi trường Flexible" }, back: { en: "Containers on Compute Engine VMs, any language, SSH/background/disk, min 1 instance (no scale-to-zero), slower scaling.", vi: "Container trên VM Compute Engine, mọi ngôn ngữ, SSH/tiến trình nền/đĩa, tối thiểu 1 instance (không scale về 0), scale chậm hơn." } },
    { front: { en: "Component hierarchy", vi: "Cây thành phần" }, back: { en: "Application → Service → Version → Instance.", vi: "Application → Service → Version → Instance." } },
    { front: { en: "Applications per project & region rule", vi: "Quy tắc application mỗi project & region" }, back: { en: "ONE application per project; tied to a region that cannot be changed.", vi: "MỘT application mỗi project; gắn với một region không đổi được." } },
    { front: { en: "Service = ?", vi: "Service = ?" }, back: { en: "A microservice/app component (formerly called a 'module').", vi: "Một microservice/thành phần ứng dụng (trước gọi là 'module')." } },
    { front: { en: "Why use versions?", vi: "Dùng versions để làm gì?" }, back: { en: "Zero-downtime releases, traffic splitting between versions, and rollback.", vi: "Phát hành không gián đoạn, chia tải giữa các version, và rollback." } },
  ],
};
