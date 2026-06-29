import type { Section } from "../../types";

const SLIDE =
  "https://github.com/in28minutes/course-material/raw/main/14-google-certified-professional-cloud-developer/Course-Presentation-GoogleCloudProfessionalCloudDeveloper-v2.pdf";

export const s11: Section = {
  id: "11-getting-started-with-serverless-containers-and-container-orc",
  number: "11",
  group: "containers",
  videoCount: 15,
  estMinutes: 105,
  slideNotes: [
    { topic: { en: "Uber analogy for serverless", vi: "Phép so sánh Uber cho serverless" }, detail: { en: "The slide explains serverless with Uber: you don't own or maintain a car, you just request a ride. Cars, drivers and maintenance still exist — you just don't worry about them. Likewise servers exist; you only focus on app logic.", vi: "Slide giải thích serverless bằng Uber: bạn không sở hữu hay bảo trì xe, chỉ gọi xe khi cần. Xe, tài xế và bảo trì vẫn tồn tại — bạn chỉ không bận tâm. Tương tự server vẫn có; bạn chỉ lo logic ứng dụng." } },
    { topic: { en: "Zero infrastructure visibility", vi: "Không thấy hạ tầng" }, detail: { en: "A defining trait of serverless on the slide: you have NO visibility into servers, VMs or scaling at all. The cloud abstracts them away entirely, unlike IaaS where you can see and tune the machines.", vi: "Một đặc trưng của serverless trên slide: bạn HOÀN TOÀN không thấy server, VM hay việc scaling. Cloud che giấu chúng hoàn toàn, khác IaaS nơi bạn thấy và chỉnh được máy." } },
    { topic: { en: "Serverless DB billing model", vi: "Mô hình tính phí DB serverless" }, detail: { en: "Beyond compute, serverless databases like DynamoDB/Firestore/Cosmos DB bill per OPERATION, and messaging like Pub/Sub/EventBridge bills per MESSAGE — a different unit than per-instance pricing.", vi: "Ngoài compute, DB serverless như DynamoDB/Firestore/Cosmos DB tính phí theo THAO TÁC, còn messaging như Pub/Sub/EventBridge tính theo MESSAGE — đơn vị khác với tính phí theo instance." } },
    { topic: { en: "Container = shipping container analogy", vi: "Container = phép so sánh thùng hàng" }, detail: { en: "Before standard shipping containers, goods were loose, needed custom handling and were often damaged. The standard box made loading universal, fast and cheap — exactly what software containers do for deployment.", vi: "Trước thùng hàng chuẩn, hàng để rời, cần xử lý riêng và hay hư hỏng. Thùng chuẩn giúp bốc dỡ đồng nhất, nhanh và rẻ — đúng điều container phần mềm làm cho việc deploy." } },
    { topic: { en: "Pain of traditional deployment", vi: "Nỗi đau của deploy truyền thống" }, detail: { en: "Before containers, deployment was documentation-driven and manual (setup hardware → OS → runtime → app → dependencies), taking HOURS per environment, error-prone, with different docs per app and 'works on my machine' bugs.", vi: "Trước container, deploy dựa vào tài liệu và thủ công (dựng hardware → OS → runtime → app → dependency), tốn HÀNG GIỜ mỗi môi trường, dễ lỗi, mỗi app một tài liệu khác và lỗi 'chạy trên máy tôi'." } },
    { topic: { en: "Build → Push → Deploy workflow", vi: "Luồng Build → Push → Deploy" }, detail: { en: "The container lifecycle is three concrete steps: Build (create the image with everything needed), Push (upload to a registry to share), Deploy (Pull the image and run it anywhere). Build is a dev step, Deploy is an ops step.", vi: "Vòng đời container gồm ba bước cụ thể: Build (tạo image với mọi thứ cần), Push (tải lên registry để chia sẻ), Deploy (Pull image và chạy mọi nơi). Build là bước dev, Deploy là bước ops." } },
    { topic: { en: "Containers share the host kernel", vi: "Container chia sẻ kernel host" }, detail: { en: "On the slide's stack diagram, containers run as isolated processes on top of a container engine that sits on ONE host OS — they share that host kernel. VMs instead each bundle a full guest OS on a hypervisor, which is why VMs are heavier and boot slower.", vi: "Trong sơ đồ tầng của slide, container chạy như tiến trình cô lập trên một container engine nằm trên MỘT host OS — chúng chia sẻ kernel host đó. VM thì mỗi cái mang nguyên một guest OS trên hypervisor, nên VM nặng và khởi động chậm hơn." } },
    { topic: { en: "Monolith pain points", vi: "Điểm đau của monolith" }, detail: { en: "A monolith forces you to deploy the ENTIRE app for a tiny change, has very long (months) release cycles due to regression testing, must scale the whole app (expensive), and locks you into one technology stack.", vi: "Monolith buộc bạn deploy TOÀN BỘ app cho một thay đổi nhỏ, chu kỳ phát hành rất dài (hàng tháng) do regression testing, phải scale cả app (tốn kém), và khoá bạn vào một stack công nghệ." } },
    { topic: { en: "Microservice definition (Fowler/Newman)", vi: "Định nghĩa microservice (Fowler/Newman)" }, detail: { en: "The slide cites the formal definition: small, independently deployable and scalable services, each in its own process, organized around business capabilities, communicating via lightweight (REST-first) mechanisms with decentralized data management.", vi: "Slide trích định nghĩa chính thức: các service nhỏ, deploy và scale độc lập, mỗi cái một tiến trình, tổ chức quanh năng lực nghiệp vụ, giao tiếp qua cơ chế nhẹ (REST-first) với quản lý dữ liệu phi tập trung." } },
    { topic: { en: "Why dynamic IPs break service discovery", vi: "Vì sao IP động làm hỏng service discovery" }, detail: { en: "Microservice instances are created dynamically as needed, so their IP addresses keep changing — that's why you must NEVER hardcode URLs. Service discovery (e.g. via a Kubernetes Service name) lets services locate each other without fixed IPs.", vi: "Instance microservice được tạo động khi cần nên IP của chúng liên tục thay đổi — vì vậy TUYỆT ĐỐI không hardcode URL. Service discovery (vd qua tên Kubernetes Service) cho phép các service tìm nhau mà không cần IP cố định." } },
    { topic: { en: "How Kubernetes reconciles state", vi: "Cách Kubernetes điều hoà trạng thái" }, detail: { en: "You declare desired state (Service A: 3 instances, Service B: 4 instances) to a cluster, and Kubernetes continuously monitors and RECONCILES toward that desired state — including restarting/replacing failed containers via health checks (self-healing).", vi: "Bạn khai báo trạng thái mong muốn (Service A: 3 instance, Service B: 4 instance) cho cluster, và Kubernetes liên tục giám sát và ĐIỀU HOÀ về trạng thái đó — gồm khởi động lại/thay thế container hỏng qua health check (tự phục hồi)." } },
  ],
  scenarios: [
    { situation: { en: "You want to deploy an app and never think about which server to use, how to scale it, or how to keep it available — and pay nothing when there are no requests.", vi: "Bạn muốn deploy app mà không bao giờ phải nghĩ đến dùng server nào, scale ra sao, hay giữ nó luôn sẵn sàng — và không tốn phí khi không có request." }, answer: { en: "Serverless", vi: "Serverless" }, why: { en: "Serverless lets you focus only on code; the cloud handles infra, auto scaling and HA, and you pay only for usage (zero requests = zero cost).", vi: "Serverless cho bạn chỉ lo code; cloud lo hạ tầng, auto scaling và HA, và bạn chỉ trả theo mức dùng (không request = không tốn phí)." } },
    { situation: { en: "You need a managed database or messaging system that bills per operation / per message instead of per server.", vi: "Bạn cần một database hoặc hệ messaging có quản lý, tính phí theo thao tác / theo message thay vì theo server." }, answer: { en: "Serverless beyond compute (e.g. Firestore/DynamoDB, Pub/Sub/EventBridge)", vi: "Serverless ngoài compute (vd Firestore/DynamoDB, Pub/Sub/EventBridge)" }, why: { en: "Serverless is not limited to compute: serverless DBs bill per operation and serverless messaging bills per message, with no servers to manage.", vi: "Serverless không chỉ là compute: DB serverless tính theo thao tác và messaging serverless tính theo message, không phải quản server." } },
    { situation: { en: "A service can scale down to zero instances but still bills you PER INSTANCE while running.", vi: "Một dịch vụ có thể scale về 0 instance nhưng vẫn tính phí THEO INSTANCE khi đang chạy." }, answer: { en: "Level 1 serverless (e.g. App Engine, AWS Fargate)", vi: "Serverless level 1 (vd App Engine, AWS Fargate)" }, why: { en: "Level 1 managed services handle scaling/availability and can scale to zero, but the billing unit is the instance — not the invocation.", vi: "Dịch vụ có quản lý level 1 lo scaling/sẵn sàng và có thể scale về 0, nhưng đơn vị tính phí là instance — không phải invocation." } },
    { situation: { en: "You build a container image on your laptop and need it to run identically in test and production.", vi: "Bạn build một container image trên laptop và cần nó chạy y hệt ở test và production." }, answer: { en: "Build → push to registry → pull → run (immutable image)", vi: "Build → push lên registry → pull → run (image bất biến)" }, why: { en: "A container image bundles OS layer, runtime, code and dependencies and is immutable, so the same image runs the same way everywhere via a container engine.", vi: "Container image gói lớp OS, runtime, code và dependency và bất biến, nên cùng một image chạy y hệt mọi nơi qua container engine." } },
    { situation: { en: "Microservice instances are created dynamically and their IP addresses keep changing — how do services find each other?", vi: "Instance microservice được tạo động và IP của chúng liên tục thay đổi — làm sao các service tìm thấy nhau?" }, answer: { en: "Service discovery (e.g. Kubernetes Service name) — never hardcode IPs/URLs", vi: "Service discovery (vd tên Kubernetes Service) — không bao giờ hardcode IP/URL" }, why: { en: "Because dynamic instances have changing IPs, services locate each other by a stable Service name instead of hardcoded addresses.", vi: "Vì instance động có IP thay đổi, các service tìm nhau qua một tên Service ổn định thay vì địa chỉ hardcode." } },
    { situation: { en: "A microservice container crashes in production at 3am and you need the system to recover on its own.", vi: "Một container microservice sập trong production lúc 3 giờ sáng và bạn cần hệ thống tự phục hồi." }, answer: { en: "Resiliency / self-healing via Kubernetes health checks", vi: "Resiliency / tự phục hồi qua health check của Kubernetes" }, why: { en: "Kubernetes continuously reconciles desired state and uses health checks to restart or replace failed containers, isolating the failure.", vi: "Kubernetes liên tục điều hoà về trạng thái mong muốn và dùng health check để khởi động lại/thay thế container hỏng, cô lập sự cố." } },
    { situation: { en: "You must release new microservice versions frequently with zero downtime and the ability to roll back.", vi: "Bạn phải phát hành phiên bản microservice mới thường xuyên với zero downtime và khả năng rollback." }, answer: { en: "Release management via Kubernetes Deployments (rolling updates)", vi: "Quản lý phát hành qua Kubernetes Deployment (rolling update)" }, why: { en: "Orchestration provides flexible release strategies like rolling updates in batches, enabling zero-downtime releases and rollback.", vi: "Điều phối cung cấp chiến lược phát hành linh hoạt như rolling update theo lô, cho phép phát hành zero-downtime và rollback." } },
  ],
  slideLink: SLIDE,
  title: {
    en: "Getting Started with Serverless, Containers and Container Orchestration",
    vi: "Bắt đầu với Serverless, Container và Điều phối Container",
  },
  summary: {
    en: "Before learning the managed compute services you must understand three foundational concepts. Serverless means you focus on code while the cloud handles infrastructure, auto scaling and high availability, and you pay only for usage (no requests = no cost); serverless is NOT limited to compute — there are serverless databases (Firestore), messaging (Pub/Sub) and more. The instructor splits serverless into level 1 (pay per INSTANCE, can scale to zero — App Engine, AWS Fargate) and level 2, true serverless (pay per INVOCATION — Cloud Run functions, AWS Lambda). Containers package an app plus OS layer, runtime, code and dependencies into one immutable image you build once and run the same way everywhere (laptop, data center, cloud) via a container engine; the image lives in a container registry. Containers share the host OS kernel so they are lightweight and fast — unlike VMs which each carry a full OS. Microservices bring auto scaling, load balancing, service discovery, release management and resiliency challenges, solved by containers (standardization) plus container orchestration like Kubernetes.",
    vi: "Trước khi học các dịch vụ compute có quản lý, bạn phải nắm ba khái niệm nền tảng. Serverless nghĩa là bạn chỉ lo code, còn cloud lo hạ tầng, auto scaling và high availability, và bạn chỉ trả tiền theo mức dùng (không request = không tốn phí); serverless KHÔNG chỉ giới hạn ở compute — còn có database serverless (Firestore), messaging (Pub/Sub) và nhiều thứ khác. Giảng viên chia serverless thành level 1 (trả tiền theo INSTANCE, có thể scale về 0 — App Engine, AWS Fargate) và level 2, serverless thực thụ (trả tiền theo INVOCATION — Cloud Run functions, AWS Lambda). Container đóng gói ứng dụng cùng lớp OS, runtime, code và dependency thành một image bất biến, build một lần và chạy y hệt mọi nơi (laptop, data center, cloud) qua container engine; image lưu ở container registry. Container chia sẻ kernel OS của host nên nhẹ và khởi động nhanh — khác VM vốn mỗi cái mang theo nguyên một OS. Microservices đem lại các thách thức auto scaling, cân bằng tải, service discovery, quản lý phát hành và resiliency, được giải bằng container (chuẩn hoá) cộng điều phối container như Kubernetes.",
  },
  simpleExplain: {
    en: `Three big ideas here, all from everyday life.

Serverless is like calling a ride app instead of owning a car. Cars and drivers still exist somewhere, but you do not buy, park or repair them - you just ask for a ride and pay only for the trip. If you take no trips, you pay nothing. Likewise, with serverless you only write your app and pay only when people use it; the cloud quietly handles the machines.

A container is like a lunchbox. You pack your food, a fork, a napkin and everything you need into one sealed box. Wherever you take that box - school, the park, a friend's house - the meal is exactly the same. A software container packs your app plus everything it needs, so it runs the same on your laptop and in the cloud.

Container orchestration is the school cafeteria manager who has hundreds of lunchboxes to handle. If one box spills, they swap in a fresh one; if a long line forms, they open more counters. That manager is Kubernetes - it keeps many containers healthy, balanced and running by itself.`,
    vi: `Có ba ý lớn ở đây, đều lấy từ đời thường.

Serverless giống như gọi xe qua app thay vì tự mua ô tô. Xe và tài xế vẫn tồn tại ở đâu đó, nhưng bạn không phải mua, đậu hay sửa - chỉ gọi xe và trả tiền theo cuốc đi. Không đi cuốc nào thì không tốn đồng nào. Tương tự, với serverless bạn chỉ viết app và chỉ trả tiền khi có người dùng; cloud âm thầm lo mấy cái máy.

Container giống như một hộp cơm. Bạn xếp đồ ăn, cái nĩa, khăn giấy và mọi thứ cần dùng vào một hộp kín. Mang cái hộp đó đi đâu - trường, công viên, nhà bạn - bữa ăn vẫn y hệt. Container phần mềm đóng gói app cùng mọi thứ nó cần, nên chạy y hệt trên laptop của bạn lẫn trên cloud.

Điều phối container giống như bác quản lý căng tin trường phải lo hàng trăm hộp cơm. Một hộp đổ thì bác thay hộp mới; xếp hàng dài thì bác mở thêm quầy. Bác quản lý đó chính là Kubernetes - tự nó giữ cho nhiều container khỏe mạnh, cân bằng và luôn chạy.`,
  },
  deepDive: {
    what: {
      en: "This section covers three foundations. Serverless means you write code and the cloud runs it, handling infrastructure, auto scaling and availability, billing you only for usage. A container is an immutable image that packs OS layer, runtime, code and dependencies so the app runs identically everywhere. Container orchestration (Kubernetes) automatically manages many containers across machines.",
      vi: "Phần này gồm ba nền tảng. Serverless nghĩa là bạn viết code và cloud chạy nó, lo hạ tầng, auto scaling và sẵn sàng, chỉ tính phí theo mức dùng. Container là một image bất biến đóng gói lớp OS, runtime, code và dependency để app chạy y hệt mọi nơi. Điều phối container (Kubernetes) tự động quản lý nhiều container trên nhiều máy.",
    },
    why: {
      en: "Serverless removes the need to manage servers, so small teams ship faster and pay nothing when idle. Containers solve the classic 'works on my machine' problem by bundling everything an app needs, making deployment fast and consistent. Orchestration is needed because running dozens of microservice containers by hand (scaling, healing, load balancing, discovery) is impossible at scale.",
      vi: "Serverless loại bỏ nhu cầu quản server, nên đội nhỏ ra sản phẩm nhanh hơn và không tốn phí khi nhàn rỗi. Container giải quyết bài toán kinh điển 'chạy trên máy tôi' bằng cách gói mọi thứ app cần, giúp deploy nhanh và đồng nhất. Điều phối là cần thiết vì chạy hàng chục container microservice bằng tay (scaling, tự phục hồi, cân bằng tải, discovery) là bất khả thi ở quy mô lớn.",
    },
    when: {
      en: "Use serverless when traffic is unpredictable or low and you want zero operations; pick level 2 (per invocation, e.g. Lambda) for event-driven work, level 1 (per instance, e.g. App Engine) for longer-running apps. Use containers whenever you need portability across environments. Use orchestration when you run many microservices needing self-healing and scaling. Avoid orchestration for a single simple app — it adds unnecessary complexity.",
      vi: "Dùng serverless khi lưu lượng khó đoán hoặc thấp và bạn muốn không vận hành; chọn level 2 (theo invocation, vd Lambda) cho việc hướng sự kiện, level 1 (theo instance, vd App Engine) cho app chạy lâu hơn. Dùng container khi cần tính di động giữa các môi trường. Dùng điều phối khi chạy nhiều microservice cần tự phục hồi và scaling. Tránh điều phối cho một app đơn giản — nó thêm phức tạp không cần thiết.",
    },
    how: {
      en: "For serverless, deploy code and let the platform scale it. For containers, follow build then push then run: docker build -t my-app:1.0.0 ., push to a registry like Artifact Registry, then docker run anywhere via a container engine. For orchestration, you declare desired state (e.g. 3 instances of service A) and Kubernetes continuously reconciles, restarting failed containers via health checks and routing traffic by stable Service names.",
      vi: "Với serverless, deploy code và để nền tảng tự scale. Với container, làm theo build rồi push rồi run: docker build -t my-app:1.0.0 ., push lên registry như Artifact Registry, rồi docker run mọi nơi qua container engine. Với điều phối, bạn khai báo trạng thái mong muốn (vd 3 instance của service A) và Kubernetes liên tục điều hòa, khởi động lại container hỏng qua health check và định tuyến qua tên Service ổn định.",
    },
    examples: [
      { en: "AWS Lambda billing you only per function invocation (zero requests means zero cost) is true level 2 serverless.", vi: "AWS Lambda chỉ tính phí theo mỗi lần gọi hàm (không request là không tốn phí) là serverless level 2 thực thụ." },
      { en: "App Engine can scale to zero but bills per instance, making it level 1 serverless.", vi: "App Engine có thể scale về 0 nhưng tính phí theo instance, nên là serverless level 1." },
      { en: "Building a container image on your laptop and running the same image unchanged in production guarantees identical behavior.", vi: "Build container image trên laptop và chạy đúng image đó không đổi ở production đảm bảo hành vi y hệt." },
      { en: "When a container crashes at 3am, Kubernetes health checks detect it and start a replacement automatically (self-healing).", vi: "Khi một container sập lúc 3 giờ sáng, health check của Kubernetes phát hiện và tự khởi động bản thay thế (tự phục hồi)." },
      { en: "Microservices find each other by a stable Kubernetes Service name instead of hardcoded IPs, because instance IPs keep changing.", vi: "Các microservice tìm nhau qua tên Kubernetes Service ổn định thay vì IP hardcode, vì IP của instance liên tục thay đổi." },
    ],
  },
  objectives: [
    { en: "Define serverless: focus on code, pay per usage, auto scaling + HA managed by the cloud (servers still exist, you just don't manage them).", vi: "Định nghĩa serverless: chỉ lo code, trả theo mức dùng, auto scaling + HA do cloud lo (server vẫn có, bạn chỉ không quản lý)." },
    { en: "Know serverless is NOT just compute — also databases, messaging, API management.", vi: "Biết serverless KHÔNG chỉ là compute — còn có database, messaging, API management." },
    { en: "Distinguish level 1 serverless (pay per instance, scale to zero) from level 2 true serverless (pay per invocation).", vi: "Phân biệt serverless level 1 (trả theo instance, scale về 0) với level 2 serverless thực thụ (trả theo invocation)." },
    { en: "Explain what a container image is and the build → registry → pull → run workflow.", vi: "Giải thích container image là gì và luồng build → registry → pull → run." },
    { en: "Compare VMs vs containers (hardware vs OS virtualization, weight, startup, security).", vi: "So sánh VM vs container (ảo hoá phần cứng vs OS, độ nặng, thời gian khởi động, bảo mật)." },
    { en: "List the microservices challenges and how containers + orchestration (Kubernetes) solve them.", vi: "Liệt kê các thách thức microservices và cách container + điều phối (Kubernetes) giải quyết." },
  ],
  keyConcepts: [
    { term: "Serverless", en: "You focus on code; cloud handles infrastructure, auto scaling and HA. Servers still exist but you don't manage them. Pay only for usage; zero requests = zero cost.", vi: "Bạn chỉ lo code; cloud lo hạ tầng, auto scaling và HA. Server vẫn có nhưng bạn không quản lý. Chỉ trả theo mức dùng; không request = không tốn." },
    { term: "Serverless beyond compute", en: "Serverless DBs (Firestore, DynamoDB, Cosmos DB — pay for storage + operations), messaging (Pub/Sub, EventBridge — pay per message), API management, and more.", vi: "DB serverless (Firestore, DynamoDB, Cosmos DB — trả theo storage + thao tác), messaging (Pub/Sub, EventBridge — trả theo message), API management, v.v." },
    { term: "Level 1 vs Level 2 serverless", en: "Level 1 = pay per INSTANCE, can scale to zero (App Engine, AWS Fargate). Level 2 = true serverless, pay per INVOCATION (Cloud Run functions, AWS Lambda, Azure Functions).", vi: "Level 1 = trả theo INSTANCE, có thể scale về 0 (App Engine, AWS Fargate). Level 2 = serverless thực thụ, trả theo INVOCATION (Cloud Run functions, AWS Lambda, Azure Functions)." },
    { term: "Container image", en: "Immutable, read-only package containing OS layer + runtime + code + dependencies. Build once; create new versions via tags (1.0.0, 1.1.0). Run the same everywhere.", vi: "Gói bất biến, chỉ đọc gồm lớp OS + runtime + code + dependency. Build một lần; tạo phiên bản mới qua tag (1.0.0, 1.1.0). Chạy y hệt mọi nơi." },
    { term: "Container engine", en: "Software that runs container images as containers and isolates them. Examples: Docker, Podman, containerd (used by Kubernetes).", vi: "Phần mềm chạy container image thành container và cô lập chúng. Ví dụ: Docker, Podman, containerd (dùng bởi Kubernetes)." },
    { term: "Container registry", en: "Central store to push/pull images. Public: Docker Hub. Cloud: AWS ECR, Azure ACR, Google Artifact Registry.", vi: "Kho trung tâm để push/pull image. Công khai: Docker Hub. Cloud: AWS ECR, Azure ACR, Google Artifact Registry." },
    { term: "VM vs Container", en: "VM = full OS per VM on a hypervisor (hardware virtualization, heavy, slow boot, strong isolation). Container = shares host OS kernel via engine (OS virtualization, lightweight, fast, high density).", vi: "VM = mỗi VM một OS đầy đủ trên hypervisor (ảo hoá phần cứng, nặng, khởi động chậm, cô lập mạnh). Container = chia sẻ kernel OS host qua engine (ảo hoá OS, nhẹ, nhanh, mật độ cao)." },
    { term: "Microservices challenges", en: "Standardized operations, auto scaling, load balancing, service discovery, flexible release management (zero-downtime, rolling updates, rollback), resiliency (self-healing).", vi: "Chuẩn hoá vận hành, auto scaling, cân bằng tải, service discovery, quản lý phát hành linh hoạt (zero-downtime, rolling update, rollback), resiliency (tự phục hồi)." },
    { term: "Container orchestration", en: "Containers solve standardization; orchestration (Kubernetes) solves auto scaling, load balancing, service discovery, release management and resiliency for many microservice instances.", vi: "Container giải quyết chuẩn hoá; điều phối (Kubernetes) giải quyết auto scaling, cân bằng tải, service discovery, quản lý phát hành và resiliency cho nhiều instance microservice." },
  ],
  handsOn: [
    { en: "Conceptual: distinguish level 1 vs level 2 serverless for the GCP services you'll learn.", vi: "Khái niệm: phân biệt level 1 vs level 2 serverless cho các dịch vụ GCP sẽ học.", cmd: "# Level 1 (pay per instance): App Engine\n# Level 2 (pay per invocation): Cloud Run functions" },
    { en: "Build a container image from a Dockerfile (developer step).", vi: "Build container image từ Dockerfile (bước của developer).", cmd: "docker build -t my-app:1.0.0 ." },
    { en: "Push the image to Google Artifact Registry (the GCP container registry).", vi: "Push image lên Google Artifact Registry (container registry của GCP).", cmd: "docker push us-docker.pkg.dev/PROJECT_ID/repo/my-app:1.0.0" },
    { en: "Pull and run the same image anywhere (ops step) via a container engine.", vi: "Pull và chạy đúng image đó ở bất kỳ đâu (bước ops) qua container engine.", cmd: "docker run -p 8080:8080 us-docker.pkg.dev/PROJECT_ID/repo/my-app:1.0.0" },
  ],
  examTips: [
    { en: "'Focus on code, pay per usage, scale to zero' → serverless. 'Pay per invocation' → true (level 2) serverless = Cloud Run functions/Lambda; 'pay per instance, scale to zero' → level 1 = App Engine/Fargate.", vi: "'Chỉ lo code, trả theo mức dùng, scale về 0' → serverless. 'Trả theo invocation' → serverless thực thụ (level 2) = Cloud Run functions/Lambda; 'trả theo instance, scale về 0' → level 1 = App Engine/Fargate." },
    { en: "Trap: serverless does NOT mean no servers — servers exist, you just don't manage them. And serverless is not only compute.", vi: "Bẫy: serverless KHÔNG có nghĩa là không có server — server vẫn tồn tại, bạn chỉ không quản lý. Và serverless không chỉ là compute." },
    { en: "VMs virtualize hardware (full OS, heavy, strong security); containers virtualize the OS (share kernel, lightweight, fast startup, high density). Container engine provides isolation.", vi: "VM ảo hoá phần cứng (OS đầy đủ, nặng, bảo mật mạnh); container ảo hoá OS (chia sẻ kernel, nhẹ, khởi động nhanh, mật độ cao). Container engine cung cấp cô lập." },
    { en: "Map registries: AWS=ECR, Azure=ACR, Google Cloud=Artifact Registry. Container image is immutable (versioned via tags).", vi: "Nhớ registry: AWS=ECR, Azure=ACR, Google Cloud=Artifact Registry. Container image bất biến (đánh phiên bản qua tag)." },
  ],
  mindmap: {
    en: `# Serverless, Containers & Orchestration
## Serverless
- Focus on code, cloud manages infra
- Auto scaling + HA
- Pay per usage (0 req = 0 cost)
- Servers exist, you don't manage them
- NOT just compute: DB, messaging, API mgmt
- Level 1: pay per instance, scale to 0 (App Engine, Fargate)
- Level 2: true, pay per invocation (Cloud Run functions, Lambda)
## Containers
- Package OS+runtime+code+deps = image
- Image: immutable, versioned by tag
- Build → registry → pull → run
- Engine: Docker / Podman / containerd
- Registry: Docker Hub / ECR / ACR / Artifact Registry
## VM vs Container
- VM: full OS, hypervisor, heavy, strong isolation
- Container: share host OS kernel, lightweight, fast, high density
## Microservices
- Challenges
  - Standardized operations
  - Auto scaling
  - Load balancing
  - Service discovery
  - Release mgmt (rolling, rollback)
  - Resiliency / self-healing
- Solutions
  - Containers → standardization
  - Orchestration (Kubernetes) → the rest`,
    vi: `# Serverless, Container & Điều phối
## Serverless
- Chỉ lo code, cloud lo hạ tầng
- Auto scaling + HA
- Trả theo mức dùng (0 request = 0 phí)
- Server vẫn có, bạn không quản lý
- KHÔNG chỉ compute: DB, messaging, API mgmt
- Level 1: trả theo instance, scale về 0 (App Engine, Fargate)
- Level 2: thực thụ, trả theo invocation (Cloud Run functions, Lambda)
## Container
- Đóng gói OS+runtime+code+dependency = image
- Image: bất biến, đánh phiên bản qua tag
- Build → registry → pull → run
- Engine: Docker / Podman / containerd
- Registry: Docker Hub / ECR / ACR / Artifact Registry
## VM vs Container
- VM: OS đầy đủ, hypervisor, nặng, cô lập mạnh
- Container: chia sẻ kernel OS host, nhẹ, nhanh, mật độ cao
## Microservices
- Thách thức
  - Chuẩn hoá vận hành
  - Auto scaling
  - Cân bằng tải
  - Service discovery
  - Quản lý phát hành (rolling, rollback)
  - Resiliency / tự phục hồi
- Giải pháp
  - Container → chuẩn hoá
  - Điều phối (Kubernetes) → phần còn lại`,
  },
  comparison: {
    title: { en: "Serverless levels & VM vs Container", vi: "Các mức serverless & VM vs Container" },
    columns: [
      { en: "Aspect", vi: "Khía cạnh" },
      { en: "Level 1 serverless", vi: "Serverless level 1" },
      { en: "Level 2 serverless", vi: "Serverless level 2" },
    ],
    rows: [
      { cells: [{ en: "Billing", vi: "Tính phí" }, { en: "Per instance", vi: "Theo instance" }, { en: "Per invocation", vi: "Theo invocation" }] },
      { cells: [{ en: "Scale to zero", vi: "Scale về 0" }, { en: "Yes", vi: "Có" }, { en: "Yes", vi: "Có" }] },
      { cells: [{ en: "Examples", vi: "Ví dụ" }, { en: "App Engine, AWS Fargate", vi: "App Engine, AWS Fargate" }, { en: "Cloud Run functions, Lambda, Azure Functions", vi: "Cloud Run functions, Lambda, Azure Functions" }] },
      { cells: [{ en: "VM vs Container", vi: "VM vs Container" }, { en: "VM: full OS, hypervisor, heavy, slow boot, strong isolation", vi: "VM: OS đầy đủ, hypervisor, nặng, khởi động chậm, cô lập mạnh" }, { en: "Container: shares host OS, lightweight, fast, high density", vi: "Container: chia sẻ OS host, nhẹ, nhanh, mật độ cao" }] },
    ],
  },
  quiz: [
    {
      q: { en: "Which is TRUE about serverless?", vi: "Điều nào ĐÚNG về serverless?" },
      options: [
        { en: "There are no servers at all", vi: "Hoàn toàn không có server" },
        { en: "Servers exist but you don't manage them; you pay per usage", vi: "Server vẫn có nhưng bạn không quản lý; trả theo mức dùng" },
        { en: "It only applies to compute services", vi: "Chỉ áp dụng cho dịch vụ compute" },
        { en: "You always pay a fixed monthly fee", vi: "Luôn trả phí cố định hàng tháng" },
      ],
      answer: 1,
      explain: { en: "Serverless = focus on code, pay per usage; servers exist but are managed by the cloud. It's not limited to compute (also DBs, messaging).", vi: "Serverless = chỉ lo code, trả theo mức dùng; server vẫn có nhưng do cloud quản lý. Không giới hạn ở compute (còn DB, messaging)." },
    },
    {
      q: { en: "A service that bills you PER INVOCATION (not per instance) is which 'level' of serverless?", vi: "Dịch vụ tính phí THEO INVOCATION (không theo instance) là 'level' serverless nào?" },
      options: [
        { en: "Level 1 (e.g. App Engine, Fargate)", vi: "Level 1 (vd App Engine, Fargate)" },
        { en: "Level 2 / true serverless (e.g. Cloud Run functions, Lambda)", vi: "Level 2 / serverless thực thụ (vd Cloud Run functions, Lambda)" },
        { en: "Infrastructure as a Service", vi: "Hạ tầng như dịch vụ (IaaS)" },
        { en: "It is not serverless", vi: "Không phải serverless" },
      ],
      answer: 1,
      explain: { en: "Level 2 (true serverless) bills per invocation. Level 1 (App Engine, Fargate) bills per instance even though it can scale to zero.", vi: "Level 2 (serverless thực thụ) tính theo invocation. Level 1 (App Engine, Fargate) tính theo instance dù có thể scale về 0." },
    },
    {
      q: { en: "Which statement best contrasts VMs and containers?", vi: "Phát biểu nào so sánh đúng nhất VM và container?" },
      options: [
        { en: "Containers each carry a full OS; VMs share the host kernel", vi: "Container mỗi cái mang OS đầy đủ; VM chia sẻ kernel host" },
        { en: "VMs share the host kernel and are lightweight", vi: "VM chia sẻ kernel host và nhẹ" },
        { en: "VMs run a full OS on a hypervisor (heavy); containers share the host OS kernel (lightweight, fast)", vi: "VM chạy OS đầy đủ trên hypervisor (nặng); container chia sẻ kernel OS host (nhẹ, nhanh)" },
        { en: "There is no difference in startup time", vi: "Không có khác biệt về thời gian khởi động" },
      ],
      answer: 2,
      explain: { en: "VMs virtualize hardware (full OS per VM, heavy, slow boot, strong isolation). Containers virtualize the OS (share host kernel, lightweight, fast, high density).", vi: "VM ảo hoá phần cứng (mỗi VM một OS, nặng, khởi động chậm, cô lập mạnh). Container ảo hoá OS (chia sẻ kernel host, nhẹ, nhanh, mật độ cao)." },
    },
    {
      q: { en: "Containers solve standardization for microservices. What solves auto scaling, load balancing, service discovery, release management and resiliency?", vi: "Container giải quyết chuẩn hoá cho microservices. Cái gì giải quyết auto scaling, cân bằng tải, service discovery, quản lý phát hành và resiliency?" },
      options: [
        { en: "A container registry", vi: "Một container registry" },
        { en: "Container orchestration (e.g. Kubernetes)", vi: "Điều phối container (vd Kubernetes)" },
        { en: "A single large VM", vi: "Một VM lớn duy nhất" },
        { en: "A Dockerfile", vi: "Một Dockerfile" },
      ],
      answer: 1,
      explain: { en: "Container orchestration platforms like Kubernetes provide auto scaling, load balancing, service discovery, release management and self-healing.", vi: "Nền tảng điều phối như Kubernetes cung cấp auto scaling, cân bằng tải, service discovery, quản lý phát hành và tự phục hồi." },
    },
  ],
  flashcards: [
    { front: { en: "Serverless in one line", vi: "Serverless trong một câu" }, back: { en: "Focus on code, pay per usage, cloud manages infra/scaling/HA. Servers exist but you don't manage them.", vi: "Chỉ lo code, trả theo mức dùng, cloud lo hạ tầng/scaling/HA. Server vẫn có nhưng bạn không quản lý." } },
    { front: { en: "Level 1 vs Level 2 serverless", vi: "Serverless level 1 vs level 2" }, back: { en: "L1 = pay per instance, scale to zero (App Engine, Fargate). L2 = pay per invocation, true serverless (Cloud Run functions, Lambda).", vi: "L1 = trả theo instance, scale về 0 (App Engine, Fargate). L2 = trả theo invocation, serverless thực thụ (Cloud Run functions, Lambda)." } },
    { front: { en: "What's inside a container image?", vi: "Container image chứa gì?" }, back: { en: "OS layer + runtime + code + dependencies, immutable & versioned via tags.", vi: "Lớp OS + runtime + code + dependency, bất biến & đánh phiên bản qua tag." } },
    { front: { en: "Container workflow", vi: "Luồng làm việc với container" }, back: { en: "Developer builds image → push to registry → ops pulls → runs the same anywhere via a container engine.", vi: "Developer build image → push lên registry → ops pull → chạy y hệt mọi nơi qua container engine." } },
    { front: { en: "Why are containers lightweight vs VMs?", vi: "Vì sao container nhẹ hơn VM?" }, back: { en: "Containers share the host OS kernel (OS virtualization). VMs each carry a full OS on a hypervisor.", vi: "Container chia sẻ kernel OS host (ảo hoá OS). VM mỗi cái mang OS đầy đủ trên hypervisor." } },
    { front: { en: "Container registries per cloud", vi: "Container registry theo cloud" }, back: { en: "AWS=ECR, Azure=ACR, Google Cloud=Artifact Registry; public=Docker Hub.", vi: "AWS=ECR, Azure=ACR, Google Cloud=Artifact Registry; công khai=Docker Hub." } },
    { front: { en: "Containers vs orchestration role", vi: "Vai trò container vs điều phối" }, back: { en: "Containers = standardization. Orchestration (Kubernetes) = auto scaling, LB, service discovery, release mgmt, resiliency.", vi: "Container = chuẩn hoá. Điều phối (Kubernetes) = auto scaling, LB, service discovery, quản lý phát hành, resiliency." } },
  ],
};
