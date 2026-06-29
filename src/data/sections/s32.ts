import type { Section } from "../../types";

const SLIDE =
  "https://github.com/in28minutes/course-material/raw/main/14-google-certified-professional-cloud-developer/Course-Presentation-GoogleCloudProfessionalCloudDeveloper-v2.pdf";

export const s32: Section = {
  id: "32-securing-gke-clusters-and-workloads",
  number: "32",
  group: "security",
  videoCount: 16,
  estMinutes: 112,
  slideNotes: [
    { topic: { en: "Seven GKE security focus areas form an exam checklist", vi: "Bảy mảng bảo mật GKE tạo thành checklist khi thi" }, detail: { en: "The slides organize GKE security into focus areas, each asking a key question: Cluster (who administers, how is control plane restricted), Network, Container Runtime (protect/detect at runtime), Image Supply Chain (trusted images), Application, Workload Isolation, Secrets Management. Mapping a scenario to its focus area points you to the right control.", vi: "Slide tổ chức bảo mật GKE thành các mảng, mỗi mảng đặt một câu hỏi cốt lõi: Cluster (ai quản trị, hạn chế control plane thế nào), Network, Container Runtime (bảo vệ/phát hiện lúc runtime), Image Supply Chain (image tin cậy), Application, Workload Isolation, Secrets Management. Ánh xạ tình huống vào đúng mảng giúp chọn đúng biện pháp." } },
    { topic: { en: "Three control-plane access levels", vi: "Ba mức truy cập control plane" }, detail: { en: "A private cluster offers three options: (1) no client access to the public endpoint (VPC-only), (2) limited access via master authorized networks (e.g. --master-authorized-networks 213.0.143.0/29), (3) unrestricted public access (explicitly NOT recommended).", vi: "Private cluster có ba lựa chọn: (1) không cho client truy cập public endpoint (chỉ trong VPC), (2) hạn chế qua master authorized networks (vd --master-authorized-networks 213.0.143.0/29), (3) truy cập public không hạn chế (rõ ràng KHÔNG khuyến nghị)." } },
    { topic: { en: "Default-deny NetworkPolicy: podSelector {} with no ingress", vi: "NetworkPolicy default-deny: podSelector {} không có ingress" }, detail: { en: "The baseline policy uses podSelector: {} (matches every pod in the namespace) and policyTypes: [Ingress] with NO ingress rules — so no pod can receive any traffic. Apply this first to get a zero-trust posture, then layer allow-policies on top.", vi: "Policy nền dùng podSelector: {} (khớp mọi pod trong namespace) và policyTypes: [Ingress] mà KHÔNG có ingress rule — nên không pod nào nhận được lưu lượng. Áp dụng cái này trước để có thế trận zero-trust, rồi chồng các allow-policy lên." } },
    { topic: { en: "Allow-policies select source pods by label", vi: "Allow-policy chọn pod nguồn theo label" }, detail: { en: "An allow policy targets the destination pods via podSelector (matchLabels role: backend) and permits ingress only from pods with a matching label (role: frontend). Chaining frontend→backend→database policies enforces a tiered service boundary.", vi: "Allow policy nhắm pod đích qua podSelector (matchLabels role: backend) và chỉ cho ingress từ pod có label khớp (role: frontend). Chuỗi policy frontend→backend→database áp đặt ranh giới dịch vụ theo tầng." } },
    { topic: { en: "kubectl timeout checklist", vi: "Checklist khi kubectl timeout" }, detail: { en: "If kubectl times out connecting to GKE, check: the API server endpoint (DNS/IP) is correct; whether Master Authorized Networks is enabled and your client IP (e.g. Cloud Shell) is in the allowlist; and that your credentials/context are valid (re-run gcloud container clusters get-credentials).", vi: "Nếu kubectl timeout khi kết nối GKE, kiểm tra: endpoint API server (DNS/IP) đúng chưa; Master Authorized Networks có bật và IP client của bạn (vd Cloud Shell) có trong allowlist không; và credentials/context còn hợp lệ không (chạy lại gcloud container clusters get-credentials)." } },
    { topic: { en: "Node Pool Service Account for COMMON permissions", vi: "Node Pool Service Account cho quyền CHUNG" }, detail: { en: "Even though Workload Identity is preferred for per-microservice access, node-level (node pool) service accounts are the right answer when you want to give COMMON permissions (e.g. Cloud Logging + Cloud Monitoring) to ALL microservices on the node. Use a custom limited SA, never the broad Compute Engine default.", vi: "Dù Workload Identity được ưu tiên cho quyền theo từng microservice, service account ở node (node pool) lại là đáp án đúng khi muốn cấp quyền CHUNG (vd Cloud Logging + Cloud Monitoring) cho MỌI microservice trên node. Dùng custom SA giới hạn, đừng dùng Compute Engine default rộng." } },
    { topic: { en: "Workload Identity wiring: workload-pool, binding, annotation", vi: "Đấu nối Workload Identity: workload-pool, binding, annotation" }, detail: { en: "Setup is: enable --workload-pool=PROJECT_ID.svc.id.goog on the cluster; create the IAM SA and a K8s SA; bind them with roles/iam.workloadIdentityUser for member serviceAccount:PROJECT_ID.svc.id.goog[K8S_SA]; annotate the K8s SA with iam.gke.io/gcp-service-account; then set serviceAccountName on the pod. Older node pools need --workload-metadata=GKE_METADATA.", vi: "Cài đặt gồm: bật --workload-pool=PROJECT_ID.svc.id.goog trên cluster; tạo IAM SA và K8s SA; gán chúng bằng roles/iam.workloadIdentityUser cho member serviceAccount:PROJECT_ID.svc.id.goog[K8S_SA]; annotate K8s SA bằng iam.gke.io/gcp-service-account; rồi đặt serviceAccountName trên pod. Node pool cũ cần --workload-metadata=GKE_METADATA." } },
    { topic: { en: "RBAC objects: Role vs ClusterRole, RoleBinding vs ClusterRoleBinding", vi: "Đối tượng RBAC: Role vs ClusterRole, RoleBinding vs ClusterRoleBinding" }, detail: { en: "A Role grants verbs (get/list/create/update/delete) on resources within ONE namespace (namespace mandatory); a ClusterRole is cluster-wide and can also cover cluster-scoped resources like nodes. RoleBinding maps subjects to a role in a namespace; ClusterRoleBinding maps them across all namespaces. These are ordinary Kubernetes objects like Service or Deployment.", vi: "Role cấp verb (get/list/create/update/delete) trên resource trong MỘT namespace (bắt buộc namespace); ClusterRole áp toàn cluster và còn phủ resource cluster-scoped như nodes. RoleBinding gán subject vào role trong một namespace; ClusterRoleBinding gán xuyên mọi namespace. Đây là object Kubernetes bình thường như Service hay Deployment." } },
    { topic: { en: "RBAC subjects can be IAM users, K8s SAs, IAM SAs or Google Groups", vi: "Subject RBAC có thể là IAM user, K8s SA, IAM SA hoặc Google Group" }, detail: { en: "A RoleBinding's subjects list mixes types: kind: User with a Google account email, kind: ServiceAccount for a Kubernetes SA, kind: User with an IAM service-account email, or a Google Group address. roleRef points to the Role or ClusterRole being granted.", vi: "Danh sách subjects của RoleBinding trộn nhiều loại: kind: User với email Google account, kind: ServiceAccount cho Kubernetes SA, kind: User với email IAM service account, hoặc địa chỉ Google Group. roleRef trỏ tới Role hoặc ClusterRole được cấp." } },
    { topic: { en: "Five predefined GKE IAM roles and what each grants", vi: "Năm predefined GKE IAM role và mỗi role cấp gì" }, detail: { en: "Kubernetes Engine Admin = full access to clusters AND Kubernetes API objects; Cluster Admin = manage clusters ONLY (not in-cluster objects); Cluster Viewer = read clusters; Developer = manage API objects + view cluster info; Viewer = read-only for both. 'Complete access to clusters and API objects' = Engine Admin (roles/container.admin).", vi: "Kubernetes Engine Admin = toàn quyền cluster VÀ object Kubernetes API; Cluster Admin = CHỈ quản cluster (không quản object trong cluster); Cluster Viewer = đọc cluster; Developer = quản object API + xem thông tin cluster; Viewer = chỉ đọc cả hai. 'Toàn quyền cluster và API object' = Engine Admin (roles/container.admin)." } },
    { topic: { en: "Runtime & node hardening: GKE Sandbox, Container-Optimized OS", vi: "Tăng cường runtime & node: GKE Sandbox, Container-Optimized OS" }, detail: { en: "Beyond the headline best practices, the slides add container-runtime hardening: GKE Sandbox isolates the container runtime, Container-Optimized OS shrinks the node attack surface, and runtime threat-detection tools plus log/metric monitoring catch suspicious container activity.", vi: "Ngoài các best practice nổi bật, slide bổ sung tăng cường container-runtime: GKE Sandbox cô lập container runtime, Container-Optimized OS thu nhỏ bề mặt tấn công của node, và công cụ phát hiện mối đe doạ runtime cùng giám sát log/metric bắt hoạt động container đáng ngờ." } },
  ],
  scenarios: [
    { situation: { en: "Restrict access to the GKE control plane to specific IP addresses only.", vi: "Hạn chế truy cập control plane GKE chỉ cho các địa chỉ IP cụ thể." }, answer: { en: "Private GKE cluster with master authorized networks enabled", vi: "Private GKE cluster bật master authorized networks" }, why: { en: "A private cluster keeps nodes on internal IPs, and master authorized networks let you configure the exact IP ranges allowed to reach the control plane.", vi: "Private cluster giữ node trên internal IP, và master authorized networks cho bạn cấu hình đúng dải IP được phép tới control plane." } },
    { situation: { en: "GKE nodes must not be reachable from the public internet, but workloads still need to pull container images.", vi: "Node GKE không được truy cập từ internet công cộng, nhưng workload vẫn cần pull container image." }, answer: { en: "Private nodes + Cloud NAT (with Cloud Router)", vi: "Private node + Cloud NAT (với Cloud Router)" }, why: { en: "Private nodes have only internal IPs (no inbound from the internet); Cloud NAT with Cloud Router gives outbound-only access to pull images and patches.", vi: "Private node chỉ có internal IP (không vào từ internet); Cloud NAT với Cloud Router cho lưu lượng ra để pull image và patch." } },
    { situation: { en: "A database pod should be reachable only by backend pods, not by frontend or other services.", vi: "Một database pod chỉ được truy cập bởi backend pod, không phải frontend hay dịch vụ khác." }, answer: { en: "Network Policy: deny-all first, then allow ingress to role=database from role=backend", vi: "Network Policy: deny-all trước, rồi allow ingress tới role=database từ role=backend" }, why: { en: "First deny all traffic, then apply a policy that lets pods labeled role=database receive ingress only from pods labeled role=backend.", vi: "Trước tiên chặn mọi lưu lượng, rồi áp policy cho pod label role=database chỉ nhận ingress từ pod label role=backend." } },
    { situation: { en: "Implement a zero-trust posture in a namespace so pods cannot talk to each other unless explicitly allowed. What do you do FIRST?", vi: "Triển khai thế trận zero-trust trong namespace để pod không giao tiếp được trừ khi được phép rõ ràng. Làm gì TRƯỚC?" }, answer: { en: "Apply a default-deny Network Policy (podSelector {} with no ingress rules)", vi: "Áp dụng Network Policy default-deny (podSelector {} không có ingress rule)" }, why: { en: "An empty podSelector matches every pod, and with no ingress rules no pod can receive traffic — the baseline before layering allow-policies.", vi: "podSelector rỗng khớp mọi pod, và không có ingress rule thì không pod nào nhận được lưu lượng — nền tảng trước khi chồng các allow-policy." } },
    { situation: { en: "kubectl times out when connecting to a GKE cluster. What do you check?", vi: "kubectl timeout khi kết nối tới GKE cluster. Bạn kiểm tra gì?" }, answer: { en: "Correct API server endpoint, master authorized networks allowlist (your client IP), and valid credentials/context", vi: "Endpoint API server đúng, allowlist master authorized networks (IP client của bạn), và credentials/context hợp lệ" }, why: { en: "Verify the endpoint is right, that your client IP is in the master authorized networks allowlist if enabled, and that you re-ran get-credentials for a valid context.", vi: "Xác minh endpoint đúng, IP client của bạn nằm trong allowlist master authorized networks nếu bật, và đã chạy lại get-credentials để có context hợp lệ." } },
    { situation: { en: "Each microservice on GKE needs its own least-privilege access to Google Cloud resources, with no key files to manage.", vi: "Mỗi microservice trên GKE cần quyền least-privilege riêng tới tài nguyên Google Cloud, không phải quản lý file khoá." }, answer: { en: "Workload Identity (link a Kubernetes SA to an IAM SA per microservice)", vi: "Workload Identity (liên kết Kubernetes SA với IAM SA theo từng microservice)" }, why: { en: "Workload Identity maps a K8s SA to an IAM SA so each pod gets fine-grained permissions with no secrets or JSON keys to rotate — the recommended approach.", vi: "Workload Identity map K8s SA với IAM SA để mỗi pod có quyền chi tiết mà không cần secret hay JSON key để xoay — cách khuyến nghị." } },
    { situation: { en: "Give COMMON permissions (Cloud Logging + Cloud Monitoring) to ALL microservices in the cluster.", vi: "Cấp quyền CHUNG (Cloud Logging + Cloud Monitoring) cho MỌI microservice trong cluster." }, answer: { en: "A custom service account at the node pool level", vi: "Một service account custom ở mức node pool" }, why: { en: "For common permissions shared by all microservices you can take a shortcut and assign a custom limited SA at the node pool (never the broad Compute Engine default).", vi: "Với quyền chung mọi microservice đều cần, bạn có thể đi tắt và gán một custom SA giới hạn ở node pool (đừng dùng Compute Engine default rộng)." } },
    { situation: { en: "A shared GKE cluster: each team should be able to deploy only to their own namespaces.", vi: "Một GKE cluster dùng chung: mỗi team chỉ được deploy vào namespace của mình." }, answer: { en: "Kubernetes RBAC (Role/RoleBinding per namespace)", vi: "Kubernetes RBAC (Role/RoleBinding theo namespace)" }, why: { en: "Create a namespace per team and use Kubernetes RBAC to control which subjects can act on objects within each namespace.", vi: "Tạo một namespace cho mỗi team và dùng Kubernetes RBAC để kiểm soát subject nào được thao tác trên object trong từng namespace." } },
    { situation: { en: "You assigned a user Kubernetes RBAC permissions, but they still cannot access the cluster.", vi: "Bạn đã gán quyền Kubernetes RBAC cho user, nhưng họ vẫn không truy cập được cluster." }, answer: { en: "Grant the IAM permission container.clusters.get", vi: "Cấp quyền IAM container.clusters.get" }, why: { en: "kubectl checks IAM first; without container.clusters.get the user cannot connect even though RBAC is configured.", vi: "kubectl kiểm tra IAM trước; thiếu container.clusters.get thì user không kết nối được dù đã cấu hình RBAC." } },
  ],
  slideLink: SLIDE,
  title: {
    en: "Securing GKE Clusters and Workloads",
    vi: "Bảo mật cluster và workload GKE",
  },
  summary: {
    en: "Kubernetes security is complex with many focus areas: cluster, network, container runtime, image supply chain, application, workload isolation and secrets. CLUSTER: use private clusters (nodes get only internal IPs, isolated from the internet) and restrict control-plane access with master authorized networks (allow only specific IP ranges) — outbound internet from private nodes uses Cloud NAT + Cloud Router. NETWORK: a Network Policy limits pod-to-pod traffic — best practice is deny-all ingress first, then allow only expected flows (e.g. backend accepts only from frontend by label). WORKLOAD AUTHORIZATION (apps → GCP): prefer pod-level over node-level; the two ways are Kubernetes Secrets (import an IAM service-account JSON key — manual key rotation pain) and Workload Identity (map a Kubernetes SA to an IAM SA — no keys, RECOMMENDED). PEOPLE AUTHORIZATION: two layers — Google Cloud IAM (who can create/update/delete clusters at project/folder/org level; min permission container.clusters.get) and Kubernetes RBAC (access to in-cluster objects via Role/ClusterRole + RoleBinding/ClusterRoleBinding). kubectl checks IAM first, then RBAC. BEST PRACTICES: node auto-upgrade, Shielded GKE Nodes (secure boot vs rootkits), Workload Identity, avoid default service account, namespaces + RBAC, network policies, Secrets Manager / HashiCorp Vault, GKE Sandbox, Container-Optimized OS, scan images (Container Analysis) and enforce Binary Authorization.",
    vi: "Bảo mật Kubernetes rất phức tạp với nhiều mảng: cluster, network, container runtime, image supply chain, application, cô lập workload và secrets. CLUSTER: dùng private cluster (node chỉ có internal IP, cô lập khỏi internet) và hạn chế truy cập control plane bằng master authorized networks (chỉ cho phép các dải IP cụ thể) — node private ra internet qua Cloud NAT + Cloud Router. NETWORK: Network Policy giới hạn lưu lượng pod-to-pod — best practice là deny-all ingress trước, rồi chỉ allow các luồng mong muốn (vd backend chỉ nhận từ frontend theo label). PHÂN QUYỀN WORKLOAD (app → GCP): ưu tiên cấp ở pod hơn ở node; hai cách là Kubernetes Secrets (import JSON key của IAM service account — phiền vì xoay khoá thủ công) và Workload Identity (map Kubernetes SA với IAM SA — không cần khoá, KHUYẾN NGHỊ). PHÂN QUYỀN CON NGƯỜI: hai lớp — Google Cloud IAM (ai được tạo/sửa/xoá cluster ở mức project/folder/org; quyền tối thiểu container.clusters.get) và Kubernetes RBAC (truy cập object trong cluster qua Role/ClusterRole + RoleBinding/ClusterRoleBinding). kubectl kiểm tra IAM trước, rồi RBAC. BEST PRACTICE: node auto-upgrade, Shielded GKE Nodes (secure boot chống rootkit), Workload Identity, tránh default service account, namespace + RBAC, network policy, Secrets Manager / HashiCorp Vault, GKE Sandbox, Container-Optimized OS, scan image (Container Analysis) và bắt buộc Binary Authorization.",
  },
  simpleExplain: {
    en: `Picture a GKE cluster as an apartment building full of little workers (pods) living in rooms. Securing it means locking many different doors, not just the front gate.
First, the building itself: a private cluster gives the rooms no street-facing windows, so burglars from the internet cannot peek in, and "master authorized networks" is a guest list saying only certain street addresses may ring the manager's office. The workers can still order pizza out (pull images) through a one-way back door called Cloud NAT. Inside, a Network Policy is like telling each worker "you may only talk to these specific neighbors" — and the safe habit is to start with "nobody talks to anybody" then open up only the needed chats.
When a worker needs to fetch something from the wider Google city, you give them ID. The clumsy way is handing each worker a paper key that you must keep reprinting (Kubernetes Secrets); the smart way is Workload Identity, where the worker just wears a linked badge and never carries keys. For human staff there are two checkpoints: Google Cloud IAM decides who may manage the building at all (and you need a tiny permission just to walk in the lobby), and Kubernetes RBAC decides what they can touch once inside. The lobby guard (IAM) checks you first, then the floor guard (RBAC) checks you.`,
    vi: `Hãy hình dung một GKE cluster như một chung cư đầy những công nhân nhỏ (pod) sống trong các phòng. Bảo mật nó nghĩa là khoá nhiều cánh cửa khác nhau, không chỉ cổng trước.
Đầu tiên là chính toà nhà: private cluster làm cho các phòng không có cửa sổ nhìn ra đường, nên trộm từ internet không nhòm vào được, còn "master authorized networks" là danh sách khách mời chỉ cho vài địa chỉ nhất định được bấm chuông phòng quản lý. Công nhân vẫn gọi pizza ra ngoài được (pull image) qua một cửa sau một chiều tên Cloud NAT. Bên trong, Network Policy giống như bảo mỗi công nhân "anh chỉ được nói chuyện với mấy người hàng xóm này" — và thói quen an toàn là bắt đầu bằng "không ai nói với ai" rồi chỉ mở đúng những cuộc trò chuyện cần thiết.
Khi một công nhân cần lấy gì đó từ thành phố Google rộng lớn, bạn phải cấp giấy tờ cho họ. Cách vụng về là đưa mỗi người một chiếc chìa giấy mà bạn phải in lại hoài (Kubernetes Secrets); cách thông minh là Workload Identity, công nhân chỉ đeo một thẻ liên kết và không phải cầm chìa nào. Với nhân viên là người, có hai chốt kiểm: Google Cloud IAM quyết ai được quản lý toà nhà (và bạn cần một quyền nhỏ xíu chỉ để bước vào sảnh), còn Kubernetes RBAC quyết họ chạm được gì khi đã vào. Bảo vệ sảnh (IAM) kiểm bạn trước, rồi bảo vệ tầng (RBAC) kiểm tiếp.`,
  },
  deepDive: {
    what: {
      en: "Securing GKE means locking down many layers, not just one. The key pieces are: private clusters and master authorized networks (control who reaches nodes and the control plane), Network Policies (limit pod-to-pod traffic), Workload Identity (give pods access to Google Cloud without keys), and two people-authorization layers — Google Cloud IAM (who can manage clusters) plus Kubernetes RBAC (who can touch in-cluster objects). On top sit hardening best practices like Shielded Nodes, node auto-upgrade and Binary Authorization.",
      vi: "Bao mat GKE nghia la khoa nhieu lop, khong chi mot. Cac manh chinh la: private cluster va master authorized networks (kiem soat ai toi duoc node va control plane), Network Policy (gioi han luu luong pod-to-pod), Workload Identity (cho pod truy cap Google Cloud ma khong can khoa), va hai lop phan quyen con nguoi — Google Cloud IAM (ai quan cluster) cong Kubernetes RBAC (ai cham duoc object trong cluster). Tren cung la cac best practice tang cuong nhu Shielded Nodes, node auto-upgrade va Binary Authorization.",
    },
    why: {
      en: "A Kubernetes cluster has a large attack surface: public nodes, open pod-to-pod traffic, embedded keys and over-broad permissions are all common mistakes. If one pod is compromised, weak isolation lets it spread. These controls shrink the surface (private nodes), contain breaches (Network Policy default-deny), remove long-lived secrets (Workload Identity) and enforce least privilege for both apps and humans — so a single mistake or breach does not cascade into a full cluster takeover.",
      vi: "Mot cluster Kubernetes co be mat tan cong lon: node public, luu luong pod-to-pod mo, key nhung san va quyen qua rong deu la loi pho bien. Neu mot pod bi xam nhap, co lap yeu cho no lan ra. Cac bien phap nay thu nho be mat (private node), khoanh vung su co (Network Policy default-deny), bo secret dai han (Workload Identity) va ap dat least privilege cho ca app lan con nguoi — nen mot loi hay mot lan xam nhap khong leo thang thanh chiem ca cluster.",
    },
    when: {
      en: "Use private nodes plus Cloud NAT when nodes must not be internet-reachable but still need to pull images; add master authorized networks to restrict the control plane to specific IPs. Apply a default-deny Network Policy first, then allow only expected flows by label. Prefer Workload Identity over Kubernetes Secrets for per-pod GCP access; use a node-pool service account only for COMMON permissions (logging/monitoring) shared by all pods. Use RBAC when teams share a cluster and each should act only in its own namespace.",
      vi: "Dung private node cong Cloud NAT khi node khong duoc truy cap tu internet nhung van can pull image; them master authorized networks de han che control plane theo IP cu the. Ap dung Network Policy default-deny truoc, roi chi allow luong mong muon theo label. Uu tien Workload Identity hon Kubernetes Secrets cho truy cap GCP theo tung pod; dung service account o node pool chi cho quyen CHUNG (logging/monitoring) ma moi pod deu can. Dung RBAC khi nhieu team dung chung cluster va moi team chi duoc thao tac trong namespace cua minh.",
    },
    how: {
      en: "Create a locked-down cluster with gcloud container clusters create --enable-private-nodes --enable-master-authorized-networks --master-authorized-networks=CIDR. Apply NetworkPolicy YAML (podSelector {} with no ingress for default-deny, then allow by matchLabels). Enable Workload Identity with --workload-pool=PROJECT.svc.id.goog, bind the K8s SA to an IAM SA via roles/iam.workloadIdentityUser, and annotate the K8s SA. Remember kubectl checks IAM FIRST (min container.clusters.get) then Kubernetes RBAC (Role/RoleBinding).",
      vi: "Tao cluster khoa chat bang gcloud container clusters create --enable-private-nodes --enable-master-authorized-networks --master-authorized-networks=CIDR. Ap dung NetworkPolicy YAML (podSelector {} khong co ingress de default-deny, roi allow theo matchLabels). Bat Workload Identity bang --workload-pool=PROJECT.svc.id.goog, gan K8s SA voi IAM SA qua roles/iam.workloadIdentityUser, va annotate K8s SA. Nho rang kubectl kiem tra IAM TRUOC (toi thieu container.clusters.get) roi moi den Kubernetes RBAC (Role/RoleBinding).",
    },
    examples: [
      { en: "Nodes must not be reachable from the internet but still pull images — use private nodes plus Cloud NAT with Cloud Router.", vi: "Node khong duoc truy cap tu internet nhung van pull image — dung private node cong Cloud NAT voi Cloud Router." },
      { en: "A database pod should accept traffic only from backend pods — deny-all first, then allow ingress to role=database from role=backend.", vi: "Mot database pod chi nhan luu luong tu backend pod — deny-all truoc, roi allow ingress toi role=database tu role=backend." },
      { en: "Each microservice needs its own least-privilege GCP access with no key files — use Workload Identity (map a K8s SA to an IAM SA).", vi: "Moi microservice can quyen GCP least-privilege rieng ma khong co file khoa — dung Workload Identity (map K8s SA voi IAM SA)." },
      { en: "A user has RBAC permissions but kubectl still cannot connect — grant the IAM permission container.clusters.get (IAM is checked first).", vi: "Mot user co quyen RBAC nhung kubectl van khong ket noi duoc — cap quyen IAM container.clusters.get (IAM duoc kiem tra truoc)." },
      { en: "Only trusted, signed images may deploy — enforce with Binary Authorization (and scan images with Container Analysis).", vi: "Chi image tin cay, da ky moi duoc deploy — ap dat bang Binary Authorization (va scan image bang Container Analysis)." },
    ],
  },
  objectives: [
    { en: "List the GKE security focus areas (cluster, network, runtime, image, app, isolation, secrets).", vi: "Liệt kê các mảng bảo mật GKE (cluster, network, runtime, image, app, cô lập, secrets)." },
    { en: "Use private nodes/clusters + master authorized networks to restrict access; Cloud NAT for outbound.", vi: "Dùng private node/cluster + master authorized networks để hạn chế truy cập; Cloud NAT cho lưu lượng ra." },
    { en: "Write Network Policies (deny-all then allow) to control pod-to-pod traffic by label.", vi: "Viết Network Policy (deny-all rồi allow) để kiểm soát lưu lượng pod-to-pod theo label." },
    { en: "Choose Workload Identity over Kubernetes Secrets for pod-level authorization to GCP.", vi: "Chọn Workload Identity thay vì Kubernetes Secrets cho phân quyền pod tới GCP." },
    { en: "Distinguish Google Cloud IAM (who manages clusters) from Kubernetes RBAC (in-cluster objects).", vi: "Phân biệt Google Cloud IAM (ai quản cluster) với Kubernetes RBAC (object trong cluster)." },
    { en: "Apply best practices: Shielded Nodes, node auto-upgrade, Binary Authorization, namespaces, no default SA.", vi: "Áp dụng best practice: Shielded Nodes, node auto-upgrade, Binary Authorization, namespace, không dùng default SA." },
  ],
  keyConcepts: [
    { term: "Private nodes", en: "Worker nodes provisioned with only internal IP addresses — not reachable from the internet, reducing attack surface. They still talk within the VPC via private IPs.", vi: "Worker node chỉ có internal IP — không truy cập được từ internet, giảm bề mặt tấn công. Vẫn giao tiếp trong VPC qua private IP." },
    { term: "Private GKE cluster", en: "Cluster where nodes/pods are isolated from the internet by default (internal IPs). Control-plane public endpoint can be: no access, limited (master authorized networks), or unrestricted (not recommended).", vi: "Cluster mà node/pod cô lập khỏi internet mặc định (internal IP). Public endpoint của control plane có thể: không truy cập, hạn chế (master authorized networks), hoặc không hạn chế (không khuyến nghị)." },
    { term: "Master authorized networks", en: "Allowlist of IP ranges that may reach the control-plane public endpoint — gives limited access to who can administer the cluster.", vi: "Danh sách dải IP được phép tới public endpoint của control plane — cho phép hạn chế ai được quản trị cluster." },
    { term: "Cloud NAT + Cloud Router", en: "Lets private nodes (no public IP) make OUTBOUND internet calls (pull images, patches, external APIs) while inbound stays blocked.", vi: "Cho phép private node (không public IP) gọi internet RA NGOÀI (pull image, patch, API ngoài) trong khi lưu lượng vào vẫn bị chặn." },
    { term: "Network Policy", en: "Limits pod-to-pod traffic to enforce service boundaries and contain compromises. Best practice: deny-all ingress first, then allow expected flows by pod label (e.g. role=backend → role=db).", vi: "Giới hạn lưu lượng pod-to-pod để áp đặt ranh giới dịch vụ và khoanh vùng khi bị xâm nhập. Best practice: deny-all ingress trước, rồi allow luồng mong muốn theo label (vd role=backend → role=db)." },
    { term: "Node-level vs pod-level authorization", en: "Node-level uses one service account for all pods on the node (broad — not recommended; use only for common perms like logging/monitoring). Pod-level gives each microservice its own least-privilege SA (recommended).", vi: "Node-level dùng một service account cho mọi pod trên node (rộng — không khuyến nghị; chỉ dùng cho quyền chung như logging/monitoring). Pod-level cho mỗi microservice một SA least-privilege riêng (khuyến nghị)." },
    { term: "Kubernetes Secrets (for SA keys)", en: "Import an IAM service-account JSON key as a secret, attach to the deployment. Achieves least privilege per pod but suffers MANUAL key rotation/management overhead.", vi: "Import JSON key của IAM service account thành secret, gắn vào deployment. Đạt least privilege theo pod nhưng phải XOAY/quản lý khoá thủ công." },
    { term: "Workload Identity", en: "Maps a Kubernetes service account to a Google IAM service account — no keys/secrets to manage. RECOMMENDED way for pods to access Google Cloud services.", vi: "Map Kubernetes service account với Google IAM service account — không phải quản lý khoá/secret. Cách KHUYẾN NGHỊ để pod truy cập dịch vụ Google Cloud." },
    { term: "Google Cloud IAM (for GKE)", en: "Controls who can create/update/delete/view clusters across a project/folder/org. Predefined roles: Kubernetes Engine Admin, Cluster Admin, Cluster Viewer, Developer, Viewer. Min connect permission = container.clusters.get.", vi: "Kiểm soát ai được tạo/sửa/xoá/xem cluster ở mức project/folder/org. Predefined role: Kubernetes Engine Admin, Cluster Admin, Cluster Viewer, Developer, Viewer. Quyền tối thiểu để kết nối = container.clusters.get." },
    { term: "Kubernetes RBAC", en: "In-cluster access control. Role (namespace) / ClusterRole (cluster-wide) define permissions; RoleBinding / ClusterRoleBinding bind users, groups or service accounts to them.", vi: "Kiểm soát truy cập trong cluster. Role (namespace) / ClusterRole (toàn cluster) định nghĩa quyền; RoleBinding / ClusterRoleBinding gán user, group hoặc service account vào chúng." },
    { term: "Shielded GKE Nodes", en: "Provide secure boot — verify digital signatures of boot components; boot halts on failure. Protect against rootkit/boot-level attacks.", vi: "Cung cấp secure boot — xác minh chữ ký số của các thành phần boot; dừng boot nếu thất bại. Chống tấn công rootkit/mức boot." },
    { term: "Binary Authorization + Container Analysis", en: "Scan images for vulnerabilities (Container/Artifact Analysis), store signed images in Artifact Registry, and enforce that only trusted/signed images deploy (Binary Authorization).", vi: "Scan image tìm lỗ hổng (Container/Artifact Analysis), lưu image đã ký trong Artifact Registry, và bắt buộc chỉ image tin cậy/đã ký được deploy (Binary Authorization)." },
  ],
  handsOn: [
    { en: "Create a private GKE cluster with master authorized networks (restrict control-plane access).", vi: "Tạo private GKE cluster với master authorized networks (hạn chế truy cập control plane).", cmd: "gcloud container clusters create secure \\\n  --enable-private-nodes --enable-master-authorized-networks \\\n  --master-authorized-networks=203.0.113.0/24 --region=us-central1" },
    { en: "Apply a default deny-all ingress Network Policy, then allow backend←frontend by label.", vi: "Áp dụng Network Policy deny-all ingress mặc định, rồi allow backend←frontend theo label.", cmd: "kubectl apply -f - <<'EOF'\napiVersion: networking.k8s.io/v1\nkind: NetworkPolicy\nmetadata: { name: default-deny, namespace: my-microservices }\nspec: { podSelector: {}, policyTypes: [Ingress] }\nEOF" },
    { en: "Enable Workload Identity on the cluster, then bind a Kubernetes SA to an IAM SA.", vi: "Bật Workload Identity trên cluster, rồi gán Kubernetes SA với IAM SA.", cmd: "gcloud container clusters update secure --workload-pool=PROJECT.svc.id.goog --region=us-central1\ngcloud iam service-accounts add-iam-policy-binding IAM_SA@PROJECT.iam.gserviceaccount.com \\\n  --role=roles/iam.workloadIdentityUser \\\n  --member=\"serviceAccount:PROJECT.svc.id.goog[NS/K8S_SA]\"" },
    { en: "Grant a person IAM access to manage the cluster (predefined GKE role).", vi: "Cấp cho một người quyền IAM để quản lý cluster (predefined GKE role).", cmd: "gcloud projects add-iam-policy-binding PROJECT \\\n  --member=user:dev@example.com --role=roles/container.developer" },
    { en: "Create a namespaced Kubernetes RBAC Role and bind a user to it.", vi: "Tạo Role RBAC theo namespace và gán một user vào.", cmd: "kubectl create role pod-reader --verb=get,list --resource=pods -n team-a\nkubectl create rolebinding read-pods --role=pod-reader --user=dev@example.com -n team-a" },
  ],
  examTips: [
    { en: "'Nodes must not be reachable from the internet but still pull images' → private nodes + Cloud NAT (+ Cloud Router).", vi: "'Node không truy cập được từ internet nhưng vẫn pull image' → private node + Cloud NAT (+ Cloud Router)." },
    { en: "'Restrict control-plane access to specific IPs' → private cluster + master authorized networks.", vi: "'Hạn chế truy cập control plane theo IP cụ thể' → private cluster + master authorized networks." },
    { en: "'Pod can only talk to specific pods' → Network Policy (deny-all first, then allow by label).", vi: "'Pod chỉ giao tiếp với pod cụ thể' → Network Policy (deny-all trước, rồi allow theo label)." },
    { en: "'Give each microservice least-privilege access to GCP, no keys' → Workload Identity (recommended, not Kubernetes Secrets).", vi: "'Cho mỗi microservice quyền least-privilege tới GCP, không cần khoá' → Workload Identity (khuyến nghị, không phải Kubernetes Secrets)." },
    { en: "Trap: 'RBAC granted but still can't connect to cluster' → missing IAM permission container.clusters.get. kubectl checks IAM FIRST, then RBAC.", vi: "Bẫy: 'đã cấp RBAC nhưng vẫn không kết nối được cluster' → thiếu quyền IAM container.clusters.get. kubectl kiểm tra IAM TRƯỚC, rồi RBAC." },
    { en: "'Only trusted/signed images may deploy' → Binary Authorization; 'secure boot vs rootkits' → Shielded GKE Nodes.", vi: "'Chỉ image tin cậy/đã ký được deploy' → Binary Authorization; 'secure boot chống rootkit' → Shielded GKE Nodes." },
  ],
  mindmap: {
    en: `# Securing GKE
## Cluster security
- Private cluster (internal IPs only)
- Control plane access: none / limited / unrestricted
- Master authorized networks (IP allowlist)
- Cloud NAT + Cloud Router (outbound only)
## Network security
- Network Policy: limit pod-to-pod
- Deny-all ingress first → allow by label
- role=backend ← role=frontend
## Workload authz (app → GCP)
- Node-level: one SA, broad (not recommended)
- Pod-level: per-microservice SA (recommended)
  - Kubernetes Secrets (JSON key, manual rotation)
  - Workload Identity (K8s SA ↔ IAM SA, no keys) ★
## People authz
- Google Cloud IAM (project/folder/org)
  - Engine Admin / Cluster Admin / Cluster Viewer / Developer / Viewer
  - Min: container.clusters.get
- Kubernetes RBAC (in-cluster)
  - Role / ClusterRole (permissions)
  - RoleBinding / ClusterRoleBinding (subjects)
- kubectl: IAM first → RBAC
## Best practices
- Node auto-upgrade
- Shielded GKE Nodes (secure boot)
- Avoid default service account
- Namespaces + RBAC
- GKE Sandbox, Container-Optimized OS
- Scan images (Container Analysis) + Binary Authorization
- Secrets: Kubernetes Secrets / Secret Manager / HashiCorp Vault`,
    vi: `# Bảo mật GKE
## Bảo mật cluster
- Private cluster (chỉ internal IP)
- Truy cập control plane: không / hạn chế / không hạn chế
- Master authorized networks (allowlist IP)
- Cloud NAT + Cloud Router (chỉ ra ngoài)
## Bảo mật network
- Network Policy: giới hạn pod-to-pod
- Deny-all ingress trước → allow theo label
- role=backend ← role=frontend
## Phân quyền workload (app → GCP)
- Node-level: một SA, rộng (không khuyến nghị)
- Pod-level: SA theo từng microservice (khuyến nghị)
  - Kubernetes Secrets (JSON key, xoay thủ công)
  - Workload Identity (K8s SA ↔ IAM SA, không khoá) ★
## Phân quyền con người
- Google Cloud IAM (project/folder/org)
  - Engine Admin / Cluster Admin / Cluster Viewer / Developer / Viewer
  - Tối thiểu: container.clusters.get
- Kubernetes RBAC (trong cluster)
  - Role / ClusterRole (permission)
  - RoleBinding / ClusterRoleBinding (subject)
- kubectl: IAM trước → RBAC
## Best practice
- Node auto-upgrade
- Shielded GKE Nodes (secure boot)
- Tránh default service account
- Namespace + RBAC
- GKE Sandbox, Container-Optimized OS
- Scan image (Container Analysis) + Binary Authorization
- Secrets: Kubernetes Secrets / Secret Manager / HashiCorp Vault`,
  },
  comparison: {
    title: { en: "IAM vs Kubernetes RBAC, and the two pod-authorization options", vi: "IAM vs Kubernetes RBAC, và hai cách phân quyền pod" },
    columns: [
      { en: "Mechanism", vi: "Cơ chế" },
      { en: "Scope / Controls", vi: "Phạm vi / Kiểm soát" },
      { en: "Key objects / How", vi: "Đối tượng / Cách làm" },
      { en: "Note", vi: "Lưu ý" },
    ],
    rows: [
      { cells: [{ en: "Google Cloud IAM", vi: "Google Cloud IAM" }, { en: "Who manages clusters at project/folder/org", vi: "Ai quản cluster ở project/folder/org" }, { en: "Predefined GKE roles (Admin, Cluster Admin, Developer, Viewer)", vi: "Predefined GKE role (Admin, Cluster Admin, Developer, Viewer)" }, { en: "Min connect = container.clusters.get; checked FIRST", vi: "Tối thiểu để kết nối = container.clusters.get; kiểm tra TRƯỚC" }] },
      { cells: [{ en: "Kubernetes RBAC", vi: "Kubernetes RBAC" }, { en: "Access to in-cluster objects (pods, deployments, secrets)", vi: "Truy cập object trong cluster (pods, deployments, secrets)" }, { en: "Role/ClusterRole + RoleBinding/ClusterRoleBinding", vi: "Role/ClusterRole + RoleBinding/ClusterRoleBinding" }, { en: "Per namespace or cluster-wide; checked AFTER IAM", vi: "Theo namespace hoặc toàn cluster; kiểm tra SAU IAM" }] },
      { cells: [{ en: "Kubernetes Secrets (pod authz)", vi: "Kubernetes Secrets (phân quyền pod)" }, { en: "Pod → GCP via imported IAM SA JSON key", vi: "Pod → GCP qua JSON key IAM SA đã import" }, { en: "kubectl create secret generic from the key file", vi: "kubectl create secret generic từ file khoá" }, { en: "Least privilege but MANUAL key rotation overhead", vi: "Least privilege nhưng phải XOAY khoá thủ công" }] },
      { cells: [{ en: "Workload Identity (pod authz)", vi: "Workload Identity (phân quyền pod)" }, { en: "Pod → GCP by mapping K8s SA to IAM SA", vi: "Pod → GCP bằng map K8s SA với IAM SA" }, { en: "Enable workload pool, IAM binding + SA annotation", vi: "Bật workload pool, IAM binding + annotation SA" }, { en: "No keys to manage — RECOMMENDED", vi: "Không phải quản lý khoá — KHUYẾN NGHỊ" }] },
    ],
  },
  quiz: [
    {
      q: { en: "GKE nodes must not be reachable from the public internet, but workloads still need to pull container images. What do you configure?", vi: "Node GKE không được truy cập từ internet công cộng, nhưng workload vẫn cần pull container image. Bạn cấu hình gì?" },
      options: [
        { en: "Public nodes with a firewall rule", vi: "Node public với firewall rule" },
        { en: "Private nodes with Cloud NAT + Cloud Router", vi: "Private node với Cloud NAT + Cloud Router" },
        { en: "Master authorized networks only", vi: "Chỉ master authorized networks" },
        { en: "A Network Policy", vi: "Một Network Policy" },
      ],
      answer: 1,
      explain: { en: "Private nodes have only internal IPs (no inbound from internet); Cloud NAT + Cloud Router give outbound access to pull images.", vi: "Private node chỉ có internal IP (không vào từ internet); Cloud NAT + Cloud Router cho lưu lượng ra để pull image." },
    },
    {
      q: { en: "Each microservice needs its own least-privilege access to Google Cloud services, with no key files to manage. Best approach?", vi: "Mỗi microservice cần quyền least-privilege riêng tới dịch vụ Google Cloud, không phải quản lý file khoá. Cách tốt nhất?" },
      options: [
        { en: "One node-level service account for all pods", vi: "Một service account ở node cho mọi pod" },
        { en: "Kubernetes Secrets with JSON keys", vi: "Kubernetes Secrets với JSON key" },
        { en: "Workload Identity (map K8s SA to IAM SA)", vi: "Workload Identity (map K8s SA với IAM SA)" },
        { en: "The Compute Engine default service account", vi: "Service account mặc định của Compute Engine" },
      ],
      answer: 2,
      explain: { en: "Workload Identity is the recommended, key-free way to give each pod least-privilege access by mapping a K8s SA to an IAM SA.", vi: "Workload Identity là cách khuyến nghị, không cần khoá, cho mỗi pod quyền least-privilege bằng map K8s SA với IAM SA." },
    },
    {
      q: { en: "You assigned a user Kubernetes RBAC permissions, but they still can't connect to the cluster with kubectl. Most likely cause?", vi: "Bạn đã gán quyền Kubernetes RBAC cho user, nhưng họ vẫn không kết nối được cluster bằng kubectl. Nguyên nhân khả dĩ nhất?" },
      options: [
        { en: "The cluster is private", vi: "Cluster là private" },
        { en: "Missing IAM permission container.clusters.get", vi: "Thiếu quyền IAM container.clusters.get" },
        { en: "Network Policy is blocking them", vi: "Network Policy đang chặn họ" },
        { en: "Binary Authorization is enabled", vi: "Binary Authorization đang bật" },
      ],
      answer: 1,
      explain: { en: "kubectl checks IAM first; without container.clusters.get the user can't connect even if RBAC is set.", vi: "kubectl kiểm tra IAM trước; thiếu container.clusters.get thì không kết nối được dù đã cấu hình RBAC." },
    },
    {
      q: { en: "You want only trusted, signed container images to be deployable to GKE/Cloud Run. Which service enforces this?", vi: "Bạn muốn chỉ image container tin cậy, đã ký mới được deploy lên GKE/Cloud Run. Dịch vụ nào áp đặt điều này?" },
      options: [
        { en: "Shielded GKE Nodes", vi: "Shielded GKE Nodes" },
        { en: "Network Policy", vi: "Network Policy" },
        { en: "Binary Authorization", vi: "Binary Authorization" },
        { en: "Master authorized networks", vi: "Master authorized networks" },
      ],
      answer: 2,
      explain: { en: "Binary Authorization is a policy gate that allows only trusted/attested images to deploy. Shielded Nodes provide secure boot, not image policy.", vi: "Binary Authorization là cổng chính sách chỉ cho image tin cậy/đã chứng thực deploy. Shielded Nodes cung cấp secure boot, không phải chính sách image." },
    },
  ],
  flashcards: [
    { front: { en: "Private GKE cluster", vi: "Private GKE cluster" }, back: { en: "Nodes have only internal IPs, isolated from the internet; control-plane access can be none/limited/unrestricted", vi: "Node chỉ có internal IP, cô lập khỏi internet; truy cập control plane có thể không/hạn chế/không hạn chế" } },
    { front: { en: "Master authorized networks", vi: "Master authorized networks" }, back: { en: "IP-range allowlist for who can reach the control-plane endpoint", vi: "Danh sách dải IP được phép tới endpoint control plane" } },
    { front: { en: "How private nodes reach the internet", vi: "Cách private node ra internet" }, back: { en: "Cloud NAT + Cloud Router (outbound only, inbound stays blocked)", vi: "Cloud NAT + Cloud Router (chỉ ra ngoài, vào vẫn bị chặn)" } },
    { front: { en: "Network Policy best-practice order", vi: "Thứ tự best-practice của Network Policy" }, back: { en: "Deny-all ingress first, then allow only expected flows by pod label", vi: "Deny-all ingress trước, rồi chỉ allow luồng mong muốn theo label pod" } },
    { front: { en: "Workload Identity vs Kubernetes Secrets", vi: "Workload Identity vs Kubernetes Secrets" }, back: { en: "Workload Identity maps K8s SA↔IAM SA, no keys (recommended); Secrets import a JSON key (manual rotation)", vi: "Workload Identity map K8s SA↔IAM SA, không khoá (khuyến nghị); Secrets import JSON key (xoay thủ công)" } },
    { front: { en: "IAM vs RBAC for GKE", vi: "IAM vs RBAC cho GKE" }, back: { en: "IAM = who manages clusters (project/folder/org); RBAC = access to in-cluster objects. kubectl checks IAM first", vi: "IAM = ai quản cluster (project/folder/org); RBAC = truy cập object trong cluster. kubectl kiểm tra IAM trước" } },
    { front: { en: "Shielded GKE Nodes", vi: "Shielded GKE Nodes" }, back: { en: "Secure boot — verify boot-component signatures; protect against rootkits", vi: "Secure boot — xác minh chữ ký thành phần boot; chống rootkit" } },
  ],
};
