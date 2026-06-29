import type { Section } from "../../types";

const SLIDE =
  "https://github.com/in28minutes/course-material/raw/main/14-google-certified-professional-cloud-developer/Course-Presentation-GoogleCloudProfessionalCloudDeveloper-v2.pdf";

export const s18: Section = {
  id: "18-getting-started-with-kubernetes",
  number: "18",
  group: "kubernetes",
  videoCount: 5,
  estMinutes: 45,
  slideNotes: [
    { topic: { en: "Release management as an orchestration driver", vi: "Quản lý phát hành là động lực điều phối" }, detail: { en: "Beyond scaling and healing, the slide lists flexible release management as a core reason to adopt Kubernetes — it lets you roll out new versions gradually (and roll back) without downtime, which is hard to coordinate by hand across many microservices.", vi: "Ngoài scaling và tự phục hồi, slide nêu quản lý phát hành linh hoạt là lý do cốt lõi để dùng Kubernetes — cho phép tung phiên bản mới dần dần (và rollback) mà không downtime, điều rất khó phối hợp thủ công trên nhiều microservices." } },
    { topic: { en: "Service discovery & centralized config", vi: "Service discovery & cấu hình tập trung" }, detail: { en: "The slide calls out service discovery and centralized configuration management as additional needs Kubernetes addresses: services find each other dynamically instead of via hard-coded IPs, and config is managed in one place rather than baked into each container.", vi: "Slide nhấn mạnh service discovery và quản lý cấu hình tập trung là nhu cầu Kubernetes giải quyết: các service tự tìm nhau động thay vì IP cố định, và cấu hình được quản lý ở một nơi thay vì nhúng vào từng container." } },
    { topic: { en: "Edge as a deployment target", vi: "Edge như một nơi triển khai" }, detail: { en: "The slide lists edge alongside on-prem, public cloud and hybrid as places Kubernetes runs — meaning the same orchestration model can extend to locations close to users or devices, not just data centers.", vi: "Slide liệt kê edge cùng với on-prem, public cloud và hybrid là nơi Kubernetes chạy — nghĩa là cùng mô hình điều phối có thể mở rộng tới những nơi gần người dùng/thiết bị, không chỉ data center." } },
    { topic: { en: "Workload-agnostic, not just microservices", vi: "Không chỉ microservices mà mọi workload" }, detail: { en: "The slide stresses Kubernetes runs any workload — microservices, batch jobs, ML and analytics — and is language/framework agnostic. So you do not redesign apps per platform; the same cluster handles diverse job types.", vi: "Slide nhấn mạnh Kubernetes chạy mọi workload — microservices, batch job, ML, analytics — và độc lập ngôn ngữ/framework. Bạn không phải thiết kế lại app cho từng nền tảng; cùng một cluster xử lý nhiều loại job." } },
  ],
  scenarios: [
    { situation: { en: "You run a microservice with 10 instances and one becomes unhealthy. You want it replaced automatically with no manual action.", vi: "Bạn chạy microservice với 10 instance và một cái trở nên không khoẻ. Bạn muốn nó được thay tự động mà không cần thao tác thủ công." }, answer: { en: "Kubernetes self-healing (control/reconciliation loop)", vi: "Tự phục hồi của Kubernetes (control loop / vòng lặp điều hoà)" }, why: { en: "The control loop always compares actual vs desired state; on a mismatch it automatically creates a healthy instance to bring actual back to desired.", vi: "Control loop luôn so sánh trạng thái thực tế vs mong muốn; khi lệch, nó tự tạo instance khoẻ để đưa thực tế về đúng mong muốn." } },
    { situation: { en: "You want to run containers across on-prem, AWS, Azure and Google Cloud with no vendor lock-in and any programming language.", vi: "Bạn muốn chạy container trên on-prem, AWS, Azure và Google Cloud mà không khoá nhà cung cấp và với bất kỳ ngôn ngữ lập trình nào." }, answer: { en: "Kubernetes (cloud- and platform-agnostic)", vi: "Kubernetes (độc lập cloud và nền tảng)" }, why: { en: "Kubernetes runs anywhere — on-prem (OpenShift/Rancher), EKS, AKS, GKE, hybrid and edge — and is language-agnostic: any container image can be deployed, so there is no lock-in.", vi: "Kubernetes chạy mọi nơi — on-prem (OpenShift/Rancher), EKS, AKS, GKE, hybrid và edge — và độc lập ngôn ngữ: bất kỳ container image nào cũng deploy được, nên không bị khoá." } },
    { situation: { en: "Your single master node crashes and you can no longer send instructions to the cluster or monitor workload health.", vi: "Master node duy nhất của bạn sập và bạn không còn gửi lệnh được tới cluster hay giám sát sức khoẻ workload." }, answer: { en: "Run multiple master nodes (control plane HA)", vi: "Chạy nhiều master node (HA cho control plane)" }, why: { en: "A single master is a single point of failure; running multiple master nodes keeps the control plane available so scheduling and monitoring continue if one fails.", vi: "Một master là điểm lỗi đơn; chạy nhiều master node giữ control plane luôn sẵn sàng để việc lập lịch và giám sát tiếp tục khi một cái hỏng." } },
  ],
  slideLink: SLIDE,
  title: {
    en: "Getting Started with Kubernetes",
    vi: "Bắt đầu với Kubernetes",
  },
  summary: {
    en: "Microservices architectures have many services, creating a strong need for automation: auto scaling, load balancing, release management, self-healing, service discovery and centralized config. Kubernetes is an open-source container orchestration platform (born at Google, now run by the CNCF) that automates deployment, scaling and management of containerized apps. You create a cluster, declare your desired state, and Kubernetes continuously runs a control/reconciliation loop to make the actual state match. A cluster has a control plane (master nodes – schedule + monitor + ensure HA) and worker nodes (where apps run). Kubernetes is cloud- and platform-agnostic, declarative, portable and scalable.",
    vi: "Kiến trúc microservices có nhiều dịch vụ nên rất cần tự động hoá: auto scaling, cân bằng tải, quản lý phát hành, tự phục hồi, service discovery và cấu hình tập trung. Kubernetes là nền tảng điều phối container mã nguồn mở (sinh ra tại Google, nay do CNCF quản lý) giúp tự động triển khai, mở rộng và quản lý ứng dụng container. Bạn tạo cluster, khai báo trạng thái mong muốn, và Kubernetes liên tục chạy vòng lặp điều hoà (control loop) để trạng thái thực tế khớp với mong muốn. Một cluster gồm control plane (master node – lập lịch + giám sát + đảm bảo HA) và worker node (nơi ứng dụng chạy). Kubernetes độc lập với cloud/nền tảng, mang tính khai báo, di động và mở rộng tốt.",
  },
  simpleExplain: {
    en: `Imagine you own a big restaurant with dozens of chefs, each cooking one dish. If a chef gets sick, food stops coming out. You don't want to stand there watching everyone and hiring replacements by hand all day.
Kubernetes is like a super-smart restaurant manager who never sleeps. You just tell it: "I always want 3 chefs making pizza." That's it. You don't say HOW — the manager figures it out.
The manager keeps checking: are there really 3 pizza chefs working right now? If one quits, it instantly hires a new one so there are always 3. That auto-fixing is called self-healing.
This manager doesn't care which kitchen building you use (your own, Google's, Amazon's) — it works the same everywhere. So you're never locked into one landlord.`,
    vi: `Tưởng tượng bạn có một nhà hàng lớn với hàng chục đầu bếp, mỗi người nấu một món. Nếu một đầu bếp bị ốm, món đó ngừng ra. Bạn không thể đứng canh từng người và tự thuê người thay cả ngày.
Kubernetes giống như một người quản lý nhà hàng siêu thông minh, không bao giờ ngủ. Bạn chỉ cần nói: "Tôi luôn muốn có 3 đầu bếp làm pizza." Vậy thôi. Bạn không cần nói LÀM THẾ NÀO — người quản lý tự lo.
Người quản lý này liên tục kiểm tra: bây giờ có đúng 3 đầu bếp pizza đang làm không? Nếu một người nghỉ, nó lập tức thuê người mới để luôn đủ 3. Việc tự sửa này gọi là self-healing (tự phục hồi).
Người quản lý này không quan tâm bạn dùng bếp ở đâu (của bạn, của Google, của Amazon) — chỗ nào cũng chạy như nhau. Nên bạn không bao giờ bị "khóa chân" với một chủ nhà duy nhất.`,
  },
  deepDive: {
    what: {
      en: "Kubernetes (K8s) is an open-source container orchestration platform, born at Google and now run by the CNCF. It automates the deployment, scaling and management of containerized applications across a cluster of machines. You declare the desired state (what you want running) and Kubernetes continuously works to make the actual state match it.",
      vi: "Kubernetes (K8s) là nền tảng điều phối container mã nguồn mở, sinh ra tại Google và nay do CNCF quản lý. Nó tự động hoá việc triển khai, mở rộng và quản lý ứng dụng container trên một cluster gồm nhiều máy. Bạn khai báo trạng thái mong muốn (desired state) và Kubernetes liên tục làm cho trạng thái thực tế khớp với nó.",
    },
    why: {
      en: "Microservices architectures have many small services, so doing scaling, load balancing, releases and recovery by hand does not scale. Kubernetes automates all of this: auto scaling, self-healing, zero-downtime release management, service discovery and centralized config. It is also cloud- and platform-agnostic, so you avoid vendor lock-in and run the same way everywhere.",
      vi: "Kiến trúc microservices có rất nhiều dịch vụ nhỏ, nên làm thủ công việc scale, cân bằng tải, phát hành và phục hồi là không khả thi. Kubernetes tự động hoá tất cả: auto scaling, tự phục hồi, quản lý phát hành không downtime, service discovery và cấu hình tập trung. Nó cũng độc lập cloud/nền tảng, nên bạn tránh được khoá nhà cung cấp và chạy giống nhau ở mọi nơi.",
    },
    when: {
      en: "Use Kubernetes when you have multiple containers or microservices that need automated scaling, healing and releases, or when you want portability across on-prem, multiple clouds and edge. Do not reach for it for a single tiny app or a simple website — the operational complexity is overkill, and a managed service like Cloud Run is simpler there.",
      vi: "Dùng Kubernetes khi bạn có nhiều container hoặc microservices cần tự động scale, phục hồi và phát hành, hoặc khi cần tính di động trên on-prem, nhiều cloud và edge. Đừng dùng nó cho một app nhỏ xíu hay một website đơn giản — độ phức tạp vận hành là quá mức, và một dịch vụ quản lý như Cloud Run sẽ đơn giản hơn nhiều.",
    },
    how: {
      en: "First you create a cluster, made of a control plane (master nodes that schedule and monitor — run multiple for HA) and worker nodes (where your apps run). Then you declare the desired state in YAML or with commands. Kubernetes runs a continuous control/reconciliation loop that compares actual vs desired state and acts on any mismatch. On managed clouds you use GKE (Google), EKS (AWS) or AKS (Azure).",
      vi: "Đầu tiên bạn tạo một cluster, gồm control plane (các master node lập lịch và giám sát — chạy nhiều cái để HA) và worker node (nơi app chạy). Sau đó bạn khai báo trạng thái mong muốn bằng YAML hoặc bằng lệnh. Kubernetes chạy một vòng lặp điều hoà liên tục, so sánh thực tế vs mong muốn và xử lý khi có chênh lệch. Trên các cloud quản lý, bạn dùng GKE (Google), EKS (AWS) hay AKS (Azure).",
    },
    examples: [
      { en: "You declare 3 instances of a service; one pod crashes and the control loop automatically recreates it so 3 are always running (self-healing).", vi: "Bạn khai báo 3 instance của một service; một pod crash và control loop tự tạo lại nó để luôn có 3 cái chạy (self-healing)." },
      { en: "The same container image runs unchanged on-prem (OpenShift), on AWS (EKS) and on Google Cloud (GKE) with no vendor lock-in.", vi: "Cùng một container image chạy không đổi trên on-prem (OpenShift), trên AWS (EKS) và trên Google Cloud (GKE) mà không khoá nhà cung cấp." },
      { en: "You run multiple master nodes so that if one fails, the control plane stays available and scheduling/monitoring continue.", vi: "Bạn chạy nhiều master node để nếu một cái hỏng, control plane vẫn sẵn sàng và việc lập lịch/giám sát tiếp tục." },
      { en: "You roll out a new version gradually across many microservices without downtime, and roll back if it misbehaves.", vi: "Bạn tung phiên bản mới dần dần trên nhiều microservices mà không downtime, và rollback nếu nó có vấn đề." },
    ],
  },
  objectives: [
    { en: "Explain why microservices need orchestration (auto scaling, load balancing, release mgmt, self-healing).", vi: "Giải thích vì sao microservices cần điều phối (auto scaling, cân bằng tải, quản lý phát hành, tự phục hồi)." },
    { en: "Define Kubernetes and its goal (automate deploy/scale/manage of containers).", vi: "Định nghĩa Kubernetes và mục tiêu (tự động deploy/scale/quản lý container)." },
    { en: "Describe the architecture: control plane (master) vs worker nodes, and what each does.", vi: "Mô tả kiến trúc: control plane (master) vs worker node, và vai trò của mỗi bên." },
    { en: "Explain the declarative model and the reconciliation/control loop (desired vs actual state).", vi: "Giải thích mô hình khai báo và vòng lặp điều hoà (trạng thái mong muốn vs thực tế)." },
    { en: "Know that Kubernetes is cloud/platform/language-agnostic — no vendor lock-in.", vi: "Hiểu Kubernetes độc lập cloud/nền tảng/ngôn ngữ — không khoá nhà cung cấp." },
  ],
  keyConcepts: [
    { term: "Container orchestration", en: "Automating deployment, scaling, networking and lifecycle of many containers. Kubernetes is the de-facto standard.", vi: "Tự động hoá triển khai, mở rộng, mạng và vòng đời của nhiều container. Kubernetes là chuẩn de-facto." },
    { term: "Cluster", en: "A set of machines (nodes) Kubernetes manages together to run your workloads.", vi: "Tập hợp máy (node) mà Kubernetes quản lý chung để chạy workload." },
    { term: "Control plane (master node)", en: "Manages the cluster: schedules workloads onto worker nodes, monitors health, ensures high availability. Run MULTIPLE masters for HA.", vi: "Quản lý cluster: lập lịch workload lên worker node, giám sát sức khoẻ, đảm bảo HA. Nên chạy NHIỀU master để HA." },
    { term: "Worker node", en: "The machines where your application containers actually run.", vi: "Máy nơi các container ứng dụng thực sự chạy." },
    { term: "Desired vs actual state", en: "You declare desired state (e.g. 3 instances). Actual state = what's running now. Kubernetes reconciles them.", vi: "Bạn khai báo trạng thái mong muốn (vd 3 instance). Trạng thái thực tế = đang chạy. Kubernetes điều hoà cho khớp." },
    { term: "Control / reconciliation loop", en: "Always-running loop comparing actual vs desired; on mismatch it acts (e.g. replaces a failed instance) automatically.", vi: "Vòng lặp luôn chạy, so sánh thực tế vs mong muốn; nếu lệch thì tự hành động (vd thay instance hỏng)." },
    { term: "Declarative", en: "You tell Kubernetes WHAT you want, not HOW. K8s figures out the steps to reach it.", vi: "Bạn nói Kubernetes CÁI bạn muốn, không phải CÁCH làm. K8s tự tìm các bước để đạt được." },
    { term: "Cloud-agnostic", en: "Runs on-prem (OpenShift, Rancher), AWS (EKS), Azure (AKS), Google Cloud (GKE), hybrid and edge. No vendor lock-in.", vi: "Chạy on-prem (OpenShift, Rancher), AWS (EKS), Azure (AKS), Google Cloud (GKE), hybrid và edge. Không khoá nhà cung cấp." },
  ],
  handsOn: [
    { en: "Conceptual: in this intro section there's no lab yet — make sure you can draw the architecture from memory.", vi: "Khái niệm: section giới thiệu này chưa có lab — hãy vẽ lại kiến trúc từ trí nhớ.", cmd: "# Vẽ: control plane (master) → worker nodes → pods" },
    { en: "Preview GKE: create a small Autopilot cluster (you'll go deep in later sections).", vi: "Xem trước GKE: tạo một cluster Autopilot nhỏ (sẽ học sâu ở section sau).", cmd: "gcloud container clusters create-auto demo-cluster --region=us-central1" },
    { en: "Connect kubectl to the cluster and inspect nodes.", vi: "Kết nối kubectl tới cluster và xem các node.", cmd: "gcloud container clusters get-credentials demo-cluster --region=us-central1\nkubectl get nodes" },
    { en: "Deploy a sample and watch self-healing: delete a pod and see it recreated.", vi: "Triển khai mẫu và quan sát tự phục hồi: xoá một pod và xem nó được tạo lại.", cmd: "kubectl create deployment hello --image=gcr.io/google-samples/hello-app:1.0\nkubectl delete pod -l app=hello\nkubectl get pods -w" },
  ],
  examTips: [
    { en: "'Open-source, runs anywhere, no vendor lock-in, declarative' → Kubernetes.", vi: "'Mã nguồn mở, chạy mọi nơi, không khoá nhà cung cấp, khai báo' → Kubernetes." },
    { en: "Map managed K8s: AWS=EKS, Azure=AKS, Google Cloud=GKE.", vi: "Nhớ K8s quản lý: AWS=EKS, Azure=AKS, Google Cloud=GKE." },
    { en: "Always run multiple master nodes for HA — a single master is a single point of failure for the control plane.", vi: "Luôn chạy nhiều master node để HA — một master là điểm lỗi đơn cho control plane." },
    { en: "Self-healing = the control loop replacing unhealthy instances to keep actual = desired.", vi: "Tự phục hồi = control loop thay instance hỏng để giữ thực tế = mong muốn." },
  ],
  mindmap: {
    en: `# Kubernetes
## Why
- Microservices → need automation
- Auto scaling
- Load balancing
- Release management (zero downtime)
- Resiliency / self-healing
- Service discovery, central config
## What
- Open-source container orchestration
- Born at Google → CNCF
- Automate deploy / scale / manage
## How it works
- 1. Create cluster
- 2. Declare desired state
- 3. K8s reconciles continuously
## Architecture
- Control plane (master)
  - Schedule workloads
  - Monitor + ensure HA
  - Run multiple masters!
- Worker nodes
  - Run the apps
## Properties
- Declarative (what, not how)
- Cloud-agnostic: EKS / AKS / GKE
- Language-agnostic
- Portable + scalable, no lock-in`,
    vi: `# Kubernetes
## Vì sao
- Microservices → cần tự động hoá
- Auto scaling
- Cân bằng tải
- Quản lý phát hành (zero downtime)
- Khả năng phục hồi / self-healing
- Service discovery, cấu hình tập trung
## Là gì
- Điều phối container mã nguồn mở
- Sinh ra tại Google → CNCF
- Tự động deploy / scale / quản lý
## Cách hoạt động
- 1. Tạo cluster
- 2. Khai báo trạng thái mong muốn
- 3. K8s điều hoà liên tục
## Kiến trúc
- Control plane (master)
  - Lập lịch workload
  - Giám sát + đảm bảo HA
  - Chạy nhiều master!
- Worker node
  - Chạy ứng dụng
## Tính chất
- Khai báo (cái gì, không phải cách)
- Độc lập cloud: EKS / AKS / GKE
- Độc lập ngôn ngữ
- Di động + mở rộng tốt, không lock-in`,
  },
  quiz: [
    {
      q: { en: "In Kubernetes, what continuously makes the actual state match the desired state?", vi: "Trong Kubernetes, điều gì liên tục làm trạng thái thực tế khớp trạng thái mong muốn?" },
      options: [
        { en: "The worker node", vi: "Worker node" },
        { en: "The control/reconciliation loop", vi: "Control loop / vòng lặp điều hoà" },
        { en: "The container runtime", vi: "Container runtime" },
        { en: "The load balancer", vi: "Bộ cân bằng tải" },
      ],
      answer: 1,
      explain: { en: "The control loop always compares actual vs desired and acts on any mismatch.", vi: "Control loop luôn so sánh thực tế vs mong muốn và xử lý khi lệch." },
    },
    {
      q: { en: "Which component schedules workloads and monitors cluster health?", vi: "Thành phần nào lập lịch workload và giám sát sức khoẻ cluster?" },
      options: [
        { en: "Worker nodes", vi: "Worker node" },
        { en: "The control plane (master nodes)", vi: "Control plane (master node)" },
        { en: "kubectl", vi: "kubectl" },
        { en: "The pod", vi: "Pod" },
      ],
      answer: 1,
      explain: { en: "The control plane schedules workloads to workers, monitors health and ensures HA.", vi: "Control plane lập lịch workload lên worker, giám sát và đảm bảo HA." },
    },
    {
      q: { en: "What is Google Cloud's managed Kubernetes service?", vi: "Dịch vụ Kubernetes có quản lý của Google Cloud là gì?" },
      options: [
        { en: "EKS", vi: "EKS" },
        { en: "AKS", vi: "AKS" },
        { en: "GKE (Google Kubernetes Engine)", vi: "GKE (Google Kubernetes Engine)" },
        { en: "Cloud Run", vi: "Cloud Run" },
      ],
      answer: 2,
      explain: { en: "GKE on Google Cloud; EKS on AWS; AKS on Azure.", vi: "GKE trên Google Cloud; EKS trên AWS; AKS trên Azure." },
    },
  ],
  flashcards: [
    { front: { en: "Kubernetes in one line", vi: "Kubernetes trong một câu" }, back: { en: "Open-source container orchestration to automate deploy/scale/manage of containers.", vi: "Điều phối container mã nguồn mở để tự động deploy/scale/quản lý container." } },
    { front: { en: "Control plane vs worker node", vi: "Control plane vs worker node" }, back: { en: "Control plane = manages cluster (schedule, monitor, HA). Worker node = runs the apps.", vi: "Control plane = quản lý cluster (lập lịch, giám sát, HA). Worker node = chạy ứng dụng." } },
    { front: { en: "Declarative meaning", vi: "Khai báo nghĩa là gì" }, back: { en: "Tell K8s WHAT you want (desired state); it figures out HOW.", vi: "Nói K8s CÁI bạn muốn (desired state); nó tự lo CÁCH." } },
    { front: { en: "Managed K8s per cloud", vi: "K8s quản lý theo cloud" }, back: { en: "AWS=EKS, Azure=AKS, GCP=GKE", vi: "AWS=EKS, Azure=AKS, GCP=GKE" } },
    { front: { en: "Why multiple master nodes?", vi: "Vì sao cần nhiều master node?" }, back: { en: "HA — avoid the control plane being a single point of failure.", vi: "HA — tránh control plane thành điểm lỗi đơn." } },
  ],
};
