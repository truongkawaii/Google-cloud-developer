import type { Section } from "../../types";

const SLIDE =
  "https://github.com/in28minutes/course-material/raw/main/14-google-certified-professional-cloud-developer/Course-Presentation-GoogleCloudProfessionalCloudDeveloper-v2.pdf";

export const s28: Section = {
  id: "28-managing-multiple-kubernetes-clusters",
  number: "28",
  group: "kubernetes",
  videoCount: 6,
  estMinutes: 42,
  slideNotes: [
    { topic: { en: "Without fleets, changes are slow and inconsistent", vi: "Không có fleet, thay đổi chậm và thiếu nhất quán" }, detail: { en: "The slide frames the pain: making a production-wide change means updating clusters one by one, often spanning multiple projects, causing repeated manual effort, inconsistent configuration, and harder governance/visibility.", vi: "Slide nêu nỗi đau: thực hiện thay đổi toàn production phải cập nhật từng cluster một, thường trải nhiều project, gây công sức thủ công lặp lại, cấu hình thiếu nhất quán, và quản trị/visibility khó hơn." } },
    { topic: { en: "Connect Agent gives a consistent hybrid experience", vi: "Connect Agent cho trải nghiệm hybrid nhất quán" }, detail: { en: "Beyond connectivity, the slide highlights the Connect Agent's benefits: unified access through the Cloud Console, a common interface across different clusters, and a consistent experience across hybrid and multi-cluster environments.", vi: "Ngoài kết nối, slide nhấn lợi ích Connect Agent: truy cập thống nhất qua Cloud Console, giao diện chung trên các cluster khác nhau, và trải nghiệm nhất quán qua môi trường hybrid và đa cluster." } },
    { topic: { en: "Policies act as guardrails", vi: "Chính sách đóng vai guardrail" }, detail: { en: "The slide phrases Policy Controller's declarative policies explicitly as 'guardrails' enforced across clusters — they constrain what is allowed rather than just observe.", vi: "Slide diễn đạt chính sách khai báo của Policy Controller rõ ràng là 'guardrail' thực thi trên các cluster — chúng ràng buộc cái gì được phép chứ không chỉ quan sát." } },
    { topic: { en: "Cluster lifecycle gcloud commands", vi: "Lệnh gcloud vòng đời cluster" }, detail: { en: "The command-line slide covers cluster management: create with --node-locations across zones, resize a node pool with clusters resize, and turn on autoscaling with clusters update --enable-autoscaling --min-nodes/--max-nodes.", vi: "Slide dòng lệnh bao quát quản lý cluster: tạo với --node-locations qua nhiều zone, resize node pool bằng clusters resize, và bật autoscaling bằng clusters update --enable-autoscaling --min-nodes/--max-nodes." } },
    { topic: { en: "Workload management kubectl commands", vi: "Lệnh kubectl quản lý workload" }, detail: { en: "Workload commands to know: expose a deployment as a LoadBalancer service (kubectl expose --type=LoadBalancer), scale replicas (kubectl scale --replicas), and roll back with kubectl rollout undo --to-revision.", vi: "Lệnh workload cần nhớ: expose deployment thành service LoadBalancer (kubectl expose --type=LoadBalancer), scale replica (kubectl scale --replicas), và rollback bằng kubectl rollout undo --to-revision." } },
    { topic: { en: "Multi-cluster traffic has several distinct tools", vi: "Traffic đa cluster có nhiều công cụ riêng biệt" }, detail: { en: "For cross-cluster traffic the slide distinguishes three options enabled by fleets: Cloud Service Mesh, Multi-cluster Gateway, and Multi-cluster Ingress — pick based on whether you need mesh features or just ingress/gateway routing.", vi: "Với traffic xuyên cluster, slide phân biệt ba lựa chọn do fleet mở khoá: Cloud Service Mesh, Multi-cluster Gateway, và Multi Cluster Ingress — chọn tuỳ bạn cần tính năng mesh hay chỉ định tuyến ingress/gateway." } },
  ],
  scenarios: [
    { situation: { en: "You want to manage multiple related Kubernetes clusters together (GKE + external).", vi: "Bạn muốn quản lý chung nhiều cluster Kubernetes liên quan (GKE + bên ngoài)." }, answer: { en: "Create a fleet", vi: "Tạo một fleet" }, why: { en: "A fleet logically groups GKE and external Kubernetes clusters — which may be on other clouds or on-premises — into one logical group for consistent management.", vi: "Fleet gom logic các cluster GKE và bên ngoài — có thể ở cloud khác hoặc on-prem — vào một nhóm để quản lý nhất quán." } },
    { situation: { en: "You need to connect a cluster OUTSIDE Google Cloud to your fleet.", vi: "Bạn cần kết nối một cluster NGOÀI Google Cloud vào fleet của mình." }, answer: { en: "Install the Connect Agent", vi: "Cài Connect Agent" }, why: { en: "You install a Connect Agent on the cluster to establish connectivity with Google Cloud, enabling unified access and management.", vi: "Bạn cài Connect Agent trên cluster để thiết lập kết nối với Google Cloud, cho phép truy cập và quản lý thống nhất." } },
    { situation: { en: "You want to apply production-wide configuration consistently across multiple clusters.", vi: "Bạn muốn áp cấu hình toàn production một cách nhất quán cho nhiều cluster." }, answer: { en: "Config Sync (group clusters in one fleet)", vi: "Config Sync (gom cluster vào một fleet)" }, why: { en: "Group the production clusters into one fleet and use Config Sync to apply the same declarative configuration across them all.", vi: "Gom các cluster production vào một fleet và dùng Config Sync để áp cùng cấu hình khai báo cho tất cả." } },
    { situation: { en: "You want traffic management across clusters.", vi: "Bạn muốn quản lý traffic xuyên các cluster." }, answer: { en: "Cloud Service Mesh, Multi-cluster Gateway, or Multi-cluster Ingress", vi: "Cloud Service Mesh, Multi-cluster Gateway, hoặc Multi-cluster Ingress" }, why: { en: "Any of these fleet-enabled tools manages traffic across different clusters; pick based on whether you need mesh features or just gateway/ingress routing.", vi: "Mỗi công cụ do fleet mở khoá này đều quản lý traffic xuyên cluster; chọn tuỳ bạn cần tính năng mesh hay chỉ định tuyến gateway/ingress." } },
  ],
  slideLink: SLIDE,
  title: {
    en: "Managing Multiple Kubernetes Clusters",
    vi: "Quản lý nhiều cluster Kubernetes",
  },
  summary: {
    en: "Enterprises often run Kubernetes clusters across multiple environments — GKE on Google Cloud, AKS on Azure, EKS on AWS, and on-prem data centers. The challenge is managing them consistently (same policies everywhere), making changes consistently, and getting visibility and governance across all clusters. A FLEET solves this by grouping related clusters into one logical group so you can update many at once, keep config consistent and get visibility. Constraints: a project can have only ONE fleet (the project is the fleet host project); a fleet can include clusters from multiple projects, other clouds (AWS/Azure) and on-prem; but a cluster can belong to only ONE fleet at a time. To join a non-GKE/off-cloud cluster to a fleet you install a CONNECT AGENT, which establishes control-plane connectivity to Google Cloud and gives unified access/management from the Cloud Console. Fleets unlock advanced multi-cluster features: Config Sync (GitOps — sync declarative config from a Git repo to many clusters), Binary Authorization (only trusted/verified images deployed) with Policy Controller (enforce declarative policy guardrails), Cloud Service Mesh, and multi-cluster Gateway / multi-cluster Ingress for cross-cluster traffic routing.",
    vi: "Doanh nghiệp thường chạy cluster Kubernetes trên nhiều môi trường — GKE trên Google Cloud, AKS trên Azure, EKS trên AWS, và data center on-prem. Thách thức là quản lý nhất quán (cùng chính sách khắp nơi), thay đổi nhất quán, và có khả năng quan sát và quản trị trên mọi cluster. FLEET giải quyết bằng cách gom các cluster liên quan vào một nhóm logic để cập nhật nhiều cluster cùng lúc, giữ cấu hình nhất quán và có visibility. Ràng buộc: một project chỉ có MỘT fleet (project đó là fleet host project); một fleet có thể chứa cluster từ nhiều project, cloud khác (AWS/Azure) và on-prem; nhưng một cluster chỉ thuộc về MỘT fleet tại một thời điểm. Để gắn cluster non-GKE/ngoài cloud vào fleet, bạn cài CONNECT AGENT — phần mềm thiết lập kết nối control-plane tới Google Cloud, cho phép truy cập/quản lý thống nhất từ Cloud Console. Fleet mở khoá các tính năng đa cluster nâng cao: Config Sync (GitOps — đồng bộ cấu hình khai báo từ Git repo tới nhiều cluster), Binary Authorization (chỉ deploy image đáng tin/đã xác minh) với Policy Controller (thực thi guardrail chính sách khai báo), Cloud Service Mesh, và multi-cluster Gateway / multi-cluster Ingress để định tuyến traffic xuyên cluster.",
  },
  simpleExplain: {
    en: `Imagine you run many shops in different cities, even in different countries (clusters on Google, Amazon, your own building). If you want to change the price of one item everywhere, you'd have to call each shop one by one. Slow, and people get it wrong.

A fleet is like grouping all those shops under one head office. Now you make one announcement and it reaches every shop at once - same rules, same look, easy to check.

Some rules: one head office per company (one fleet per project), and a shop can only report to one head office at a time. Shops outside Google need a special phone line installed to reach the head office - that phone line is the Connect Agent.

Once grouped, you unlock superpowers: Config Sync copies settings from one master notebook (Git) to all shops automatically; Binary Authorization makes sure only approved products get sold; and traffic tools route customers smartly across shops.`,
    vi: `Hãy tưởng tượng bạn có nhiều cửa hàng ở các thành phố khác nhau, thậm chí các nước khác nhau (cluster trên Google, Amazon, toà nhà của bạn). Nếu muốn đổi giá một món hàng ở khắp nơi, bạn phải gọi từng cửa hàng một. Chậm, mà còn dễ làm sai.

Fleet giống như gom tất cả cửa hàng đó về dưới một trụ sở chính. Giờ bạn ra một thông báo là tới được mọi cửa hàng cùng lúc - cùng luật, cùng kiểu, dễ kiểm tra.

Vài luật: mỗi công ty một trụ sở chính (một fleet mỗi project), và một cửa hàng chỉ báo cáo cho một trụ sở tại một thời điểm. Cửa hàng ngoài Google cần lắp một đường dây điện thoại đặc biệt để liên lạc với trụ sở - đường dây đó chính là Connect Agent.

Khi đã gom lại, bạn mở khoá nhiều sức mạnh: Config Sync sao chép cài đặt từ một quyển sổ gốc (Git) sang mọi cửa hàng tự động; Binary Authorization đảm bảo chỉ hàng đã duyệt mới được bán; và các công cụ traffic điều hướng khách thông minh qua các cửa hàng.`,
  },
  deepDive: {
    what: {
      en: "A fleet is a logical group of related Kubernetes clusters — GKE plus external clusters on other clouds (AKS, EKS) or on-prem — managed together as one unit. The project a fleet is associated with is the fleet host project. To join a cluster outside Google Cloud you install a Connect Agent. Fleets unlock advanced multi-cluster features like Config Sync, Binary Authorization, Cloud Service Mesh and multi-cluster Gateway/Ingress.",
      vi: "Fleet là một nhóm logic các cluster Kubernetes liên quan — GKE cộng cluster bên ngoài trên cloud khác (AKS, EKS) hoặc on-prem — quản lý chung như một khối. Project mà fleet gắn vào là fleet host project. Để gắn cluster ngoài Google Cloud bạn cài Connect Agent. Fleet mở khoá các tính năng đa cluster nâng cao như Config Sync, Binary Authorization, Cloud Service Mesh và multi-cluster Gateway/Ingress.",
    },
    why: {
      en: "Enterprises run clusters across many environments, and making a production-wide change one cluster at a time is slow, error-prone and inconsistent, with poor governance and visibility. A fleet lets you update many clusters at once, keep configuration consistent everywhere, and get unified visibility and policy enforcement across the whole estate.",
      vi: "Doanh nghiệp chạy cluster trên nhiều môi trường, và thực hiện thay đổi toàn production từng cluster một thì chậm, dễ sai và thiếu nhất quán, quản trị và visibility kém. Fleet cho phép cập nhật nhiều cluster cùng lúc, giữ cấu hình nhất quán khắp nơi, và có visibility cùng thực thi chính sách thống nhất trên toàn bộ.",
    },
    when: {
      en: "Use a fleet when you have multiple related clusters to manage consistently. Remember the constraints: ONE fleet per project (host project); a fleet can span multiple projects/clouds/on-prem; but a cluster belongs to only ONE fleet at a time. Install the Connect Agent specifically for non-GKE/off-cloud clusters. For a single GKE cluster a fleet adds little value.",
      vi: "Dùng fleet khi bạn có nhiều cluster liên quan cần quản lý nhất quán. Nhớ ràng buộc: MỘT fleet mỗi project (host project); một fleet trải nhiều project/cloud/on-prem; nhưng một cluster chỉ thuộc MỘT fleet tại một thời điểm. Cài Connect Agent riêng cho cluster non-GKE/ngoài cloud. Với một cluster GKE đơn lẻ thì fleet ít giá trị.",
    },
    how: {
      en: "Register a GKE cluster with gcloud container fleet memberships register --gke-cluster=...; for an off-cloud cluster pass --context/--kubeconfig so the Connect Agent is installed during registration. Enable Config Sync with gcloud container fleet config-management enable and point it at a Git repo (single source of truth). Enable cross-cluster traffic with gcloud container fleet ingress enable or gcloud container fleet mesh enable.",
      vi: "Đăng ký cluster GKE bằng gcloud container fleet memberships register --gke-cluster=...; với cluster ngoài cloud thì truyền --context/--kubeconfig để Connect Agent được cài khi đăng ký. Bật Config Sync bằng gcloud container fleet config-management enable và trỏ tới một Git repo (nguồn sự thật duy nhất). Bật traffic xuyên cluster bằng gcloud container fleet ingress enable hoặc gcloud container fleet mesh enable.",
    },
    examples: [
      { en: "You group production GKE, an AKS cluster and an on-prem cluster into one fleet so a single policy change reaches all three.", vi: "Bạn gom GKE production, một cluster AKS và một cluster on-prem vào một fleet để một thay đổi chính sách tới được cả ba." },
      { en: "An on-prem cluster joins the fleet after installing the Connect Agent, which establishes control-plane connectivity to Google Cloud.", vi: "Một cluster on-prem gia nhập fleet sau khi cài Connect Agent, thiết lập kết nối control-plane tới Google Cloud." },
      { en: "Config Sync syncs declarative YAML from a Git repo to every cluster in the fleet, so they never drift out of config.", vi: "Config Sync đồng bộ YAML khai báo từ Git repo tới mọi cluster trong fleet, nên chúng không bao giờ lệch cấu hình." },
      { en: "Binary Authorization plus Policy Controller blocks any unverified image from deploying anywhere in the fleet.", vi: "Binary Authorization cùng Policy Controller chặn mọi image chưa xác minh deploy ở bất kỳ đâu trong fleet." },
      { en: "Multi-cluster Ingress routes user traffic to the nearest healthy cluster across regions with one configuration.", vi: "Multi-cluster Ingress định tuyến traffic người dùng tới cluster khoẻ gần nhất qua các region với một cấu hình duy nhất." },
    ],
  },
  objectives: [
    { en: "Explain the challenges of managing multiple clusters across clouds and on-prem (consistency, visibility, governance).", vi: "Giải thích thách thức quản lý nhiều cluster qua nhiều cloud và on-prem (nhất quán, visibility, quản trị)." },
    { en: "Define a fleet and why it's needed (manage related clusters as one logical group).", vi: "Định nghĩa fleet và vì sao cần (quản lý các cluster liên quan như một nhóm logic)." },
    { en: "Know the fleet constraints: one fleet per project (host project); a cluster in only one fleet.", vi: "Biết ràng buộc của fleet: một fleet mỗi project (host project); một cluster chỉ thuộc một fleet." },
    { en: "Explain the Connect Agent for joining non-GKE/off-cloud clusters to a fleet.", vi: "Giải thích Connect Agent để gắn cluster non-GKE/ngoài cloud vào fleet." },
    { en: "List advanced fleet features: Config Sync, Binary Authorization + Policy Controller, Cloud Service Mesh, multi-cluster Gateway/Ingress.", vi: "Liệt kê tính năng fleet nâng cao: Config Sync, Binary Authorization + Policy Controller, Cloud Service Mesh, multi-cluster Gateway/Ingress." },
    { en: "Match the right tool to common multi-cluster scenarios.", vi: "Khớp đúng công cụ với các tình huống đa cluster thường gặp." },
  ],
  keyConcepts: [
    { term: "Multi-cluster challenge", en: "Running clusters across GKE, AKS, EKS and on-prem makes consistent management, consistent change, and cross-cluster visibility/governance hard.", vi: "Chạy cluster trên GKE, AKS, EKS và on-prem khiến việc quản lý nhất quán, thay đổi nhất quán, và visibility/quản trị xuyên cluster trở nên khó." },
    { term: "Fleet", en: "A logical group of related Kubernetes clusters (GKE or external) managed together — update many at once, keep config consistent, get unified visibility.", vi: "Một nhóm logic các cluster Kubernetes liên quan (GKE hoặc bên ngoài) quản lý chung — cập nhật nhiều cùng lúc, giữ cấu hình nhất quán, visibility thống nhất." },
    { term: "Fleet host project", en: "The single Google Cloud project a fleet is associated with. A project can have only ONE fleet.", vi: "Project Google Cloud duy nhất mà fleet gắn vào. Một project chỉ có MỘT fleet." },
    { term: "Fleet constraints", en: "One fleet per project; a fleet can include clusters from multiple projects, other clouds (AWS/Azure) and on-prem; a cluster belongs to only ONE fleet at a time.", vi: "Một fleet mỗi project; một fleet chứa được cluster từ nhiều project, cloud khác (AWS/Azure) và on-prem; một cluster chỉ thuộc MỘT fleet tại một thời điểm." },
    { term: "Connect Agent", en: "Software installed on clusters OUTSIDE Google Cloud (on-prem/other clouds) to establish control-plane connectivity, enabling unified access/management from the Cloud Console.", vi: "Phần mềm cài trên cluster NGOÀI Google Cloud (on-prem/cloud khác) để thiết lập kết nối control-plane, cho phép truy cập/quản lý thống nhất từ Cloud Console." },
    { term: "Config Sync", en: "GitOps-style central config: store declarative config in a Git repo (single source of truth) and sync it to many clusters so they stay consistent.", vi: "Cấu hình tập trung kiểu GitOps: lưu cấu hình khai báo trong Git repo (single source of truth) và đồng bộ tới nhiều cluster để chúng nhất quán." },
    { term: "Binary Authorization", en: "Ensures only trusted, verified, authorized container images are deployed to clusters (controls what can be deployed).", vi: "Đảm bảo chỉ image container đáng tin, đã xác minh, được phép mới deploy lên cluster (kiểm soát những gì được deploy)." },
    { term: "Policy Controller", en: "Enforces declarative policies (guardrails) across clusters; policies are checked before every deployment.", vi: "Thực thi chính sách khai báo (guardrail) trên các cluster; chính sách được kiểm tra trước mỗi lần deploy." },
    { term: "Multi-cluster Gateway / Ingress", en: "Route gateway/ingress traffic across multiple clusters with a single configuration.", vi: "Định tuyến traffic gateway/ingress qua nhiều cluster với một cấu hình duy nhất." },
  ],
  handsOn: [
    { en: "Enable the fleet feature and register a GKE cluster to the fleet (host project).", vi: "Bật tính năng fleet và đăng ký một cluster GKE vào fleet (host project).", cmd: "gcloud container fleet memberships register demo-cluster \\\n  --gke-cluster=us-central1/demo-cluster --enable-workload-identity" },
    { en: "Join a cluster OUTSIDE Google Cloud by installing the Connect Agent during registration.", vi: "Gắn một cluster NGOÀI Google Cloud bằng cách cài Connect Agent khi đăng ký.", cmd: "gcloud container fleet memberships register onprem-cluster \\\n  --context=onprem-ctx --kubeconfig=~/.kube/config \\\n  --enable-workload-identity   # cai dat Connect Agent tren cluster" },
    { en: "Enable Config Sync to apply declarative config from a Git repo across the fleet (GitOps).", vi: "Bật Config Sync để áp cấu hình khai báo từ Git repo trên cả fleet (GitOps).", cmd: "gcloud container fleet config-management enable\n# apply-spec.yaml: configSync.syncRepo, syncBranch -> Git la single source of truth" },
    { en: "Enable a multi-cluster mesh / multi-cluster Ingress feature on the fleet for cross-cluster traffic.", vi: "Bật tính năng mesh đa cluster / multi-cluster Ingress trên fleet cho traffic xuyên cluster.", cmd: "gcloud container fleet ingress enable --config-membership=demo-cluster\ngcloud container fleet mesh enable" },
  ],
  examTips: [
    { en: "'Manage many related clusters (GKE + external) together / production-wide consistent change' = Fleet. The associated project = fleet host project.", vi: "'Quản lý chung nhiều cluster liên quan (GKE + bên ngoài) / thay đổi nhất quán toàn production' = Fleet. Project gắn vào = fleet host project." },
    { en: "Constraints: ONE fleet per project; a fleet spans multiple projects/clouds/on-prem; a cluster is in only ONE fleet at a time.", vi: "Ràng buộc: MỘT fleet mỗi project; một fleet trải nhiều project/cloud/on-prem; một cluster chỉ ở MỘT fleet tại một thời điểm." },
    { en: "'Connect an on-prem / non-GKE cluster to Google Cloud' = install the Connect Agent.", vi: "'Kết nối cluster on-prem / non-GKE tới Google Cloud' = cài Connect Agent." },
    { en: "Feature → scenario: 'consistent config from Git to many clusters' = Config Sync (GitOps); 'only trusted images deploy' = Binary Authorization (+ Policy Controller guardrails); 'traffic across clusters' = Cloud Service Mesh / multi-cluster Gateway / multi-cluster Ingress.", vi: "Tính năng → tình huống: 'cấu hình nhất quán từ Git tới nhiều cluster' = Config Sync (GitOps); 'chỉ image đáng tin được deploy' = Binary Authorization (+ guardrail Policy Controller); 'traffic xuyên cluster' = Cloud Service Mesh / multi-cluster Gateway / multi-cluster Ingress." },
  ],
  mindmap: {
    en: `# Managing Multiple Clusters
## Challenge
- Clusters across GKE / AKS / EKS / on-prem
- Consistent management & changes
- Visibility & governance across clusters
## Fleet
- Logical group of related clusters
- Update many at once, consistent config, visibility
### Constraints
- One fleet per project (= fleet host project)
- Fleet spans multiple projects/clouds/on-prem
- A cluster -> only ONE fleet at a time
## Connect Agent
- Installed on clusters OUTSIDE Google Cloud
- Establishes control-plane connectivity
- Unified access from Cloud Console
## Advanced features
- Config Sync (GitOps, Git = source of truth)
- Binary Authorization (only trusted images)
  - Policy Controller (declarative guardrails)
- Cloud Service Mesh
- Multi-cluster Gateway / Multi-cluster Ingress`,
    vi: `# Quản lý nhiều cluster
## Thách thức
- Cluster trên GKE / AKS / EKS / on-prem
- Quản lý & thay đổi nhất quán
- Visibility & quản trị xuyên cluster
## Fleet
- Nhóm logic các cluster liên quan
- Cập nhật nhiều cùng lúc, cấu hình nhất quán, visibility
### Ràng buộc
- Một fleet mỗi project (= fleet host project)
- Fleet trải nhiều project/cloud/on-prem
- Một cluster -> chỉ MỘT fleet tại một thời điểm
## Connect Agent
- Cài trên cluster NGOÀI Google Cloud
- Thiết lập kết nối control-plane
- Truy cập thống nhất từ Cloud Console
## Tính năng nâng cao
- Config Sync (GitOps, Git = nguồn sự thật)
- Binary Authorization (chỉ image đáng tin)
  - Policy Controller (guardrail khai báo)
- Cloud Service Mesh
- Multi-cluster Gateway / Multi-cluster Ingress`,
  },
  quiz: [
    {
      q: { en: "You want to manage many related GKE and external Kubernetes clusters together as one logical group. What do you create?", vi: "Bạn muốn quản lý chung nhiều cluster GKE và bên ngoài liên quan như một nhóm logic. Bạn tạo gì?" },
      options: [
        { en: "A StorageClass", vi: "Một StorageClass" },
        { en: "A fleet", vi: "Một fleet" },
        { en: "A namespace", vi: "Một namespace" },
        { en: "A service mesh", vi: "Một service mesh" },
      ],
      answer: 1,
      explain: { en: "A fleet groups related clusters (GKE or external) for consistent management and visibility.", vi: "Fleet gom các cluster liên quan (GKE hoặc bên ngoài) để quản lý và quan sát nhất quán." },
    },
    {
      q: { en: "Which statement about fleet constraints is TRUE?", vi: "Phát biểu nào về ràng buộc fleet là ĐÚNG?" },
      options: [
        { en: "A project can have many fleets", vi: "Một project có thể có nhiều fleet" },
        { en: "A cluster can belong to many fleets simultaneously", vi: "Một cluster có thể thuộc nhiều fleet cùng lúc" },
        { en: "A project has only one fleet, and a cluster belongs to only one fleet at a time", vi: "Một project chỉ có một fleet, và một cluster chỉ thuộc một fleet tại một thời điểm" },
        { en: "A fleet cannot include on-prem clusters", vi: "Fleet không thể chứa cluster on-prem" },
      ],
      answer: 2,
      explain: { en: "One fleet per (host) project; a fleet can span projects/clouds/on-prem, but each cluster is in only one fleet at a time.", vi: "Một fleet mỗi (host) project; một fleet trải nhiều project/cloud/on-prem, nhưng mỗi cluster chỉ ở một fleet tại một thời điểm." },
    },
    {
      q: { en: "You need to connect an on-premises (non-GKE) cluster to a fleet in Google Cloud. What do you install on the cluster?", vi: "Bạn cần kết nối một cluster on-prem (non-GKE) tới fleet trong Google Cloud. Bạn cài gì trên cluster?" },
      options: [
        { en: "The Connect Agent", vi: "Connect Agent" },
        { en: "An Envoy sidecar", vi: "Một Envoy sidecar" },
        { en: "A StorageClass", vi: "Một StorageClass" },
        { en: "kubectl", vi: "kubectl" },
      ],
      answer: 0,
      explain: { en: "The Connect Agent runs on off-cloud clusters to establish control-plane connectivity to Google Cloud.", vi: "Connect Agent chạy trên cluster ngoài cloud để thiết lập kết nối control-plane tới Google Cloud." },
    },
    {
      q: { en: "You want to apply the same declarative configuration consistently to many clusters from a single Git source of truth. Which fleet feature?", vi: "Bạn muốn áp cùng cấu hình khai báo nhất quán cho nhiều cluster từ một nguồn Git duy nhất. Tính năng fleet nào?" },
      options: [
        { en: "Binary Authorization", vi: "Binary Authorization" },
        { en: "Config Sync", vi: "Config Sync" },
        { en: "Multi-cluster Ingress", vi: "Multi-cluster Ingress" },
        { en: "Connect Agent", vi: "Connect Agent" },
      ],
      answer: 1,
      explain: { en: "Config Sync uses GitOps — a Git repo as single source of truth synced to many clusters.", vi: "Config Sync dùng GitOps — Git repo làm nguồn sự thật duy nhất đồng bộ tới nhiều cluster." },
    },
    {
      q: { en: "You must ensure only trusted, verified container images can be deployed across all clusters. Which feature?", vi: "Bạn phải đảm bảo chỉ image container đáng tin, đã xác minh mới được deploy lên mọi cluster. Tính năng nào?" },
      options: [
        { en: "Config Sync", vi: "Config Sync" },
        { en: "Binary Authorization (with Policy Controller)", vi: "Binary Authorization (cùng Policy Controller)" },
        { en: "Multi-cluster Gateway", vi: "Multi-cluster Gateway" },
        { en: "mTLS", vi: "mTLS" },
      ],
      answer: 1,
      explain: { en: "Binary Authorization ensures only trusted/verified images deploy; Policy Controller enforces declarative guardrails.", vi: "Binary Authorization đảm bảo chỉ image đáng tin/đã xác minh được deploy; Policy Controller thực thi guardrail khai báo." },
    },
  ],
  flashcards: [
    { front: { en: "What is a fleet?", vi: "Fleet là gì?" }, back: { en: "A logical group of related clusters (GKE or external) managed together.", vi: "Một nhóm logic các cluster liên quan (GKE hoặc bên ngoài) quản lý chung." } },
    { front: { en: "Fleet host project rule", vi: "Quy tắc fleet host project" }, back: { en: "A project can have only ONE fleet; that project is the fleet host project.", vi: "Một project chỉ có MỘT fleet; project đó là fleet host project." } },
    { front: { en: "Can a cluster be in two fleets?", vi: "Một cluster có thể ở hai fleet?" }, back: { en: "No — a cluster belongs to only one fleet at a time (but a fleet spans projects/clouds/on-prem).", vi: "Không — một cluster chỉ thuộc một fleet tại một thời điểm (nhưng fleet trải nhiều project/cloud/on-prem)." } },
    { front: { en: "What is the Connect Agent?", vi: "Connect Agent là gì?" }, back: { en: "Software on off-cloud/non-GKE clusters that establishes control-plane connectivity to Google Cloud.", vi: "Phần mềm trên cluster ngoài cloud/non-GKE thiết lập kết nối control-plane tới Google Cloud." } },
    { front: { en: "Config Sync", vi: "Config Sync" }, back: { en: "GitOps — sync declarative config from a Git repo (source of truth) to many clusters.", vi: "GitOps — đồng bộ cấu hình khai báo từ Git repo (nguồn sự thật) tới nhiều cluster." } },
    { front: { en: "Binary Authorization + Policy Controller", vi: "Binary Authorization + Policy Controller" }, back: { en: "Only trusted/verified images deploy; Policy Controller enforces declarative guardrails before deploy.", vi: "Chỉ image đáng tin/đã xác minh được deploy; Policy Controller thực thi guardrail khai báo trước khi deploy." } },
    { front: { en: "Cross-cluster traffic options", vi: "Tuỳ chọn traffic xuyên cluster" }, back: { en: "Cloud Service Mesh, Multi-cluster Gateway, Multi-cluster Ingress.", vi: "Cloud Service Mesh, Multi-cluster Gateway, Multi-cluster Ingress." } },
  ],
};
