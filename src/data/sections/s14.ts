import type { Section } from "../../types";

const SLIDE =
  "https://github.com/in28minutes/course-material/raw/main/14-google-certified-professional-cloud-developer/Course-Presentation-GoogleCloudProfessionalCloudDeveloper-v2.pdf";

export const s14: Section = {
  id: "14-going-deeper-with-app-engine",
  number: "14",
  group: "serverless",
  videoCount: 7,
  estMinutes: 49,
  slideNotes: [
    { topic: { en: "Target throughput utilization", vi: "Target throughput utilization" }, detail: { en: "Beyond target CPU, automatic scaling also lets you set a target throughput utilization threshold — App Engine adds instances when throughput crosses it, alongside the max-concurrent-requests setting per instance.", vi: "Ngoài target CPU, automatic scaling còn cho đặt ngưỡng target throughput utilization — App Engine thêm instance khi throughput vượt ngưỡng, song song với cấu hình max concurrent requests mỗi instance." } },
    { topic: { en: "Cost vs cold-start trade-off (Min=0 vs Min=5)", vi: "Đánh đổi chi phí vs cold-start (Min=0 vs Min=5)" }, detail: { en: "The slide gives a concrete rule: if cost-sensitive use all dynamic instances (min_instances=0); if not, keep a set of resident instances always running (example: min=5) to absorb traffic without cold starts.", vi: "Slide đưa quy tắc cụ thể: nếu nhạy chi phí thì dùng toàn dynamic (min_instances=0); nếu không, giữ một nhóm resident instance luôn chạy (vd min=5) để hứng traffic mà không cold start." } },
    { topic: { en: "idle_timeout in basic scaling", vi: "idle_timeout trong basic scaling" }, detail: { en: "Basic scaling has an idle_timeout (e.g. 10m) — the time an instance stays running after its last request before shutdown. Manual scaling instead just fixes the instance count (e.g. instances: 5).", vi: "Basic scaling có idle_timeout (vd 10m) — thời gian instance còn chạy sau request cuối trước khi tắt. Manual scaling thì cố định số instance (vd instances: 5)." } },
    { topic: { en: "instance_class in app.yaml", vi: "instance_class trong app.yaml" }, detail: { en: "app.yaml has an instance_class field (e.g. F1) that sets the per-instance memory/CPU tier, separate from the runtime and service name fields.", vi: "app.yaml có trường instance_class (vd F1) đặt mức bộ nhớ/CPU mỗi instance, tách biệt với trường runtime và tên service." } },
    { topic: { en: "URL routing syntax: -dot- separators", vi: "Cú pháp URL routing: phân tách -dot-" }, detail: { en: "Default service: PROJECT_ID.REGION_ID.r.appspot.com; specific service: SERVICE-dot-PROJECT...; specific version: VERSION-dot-SERVICE-dot-PROJECT.... On a custom domain replace '-dot-' with '.'.", vi: "Service mặc định: PROJECT_ID.REGION_ID.r.appspot.com; service cụ thể: SERVICE-dot-PROJECT...; version cụ thể: VERSION-dot-SERVICE-dot-PROJECT.... Trên custom domain thay '-dot-' bằng '.'." } },
    { topic: { en: "dispatch.yaml rule order (catch-all last)", vi: "Thứ tự luật dispatch.yaml (catch-all cuối)" }, detail: { en: "dispatch.yaml matches URL/path patterns to services (e.g. */customers/* → customer-service, */checkout/* → billing-service) and ends with a catch-all */* → default; deploy it with gcloud app deploy dispatch.yaml.", vi: "dispatch.yaml khớp mẫu URL/path tới service (vd */customers/* → customer-service, */checkout/* → billing-service) và kết bằng catch-all */* → default; deploy bằng gcloud app deploy dispatch.yaml." } },
    { topic: { en: "Three migration modes after --no-promote", vi: "Ba chế độ migrate sau --no-promote" }, detail: { en: "After deploying with --no-promote you can shift traffic three ways: all-at-once (set-traffic --splits V2=1), gradual (--migrate, NOT in Flexible), or a percentage split for A/B testing.", vi: "Sau khi deploy --no-promote bạn chuyển traffic ba cách: cùng lúc (set-traffic --splits V2=1), dần dần (--migrate, KHÔNG có ở Flexible), hoặc chia tỉ lệ phần trăm để A/B testing." } },
    { topic: { en: "Warm up before traffic during migration", vi: "Warm up trước traffic khi migrate" }, detail: { en: "The slide stresses ensuring new instances are warmed up (app.yaml inbound_services > warmup) before they receive shifted traffic, so migrating users don't hit cold instances.", vi: "Slide nhấn mạnh đảm bảo instance mới đã warm up (app.yaml inbound_services > warmup) trước khi nhận traffic chuyển sang, để user không gặp instance lạnh." } },
  ],
  scenarios: [
    { situation: { en: "Can you create two App Engine apps in the same project?", vi: "Bạn có thể tạo hai App Engine app trong cùng một project không?" }, answer: { en: "No — one app per project", vi: "Không — một app mỗi project" }, why: { en: "Only one App Engine app per project; but under it you can have multiple services and multiple versions per service.", vi: "Chỉ một App Engine app mỗi project; nhưng dưới nó bạn có nhiều service và nhiều version cho mỗi service." } },
    { situation: { en: "Can you create two App Engine services inside the same app?", vi: "Bạn có thể tạo hai service App Engine trong cùng một app không?" }, answer: { en: "Yes", vi: "Có" }, why: { en: "You can create multiple services under one app (one per microservice), each able to hold multiple versions.", vi: "Bạn tạo được nhiều service dưới một app (mỗi microservice một service), mỗi service chứa nhiều version." } },
    { situation: { en: "You want to move your App Engine app to a different region.", vi: "Bạn muốn chuyển App Engine app sang một region khác." }, answer: { en: "Not allowed — region is fixed", vi: "Không được — region cố định" }, why: { en: "An App Engine app is tied to its region forever; to change region you create a new project and a new app there.", vi: "App Engine app gắn với region của nó vĩnh viễn; muốn đổi region phải tạo project mới và app mới ở đó." } },
    { situation: { en: "You don't want to allow more than 10 instances for an App Engine service.", vi: "Bạn không muốn cho phép quá 10 instance cho một service App Engine." }, answer: { en: "Set max_instances in app.yaml", vi: "Đặt max_instances trong app.yaml" }, why: { en: "Under automatic_scaling in app.yaml, set max_instances: 10 to cap the number of running instances.", vi: "Trong automatic_scaling của app.yaml, đặt max_instances: 10 để giới hạn số instance chạy." } },
    { situation: { en: "You want a minimum of 5 instances always running for a service.", vi: "Bạn muốn tối thiểu 5 instance luôn chạy cho một service." }, answer: { en: "Set min_instances in app.yaml", vi: "Đặt min_instances trong app.yaml" }, why: { en: "Under automatic_scaling set min_instances: 5 — these resident instances stay up even with no traffic.", vi: "Trong automatic_scaling đặt min_instances: 5 — các resident instance này luôn chạy kể cả khi không có traffic." } },
    { situation: { en: "You want to deploy a new version without shifting any traffic to it.", vi: "Bạn muốn deploy version mới mà không chuyển traffic nào sang nó." }, answer: { en: "gcloud app deploy --no-promote", vi: "gcloud app deploy --no-promote" }, why: { en: "--no-promote deploys the version but leaves all live traffic on the current version so you can test first.", vi: "--no-promote deploy version nhưng giữ toàn bộ traffic thật ở version hiện tại để bạn kiểm thử trước." } },
    { situation: { en: "How do you split traffic between two versions of a microservice?", vi: "Làm sao chia traffic giữa hai version của một microservice?" }, answer: { en: "gcloud app services set-traffic --splits", vi: "gcloud app services set-traffic --splits" }, why: { en: "set-traffic with --splits (e.g. v1=0.9,v2=0.1) assigns the percentage of traffic each version receives.", vi: "set-traffic với --splits (vd v1=0.9,v2=0.1) gán tỉ lệ traffic mỗi version nhận được." } },
    { situation: { en: "You want to perform a canary deployment of v2 while v1 is live.", vi: "Bạn muốn thực hiện canary deployment cho v2 trong khi v1 đang chạy." }, answer: { en: "--no-promote, then set-traffic --splits, then shift 100% to v2", vi: "--no-promote, rồi set-traffic --splits, rồi đẩy 100% sang v2" }, why: { en: "Deploy v2 with --no-promote, send a small share (e.g. 10%) via --splits to test, then route all traffic to v2 once it's proven.", vi: "Deploy v2 bằng --no-promote, gửi một phần nhỏ (vd 10%) qua --splits để kiểm thử, rồi đẩy toàn bộ traffic sang v2 khi đã ổn." } },
  ],
  slideLink: SLIDE,
  title: {
    en: "Going Deeper with App Engine",
    vi: "Đi sâu vào App Engine",
  },
  summary: {
    en: "App Engine gives you fine-grained control over scaling, configuration, routing and releases. There are three scaling types: automatic (configure target CPU, max concurrent requests, min/max instances — resident vs dynamic instances), basic (instances created on request, shut down at zero requests, good for ad-hoc/batch — NOT supported in the Flexible environment) and manual (fixed instance count). All of this is configured in app.yaml (runtime, instance_class, service, env, scaling). One project has exactly ONE App Engine app, but it can hold many services, each with many versions. Requests are routed by URL (version-dot-service-dot-project), a dispatch.yaml file, or Cloud Load Balancing. You release new versions with zero downtime: gcloud app deploy --no-promote deploys without sending traffic, then gcloud app services set-traffic --splits shifts traffic (all at once, gradual --migrate, or a split for canary/A-B testing). The App Engine app is region-locked forever and cannot be moved.",
    vi: "App Engine cho bạn kiểm soát chi tiết việc scaling, cấu hình, định tuyến và phát hành. Có ba kiểu scaling: automatic (cấu hình target CPU, max concurrent requests, min/max instances — resident vs dynamic instances), basic (tạo instance khi có request, tắt khi không còn request, hợp với ad-hoc/batch — KHÔNG hỗ trợ ở môi trường Flexible) và manual (số instance cố định). Tất cả cấu hình trong app.yaml (runtime, instance_class, service, env, scaling). Một project chỉ có ĐÚNG MỘT App Engine app, nhưng app đó chứa nhiều service, mỗi service nhiều version. Request được định tuyến bằng URL (version-dot-service-dot-project), file dispatch.yaml, hoặc Cloud Load Balancing. Phát hành version mới không downtime: gcloud app deploy --no-promote deploy mà không chuyển traffic, rồi gcloud app services set-traffic --splits để chuyển traffic (tất cả cùng lúc, dần dần --migrate, hoặc chia tỉ lệ cho canary/A-B testing). App Engine app bị khoá theo region vĩnh viễn và không thể di chuyển.",
  },
  simpleExplain: {
    en: `Think of App Engine like a pizza shop that can hire and fire chefs automatically.
When lots of customers come in, it brings in more chefs to keep up; when the shop is empty, it sends them home so you do not pay for people standing around. That is "scaling". You can tell it: hire chefs only when orders arrive (basic), always keep a few chefs ready so nobody waits (automatic with a minimum), or always keep exactly 5 chefs no matter what (manual).
All the rules of the shop, like how many chefs and what tools they use, are written on one little instruction sheet called app.yaml.
One shop building belongs to one project and can never be picked up and moved to another city, but inside it you can run many different kitchens, and each kitchen can have several recipe versions at once.
The cool part: you can quietly bring a new recipe into the kitchen without serving it to anyone, taste-test it, then slowly send more and more customers to it so nobody ever notices a bad meal.`,
    vi: `Hãy tưởng tượng App Engine giống một tiệm pizza biết tự thuê và cho nghỉ đầu bếp.
Khi đông khách, nó thuê thêm đầu bếp cho kịp; khi tiệm vắng, nó cho họ về để bạn không phải trả tiền cho người ngồi chơi. Đó chính là "scaling". Bạn có thể bảo nó: chỉ thuê đầu bếp khi có đơn (basic), luôn giữ sẵn vài người để khách khỏi chờ (automatic với mức tối thiểu), hoặc luôn giữ đúng 5 người bất kể thế nào (manual).
Mọi quy định của tiệm, như bao nhiêu đầu bếp và dùng dụng cụ gì, được ghi trên một tờ hướng dẫn nhỏ tên là app.yaml.
Một toà nhà tiệm thuộc về một project và không bao giờ bê đi nơi khác được, nhưng bên trong bạn có thể chạy nhiều gian bếp khác nhau, mỗi gian lại có vài phiên bản công thức cùng lúc.
Hay nhất là: bạn có thể lặng lẽ đưa công thức mới vào bếp mà chưa phục vụ ai, nếm thử trước, rồi từ từ chuyển khách sang nó để không ai gặp phải món dở.`,
  },
  deepDive: {
    what: {
      en: "App Engine is a fully-managed Platform-as-a-Service for running web apps and APIs without touching servers. This section goes deeper into how it controls scaling (automatic, basic, manual), configuration (app.yaml), request routing, and zero-downtime releases. One project holds exactly one App Engine app, which can contain many services, each with many versions.",
      vi: "App Engine la nen tang Platform-as-a-Service duoc quan ly hoan toan de chay web app va API ma khong dung toi server. Phan nay di sau vao cach no kiem soat scaling (automatic, basic, manual), cau hinh (app.yaml), dinh tuyen request, va phat hanh khong downtime. Mot project chi co dung mot App Engine app, app do chua nhieu service, moi service co nhieu version.",
    },
    why: {
      en: "Knowing the scaling types lets you trade off cost against latency: scale to zero saves money but causes cold starts, while resident instances cost more but respond instantly. Routing and traffic splitting let you ship new versions safely with canary or A/B testing instead of a risky all-at-once switch. The constraints (one app per project, region-locked forever) decide your project layout from day one.",
      vi: "Hieu cac kieu scaling giup ban can bang chi phi va do tre: scale ve 0 tiet kiem tien nhung gay cold start, con resident instance ton hon nhung phan hoi tuc thi. Routing va chia traffic giup ban phat hanh version moi an toan bang canary hoac A/B testing thay vi doi het cung luc day rui ro. Cac rang buoc (mot app moi project, khoa region vinh vien) quyet dinh cach bo tri project ngay tu dau.",
    },
    when: {
      en: "Use automatic scaling for continuous workloads like websites, REST APIs and microservices; basic scaling for ad-hoc or batch jobs that should scale to zero (NOT available in the Flexible environment); manual scaling when you want a fixed instance count. Use --no-promote plus set-traffic when you need to test a new version before sending it real traffic. Do not pick App Engine when you need full control of the OS or custom hardware — Compute Engine fits better there.",
      vi: "Dung automatic scaling cho workload lien tuc nhu website, REST API va microservice; basic scaling cho job ad-hoc hoac batch can scale ve 0 (KHONG co o moi truong Flexible); manual scaling khi muon so instance co dinh. Dung --no-promote cong set-traffic khi can kiem thu version moi truoc khi gui traffic that. Dung chon App Engine khi can toan quyen voi OS hoac hardware tuy chinh — luc do Compute Engine hop hon.",
    },
    how: {
      en: "Configure everything in app.yaml: runtime, instance_class, service name, env, and a scaling block (automatic_scaling with target_cpu_utilization, min_instances, max_instances). Deploy a version without traffic with gcloud app deploy --no-promote, then shift traffic with gcloud app services set-traffic --splits=v2=0.1 for a canary, or --migrate for a gradual shift. Route requests by URL (version-dot-service-dot-project), a dispatch.yaml file, or Cloud Load Balancing.",
      vi: "Cau hinh moi thu trong app.yaml: runtime, instance_class, ten service, env, va khoi scaling (automatic_scaling voi target_cpu_utilization, min_instances, max_instances). Deploy version khong traffic bang gcloud app deploy --no-promote, roi chuyen traffic bang gcloud app services set-traffic --splits=v2=0.1 de canary, hoac --migrate de chuyen dan. Dinh tuyen request bang URL (version-dot-service-dot-project), file dispatch.yaml, hoac Cloud Load Balancing.",
    },
    examples: [
      { en: "A continuous e-commerce website uses automatic scaling with min_instances=5 to avoid cold starts during peak shopping hours.", vi: "Mot website thuong mai dien tu lien tuc dung automatic scaling voi min_instances=5 de tranh cold start trong gio cao diem mua sam." },
      { en: "A nightly report-generation batch job uses basic scaling so instances spin up on request and shut down when idle, costing nothing in between.", vi: "Mot job batch tao bao cao hang dem dung basic scaling de instance bat khi co request va tat khi ranh, khong ton phi o giua." },
      { en: "Deploying v2 with gcloud app deploy --no-promote, then set-traffic --splits=v1=0.9,v2=0.1 sends only 10% of users to v2 for a canary test.", vi: "Deploy v2 bang gcloud app deploy --no-promote, roi set-traffic --splits=v1=0.9,v2=0.1 chi gui 10% user toi v2 de kiem thu canary." },
      { en: "A dispatch.yaml routes */checkout/* to billing-service and ends with */* to default, so each URL path hits the right microservice.", vi: "Mot dispatch.yaml dinh tuyen */checkout/* toi billing-service va ket bang */* toi default, nen moi duong dan URL toi dung microservice." },
      { en: "To move an app from us-central to europe-west, you must create a brand new project and a new app there, because the region is locked forever.", vi: "De chuyen app tu us-central sang europe-west, ban phai tao project moi va app moi o do, vi region bi khoa vinh vien." },
    ],
  },
  objectives: [
    { en: "Distinguish the three scaling types: automatic, basic, manual — and when to use each.", vi: "Phân biệt ba kiểu scaling: automatic, basic, manual — và khi nào dùng mỗi loại." },
    { en: "Explain resident vs dynamic instances and how min/max instances control cost and cold starts.", vi: "Giải thích resident vs dynamic instances và cách min/max instances kiểm soát chi phí và cold start." },
    { en: "Configure key fields in app.yaml (runtime, instance_class, service, env, scaling, warmup).", vi: "Cấu hình các trường chính trong app.yaml (runtime, instance_class, service, env, scaling, warmup)." },
    { en: "Route requests using URLs, dispatch.yaml or Cloud Load Balancing.", vi: "Định tuyến request bằng URL, dispatch.yaml hoặc Cloud Load Balancing." },
    { en: "Deploy new versions without downtime: --no-promote then set-traffic / --migrate / --splits.", vi: "Phát hành version mới không downtime: --no-promote rồi set-traffic / --migrate / --splits." },
    { en: "Recall App Engine constraints: one app per project, region-locked, multiple services/versions.", vi: "Nhớ ràng buộc App Engine: một app mỗi project, khoá region, nhiều service/version." },
  ],
  keyConcepts: [
    { term: "Automatic scaling", en: "App Engine adds/removes instances based on target CPU utilization, max concurrent requests and target throughput. Configure min and max instances. Good for continuous workloads (websites, REST APIs, microservices).", vi: "App Engine tự thêm/bớt instance dựa trên target CPU, max concurrent requests và target throughput. Cấu hình min và max instances. Hợp với workload liên tục (website, REST API, microservice)." },
    { term: "Resident vs dynamic instances", en: "Resident = the min instances always running. Dynamic = extra instances added on load (above the minimum). Set min=0 to scale to zero (cost-sensitive); keep resident instances to avoid cold starts.", vi: "Resident = các instance tối thiểu luôn chạy. Dynamic = instance thêm vào theo tải (trên mức tối thiểu). Đặt min=0 để scale về 0 (tiết kiệm); giữ resident instance để tránh cold start." },
    { term: "Basic scaling", en: "Instances created on receiving requests, shut down when there are zero requests (after idle_timeout). For ad-hoc / batch / long background jobs. High latency possible. NOT supported in the Flexible environment.", vi: "Instance tạo khi nhận request, tắt khi không còn request (sau idle_timeout). Cho ad-hoc / batch / job nền dài. Có thể độ trễ cao. KHÔNG hỗ trợ ở môi trường Flexible." },
    { term: "Manual scaling", en: "Run a fixed, specified number of instances; you adjust the count manually over time.", vi: "Chạy một số instance cố định do bạn chỉ định; bạn tự điều chỉnh số lượng theo thời gian." },
    { term: "app.yaml", en: "App Engine config file: runtime (Python/Node/Go/Java), instance_class (e.g. F1), service name, env (standard default, or flex), environment variables, and the scaling block (automatic/basic/manual).", vi: "File cấu hình App Engine: runtime (Python/Node/Go/Java), instance_class (vd F1), tên service, env (standard mặc định, hoặc flex), biến môi trường, và khối scaling (automatic/basic/manual)." },
    { term: "Warmup requests", en: "App Engine sends a blank request to start a resident instance BEFORE live traffic hits it, reducing cold starts.", vi: "App Engine gửi một request rỗng để khởi động resident instance TRƯỚC khi traffic thật tới, giảm cold start." },
    { term: "Services & versions", en: "One App Engine app holds many services (microservices); each service has many versions. One app per project only.", vi: "Một App Engine app chứa nhiều service (microservice); mỗi service nhiều version. Chỉ một app mỗi project." },
    { term: "Request routing", en: "Route to services/versions via URL (version-dot-service-dot-project.region.r.appspot.com), a dispatch.yaml (path/subdomain rules), or Cloud Load Balancing.", vi: "Định tuyến tới service/version qua URL (version-dot-service-dot-project.region.r.appspot.com), dispatch.yaml (luật theo path/subdomain), hoặc Cloud Load Balancing." },
    { term: "--no-promote / set-traffic", en: "--no-promote deploys a version WITHOUT shifting traffic; gcloud app services set-traffic --splits assigns traffic ratios. --migrate shifts gradually. Enables canary and A/B testing.", vi: "--no-promote deploy version mà KHÔNG chuyển traffic; gcloud app services set-traffic --splits gán tỉ lệ traffic. --migrate chuyển dần. Cho phép canary và A/B testing." },
  ],
  handsOn: [
    { en: "Deploy a new version without sending it any live traffic.", vi: "Deploy version mới mà không gửi traffic thật cho nó.", cmd: "gcloud app deploy --version=v3 --no-promote" },
    { en: "Split traffic 50/50 between two versions (random split) for canary/A-B testing.", vi: "Chia traffic 50/50 giữa hai version (chia ngẫu nhiên) để canary/A-B testing.", cmd: "gcloud app services set-traffic default --splits=v2=0.5,v3=0.5 --split-by=random" },
    { en: "Send all traffic to the new version once tested.", vi: "Gửi toàn bộ traffic sang version mới sau khi đã kiểm thử.", cmd: "gcloud app services set-traffic default --splits=v3=1 --split-by=random" },
    { en: "List services and versions, and open a specific service/version URL.", vi: "Liệt kê service và version, mở URL của một service/version cụ thể.", cmd: "gcloud app services list\ngcloud app versions list\ngcloud app browse --service=my-first-service --version=v1" },
    { en: "Configure automatic scaling in app.yaml (target CPU, min/max instances, max concurrent).", vi: "Cấu hình automatic scaling trong app.yaml (target CPU, min/max instances, max concurrent).", cmd: "# app.yaml\nruntime: python39\ninstance_class: F1\nautomatic_scaling:\n  target_cpu_utilization: 0.65\n  min_instances: 5\n  max_instances: 100\n  max_concurrent_requests: 50" },
  ],
  examTips: [
    { en: "Scaling keywords: 'continuous website/API' → automatic; 'ad-hoc/batch, scale to zero' → basic (NOT in Flexible!); 'fixed number always' → manual.", vi: "Từ khoá scaling: 'website/API liên tục' → automatic; 'ad-hoc/batch, scale về 0' → basic (KHÔNG có ở Flexible!); 'số cố định luôn chạy' → manual." },
    { en: "Trap: 'cost sensitive / scale to zero' → set min_instances=0 (all dynamic). 'Avoid cold starts' → set resident (min) instances and/or warmup requests.", vi: "Bẫy: 'nhạy chi phí / scale về 0' → đặt min_instances=0 (toàn dynamic). 'Tránh cold start' → đặt resident (min) instance và/hoặc warmup request." },
    { en: "Trap: one App Engine app per project; the app is region-locked forever (move = create a new project). But many services & versions are allowed.", vi: "Bẫy: một App Engine app mỗi project; app khoá region vĩnh viễn (muốn chuyển = tạo project mới). Nhưng được nhiều service & version." },
    { en: "Release keywords: 'deploy without traffic' → --no-promote; 'split/canary/A-B test' → set-traffic --splits; 'gradual shift' → --migrate (NOT in Flexible).", vi: "Từ khoá phát hành: 'deploy không traffic' → --no-promote; 'chia/canary/A-B test' → set-traffic --splits; 'chuyển dần' → --migrate (KHÔNG ở Flexible)." },
  ],
  mindmap: {
    en: `# App Engine Deep Dive
## Scaling types
- Automatic
  - target CPU, max concurrent, throughput
  - min/max instances
  - resident (min) vs dynamic
  - continuous: website / API / microservice
- Basic
  - instance on request, off at zero
  - ad-hoc / batch / background
  - NOT in Flexible
- Manual
  - fixed instance count
## app.yaml
- runtime (Python/Node/Go/Java)
- instance_class (F1...)
- service name
- env: standard (default) / flex
- scaling block
- warmup → reduce cold starts
## Routing
- URL: version-dot-service-dot-project
- dispatch.yaml (path/subdomain)
- Cloud Load Balancing
## Constraints
- 1 app per project
- region-locked forever
- many services + versions
## Zero-downtime release
- gcloud app deploy (shift all at once)
- --no-promote (deploy, no traffic)
- set-traffic --splits (split / canary / A-B)
- --migrate (gradual, not in Flexible)`,
    vi: `# Đi sâu vào App Engine
## Kiểu scaling
- Automatic
  - target CPU, max concurrent, throughput
  - min/max instances
  - resident (min) vs dynamic
  - liên tục: website / API / microservice
- Basic
  - instance khi có request, tắt khi về 0
  - ad-hoc / batch / nền
  - KHÔNG ở Flexible
- Manual
  - số instance cố định
## app.yaml
- runtime (Python/Node/Go/Java)
- instance_class (F1...)
- tên service
- env: standard (mặc định) / flex
- khối scaling
- warmup → giảm cold start
## Định tuyến
- URL: version-dot-service-dot-project
- dispatch.yaml (path/subdomain)
- Cloud Load Balancing
## Ràng buộc
- 1 app mỗi project
- khoá region vĩnh viễn
- nhiều service + version
## Phát hành không downtime
- gcloud app deploy (chuyển tất cả cùng lúc)
- --no-promote (deploy, không traffic)
- set-traffic --splits (chia / canary / A-B)
- --migrate (dần dần, không ở Flexible)`,
  },
  quiz: [
    {
      q: { en: "You need to run ad-hoc batch jobs: spin up an instance when needed, run, then shut down at zero requests. Which scaling type?", vi: "Bạn cần chạy job batch ad-hoc: bật instance khi cần, chạy, rồi tắt khi không còn request. Kiểu scaling nào?" },
      options: [
        { en: "Automatic scaling", vi: "Automatic scaling" },
        { en: "Basic scaling", vi: "Basic scaling" },
        { en: "Manual scaling", vi: "Manual scaling" },
        { en: "Flexible scaling", vi: "Flexible scaling" },
      ],
      answer: 1,
      explain: { en: "Basic scaling creates instances on request and shuts them down at zero requests — ideal for ad-hoc/batch. Note it's not supported in the Flexible environment.", vi: "Basic scaling tạo instance khi có request và tắt khi không còn request — lý tưởng cho ad-hoc/batch. Lưu ý không hỗ trợ ở môi trường Flexible." },
    },
    {
      q: { en: "You deployed v3 but it must NOT receive any live traffic yet, so you can test it first. Which flag?", vi: "Bạn deploy v3 nhưng nó CHƯA được nhận traffic thật để bạn kiểm thử trước. Cờ nào?" },
      options: [
        { en: "gcloud app deploy --no-promote", vi: "gcloud app deploy --no-promote" },
        { en: "gcloud app deploy --migrate", vi: "gcloud app deploy --migrate" },
        { en: "gcloud app deploy --stopped", vi: "gcloud app deploy --stopped" },
        { en: "gcloud app deploy --quiet", vi: "gcloud app deploy --quiet" },
      ],
      answer: 0,
      explain: { en: "--no-promote deploys the version without shifting traffic; you then use set-traffic to send traffic when ready.", vi: "--no-promote deploy version mà không chuyển traffic; sau đó dùng set-traffic để gửi traffic khi sẵn sàng." },
    },
    {
      q: { en: "A team wants to send 90% of traffic to v1 and 10% to v2 (canary). Which command?", vi: "Một team muốn gửi 90% traffic tới v1 và 10% tới v2 (canary). Lệnh nào?" },
      options: [
        { en: "gcloud app deploy --split=90/10", vi: "gcloud app deploy --split=90/10" },
        { en: "gcloud app services set-traffic SERVICE --splits=v1=0.9,v2=0.1", vi: "gcloud app services set-traffic SERVICE --splits=v1=0.9,v2=0.1" },
        { en: "gcloud app versions migrate v2 --rate=10", vi: "gcloud app versions migrate v2 --rate=10" },
        { en: "gcloud app browse --split=v2=0.1", vi: "gcloud app browse --split=v2=0.1" },
      ],
      answer: 1,
      explain: { en: "set-traffic with --splits assigns traffic ratios across versions — the basis of canary and A/B testing.", vi: "set-traffic với --splits gán tỉ lệ traffic giữa các version — nền tảng của canary và A/B testing." },
    },
    {
      q: { en: "Can you create two App Engine applications in the same project, or move an app to another region?", vi: "Bạn có thể tạo hai App Engine app trong cùng project, hoặc chuyển app sang region khác không?" },
      options: [
        { en: "Yes to both", vi: "Có cả hai" },
        { en: "No to both — one app per project, and the app is region-locked forever", vi: "Không cả hai — một app mỗi project, và app khoá region vĩnh viễn" },
        { en: "Two apps yes, move region no", vi: "Hai app thì được, chuyển region thì không" },
        { en: "One app, but you can move regions anytime", vi: "Một app, nhưng chuyển region lúc nào cũng được" },
      ],
      answer: 1,
      explain: { en: "Only one App Engine app per project, and it's tied to its region forever. To change region, create a new project. You can still have many services and versions.", vi: "Chỉ một App Engine app mỗi project, và bị buộc theo region vĩnh viễn. Muốn đổi region phải tạo project mới. Vẫn được nhiều service và version." },
    },
  ],
  flashcards: [
    { front: { en: "Three App Engine scaling types", vi: "Ba kiểu scaling App Engine" }, back: { en: "Automatic (target CPU/concurrency, min/max), Basic (on request, scale to zero, not in Flexible), Manual (fixed count).", vi: "Automatic (target CPU/concurrency, min/max), Basic (theo request, scale về 0, không ở Flexible), Manual (số cố định)." } },
    { front: { en: "Resident vs dynamic instances", vi: "Resident vs dynamic instance" }, back: { en: "Resident = min instances always running; dynamic = added on load above the min.", vi: "Resident = instance tối thiểu luôn chạy; dynamic = thêm theo tải trên mức tối thiểu." } },
    { front: { en: "Where is App Engine config?", vi: "Cấu hình App Engine ở đâu?" }, back: { en: "app.yaml — runtime, instance_class, service, env, scaling, warmup.", vi: "app.yaml — runtime, instance_class, service, env, scaling, warmup." } },
    { front: { en: "Deploy a version with no traffic", vi: "Deploy version không traffic" }, back: { en: "gcloud app deploy --no-promote", vi: "gcloud app deploy --no-promote" } },
    { front: { en: "Split / shift traffic between versions", vi: "Chia / chuyển traffic giữa version" }, back: { en: "gcloud app services set-traffic --splits=vX=ratio (--migrate for gradual; not in Flexible).", vi: "gcloud app services set-traffic --splits=vX=tỉlệ (--migrate để chuyển dần; không ở Flexible)." } },
    { front: { en: "Routing methods", vi: "Cách định tuyến" }, back: { en: "URL (version-dot-service-dot-project), dispatch.yaml, Cloud Load Balancing.", vi: "URL (version-dot-service-dot-project), dispatch.yaml, Cloud Load Balancing." } },
    { front: { en: "App per project & region rule", vi: "Luật app theo project & region" }, back: { en: "One app per project; region-locked forever; many services + versions allowed.", vi: "Một app mỗi project; khoá region vĩnh viễn; được nhiều service + version." } },
  ],
};
