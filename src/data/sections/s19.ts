import type { Section } from "../../types";

const SLIDE =
  "https://github.com/in28minutes/course-material/raw/main/14-google-certified-professional-cloud-developer/Course-Presentation-GoogleCloudProfessionalCloudDeveloper-v2.pdf";

export const s19: Section = {
  id: "19-getting-started-with-google-kubernetes-engine",
  number: "19",
  group: "kubernetes",
  videoCount: 13,
  estMinutes: 91,
  slideNotes: [
    { topic: { en: "The undifferentiated heavy lifting argument", vi: "Lập luận 'undifferentiated heavy lifting'" }, detail: { en: "The slide frames managed Kubernetes around avoiding 'undifferentiated heavy lifting' — infra setup, control-plane install, node patching/upgrades and observability wiring add no business value, so handing them to the cloud lets teams focus on their applications.", vi: "Slide đóng khung managed Kubernetes quanh việc tránh 'undifferentiated heavy lifting' — dựng hạ tầng, cài control plane, vá/nâng cấp node và đấu nối observability không tạo giá trị kinh doanh, nên giao cho cloud giúp đội tập trung vào ứng dụng." } },
    { topic: { en: "Cost management via autoscaling", vi: "Quản lý chi phí qua autoscaling" }, detail: { en: "In the problem/solution table, managed Kubernetes addresses cost management specifically through autoscaling: you pay only for resources actually needed instead of over-provisioning for peak load.", vi: "Trong bảng vấn đề/giải pháp, managed Kubernetes giải quyết quản lý chi phí cụ thể qua autoscaling: chỉ trả cho tài nguyên thực sự cần thay vì cấp dư cho tải đỉnh." } },
    { topic: { en: "Standard mode requires explicit node steps", vi: "Standard mode cần thao tác node tường minh" }, detail: { en: "The Standard workflow has extra steps Autopilot lacks: when creating the cluster you must configure node count, machine type and size, and later manage nodes manually — including a separate node-resize step (step 7) and enabling cluster autoscaling (step 8).", vi: "Quy trình Standard có bước thừa mà Autopilot không có: khi tạo cluster phải cấu hình số node, loại máy và kích thước, và sau đó quản node thủ công — gồm bước resize node riêng (bước 7) và bật cluster autoscaling (bước 8)." } },
    { topic: { en: "Spot VMs and committed-use discounts (Standard cost levers)", vi: "Spot VM và committed-use discount (đòn bẩy chi phí Standard)" }, detail: { en: "The scenarios slide says: to keep Standard costs low, use Spot VMs for fault-tolerant non-immediate workloads, apply committed-use discounts, and pick the right machine type for the workload. These are Standard-only because you control the nodes.", vi: "Slide kịch bản nói: để giảm chi phí Standard, dùng Spot VM cho workload chịu lỗi không gấp, áp dụng committed-use discount, và chọn đúng loại máy cho workload. Đây là đặc quyền của Standard vì bạn kiểm soát node." } },
    { topic: { en: "GPUs/TPUs and SSH access drive Standard choice", vi: "GPU/TPU và SSH quyết định chọn Standard" }, detail: { en: "The slide gives concrete reasons teams still pick Standard: attaching GPUs/TPUs for ML/HPC, node-level SSH access to install custom agents, and choosing specific disk types — node-level control Autopilot deliberately hides.", vi: "Slide đưa lý do cụ thể đội vẫn chọn Standard: gắn GPU/TPU cho ML/HPC, SSH vào node để cài agent tuỳ chỉnh, và chọn loại đĩa cụ thể — quyền kiểm soát mức node mà Autopilot cố tình ẩn đi." } },
    { topic: { en: "Autopilot enforces security best practices by default", vi: "Autopilot bắt buộc best practice bảo mật mặc định" }, detail: { en: "The 'why teams use Autopilot' slide highlights that upgrades happen automatically and safely and security best practices are enforced by default — reliability and hardening are built into the platform rather than left to the operator.", vi: "Slide 'vì sao đội dùng Autopilot' nhấn mạnh nâng cấp diễn ra tự động và an toàn, và best practice bảo mật được bắt buộc mặc định — độ tin cậy và làm cứng bảo mật nằm sẵn trong nền tảng thay vì để người vận hành lo." } },
    { topic: { en: "The 10-step Kubernetes journey", vi: "Hành trình Kubernetes 10 bước" }, detail: { en: "The journey slides lay out the full lifecycle in order: create cluster → connect via Cloud Shell → deploy → expose as Service → scale replicas → enable HPA → (Standard) resize/autoscale nodes → finally delete the service, deployment and cluster to stop charges.", vi: "Các slide hành trình trình bày đầy đủ vòng đời theo thứ tự: tạo cluster → kết nối qua Cloud Shell → deploy → expose thành Service → scale replica → bật HPA → (Standard) resize/autoscale node → cuối cùng xoá service, deployment và cluster để ngừng tính phí." } },
    { topic: { en: "GKE is the most exam-critical service", vi: "GKE là dịch vụ trọng yếu nhất của kỳ thi" }, detail: { en: "A dedicated slide states Google Cloud certifications place strong emphasis on GKE (Google originated Kubernetes), so mastering Kubernetes concepts is critical for the exam — and the course intentionally splits the topic into security, networking, hybrid, storage and YAML.", vi: "Một slide riêng nêu chứng chỉ Google Cloud đặt trọng tâm lớn vào GKE (Google khai sinh Kubernetes), nên thành thạo khái niệm Kubernetes là then chốt cho kỳ thi — và khoá học cố ý chia chủ đề thành bảo mật, mạng, hybrid, lưu trữ và YAML." } },
  ],
  scenarios: [
    { situation: { en: "You want to keep GKE costs as low as possible and not worry about managing or scaling worker nodes.", vi: "Bạn muốn giữ chi phí GKE thấp nhất có thể và không phải lo quản lý hay scale worker node." }, answer: { en: "Use GKE Autopilot mode", vi: "Dùng GKE Autopilot mode" }, why: { en: "Autopilot lets Google manage all nodes and bills only for CPU/memory your pods request, so there is no idle-node cost and node management is automatic.", vi: "Autopilot để Google quản mọi node và chỉ tính phí theo CPU/memory pod yêu cầu, nên không tốn phí node nhàn rỗi và quản node là tự động." } },
    { situation: { en: "On a GKE Standard cluster you have cost-sensitive, non-immediate (fault-tolerant) workloads and want to cut spend.", vi: "Trên cluster GKE Standard bạn có workload nhạy chi phí, không gấp (chịu lỗi) và muốn giảm chi tiêu." }, answer: { en: "Use Spot VMs + committed-use discounts; pick the right machine type", vi: "Dùng Spot VM + committed-use discount; chọn đúng loại máy" }, why: { en: "On Standard you control the nodes, so Spot VMs (cheaper) suit fault-tolerant batch work, committed-use discounts lower steady costs, and matching machine type to workload avoids waste.", vi: "Với Standard bạn kiểm soát node, nên Spot VM (rẻ hơn) hợp với batch chịu lỗi, committed-use discount giảm chi phí ổn định, và chọn loại máy đúng workload tránh lãng phí." } },
    { situation: { en: "You need an efficient, fully autoscaling GKE solution — scale pods on load, and scale nodes too if on Standard.", vi: "Bạn cần giải pháp GKE autoscaling đầy đủ, hiệu quả — scale pod theo tải, và scale cả node nếu dùng Standard." }, answer: { en: "Horizontal Pod Autoscaler (+ Cluster Autoscaler on Standard, or just Autopilot)", vi: "Horizontal Pod Autoscaler (+ Cluster Autoscaler với Standard, hoặc dùng Autopilot)" }, why: { en: "HPA scales the number of pods on a metric (e.g. CPU); on Standard you also add the cluster autoscaler for nodes, while Autopilot handles node scaling for you.", vi: "HPA scale số pod theo metric (vd CPU); với Standard bạn thêm cluster autoscaler cho node, còn Autopilot tự lo scale node." } },
    { situation: { en: "You need to attach GPUs/TPUs for ML, SSH into nodes to install custom agents, or run hybrid clusters.", vi: "Bạn cần gắn GPU/TPU cho ML, SSH vào node để cài agent tuỳ chỉnh, hoặc chạy hybrid cluster." }, answer: { en: "Use GKE Standard mode", vi: "Dùng GKE Standard mode" }, why: { en: "These need node-level control (specific machine/disk types, GPU/TPU, SSH, hybrid) that Autopilot deliberately hides — only Standard lets you configure the nodes.", vi: "Những việc này cần kiểm soát mức node (loại máy/đĩa cụ thể, GPU/TPU, SSH, hybrid) mà Autopilot cố tình ẩn — chỉ Standard cho phép cấu hình node." } },
    { situation: { en: "What is the smallest unit in Kubernetes that runs your microservice instance?", vi: "Đơn vị nhỏ nhất trong Kubernetes chạy một instance microservice của bạn là gì?" }, answer: { en: "A Pod", vi: "Pod" }, why: { en: "A Pod is the smallest deployable unit; each instance of a deployment is one pod, and pods are internal until exposed by a Service.", vi: "Pod là đơn vị triển khai nhỏ nhất; mỗi instance của deployment là một pod, và pod chỉ nội bộ cho tới khi được Service expose." } },
    { situation: { en: "You need a stable way to expose the pods of a deployment to the outside world and load-balance across them.", vi: "Bạn cần cách ổn định để expose các pod của một deployment ra bên ngoài và cân bằng tải giữa chúng." }, answer: { en: "A Service (type LoadBalancer)", vi: "Service (type LoadBalancer)" }, why: { en: "Pods are internal and ephemeral; a Service gives a stable front end and distributes requests across the healthy pods. type=LoadBalancer creates a Google Cloud load balancer with an external IP.", vi: "Pod là nội bộ và ephemeral; Service tạo front end ổn định và phân phối request giữa các pod khoẻ. type=LoadBalancer tạo load balancer Google Cloud với IP ngoài." } },
  ],
  slideLink: SLIDE,
  title: {
    en: "Getting Started with Google Kubernetes Engine (GKE)",
    vi: "Bắt đầu với Google Kubernetes Engine (GKE)",
  },
  summary: {
    en: "Managing Kubernetes yourself (self-managed, on-prem) means provisioning infra, installing the control plane and worker nodes, upgrading, securing and observing the cluster — very high operational overhead. Cloud-managed Kubernetes lets the provider run the infra + control plane (incl. upgrades, observability, availability) so you only worry about node config and your workloads. GKE is Google Cloud's fully managed Kubernetes (Google created Kubernetes from Borg/Omega). It runs in two modes: Standard (you choose number + type of worker nodes; you pay per node) and Autopilot (Google manages all nodes; you pay only for CPU/memory your pods request; recommended default). You use gcloud container clusters ... to create/connect to a cluster and kubectl to manage Kubernetes objects. Core logical objects: Deployment (manages your app + replicas) → Pods (instances, smallest deployable unit, internal only) → Service (exposes pods, e.g. type LoadBalancer, and load balances). Scaling: kubectl scale (manual) and HPA (autoscale pods); GKE Standard also needs node scaling (resize / cluster autoscaler). Kubernetes self-heals: delete a pod and it is recreated.",
    vi: "Tự quản Kubernetes (self-managed, on-prem) phải tự cấp hạ tầng, cài control plane + worker node, tự nâng cấp, bảo mật và giám sát cluster — chi phí vận hành rất cao. Kubernetes do cloud quản lý: nhà cung cấp lo hạ tầng + control plane (gồm nâng cấp, observability, độ sẵn sàng), bạn chỉ lo cấu hình node và workload của mình. GKE là Kubernetes quản lý hoàn toàn của Google Cloud (Google tạo ra Kubernetes từ Borg/Omega). GKE có hai chế độ: Standard (bạn chọn số lượng + loại worker node; trả tiền theo node) và Autopilot (Google quản lý mọi node; chỉ trả theo CPU/memory mà pod yêu cầu; là mặc định khuyến nghị). Dùng gcloud container clusters ... để tạo/kết nối cluster, dùng kubectl để quản lý các đối tượng Kubernetes. Đối tượng logic cốt lõi: Deployment (quản lý app + số replica) → Pod (instance, đơn vị triển khai nhỏ nhất, chỉ nội bộ) → Service (expose pod, vd type LoadBalancer, và cân bằng tải). Mở rộng: kubectl scale (thủ công) và HPA (autoscale pod); GKE Standard còn cần scale node (resize / cluster autoscaler). Kubernetes tự phục hồi: xoá một pod thì nó được tạo lại.",
  },
  simpleExplain: {
    en: `Running Kubernetes yourself is like building your own swimming pool: you dig it, fill it, fix the pump, clean it, and check the chemicals every day. Exhausting. GKE is Google saying "use our pool — we handle all the boring maintenance, you just swim."
GKE comes in two styles. Standard mode is like renting a whole set of rooms in a hotel: you pick how many rooms and how big, and you pay for them even if nobody sleeps there tonight. You get more control, but more to manage.
Autopilot mode is like a smart hotel that gives you exactly the bed space your guests need and charges you only for what they actually use. Google handles the rooms; you just bring your guests (your apps). It's the easy default.
Quick vocabulary: a Pod is one running copy of your app (like one customer). A Deployment is the rule that says "keep 3 copies running." A Service is the front desk that gives one stable phone number and sends callers to whichever copy is free.`,
    vi: `Tự chạy Kubernetes giống như tự xây hồ bơi: bạn đào, bơm nước, sửa máy lọc, dọn rửa, kiểm tra hoá chất mỗi ngày. Mệt lử. GKE là Google nói "dùng hồ của tụi tôi — việc bảo trì chán ngắt để tụi tôi lo, bạn chỉ việc bơi."
GKE có hai kiểu. Standard giống như thuê nguyên một dãy phòng khách sạn: bạn chọn bao nhiêu phòng và phòng to cỡ nào, và bạn trả tiền dù tối nay không ai ngủ. Kiểm soát nhiều hơn, nhưng phải lo nhiều hơn.
Autopilot giống như khách sạn thông minh, chỉ đưa đúng chỗ nằm mà khách của bạn cần và chỉ tính tiền phần thực sự dùng. Google lo phòng ốc; bạn chỉ việc dẫn khách (ứng dụng) tới. Đây là lựa chọn mặc định dễ thở.
Từ vựng nhanh: Pod là một bản sao đang chạy của ứng dụng (như một vị khách). Deployment là luật nói "luôn giữ 3 bản sao chạy." Service là quầy lễ tân đưa ra một số điện thoại cố định và chuyển người gọi tới bản sao nào đang rảnh.`,
  },
  deepDive: {
    what: {
      en: "GKE (Google Kubernetes Engine) is Google Cloud's fully managed Kubernetes service — Google created Kubernetes from its internal Borg/Omega systems. Google runs the infrastructure and control plane (including upgrades, observability and availability) for you. GKE has two modes: Standard (you choose the number and type of worker nodes) and Autopilot (Google manages all nodes and you pay only for what your pods request).",
      vi: "GKE (Google Kubernetes Engine) là dịch vụ Kubernetes quản lý hoàn toàn của Google Cloud — Google tạo ra Kubernetes từ hệ thống nội bộ Borg/Omega. Google lo hạ tầng và control plane (gồm nâng cấp, observability và độ sẵn sàng) cho bạn. GKE có hai chế độ: Standard (bạn chọn số lượng và loại worker node) và Autopilot (Google quản mọi node và bạn chỉ trả theo những gì pod yêu cầu).",
    },
    why: {
      en: "Running Kubernetes yourself means provisioning infrastructure, installing the control plane, patching and upgrading nodes, securing and observing the cluster — high operational overhead that adds no business value. A managed service offloads this so your team focuses on the application. Autopilot goes further by removing node management entirely and billing per pod request, which cuts idle-node cost.",
      vi: "Tự chạy Kubernetes nghĩa là phải tự cấp hạ tầng, cài control plane, vá và nâng cấp node, bảo mật và giám sát cluster — chi phí vận hành cao mà không tạo giá trị kinh doanh. Dịch vụ quản lý gỡ bỏ gánh nặng này để đội tập trung vào ứng dụng. Autopilot đi xa hơn khi loại bỏ hoàn toàn việc quản node và tính phí theo yêu cầu của pod, giúp giảm chi phí node nhàn rỗi.",
    },
    when: {
      en: "Use Autopilot for most production workloads — it is the recommended default, with the lowest ops effort and pay-per-pod billing. Use Standard when you need node-level control: specific machine or disk types, GPUs/TPUs for ML, SSH access to nodes, Spot VMs for cheap fault-tolerant work, or hybrid clusters. Avoid self-managing Kubernetes on raw VMs unless you have a strong reason.",
      vi: "Dùng Autopilot cho hầu hết workload production — đây là mặc định khuyến nghị, công sức vận hành thấp nhất và tính phí theo pod. Dùng Standard khi cần kiểm soát mức node: loại máy hay đĩa cụ thể, GPU/TPU cho ML, SSH vào node, Spot VM cho việc chịu lỗi giá rẻ, hoặc hybrid cluster. Tránh tự quản Kubernetes trên VM thô trừ khi có lý do mạnh.",
    },
    how: {
      en: "Create a cluster with gcloud container clusters create-auto (Autopilot) and connect kubectl with gcloud container clusters get-credentials. Use gcloud for cluster/node lifecycle (create, get-credentials, resize, delete) and kubectl for Kubernetes objects: kubectl create deployment, kubectl expose deployment --type=LoadBalancer, kubectl scale, and kubectl autoscale (HPA). On Standard you also scale nodes with resize or the cluster autoscaler.",
      vi: "Tạo cluster bằng gcloud container clusters create-auto (Autopilot) và kết nối kubectl bằng gcloud container clusters get-credentials. Dùng gcloud cho vòng đời cluster/node (create, get-credentials, resize, delete) và kubectl cho đối tượng Kubernetes: kubectl create deployment, kubectl expose deployment --type=LoadBalancer, kubectl scale, và kubectl autoscale (HPA). Với Standard bạn còn scale node bằng resize hoặc cluster autoscaler.",
    },
    examples: [
      { en: "You want minimal ops and pay-per-pod billing, so you create an Autopilot cluster and just deploy workloads — Google handles all nodes.", vi: "Bạn muốn vận hành tối thiểu và tính phí theo pod, nên tạo cluster Autopilot và chỉ việc deploy workload — Google lo mọi node." },
      { en: "You need GPUs for an ML job and SSH access to install a custom agent, so you choose Standard mode to control the nodes.", vi: "Bạn cần GPU cho một job ML và SSH để cài agent tuỳ chỉnh, nên chọn Standard mode để kiểm soát node." },
      { en: "You deploy hello-world-rest-api, expose it with a LoadBalancer Service to get an external IP, and traffic is balanced across pods.", vi: "Bạn deploy hello-world-rest-api, expose bằng Service LoadBalancer để có IP ngoài, và lưu lượng được cân bằng giữa các pod." },
      { en: "You set HPA at 70% CPU; under load it scales pods up, and on Standard the cluster autoscaler adds nodes when capacity runs out.", vi: "Bạn đặt HPA ở 70% CPU; khi tải cao nó scale pod lên, và với Standard, cluster autoscaler thêm node khi hết dung lượng." },
      { en: "You delete a pod with kubectl delete pod and the Deployment recreates it automatically (self-healing).", vi: "Bạn xoá một pod bằng kubectl delete pod và Deployment tự tạo lại nó (self-healing)." },
    ],
  },
  objectives: [
    { en: "Explain why cloud-managed Kubernetes (vs self-managed) reduces operational overhead.", vi: "Giải thích vì sao Kubernetes do cloud quản lý (so với tự quản) giảm chi phí vận hành." },
    { en: "Define GKE and map managed K8s per cloud: GKE / EKS / AKS / OpenShift.", vi: "Định nghĩa GKE và nhớ K8s quản lý theo cloud: GKE / EKS / AKS / OpenShift." },
    { en: "Distinguish GKE Standard vs Autopilot (node control, billing, ops effort).", vi: "Phân biệt GKE Standard vs Autopilot (quyền kiểm soát node, cách tính phí, công sức vận hành)." },
    { en: "Use gcloud (cluster lifecycle) vs kubectl (Kubernetes objects) correctly.", vi: "Dùng đúng gcloud (vòng đời cluster) vs kubectl (đối tượng Kubernetes)." },
    { en: "Deploy and expose an app: Deployment → Pods → Service (LoadBalancer).", vi: "Triển khai và expose ứng dụng: Deployment → Pod → Service (LoadBalancer)." },
    { en: "Scale workloads (kubectl scale, HPA) and — on Standard — scale nodes.", vi: "Mở rộng workload (kubectl scale, HPA) và — với Standard — mở rộng node." },
  ],
  keyConcepts: [
    { term: "GKE", en: "Google Kubernetes Engine — fully managed Kubernetes on Google Cloud. Google built Kubernetes from its Borg/Omega experience.", vi: "Google Kubernetes Engine — Kubernetes quản lý hoàn toàn trên Google Cloud. Google tạo Kubernetes từ kinh nghiệm Borg/Omega." },
    { term: "GKE Standard mode", en: "You choose number + machine type of worker nodes (region/zone, node pools). You PAY for every provisioned node whether or not apps run on it. Higher ops effort. Pick when you need node control: specific machine/disk types, GPUs/TPUs, node SSH access, hybrid clusters, spot VMs.", vi: "Bạn chọn số lượng + loại máy của worker node (region/zone, node pool). TRẢ TIỀN cho mọi node đã cấp dù có app chạy hay không. Công sức vận hành cao hơn. Chọn khi cần kiểm soát node: loại máy/đĩa cụ thể, GPU/TPU, SSH vào node, hybrid cluster, spot VM." },
    { term: "GKE Autopilot mode", en: "Google manages everything in the cluster — nodes auto-created, sized, secured, repaired, upgraded. You only deploy workloads (declaring CPU/memory). You pay ONLY for the CPU/memory your pods request. Lowest ops effort; recommended default; clusters are always regional.", vi: "Google quản lý mọi thứ trong cluster — node tự tạo, định cỡ, bảo mật, sửa, nâng cấp. Bạn chỉ deploy workload (khai báo CPU/memory). Chỉ trả theo CPU/memory mà pod yêu cầu. Công sức vận hành thấp nhất; mặc định khuyến nghị; cluster luôn là regional." },
    { term: "Control plane vs worker nodes", en: "Control plane (master nodes) = brain: receives commands, schedules + monitors. Worker nodes = where your pods/apps run. In GKE, Google always manages infra + control plane.", vi: "Control plane (master node) = bộ não: nhận lệnh, lập lịch + giám sát. Worker node = nơi pod/app chạy. Trong GKE, Google luôn quản lý hạ tầng + control plane." },
    { term: "gcloud vs kubectl", en: "gcloud container clusters ... = cluster lifecycle/nodes (create, get-credentials, resize, delete). kubectl = interact with Kubernetes objects (Deployment, Service, Pods…).", vi: "gcloud container clusters ... = vòng đời cluster/node (create, get-credentials, resize, delete). kubectl = thao tác đối tượng Kubernetes (Deployment, Service, Pod…)." },
    { term: "Deployment", en: "Manages your application: you specify the container image and the number of replicas. kubectl create deployment ... .", vi: "Quản lý ứng dụng: bạn chỉ định container image và số replica. kubectl create deployment ... ." },
    { term: "Pod", en: "Smallest deployable unit — an instance of your app. Pods are internal to the cluster; not reachable from outside without a Service.", vi: "Đơn vị triển khai nhỏ nhất — một instance của app. Pod chỉ nội bộ cluster; không truy cập từ ngoài nếu không có Service." },
    { term: "Service", en: "Exposes pods of a deployment and load-balances among healthy pods. type=LoadBalancer creates a Google Cloud load balancer with an external IP.", vi: "Expose các pod của deployment và cân bằng tải giữa các pod khoẻ. type=LoadBalancer tạo load balancer Google Cloud với IP ngoài." },
    { term: "HPA (Horizontal Pod Autoscaler)", en: "Autoscales the NUMBER OF PODS based on a metric (e.g. CPU 70%). kubectl autoscale deployment. On Standard you also need cluster autoscaler for NODES.", vi: "Tự động scale SỐ LƯỢNG POD theo một metric (vd CPU 70%). kubectl autoscale deployment. Với Standard còn cần cluster autoscaler cho NODE." },
  ],
  handsOn: [
    { en: "Create an Autopilot cluster (recommended default) — no node config needed.", vi: "Tạo cluster Autopilot (mặc định khuyến nghị) — không cần cấu hình node.", cmd: "gcloud container clusters create-auto my-cluster --region=us-central1" },
    { en: "Connect kubectl by fetching cluster credentials.", vi: "Kết nối kubectl bằng cách lấy credentials của cluster.", cmd: "gcloud container clusters get-credentials my-cluster --region=us-central1" },
    { en: "Deploy a microservice (creates a Deployment + Pods) and expose it via a LoadBalancer Service.", vi: "Triển khai microservice (tạo Deployment + Pod) và expose qua Service LoadBalancer.", cmd: "kubectl create deployment hello-world-rest-api --image=in28min/hello-world-rest-api:0.0.1.RELEASE\nkubectl expose deployment hello-world-rest-api --type=LoadBalancer --port=8080\nkubectl get services --watch" },
    { en: "Scale manually then set up autoscaling (HPA), and watch self-healing when a pod is deleted.", vi: "Scale thủ công rồi bật autoscaling (HPA), và quan sát self-healing khi xoá một pod.", cmd: "kubectl scale deployment hello-world-rest-api --replicas=2\nkubectl autoscale deployment hello-world-rest-api --max=4 --cpu-percent=70\nkubectl delete pod -l app=hello-world-rest-api\nkubectl get pods" },
    { en: "GKE Standard only: scale worker nodes manually or enable cluster autoscaling.", vi: "Chỉ GKE Standard: scale worker node thủ công hoặc bật cluster autoscaling.", cmd: "gcloud container clusters resize my-cluster --node-pool=default-pool --num-nodes=5\ngcloud container clusters update my-cluster --enable-autoscaling --min-nodes=1 --max-nodes=10" },
  ],
  examTips: [
    { en: "'Google manages everything in the cluster / no node management / pay per requested CPU-memory' → GKE Autopilot. 'Need node control: specific machine type, GPU/TPU, SSH, spot VMs, hybrid' → GKE Standard.", vi: "'Google quản lý mọi thứ trong cluster / không quản node / trả theo CPU-memory yêu cầu' → GKE Autopilot. 'Cần kiểm soát node: loại máy cụ thể, GPU/TPU, SSH, spot VM, hybrid' → GKE Standard." },
    { en: "Billing trap: Standard = pay per provisioned node (even idle); Autopilot = pay per pod-requested CPU/memory. Rightsizing requests lowers Autopilot cost.", vi: "Bẫy chi phí: Standard = trả theo node đã cấp (kể cả nhàn rỗi); Autopilot = trả theo CPU/memory pod yêu cầu. Rightsizing request giúp giảm chi phí Autopilot." },
    { en: "Command trap: gcloud manages the CLUSTER/NODES (create, get-credentials, resize, delete); kubectl manages OBJECTS (deployment, service, pods). Don't mix them.", vi: "Bẫy lệnh: gcloud quản CLUSTER/NODE (create, get-credentials, resize, delete); kubectl quản ĐỐI TƯỢNG (deployment, service, pod). Đừng nhầm." },
    { en: "Smallest unit = Pod; stable way to expose pods = Service; HPA scales pods, cluster autoscaler scales nodes (Standard only). Managed K8s: GKE / EKS (AWS) / AKS (Azure).", vi: "Đơn vị nhỏ nhất = Pod; cách ổn định expose pod = Service; HPA scale pod, cluster autoscaler scale node (chỉ Standard). K8s quản lý: GKE / EKS (AWS) / AKS (Azure)." },
  ],
  mindmap: {
    en: `# GKE / Google Kubernetes Engine
## Why managed
- Self-managed = high ops overhead
- Cloud manages infra + control plane
- Upgrades, observability, availability
- You focus on workloads
## Managed K8s per cloud
- GKE (Google)
- EKS (AWS)
- AKS (Azure)
- OpenShift (Red Hat)
## Modes
- Standard
  - You choose # + type of nodes
  - Pay per node (even idle)
  - Node control: GPU/TPU, SSH, spot, hybrid
- Autopilot (recommended)
  - Google manages all nodes
  - Pay per requested CPU/memory
  - Always regional, lowest ops
## Tools
- gcloud container clusters → cluster/nodes
- kubectl → K8s objects
## Logical objects
- Deployment → manages app + replicas
- Pod → instance, smallest unit, internal
- Service → expose + load balance (LoadBalancer)
## Scaling
- kubectl scale (manual)
- HPA (autoscale pods)
- Standard: resize / cluster autoscaler (nodes)
- Self-healing: deleted pod recreated`,
    vi: `# GKE / Google Kubernetes Engine
## Vì sao dùng managed
- Self-managed = chi phí vận hành cao
- Cloud quản lý hạ tầng + control plane
- Nâng cấp, observability, độ sẵn sàng
- Bạn tập trung vào workload
## Managed K8s theo cloud
- GKE (Google)
- EKS (AWS)
- AKS (Azure)
- OpenShift (Red Hat)
## Chế độ
- Standard
  - Bạn chọn số lượng + loại node
  - Trả theo node (kể cả nhàn rỗi)
  - Kiểm soát node: GPU/TPU, SSH, spot, hybrid
- Autopilot (khuyến nghị)
  - Google quản lý mọi node
  - Trả theo CPU/memory yêu cầu
  - Luôn regional, vận hành thấp nhất
## Công cụ
- gcloud container clusters → cluster/node
- kubectl → K8s object
## Đối tượng logic
- Deployment → quản lý app + replica
- Pod → instance, đơn vị nhỏ nhất, nội bộ
- Service → expose + cân bằng tải (LoadBalancer)
## Mở rộng
- kubectl scale (thủ công)
- HPA (autoscale pod)
- Standard: resize / cluster autoscaler (node)
- Self-healing: pod bị xoá được tạo lại`,
  },
  comparison: {
    title: { en: "GKE Standard vs Autopilot", vi: "GKE Standard vs Autopilot" },
    columns: [
      { en: "Aspect", vi: "Khía cạnh" },
      { en: "GKE Standard", vi: "GKE Standard" },
      { en: "GKE Autopilot", vi: "GKE Autopilot" },
    ],
    rows: [
      { cells: [{ en: "Node management", vi: "Quản lý node" }, { en: "Customer chooses number + type of nodes", vi: "Khách hàng chọn số lượng + loại node" }, { en: "Google manages all nodes (auto-created/sized/repaired)", vi: "Google quản mọi node (tự tạo/định cỡ/sửa)" }] },
      { cells: [{ en: "Billing", vi: "Tính phí" }, { en: "Pay per provisioned node (even if idle)", vi: "Trả theo node đã cấp (kể cả nhàn rỗi)" }, { en: "Pay only for CPU/memory pods request", vi: "Chỉ trả theo CPU/memory pod yêu cầu" }] },
      { cells: [{ en: "Ops effort", vi: "Công sức vận hành" }, { en: "Higher (you manage nodes + node scaling)", vi: "Cao hơn (tự quản node + scale node)" }, { en: "Lowest (only manage workloads)", vi: "Thấp nhất (chỉ quản workload)" }] },
      { cells: [{ en: "Cluster location", vi: "Vị trí cluster" }, { en: "Zonal or regional (your choice)", vi: "Zonal hoặc regional (bạn chọn)" }, { en: "Always regional", vi: "Luôn regional" }] },
      { cells: [{ en: "Best when", vi: "Hợp khi" }, { en: "Need node control: GPU/TPU, SSH, spot VMs, hybrid", vi: "Cần kiểm soát node: GPU/TPU, SSH, spot VM, hybrid" }, { en: "Most production workloads, simplest ops (recommended)", vi: "Hầu hết workload production, vận hành đơn giản nhất (khuyến nghị)" }] },
    ],
  },
  quiz: [
    {
      q: { en: "You want Google to manage all nodes and to pay only for the CPU/memory your pods request. Which mode?", vi: "Bạn muốn Google quản mọi node và chỉ trả theo CPU/memory mà pod yêu cầu. Chế độ nào?" },
      options: [
        { en: "GKE Standard", vi: "GKE Standard" },
        { en: "GKE Autopilot", vi: "GKE Autopilot" },
        { en: "Self-managed on Compute Engine", vi: "Tự quản trên Compute Engine" },
        { en: "Cloud Run", vi: "Cloud Run" },
      ],
      answer: 1,
      explain: { en: "Autopilot: Google manages nodes; you pay per pod-requested CPU/memory. Standard bills per provisioned node.", vi: "Autopilot: Google quản node; trả theo CPU/memory pod yêu cầu. Standard tính theo node đã cấp." },
    },
    {
      q: { en: "Which command would you use to CONNECT kubectl to an existing GKE cluster?", vi: "Lệnh nào dùng để KẾT NỐI kubectl tới cluster GKE đã có?" },
      options: [
        { en: "kubectl get nodes", vi: "kubectl get nodes" },
        { en: "gcloud container clusters get-credentials", vi: "gcloud container clusters get-credentials" },
        { en: "kubectl create deployment", vi: "kubectl create deployment" },
        { en: "gcloud container clusters resize", vi: "gcloud container clusters resize" },
      ],
      answer: 1,
      explain: { en: "gcloud manages the cluster; get-credentials configures kubectl. Cluster lifecycle = gcloud; objects = kubectl.", vi: "gcloud quản cluster; get-credentials cấu hình kubectl. Vòng đời cluster = gcloud; đối tượng = kubectl." },
    },
    {
      q: { en: "Which object is the smallest deployable unit and is NOT reachable from outside without a Service?", vi: "Đối tượng nào là đơn vị triển khai nhỏ nhất và KHÔNG truy cập được từ ngoài nếu không có Service?" },
      options: [
        { en: "Deployment", vi: "Deployment" },
        { en: "Service", vi: "Service" },
        { en: "Pod", vi: "Pod" },
        { en: "Node", vi: "Node" },
      ],
      answer: 2,
      explain: { en: "A Pod is the smallest deployable unit and is internal to the cluster; a Service exposes it.", vi: "Pod là đơn vị triển khai nhỏ nhất và nội bộ cluster; Service expose nó." },
    },
    {
      q: { en: "You run GKE Standard and need to deploy more pod instances but there is no node capacity. What must you also scale?", vi: "Bạn chạy GKE Standard và cần triển khai thêm pod nhưng không còn dung lượng node. Bạn còn phải scale gì?" },
      options: [
        { en: "The Service", vi: "Service" },
        { en: "The worker nodes (resize / cluster autoscaler)", vi: "Worker node (resize / cluster autoscaler)" },
        { en: "Nothing — Autopilot handles it", vi: "Không cần — Autopilot tự lo" },
        { en: "The control plane", vi: "Control plane" },
      ],
      answer: 1,
      explain: { en: "On Standard you manage nodes: scale them with resize or cluster autoscaler before more pods fit. Autopilot does this for you.", vi: "Với Standard bạn quản node: scale bằng resize hoặc cluster autoscaler trước khi pod vừa. Autopilot tự làm việc này." },
    },
  ],
  flashcards: [
    { front: { en: "GKE in one line", vi: "GKE trong một câu" }, back: { en: "Google Cloud's fully managed Kubernetes service.", vi: "Dịch vụ Kubernetes quản lý hoàn toàn của Google Cloud." } },
    { front: { en: "Standard vs Autopilot — node management", vi: "Standard vs Autopilot — quản lý node" }, back: { en: "Standard: you choose nodes (pay per node). Autopilot: Google manages nodes (pay per requested CPU/memory).", vi: "Standard: bạn chọn node (trả theo node). Autopilot: Google quản node (trả theo CPU/memory yêu cầu)." } },
    { front: { en: "gcloud vs kubectl", vi: "gcloud vs kubectl" }, back: { en: "gcloud container clusters = cluster/node lifecycle; kubectl = Kubernetes objects.", vi: "gcloud container clusters = vòng đời cluster/node; kubectl = đối tượng Kubernetes." } },
    { front: { en: "Deployment → ? → Service", vi: "Deployment → ? → Service" }, back: { en: "Deployment manages app+replicas → creates Pods (instances) → Service exposes & load-balances them.", vi: "Deployment quản app+replica → tạo Pod (instance) → Service expose & cân bằng tải." } },
    { front: { en: "HPA scales what?", vi: "HPA scale cái gì?" }, back: { en: "The number of PODS based on a metric (e.g. CPU). Nodes need cluster autoscaler (Standard).", vi: "Số lượng POD theo metric (vd CPU). Node cần cluster autoscaler (Standard)." } },
    { front: { en: "Managed K8s per cloud", vi: "K8s quản lý theo cloud" }, back: { en: "GKE (Google), EKS (AWS), AKS (Azure), OpenShift (Red Hat).", vi: "GKE (Google), EKS (AWS), AKS (Azure), OpenShift (Red Hat)." } },
    { front: { en: "Self-healing demo", vi: "Demo self-healing" }, back: { en: "Delete a pod with kubectl delete pod → the ReplicaSet/Deployment recreates it automatically.", vi: "Xoá pod bằng kubectl delete pod → ReplicaSet/Deployment tự tạo lại." } },
  ],
};
