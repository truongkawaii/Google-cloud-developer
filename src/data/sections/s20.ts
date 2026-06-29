import type { Section } from "../../types";

const SLIDE =
  "https://github.com/in28minutes/course-material/raw/main/14-google-certified-professional-cloud-developer/Course-Presentation-GoogleCloudProfessionalCloudDeveloper-v2.pdf";

export const s20: Section = {
  id: "20-digging-deeper-into-kubernetes",
  number: "20",
  group: "kubernetes",
  videoCount: 17,
  estMinutes: 119,
  slideNotes: [
    { topic: { en: "Microservice = multiple versions × multiple instances", vi: "Microservice = nhiều phiên bản × nhiều instance" }, detail: { en: "The slide frames the whole module around one example: a Hello World REST API with two versions (0.0.1 and 0.0.2.RELEASE), each running several instances. This is why you need separate ReplicaSets per version and a Deployment to coordinate them.", vi: "Slide đóng khung cả module quanh một ví dụ: Hello World REST API có hai phiên bản (0.0.1 và 0.0.2.RELEASE), mỗi phiên bản chạy vài instance. Đây là lý do cần ReplicaSet riêng cho mỗi phiên bản và Deployment để điều phối chúng." } },
    { topic: { en: "Rolling update concrete progression", vi: "Tiến trình rolling update cụ thể" }, detail: { en: "The slide shows the exact step sequence when going v1→v2 with 16 replicas: v1:16/v2:4 → v1:12/v2:8 → v1:8/v2:12 → v1:4/v2:16 → v1:0/v2:16. Capacity never drops below the desired total, achieving zero downtime.", vi: "Slide cho thấy chuỗi bước chính xác khi chuyển v1→v2 với 16 replica: v1:16/v2:4 → v1:12/v2:8 → v1:8/v2:12 → v1:4/v2:16 → v1:0/v2:16. Capacity không bao giờ tụt dưới tổng mong muốn, đạt zero downtime." } },
    { topic: { en: "kubectl scale and set image as imperative ops", vi: "kubectl scale và set image như thao tác mệnh lệnh" }, detail: { en: "Beyond create deployment, the slide demonstrates scaling (kubectl scale deployment ... --replicas=16) and triggering a new release imperatively via kubectl set image. Setting a new image is what actually spawns the new ReplicaSet.", vi: "Ngoài create deployment, slide minh hoạ scale (kubectl scale deployment ... --replicas=16) và kích hoạt phát hành mới theo kiểu mệnh lệnh qua kubectl set image. Đặt image mới chính là thứ sinh ra ReplicaSet mới." } },
    { topic: { en: "Three submission steps Kubernetes follows", vi: "Ba bước Kubernetes xử lý khi nhận yêu cầu" }, detail: { en: "How Kubernetes works in three steps: (1) you describe the app (what, how many copies, resources); (2) submit to the control plane which schedules, runs and reports status; (3) self-healing replaces anything that fails. This is the mental model behind the declarative approach.", vi: "Cách Kubernetes hoạt động qua ba bước: (1) bạn mô tả app (gì, mấy bản sao, tài nguyên); (2) gửi lên control plane để lên lịch, chạy và báo trạng thái; (3) self-healing thay thế mọi thứ hỏng. Đây là mô hình tư duy nền cho cách tiếp cận khai báo." } },
    { topic: { en: "Cluster hierarchy: Cluster > Node Pool > Node", vi: "Phân cấp: Cluster > Node Pool > Node" }, detail: { en: "The slide makes the hierarchy explicit: a cluster contains one or more node pools, each pool contains nodes of identical config. The key benefit is one cluster (easy management) with multiple pools (right VM for each workload).", vi: "Slide nêu rõ phân cấp: một cluster chứa một hoặc nhiều node pool, mỗi pool chứa các node cùng cấu hình. Lợi ích cốt lõi là một cluster (dễ quản lý) với nhiều pool (đúng VM cho từng workload)." } },
    { topic: { en: "Node-pool scenario: Spot VMs for non-critical work", vi: "Tình huống node pool: Spot VM cho việc không quan trọng" }, detail: { en: "A specific exam scenario: to cut cost on non-time-critical workloads while keeping critical services stable, create two node pools — one with Spot VMs for batch/non-critical, one with standard VMs for critical services.", vi: "Một tình huống thi cụ thể: để giảm chi phí cho workload không gấp mà vẫn giữ dịch vụ quan trọng ổn định, tạo hai node pool — một dùng Spot VM cho batch/không quan trọng, một dùng VM thường cho dịch vụ quan trọng." } },
    { topic: { en: "Pending vs Waiting pods point to different causes", vi: "Pod Pending vs Waiting chỉ về nguyên nhân khác nhau" }, detail: { en: "The troubleshooting scenarios distinguish: a pod that stays Pending most likely cannot be scheduled (insufficient node resources), whereas a pod that stays Waiting most likely failed to pull the image. The symptom narrows the diagnosis.", vi: "Các tình huống khắc phục phân biệt: pod kẹt Pending nhiều khả năng không lên lịch được (thiếu tài nguyên node), còn pod kẹt Waiting nhiều khả năng lỗi kéo image. Triệu chứng giúp thu hẹp chẩn đoán." } },
    { topic: { en: "Shielded GKE nodes use Secure Boot against rootkits", vi: "Shielded GKE node dùng Secure Boot chống rootkit" }, detail: { en: "Shielded nodes use Secure Boot so only clean, verified software starts on the machine, guarding against rootkits — viruses that infect a host before its security software even loads. They are the default on both GKE Autopilot and Standard.", vi: "Shielded node dùng Secure Boot để chỉ phần mềm sạch, đã xác minh được khởi động trên máy, chống rootkit — virus nhiễm host trước cả khi phần mềm bảo mật được nạp. Đây là mặc định trên cả GKE Autopilot và Standard." } },
    { topic: { en: "GKE Sandbox = cage so a breach stays contained", vi: "GKE Sandbox = lồng để vi phạm bị giới hạn" }, detail: { en: "The slide's analogy: GKE Sandbox builds a secure boundary so that if an untrusted application breaks, it only breaks its own sandbox (the cage) and cannot affect the rest of your server or other applications.", vi: "Ẩn dụ của slide: GKE Sandbox tạo ranh giới an toàn để nếu app không tin cậy bị vỡ, nó chỉ vỡ trong sandbox riêng (cái lồng) và không ảnh hưởng phần còn lại của server hay app khác." } },
    { topic: { en: "Policy Controller acts as an admission gatekeeper", vi: "Policy Controller là gatekeeper ở giai đoạn admission" }, detail: { en: "Policy Controller intercepts object-creation requests during the admission phase and rejects any that violate pre-set Constraints (rules) — e.g. preventing unverified images, restricting image repositories, or disallowing public load balancers.", vi: "Policy Controller chặn yêu cầu tạo object trong giai đoạn admission và từ chối những cái vi phạm Constraint (luật) đặt sẵn — vd chặn image chưa xác minh, hạn chế repository image, hoặc cấm load balancer công khai." } },
  ],
  scenarios: [
    { situation: { en: "Which control-plane component handles communication in the cluster — the entry point for kubectl and node traffic?", vi: "Thành phần control plane nào xử lý giao tiếp trong cluster — cổng vào cho kubectl và lưu lượng từ node?" }, answer: { en: "API server", vi: "API server" }, why: { en: "Every kubectl command and node communication hits the API server first; it authenticates, validates and is the single entry point to the control plane.", vi: "Mọi lệnh kubectl và giao tiếp node đều tới API server trước; nó xác thực, kiểm tra và là cổng vào duy nhất của control plane." } },
    { situation: { en: "Which component decides which worker node a new pod is placed on?", vi: "Thành phần nào quyết định pod mới được đặt lên worker node nào?" }, answer: { en: "Scheduler", vi: "Scheduler" }, why: { en: "The scheduler looks at the worker nodes and picks the best healthy, available node for each pod before kubelet pulls the image.", vi: "Scheduler xem các worker node và chọn node khoẻ, sẵn sàng tốt nhất cho mỗi pod trước khi kubelet kéo image." } },
    { situation: { en: "Which distributed database stores the cluster state and the desired state you declared?", vi: "Database phân tán nào lưu trạng thái cluster và trạng thái mong muốn bạn khai báo?" }, answer: { en: "etcd", vi: "etcd" }, why: { en: "When you submit a deployment, the API server stores the desired state in etcd, the distributed database that holds the whole cluster state.", vi: "Khi bạn gửi một deployment, API server lưu trạng thái mong muốn vào etcd, database phân tán giữ toàn bộ trạng thái cluster." } },
    { situation: { en: "You update a Deployment's image from v1 to v2 with many replicas and need zero downtime. What happens and what guarantees it?", vi: "Bạn cập nhật image Deployment từ v1 sang v2 với nhiều replica và cần zero downtime. Điều gì xảy ra và cái gì đảm bảo nó?" }, answer: { en: "Deployment performs a rolling update via a new ReplicaSet", vi: "Deployment thực hiện rolling update qua một ReplicaSet mới" }, why: { en: "The Deployment creates a v2 ReplicaSet and gradually scales v1 down and v2 up (e.g. 16→4, 12→8 …) so capacity never drops below desired — the default rolling-update strategy.", vi: "Deployment tạo ReplicaSet v2 và giảm dần v1, tăng dần v2 (vd 16→4, 12→8 …) để capacity không bao giờ tụt dưới mong muốn — chiến lược rolling update mặc định." } },
    { situation: { en: "You want to cut cost on non-time-critical batch work while keeping critical services stable in the same cluster.", vi: "Bạn muốn giảm chi phí cho batch không gấp mà vẫn giữ dịch vụ quan trọng ổn định trong cùng một cluster." }, answer: { en: "Create two node pools — Spot VM pool for batch, standard VM pool for critical", vi: "Tạo hai node pool — pool Spot VM cho batch, pool VM thường cho dịch vụ quan trọng" }, why: { en: "A node pool groups identical nodes; one cluster can hold multiple pools, so Spot VMs cut batch cost while standard VMs keep critical services stable.", vi: "Node pool nhóm các node giống nhau; một cluster có nhiều pool, nên Spot VM giảm chi phí batch còn VM thường giữ dịch vụ quan trọng ổn định." } },
    { situation: { en: "You need to run GPU-based AI/ML or video workloads alongside normal workloads in one cluster.", vi: "Bạn cần chạy workload AI/ML hoặc video dùng GPU cùng với workload thường trong một cluster." }, answer: { en: "Create a GPU-enabled node pool (normal workloads on a standard pool)", vi: "Tạo node pool có GPU (workload thường chạy trên pool standard)" }, why: { en: "Different workloads need different hardware; a dedicated GPU/TPU node pool runs the ML/video work efficiently while standard nodes serve the rest.", vi: "Workload khác nhau cần phần cứng khác nhau; node pool GPU/TPU riêng chạy việc ML/video hiệu quả còn node standard phục vụ phần còn lại." } },
    { situation: { en: "You need high availability for the GKE control plane itself, not just the worker nodes.", vi: "Bạn cần độ sẵn sàng cao cho chính control plane của GKE, không chỉ worker node." }, answer: { en: "Use a regional cluster", vi: "Dùng regional cluster" }, why: { en: "A regional cluster replicates the control plane across multiple zones (worker nodes are multi-zonal too) for HA; Autopilot clusters are always regional.", vi: "Regional cluster nhân bản control plane qua nhiều zone (worker node cũng đa zone) để HA; cluster Autopilot luôn regional." } },
    { situation: { en: "A new deployment's pods are stuck in ImagePullBackOff. What do you check first?", vi: "Pod của deployment mới kẹt ở ImagePullBackOff. Bạn kiểm tra đầu tiên điều gì?" }, answer: { en: "Image name/tag, image exists in registry, node SA registry access", vi: "Tên/tag image, image có trong registry, quyền registry của SA node" }, why: { en: "ImagePullBackOff means Kubernetes cannot pull the image: verify the name/tag, confirm it exists in the registry, and check the node service account has Artifact Registry access.", vi: "ImagePullBackOff nghĩa là Kubernetes không kéo được image: kiểm tra tên/tag, xác nhận nó có trong registry, và xem service account của node có quyền Artifact Registry." } },
    { situation: { en: "A container starts then crashes and restarts repeatedly (CrashLoopBackOff). How do you diagnose it?", vi: "Một container khởi động rồi crash và restart liên tục (CrashLoopBackOff). Bạn chẩn đoán thế nào?" }, answer: { en: "kubectl logs and kubectl exec into the pod", vi: "kubectl logs và kubectl exec vào pod" }, why: { en: "CrashLoopBackOff is an app-level startup failure; read the container output with kubectl logs and inspect from inside with kubectl exec to find the cause.", vi: "CrashLoopBackOff là lỗi khởi động ở mức app; đọc output container bằng kubectl logs và xem từ bên trong bằng kubectl exec để tìm nguyên nhân." } },
    { situation: { en: "Your pod stays in Pending status and is never scheduled. What is the most likely cause?", vi: "Pod của bạn kẹt ở trạng thái Pending và không bao giờ được lên lịch. Nguyên nhân nhiều khả năng nhất là gì?" }, answer: { en: "Insufficient resources/nodes (Unschedulable)", vi: "Thiếu tài nguyên/node (Unschedulable)" }, why: { en: "A Pending pod usually cannot be scheduled — check cluster resource availability and the pod's resource requests/limits; add nodes or lower requests.", vi: "Pod Pending thường không lên lịch được — kiểm tra tài nguyên cluster và resource request/limit của pod; thêm node hoặc giảm request." } },
    { situation: { en: "Your pod stays in Waiting status. What is the most likely cause?", vi: "Pod của bạn kẹt ở trạng thái Waiting. Nguyên nhân nhiều khả năng nhất là gì?" }, answer: { en: "Failure to pull the image", vi: "Lỗi kéo image" }, why: { en: "A Waiting pod most often signals an image-pull problem (wrong tag/name or no registry access), distinct from Pending which points to scheduling.", vi: "Pod Waiting thường báo lỗi kéo image (sai tag/tên hoặc thiếu quyền registry), khác với Pending vốn chỉ về lập lịch." } },
    { situation: { en: "You must run untrusted third-party containers securely, isolated from the rest of the cluster.", vi: "Bạn phải chạy container bên thứ ba không tin cậy một cách an toàn, cô lập khỏi phần còn lại của cluster." }, answer: { en: "Enable GKE Sandbox", vi: "Bật GKE Sandbox" }, why: { en: "GKE Sandbox builds a secure boundary (a cage) so a compromised untrusted app can only break its own sandbox, not the node or other apps.", vi: "GKE Sandbox tạo ranh giới an toàn (cái lồng) để app không tin cậy bị xâm phạm chỉ vỡ trong sandbox riêng, không ảnh hưởng node hay app khác." } },
    { situation: { en: "You need sensitive workloads encrypted even while being processed in memory (data in use).", vi: "Bạn cần workload nhạy cảm được mã hoá ngay cả khi đang xử lý trong bộ nhớ (data in use)." }, answer: { en: "Use Confidential GKE nodes", vi: "Dùng Confidential GKE nodes" }, why: { en: "Confidential nodes run on Confidential VMs with in-memory encryption, protecting data in use — for highly sensitive workloads.", vi: "Confidential node chạy trên Confidential VM với mã hoá trong bộ nhớ, bảo vệ data in use — cho workload rất nhạy cảm." } },
    { situation: { en: "You want to manage Google Cloud resources like Pub/Sub or Cloud SQL using Kubernetes YAML manifests.", vi: "Bạn muốn quản tài nguyên Google Cloud như Pub/Sub hay Cloud SQL bằng manifest YAML của Kubernetes." }, answer: { en: "Use Config Connector", vi: "Dùng Config Connector" }, why: { en: "Config Connector is a Kubernetes add-on that lets you define and manage Google Cloud resources through Kubernetes YAML and tooling.", vi: "Config Connector là add-on Kubernetes cho phép định nghĩa và quản tài nguyên Google Cloud qua YAML và công cụ Kubernetes." } },
    { situation: { en: "Your org wants all clusters to automatically apply configuration committed to a Git repo (GitOps).", vi: "Tổ chức của bạn muốn mọi cluster tự áp config được commit vào một Git repo (GitOps)." }, answer: { en: "Use Config Sync", vi: "Dùng Config Sync" }, why: { en: "Config Sync implements GitOps: a Git repo is the single source of truth and changes are auto-synced to all clusters. (Config Connector instead manages GCP resources.)", vi: "Config Sync hiện thực GitOps: Git repo là nguồn chân lý duy nhất và thay đổi tự đồng bộ tới mọi cluster. (Config Connector thì quản tài nguyên GCP.)" } },
    { situation: { en: "You must block object-creation requests that violate rules — e.g. unverified images or public load balancers.", vi: "Bạn phải chặn yêu cầu tạo object vi phạm luật — vd image chưa xác minh hoặc load balancer công khai." }, answer: { en: "Use Policy Controller (Constraints)", vi: "Dùng Policy Controller (Constraint)" }, why: { en: "Policy Controller is an admission gatekeeper: it intercepts creation requests and rejects any that violate your pre-set Constraints.", vi: "Policy Controller là gatekeeper ở giai đoạn admission: nó chặn yêu cầu tạo và từ chối cái vi phạm Constraint đặt sẵn." } },
    { situation: { en: "Only trusted, signed/verified container images may be deployed to your GKE cluster.", vi: "Chỉ image container tin cậy, đã ký/xác minh mới được deploy lên cluster GKE." }, answer: { en: "Use Binary Authorization", vi: "Dùng Binary Authorization" }, why: { en: "Binary Authorization checks each image is signed/verified by trusted authorities before deployment, preventing unapproved or vulnerable images.", vi: "Binary Authorization kiểm tra mỗi image đã được ký/xác minh bởi bên tin cậy trước khi deploy, ngăn image chưa duyệt hoặc dễ tổn thương." } },
    { situation: { en: "Your production cluster must receive stable Kubernetes upgrades automatically.", vi: "Cluster production của bạn phải nhận bản nâng cấp Kubernetes ổn định một cách tự động." }, answer: { en: "Use the Stable release channel with node auto-upgrade", vi: "Dùng release channel Stable với node auto-upgrade" }, why: { en: "The Stable channel prioritizes stability over new features and, with node auto-upgrade, keeps production nodes on stable Kubernetes versions automatically.", vi: "Channel Stable ưu tiên ổn định hơn tính năng mới và, cùng node auto-upgrade, giữ node production ở phiên bản Kubernetes ổn định một cách tự động." } },
  ],
  slideLink: SLIDE,
  title: {
    en: "Digging Deeper into Kubernetes",
    vi: "Đào sâu vào Kubernetes",
  },
  summary: {
    en: "GKE is the most heavily tested service across Google Cloud certifications. This section deepens the model. Deployment vs ReplicaSet: a ReplicaSet keeps a fixed number of pods of ONE version running (recreates failed pods); a Deployment manages ALL versions and handles zero-downtime releases by gradually scaling down the old ReplicaSet and scaling up the new one (default strategy = rolling update). A Pod is the smallest deployable unit and can hold one or more containers (sidecar/helper patterns) that share network, IP and volumes; pods are ephemeral (new IP on recreate). Physical architecture: the control plane (master) runs the API server (entry point for all commands), scheduler (chooses worker node), controller manager (runs node/replication/deployment/cloud controllers to maintain desired state) and etcd (distributed DB storing cluster/desired state); worker nodes run kubelet (talks to master) and a container runtime. Node pools group nodes of identical config (e.g. GPU pool for ML, spot pool for cheap batch). GKE cluster types: zonal, regional (control plane replicated across zones = HA; Autopilot is always regional), private, confidential, alpha. Troubleshooting: ImagePullBackOff (bad image/tag or no registry access), CrashLoopBackOff (use kubectl logs / exec), pod Pending/Unschedulable (insufficient resources/nodes); kubectl describe pod gives full status + events. Best practices/advanced: Shielded GKE nodes (Secure Boot, anti-rootkit, default), release channels (Rapid/Regular/Stable — use Stable for prod), Confidential nodes (encrypt data in use), GKE Sandbox (isolate untrusted code), Config Connector (manage GCP resources via K8s YAML), Config Sync (GitOps), Policy Controller (gatekeeper rules), Binary Authorization (only trusted/signed images).",
    vi: "GKE là dịch vụ được hỏi nhiều nhất trong các chứng chỉ Google Cloud. Section này đào sâu mô hình. Deployment vs ReplicaSet: ReplicaSet giữ số pod cố định cho MỘT phiên bản (tạo lại pod hỏng); Deployment quản lý MỌI phiên bản và lo phát hành không downtime bằng cách giảm dần ReplicaSet cũ và tăng dần ReplicaSet mới (chiến lược mặc định = rolling update). Pod là đơn vị triển khai nhỏ nhất, chứa một hoặc nhiều container (mẫu sidecar/helper) chia sẻ network, IP và volume; pod là ephemeral (IP mới khi tạo lại). Kiến trúc vật lý: control plane (master) chạy API server (cổng vào mọi lệnh), scheduler (chọn worker node), controller manager (chạy node/replication/deployment/cloud controller để giữ desired state) và etcd (DB phân tán lưu trạng thái cluster/mong muốn); worker node chạy kubelet (giao tiếp master) và container runtime. Node pool nhóm các node cùng cấu hình (vd pool GPU cho ML, pool spot cho batch rẻ). Loại cluster GKE: zonal, regional (control plane nhân bản qua nhiều zone = HA; Autopilot luôn regional), private, confidential, alpha. Khắc phục sự cố: ImagePullBackOff (sai image/tag hoặc thiếu quyền registry), CrashLoopBackOff (dùng kubectl logs / exec), pod Pending/Unschedulable (thiếu tài nguyên/node); kubectl describe pod cho trạng thái + sự kiện đầy đủ. Best practice/nâng cao: Shielded GKE nodes (Secure Boot, chống rootkit, mặc định), release channel (Rapid/Regular/Stable — prod dùng Stable), Confidential nodes (mã hoá data in use), GKE Sandbox (cô lập code không tin cậy), Config Connector (quản tài nguyên GCP bằng K8s YAML), Config Sync (GitOps), Policy Controller (gatekeeper), Binary Authorization (chỉ image tin cậy/đã ký).",
  },
  simpleExplain: {
    en: `Think of your app like a class of students. A Pod is one student. A ReplicaSet is a teacher who makes sure there are always, say, 16 students of "version 1" in the room — if one leaves, she brings in another. A Deployment is the principal who manages the whole switch when you upgrade from "version 1" to "version 2."
The clever part is how the upgrade happens with no empty classroom. The principal doesn't kick all 16 old students out at once. She swaps a few at a time: send 4 new students in, take 4 old ones out, repeat — so the room stays full the whole time. That smooth swap is a rolling update, and it means users never see the app go down.
Behind the scenes there's a control room (the control plane). The API server is the front door where every request comes in. The scheduler decides which "classroom" (worker machine) each student goes to. etcd is the notebook that writes down everything you asked for.
When things break, the error name is a clue. "ImagePullBackOff" means Kubernetes can't even find your app's recipe (wrong name or no permission). "CrashLoopBackOff" means the app starts then keeps falling over — so you read its diary with kubectl logs to see why.`,
    vi: `Hãy xem ứng dụng của bạn như một lớp học. Pod là một học sinh. ReplicaSet là cô giáo luôn đảm bảo trong phòng có đủ, ví dụ 16 học sinh "phiên bản 1" — ai rời đi thì cô dẫn người khác vào. Deployment là thầy hiệu trưởng quản lý cả việc chuyển đổi khi bạn nâng cấp từ "phiên bản 1" lên "phiên bản 2".
Điểm hay là cách nâng cấp mà phòng học không bao giờ trống. Hiệu trưởng không đuổi cả 16 học sinh cũ ra cùng lúc. Thầy đổi từng nhóm nhỏ: cho 4 học sinh mới vào, đưa 4 người cũ ra, cứ thế lặp lại — nên phòng luôn đủ người. Việc đổi êm ái đó gọi là rolling update, nghĩa là người dùng không bao giờ thấy ứng dụng bị sập.
Ở hậu trường có một phòng điều khiển (control plane). API server là cửa chính nơi mọi yêu cầu đi vào. Scheduler quyết định mỗi học sinh vào "phòng học" (máy worker) nào. etcd là cuốn sổ ghi lại tất cả những gì bạn yêu cầu.
Khi hỏng, tên lỗi là manh mối. "ImagePullBackOff" nghĩa là Kubernetes không tìm được cả "công thức" của app (sai tên hoặc không có quyền). "CrashLoopBackOff" nghĩa là app khởi động rồi cứ ngã liên tục — nên bạn đọc "nhật ký" của nó bằng kubectl logs để biết vì sao.`,
  },
  deepDive: {
    what: {
      en: "This section goes deeper into how Kubernetes actually works. A Pod is the smallest deployable unit (one or more containers); a ReplicaSet keeps a fixed number of pods of ONE version running; a Deployment manages ReplicaSets across ALL versions and handles releases. The control plane is made of the API server, scheduler, controller manager and etcd, while worker nodes run kubelet and a container runtime.",
      vi: "Section này đào sâu vào cách Kubernetes thực sự hoạt động. Pod là đơn vị triển khai nhỏ nhất (một hoặc nhiều container); ReplicaSet giữ một số pod cố định của MỘT phiên bản; Deployment quản các ReplicaSet qua MỌI phiên bản và lo phát hành. Control plane gồm API server, scheduler, controller manager và etcd, còn worker node chạy kubelet và một container runtime.",
    },
    why: {
      en: "GKE is the most heavily tested service across Google Cloud certifications, so you must know the moving parts. Understanding the Deployment/ReplicaSet/Pod split explains how zero-downtime rolling updates happen. Knowing each control-plane component lets you map exam keywords to answers and diagnose failures fast, instead of guessing when a pod is stuck.",
      vi: "GKE là dịch vụ được hỏi nhiều nhất trong các chứng chỉ Google Cloud, nên bạn phải nắm các thành phần. Hiểu sự phân chia Deployment/ReplicaSet/Pod giải thích cách rolling update không downtime xảy ra. Biết từng thành phần control plane giúp bạn ánh xạ từ khoá đề thi sang đáp án và chẩn đoán lỗi nhanh, thay vì đoán mò khi một pod bị kẹt.",
    },
    when: {
      en: "Use a Deployment for stateless apps that need rolling releases and self-healing. Use node pools to mix hardware in one cluster (GPU pool for ML, Spot pool for cheap batch). Choose a regional cluster when you need control-plane HA. Reach for security features by scenario: Sandbox for untrusted code, Confidential nodes for data-in-use, Binary Authorization for trusted images. Do not use Alpha clusters in production.",
      vi: "Dùng Deployment cho app stateless cần rolling release và tự phục hồi. Dùng node pool để trộn phần cứng trong một cluster (pool GPU cho ML, pool Spot cho batch rẻ). Chọn regional cluster khi cần HA cho control plane. Chọn tính năng bảo mật theo tình huống: Sandbox cho code không tin cậy, Confidential nodes cho data-in-use, Binary Authorization cho image tin cậy. Không dùng cluster Alpha cho production.",
    },
    how: {
      en: "Update a release with kubectl set image, which spawns a new ReplicaSet and rolls pods over gradually (e.g. v1:16/v2:4 → … → v1:0/v2:16) so capacity never drops. Diagnose problems with kubectl describe pod (state + events), kubectl logs and kubectl exec. The background flow of a deploy is: kubectl → API server → etcd → deployment controller → ReplicaSet → scheduler → kubelet pulls the image.",
      vi: "Cập nhật phát hành bằng kubectl set image, lệnh này sinh ra một ReplicaSet mới và chuyển pod dần dần (vd v1:16/v2:4 → … → v1:0/v2:16) để capacity không bao giờ tụt. Chẩn đoán sự cố bằng kubectl describe pod (trạng thái + sự kiện), kubectl logs và kubectl exec. Luồng hậu trường của một deploy là: kubectl → API server → etcd → deployment controller → ReplicaSet → scheduler → kubelet kéo image.",
    },
    examples: [
      { en: "You change the image from v1 to v2 on a 16-replica Deployment; it creates a v2 ReplicaSet and shifts traffic 4 at a time for zero downtime (rolling update).", vi: "Bạn đổi image từ v1 sang v2 trên Deployment 16 replica; nó tạo ReplicaSet v2 và chuyển 4 pod mỗi lần để không downtime (rolling update)." },
      { en: "A pod stuck in ImagePullBackOff means a wrong image name/tag or the node service account lacks registry access.", vi: "Pod kẹt ở ImagePullBackOff nghĩa là sai tên/tag image hoặc service account của node thiếu quyền truy cập registry." },
      { en: "A pod in CrashLoopBackOff keeps crashing on startup; you read kubectl logs and kubectl exec into it to find the app-level cause.", vi: "Pod CrashLoopBackOff cứ crash khi khởi động; bạn đọc kubectl logs và kubectl exec vào trong để tìm nguyên nhân ở mức app." },
      { en: "You create two node pools — a Spot VM pool for non-critical batch and a standard pool for critical services — to cut cost in one cluster.", vi: "Bạn tạo hai node pool — pool Spot VM cho batch không quan trọng và pool thường cho dịch vụ quan trọng — để giảm chi phí trong một cluster." },
      { en: "To run untrusted third-party containers safely you enable GKE Sandbox, so a breach stays inside its own cage and cannot affect other apps.", vi: "Để chạy container bên thứ ba không tin cậy an toàn, bạn bật GKE Sandbox, để vi phạm chỉ nằm trong lồng riêng và không ảnh hưởng app khác." },
    ],
  },
  objectives: [
    { en: "Explain the difference between Deployment, ReplicaSet and Pod, and how rolling updates work.", vi: "Giải thích khác biệt giữa Deployment, ReplicaSet và Pod, và cách rolling update hoạt động." },
    { en: "Describe why a pod can have multiple containers (sidecar/helper) and that pods are ephemeral.", vi: "Mô tả vì sao pod có thể có nhiều container (sidecar/helper) và pod là ephemeral." },
    { en: "Name the control-plane components (API server, scheduler, controller manager, etcd) and worker-node components (kubelet, container runtime).", vi: "Kể tên thành phần control plane (API server, scheduler, controller manager, etcd) và worker node (kubelet, container runtime)." },
    { en: "Use node pools and choose GKE cluster types (zonal vs regional, private, confidential, alpha).", vi: "Dùng node pool và chọn loại cluster GKE (zonal vs regional, private, confidential, alpha)." },
    { en: "Troubleshoot common errors (ImagePullBackOff, CrashLoopBackOff, Pending/Unschedulable) with kubectl logs/describe.", vi: "Khắc phục lỗi thường gặp (ImagePullBackOff, CrashLoopBackOff, Pending/Unschedulable) bằng kubectl logs/describe." },
    { en: "Map GKE security/advanced features to scenarios (Shielded/Confidential nodes, Sandbox, Config Connector/Sync, Policy Controller, Binary Authorization, release channels).", vi: "Ánh xạ tính năng bảo mật/nâng cao GKE vào tình huống (Shielded/Confidential nodes, Sandbox, Config Connector/Sync, Policy Controller, Binary Authorization, release channel)." },
  ],
  keyConcepts: [
    { term: "ReplicaSet", en: "Ensures the right number of pods for ONE version are always running; recreates failed pods. One version = one ReplicaSet. Updating a deployment creates a NEW ReplicaSet.", vi: "Đảm bảo đúng số pod của MỘT phiên bản luôn chạy; tạo lại pod hỏng. Một phiên bản = một ReplicaSet. Cập nhật deployment tạo ReplicaSet MỚI." },
    { term: "Deployment", en: "Manages ReplicaSets across ALL versions and handles releases. Default release strategy = rolling update (gradually scale down old RS, scale up new RS → zero downtime).", vi: "Quản lý các ReplicaSet qua MỌI phiên bản và lo phát hành. Chiến lược mặc định = rolling update (giảm dần RS cũ, tăng dần RS mới → không downtime)." },
    { term: "Pod (multi-container, ephemeral)", en: "Smallest deployable unit; can run 1+ containers (sidecar for logging/tracing/monitoring, helper, tightly-coupled tasks) sharing network/IP/ports/volumes. Ephemeral: gets a new IP when recreated. States: Pending, Running, Succeeded, Failed, Unknown.", vi: "Đơn vị triển khai nhỏ nhất; chạy 1+ container (sidecar cho logging/tracing/monitoring, helper, tác vụ gắn chặt) chia sẻ network/IP/port/volume. Ephemeral: IP mới khi tạo lại. Trạng thái: Pending, Running, Succeeded, Failed, Unknown." },
    { term: "Control plane components", en: "API server (entry point for all kubectl/node comms), scheduler (picks best worker node for a pod), controller manager (runs core controllers to keep desired state), etcd (distributed DB storing cluster + desired state).", vi: "API server (cổng vào mọi giao tiếp kubectl/node), scheduler (chọn worker node tốt nhất cho pod), controller manager (chạy các controller cốt lõi giữ desired state), etcd (DB phân tán lưu trạng thái cluster + mong muốn)." },
    { term: "Worker node components", en: "kubelet (manages communication with the master) and the container runtime/engine (actually runs the pods/containers).", vi: "kubelet (quản giao tiếp với master) và container runtime/engine (thực sự chạy pod/container)." },
    { term: "Controllers (controller manager)", en: "Node controller (monitors node health, reschedules workloads), replication controller (keeps pod count → implements ReplicaSet), deployment controller (release management), cloud controller manager (talks to cloud APIs, e.g. creates LB / persistent disk).", vi: "Node controller (giám sát node, reschedule workload), replication controller (giữ số pod → hiện thực ReplicaSet), deployment controller (quản phát hành), cloud controller manager (gọi API cloud, vd tạo LB / persistent disk)." },
    { term: "Node pool", en: "A group of worker nodes with identical config in a cluster. Create separate pools for different needs: GPU/TPU pool for ML, compute-optimized for CPU-heavy, memory-optimized, spot-VM pool for cheap non-critical/batch.", vi: "Nhóm worker node cùng cấu hình trong cluster. Tạo pool riêng theo nhu cầu: pool GPU/TPU cho ML, compute-optimized cho CPU nặng, memory-optimized, pool spot-VM cho batch/không quan trọng giá rẻ." },
    { term: "GKE cluster types", en: "Zonal (single-zone control plane; nodes in 1 or multiple zones), Regional (control plane replicated across zones = HA; nodes multi-zonal; Autopilot is always regional), Private (nodes have only internal IPs), Confidential node pool (encrypt data in use), Alpha (pre-GA features, NOT for production).", vi: "Zonal (control plane một zone; node ở 1 hoặc nhiều zone), Regional (control plane nhân bản qua zone = HA; node đa zone; Autopilot luôn regional), Private (node chỉ IP nội bộ), Confidential node pool (mã hoá data in use), Alpha (tính năng tiền GA, KHÔNG cho production)." },
    { term: "Troubleshooting + kubectl describe", en: "ImagePullBackOff/ErrImagePull = bad image name/tag or node SA lacks registry access. CrashLoopBackOff = container keeps crashing → kubectl logs / kubectl exec. Pending/Unschedulable = insufficient resources/nodes. kubectl describe pod = full state + events.", vi: "ImagePullBackOff/ErrImagePull = sai tên/tag image hoặc SA node thiếu quyền registry. CrashLoopBackOff = container crash liên tục → kubectl logs / kubectl exec. Pending/Unschedulable = thiếu tài nguyên/node. kubectl describe pod = trạng thái + sự kiện đầy đủ." },
  ],
  handsOn: [
    { en: "Create a v1 deployment, then update its image to v2 and watch the rolling update create a new ReplicaSet.", vi: "Tạo deployment v1, rồi đổi image sang v2 và xem rolling update tạo ReplicaSet mới.", cmd: "kubectl create deployment hello-world-rest-api --image=in28min/hello-world-rest-api:0.0.1.RELEASE --replicas=2\nkubectl set image deployment/hello-world-rest-api hello-world-rest-api=in28min/hello-world-rest-api:0.0.2.RELEASE\nkubectl get rs --watch" },
    { en: "Inspect pods, ReplicaSets and pod IPs (and confirm a new pod gets a new IP after deletion).", vi: "Kiểm tra pod, ReplicaSet và IP pod (xác nhận pod mới có IP mới sau khi xoá).", cmd: "kubectl get pods -o wide\nkubectl get rs -o wide\nkubectl delete pod <pod-name>" },
    { en: "Troubleshoot a deployment using a non-existent image tag.", vi: "Khắc phục deployment dùng tag image không tồn tại.", cmd: "kubectl create deployment broken --image=in28min/hello-world-rest-api:0.0.10.RELEASE\nkubectl get pods\nkubectl describe pod <pod-name>" },
    { en: "Read container logs and run a command inside a crashing pod.", vi: "Đọc log container và chạy lệnh bên trong pod đang crash.", cmd: "kubectl logs <pod-name>\nkubectl exec -it <pod-name> -- /bin/sh" },
  ],
  examTips: [
    { en: "Object roles: ReplicaSet = keep N pods of ONE version; Deployment = manage all versions + releases (default = rolling update); Service = stable IP/DNS + load balance. 'Background of create deployment': kubectl → API server → etcd → deployment controller → ReplicaSet → scheduler → kubelet pulls image.", vi: "Vai trò: ReplicaSet = giữ N pod của MỘT phiên bản; Deployment = quản mọi phiên bản + phát hành (mặc định = rolling update); Service = IP/DNS ổn định + cân bằng tải. 'Hậu trường create deployment': kubectl → API server → etcd → deployment controller → ReplicaSet → scheduler → kubelet kéo image." },
    { en: "Control-plane keywords → component: 'handles communication / entry point' = API server; 'decides pod placement' = scheduler; 'distributed DB / cluster state' = etcd; 'keeps right number of pods' = (replication controller →) ReplicaSet; 'manages releases' = Deployment.", vi: "Từ khoá control plane → thành phần: 'xử lý giao tiếp / cổng vào' = API server; 'quyết định đặt pod' = scheduler; 'DB phân tán / trạng thái cluster' = etcd; 'giữ đúng số pod' = (replication controller →) ReplicaSet; 'quản phát hành' = Deployment." },
    { en: "Errors: ImagePullBackOff/waiting → image name/tag or registry access; CrashLoopBackOff → app keeps crashing (kubectl logs); Pending/Unschedulable → not enough resources/nodes. Always kubectl describe pod first.", vi: "Lỗi: ImagePullBackOff/waiting → tên/tag image hoặc quyền registry; CrashLoopBackOff → app crash liên tục (kubectl logs); Pending/Unschedulable → thiếu tài nguyên/node. Luôn kubectl describe pod trước." },
    { en: "Security/advanced keyword → feature: 'data in use / in-memory encryption' = Confidential nodes; 'untrusted/third-party code isolation' = GKE Sandbox; 'manage GCP resources (PubSub/Cloud SQL) via K8s YAML' = Config Connector; 'apply Git repo config to all clusters / GitOps' = Config Sync; 'block unverified images / enforce rules' = Policy Controller; 'only signed/trusted images deploy' = Binary Authorization; 'production stable auto-upgrades' = release channel Stable.", vi: "Từ khoá bảo mật/nâng cao → tính năng: 'data in use / mã hoá trong bộ nhớ' = Confidential nodes; 'cô lập code không tin cậy/bên thứ ba' = GKE Sandbox; 'quản tài nguyên GCP (PubSub/Cloud SQL) bằng K8s YAML' = Config Connector; 'áp config từ Git repo cho mọi cluster / GitOps' = Config Sync; 'chặn image chưa xác minh / áp luật' = Policy Controller; 'chỉ image đã ký/tin cậy mới deploy' = Binary Authorization; 'production tự nâng cấp ổn định' = release channel Stable." },
  ],
  mindmap: {
    en: `# Digging Deeper into Kubernetes
## Logical objects
- Deployment: manages all versions + releases (rolling update default)
- ReplicaSet: keep N pods of ONE version
- Pod: smallest unit, 1+ containers, ephemeral
  - Sidecar / helper / tightly-coupled
  - Shares network/IP/volumes
  - States: Pending/Running/Succeeded/Failed/Unknown
## Control plane (master)
- API server (entry point)
- Scheduler (pod placement)
- Controller manager
  - Node / Replication / Deployment / Cloud controllers
- etcd (distributed DB, desired state)
## Worker node
- kubelet (talks to master)
- Container runtime (runs pods)
## Node pools
- Group of identical nodes
- GPU/TPU, compute-opt, memory-opt, spot
## Cluster types
- Zonal (single-zone control plane)
- Regional (HA control plane; Autopilot always regional)
- Private (internal IPs only)
- Confidential (encrypt data in use)
- Alpha (pre-GA, not prod)
## Troubleshooting
- ImagePullBackOff → image/tag/registry
- CrashLoopBackOff → logs / exec
- Pending/Unschedulable → resources/nodes
- kubectl describe pod → state + events
## Security & advanced
- Shielded nodes (Secure Boot, default)
- Release channels: Rapid/Regular/Stable (prod=Stable)
- Confidential nodes / GKE Sandbox
- Config Connector / Config Sync (GitOps)
- Policy Controller / Binary Authorization`,
    vi: `# Đào sâu vào Kubernetes
## Đối tượng logic
- Deployment: quản mọi phiên bản + phát hành (mặc định rolling update)
- ReplicaSet: giữ N pod của MỘT phiên bản
- Pod: đơn vị nhỏ nhất, 1+ container, ephemeral
  - Sidecar / helper / gắn chặt
  - Chia sẻ network/IP/volume
  - Trạng thái: Pending/Running/Succeeded/Failed/Unknown
## Control plane (master)
- API server (cổng vào)
- Scheduler (đặt pod)
- Controller manager
  - Node / Replication / Deployment / Cloud controller
- etcd (DB phân tán, desired state)
## Worker node
- kubelet (giao tiếp master)
- Container runtime (chạy pod)
## Node pool
- Nhóm các node giống nhau
- GPU/TPU, compute-opt, memory-opt, spot
## Loại cluster
- Zonal (control plane một zone)
- Regional (control plane HA; Autopilot luôn regional)
- Private (chỉ IP nội bộ)
- Confidential (mã hoá data in use)
- Alpha (tiền GA, không cho prod)
## Khắc phục sự cố
- ImagePullBackOff → image/tag/registry
- CrashLoopBackOff → logs / exec
- Pending/Unschedulable → tài nguyên/node
- kubectl describe pod → trạng thái + sự kiện
## Bảo mật & nâng cao
- Shielded nodes (Secure Boot, mặc định)
- Release channel: Rapid/Regular/Stable (prod=Stable)
- Confidential nodes / GKE Sandbox
- Config Connector / Config Sync (GitOps)
- Policy Controller / Binary Authorization`,
  },
  comparison: {
    title: { en: "Deployment vs ReplicaSet vs Pod vs Service", vi: "Deployment vs ReplicaSet vs Pod vs Service" },
    columns: [
      { en: "Object", vi: "Đối tượng" },
      { en: "Role", vi: "Vai trò" },
      { en: "Key fact", vi: "Điểm cốt lõi" },
    ],
    rows: [
      { cells: [{ en: "Deployment", vi: "Deployment" }, { en: "Manages ReplicaSets across all versions; handles releases", vi: "Quản các ReplicaSet qua mọi phiên bản; lo phát hành" }, { en: "Default strategy = rolling update (zero downtime)", vi: "Mặc định = rolling update (không downtime)" }] },
      { cells: [{ en: "ReplicaSet", vi: "ReplicaSet" }, { en: "Keeps a fixed number of pods of ONE version running", vi: "Giữ số pod cố định của MỘT phiên bản" }, { en: "One version = one ReplicaSet; recreates failed pods", vi: "Một phiên bản = một ReplicaSet; tạo lại pod hỏng" }] },
      { cells: [{ en: "Pod", vi: "Pod" }, { en: "Smallest deployable unit; runs 1+ containers", vi: "Đơn vị triển khai nhỏ nhất; chạy 1+ container" }, { en: "Ephemeral — gets a new IP when recreated", vi: "Ephemeral — IP mới khi tạo lại" }] },
      { cells: [{ en: "Service", vi: "Service" }, { en: "Stable IP/DNS exposing pods; load-balances", vi: "IP/DNS ổn định expose pod; cân bằng tải" }, { en: "Routes to pods by labels; not tied to one deployment", vi: "Định tuyến theo label; không gắn chặt một deployment" }] },
    ],
  },
  quiz: [
    {
      q: { en: "You update a Deployment's image from v1 to v2. What happens in the background?", vi: "Bạn cập nhật image Deployment từ v1 sang v2. Hậu trường xảy ra gì?" },
      options: [
        { en: "All pods are replaced instantly", vi: "Mọi pod bị thay ngay lập tức" },
        { en: "A new ReplicaSet (v2) is created; the deployment gradually scales down v1 and up v2", vi: "ReplicaSet mới (v2) được tạo; deployment giảm dần v1, tăng dần v2" },
        { en: "The Service creates the new pods", vi: "Service tạo các pod mới" },
        { en: "etcd recreates the cluster", vi: "etcd tạo lại cluster" },
      ],
      answer: 1,
      explain: { en: "Default strategy is rolling update: a new ReplicaSet is created and the Deployment scales old down / new up for zero downtime.", vi: "Mặc định là rolling update: tạo ReplicaSet mới, Deployment giảm cũ / tăng mới để không downtime." },
    },
    {
      q: { en: "Which control-plane component decides which worker node a pod is placed on?", vi: "Thành phần control plane nào quyết định pod được đặt lên worker node nào?" },
      options: [
        { en: "API server", vi: "API server" },
        { en: "etcd", vi: "etcd" },
        { en: "Scheduler", vi: "Scheduler" },
        { en: "kubelet", vi: "kubelet" },
      ],
      answer: 2,
      explain: { en: "The scheduler picks the best healthy node; the API server is the entry point, etcd stores state, kubelet runs on nodes.", vi: "Scheduler chọn node khoẻ tốt nhất; API server là cổng vào, etcd lưu trạng thái, kubelet chạy trên node." },
    },
    {
      q: { en: "A new deployment shows pods stuck in ImagePullBackOff. What should you check FIRST?", vi: "Deployment mới có pod kẹt ở ImagePullBackOff. Bạn kiểm tra ĐẦU TIÊN điều gì?" },
      options: [
        { en: "The Service type", vi: "Loại Service" },
        { en: "The image name/tag and node service-account registry access", vi: "Tên/tag image và quyền truy cập registry của service account node" },
        { en: "The HPA configuration", vi: "Cấu hình HPA" },
        { en: "The etcd database", vi: "Database etcd" },
      ],
      answer: 1,
      explain: { en: "ImagePullBackOff = Kubernetes can't pull the image: wrong name/tag or the node SA lacks registry (Artifact Registry) access.", vi: "ImagePullBackOff = không kéo được image: sai tên/tag hoặc SA node thiếu quyền registry (Artifact Registry)." },
    },
    {
      q: { en: "You need to run untrusted third-party containers securely, isolated from the rest of the cluster. Which feature?", vi: "Bạn cần chạy container bên thứ ba không tin cậy một cách an toàn, cô lập khỏi phần còn lại của cluster. Tính năng nào?" },
      options: [
        { en: "Confidential GKE nodes", vi: "Confidential GKE nodes" },
        { en: "Binary Authorization", vi: "Binary Authorization" },
        { en: "GKE Sandbox", vi: "GKE Sandbox" },
        { en: "Config Sync", vi: "Config Sync" },
      ],
      answer: 2,
      explain: { en: "GKE Sandbox builds a secure boundary so a compromised app can't affect the rest of the node. Confidential = encrypt data in use; Binary Authorization = only signed images.", vi: "GKE Sandbox tạo ranh giới an toàn để app bị xâm phạm không ảnh hưởng node khác. Confidential = mã hoá data in use; Binary Authorization = chỉ image đã ký." },
    },
    {
      q: { en: "You want all GKE clusters to automatically apply configuration committed to a Git repo (GitOps). Which feature?", vi: "Bạn muốn mọi cluster GKE tự áp config được commit vào Git repo (GitOps). Tính năng nào?" },
      options: [
        { en: "Config Connector", vi: "Config Connector" },
        { en: "Config Sync", vi: "Config Sync" },
        { en: "Policy Controller", vi: "Policy Controller" },
        { en: "Node pools", vi: "Node pool" },
      ],
      answer: 1,
      explain: { en: "Config Sync = GitOps: changes committed to a Git repo are auto-synced to clusters. Config Connector manages GCP resources via K8s YAML.", vi: "Config Sync = GitOps: thay đổi commit vào Git repo tự đồng bộ tới cluster. Config Connector quản tài nguyên GCP qua K8s YAML." },
    },
  ],
  flashcards: [
    { front: { en: "ReplicaSet vs Deployment", vi: "ReplicaSet vs Deployment" }, back: { en: "ReplicaSet = keep N pods of ONE version. Deployment = manage all versions + releases (rolling update default).", vi: "ReplicaSet = giữ N pod của MỘT phiên bản. Deployment = quản mọi phiên bản + phát hành (mặc định rolling update)." } },
    { front: { en: "Why a pod can have multiple containers", vi: "Vì sao pod có nhiều container" }, back: { en: "Sidecar (logging/tracing/monitoring), helper, tightly-coupled tasks — they share network/IP/volumes.", vi: "Sidecar (logging/tracing/monitoring), helper, tác vụ gắn chặt — chia sẻ network/IP/volume." } },
    { front: { en: "Control-plane components", vi: "Thành phần control plane" }, back: { en: "API server, scheduler, controller manager, etcd.", vi: "API server, scheduler, controller manager, etcd." } },
    { front: { en: "Worker-node components", vi: "Thành phần worker node" }, back: { en: "kubelet (talks to master) + container runtime (runs pods).", vi: "kubelet (giao tiếp master) + container runtime (chạy pod)." } },
    { front: { en: "Regional cluster benefit", vi: "Lợi ích regional cluster" }, back: { en: "Control plane replicated across zones → HA. Autopilot clusters are always regional.", vi: "Control plane nhân bản qua nhiều zone → HA. Cluster Autopilot luôn regional." } },
    { front: { en: "Confidential nodes vs GKE Sandbox", vi: "Confidential nodes vs GKE Sandbox" }, back: { en: "Confidential = encrypt data in use (in-memory). Sandbox = isolate untrusted code.", vi: "Confidential = mã hoá data in use (trong bộ nhớ). Sandbox = cô lập code không tin cậy." } },
    { front: { en: "Binary Authorization", vi: "Binary Authorization" }, back: { en: "Only signed/verified (trusted) container images may be deployed to GKE.", vi: "Chỉ image đã ký/xác minh (tin cậy) mới được deploy lên GKE." } },
  ],
};
