import type { Section } from "../../types";

const SLIDE =
  "https://github.com/in28minutes/course-material/raw/main/14-google-certified-professional-cloud-developer/Course-Presentation-GoogleCloudProfessionalCloudDeveloper-v2.pdf";

export const s24: Section = {
  id: "24-scaling-options-in-kubernetes",
  number: "24",
  group: "kubernetes",
  videoCount: 7,
  estMinutes: 49,
  slideNotes: [
    { topic: { en: "Three scaling layers in one table", vi: "Ba lớp scaling trong một bảng" }, detail: { en: "The slide frames scaling as three layers: Pod-level Horizontal (HPA), Pod-level Vertical (VPA), and Cluster-level (Cluster Autoscaler). Naming the layer (horizontal vs vertical vs cluster) is a quick way to map a scenario to the right resource.", vi: "Slide khung scaling thành ba lớp: Pod-level Horizontal (HPA), Pod-level Vertical (VPA), và Cluster-level (Cluster Autoscaler). Gọi tên lớp (ngang vs dọc vs cluster) là cách nhanh để khớp tình huống với resource đúng." } },
    { topic: { en: "All three are Autopilot-compatible (CA is managed)", vi: "Cả ba tương thích Autopilot (CA do hệ thống quản)" }, detail: { en: "The slide's table marks HPA and VPA as 'Yes' for Autopilot, while Cluster Autoscaler is 'Managed automatically by Autopilot'. So node scaling still happens in Autopilot — you just don't configure it yourself.", vi: "Bảng trong slide đánh HPA và VPA là 'Yes' với Autopilot, còn Cluster Autoscaler là 'Managed automatically by Autopilot'. Nên scale node vẫn xảy ra ở Autopilot — chỉ là bạn không tự cấu hình nó." } },
    { topic: { en: "HPA manifest uses autoscaling/v2 with a CPU 70% target", vi: "Manifest HPA dùng autoscaling/v2 với mục tiêu CPU 70%" }, detail: { en: "The example HPA uses apiVersion autoscaling/v2, a scaleTargetRef pointing at a Deployment, minReplicas 2, maxReplicas 10, and a Resource metric targeting averageUtilization 70 for CPU. The averageUtilization target is the trigger that drives replica count.", vi: "HPA ví dụ dùng apiVersion autoscaling/v2, một scaleTargetRef trỏ tới một Deployment, minReplicas 2, maxReplicas 10, và một metric Resource nhắm averageUtilization 70 cho CPU. Mục tiêu averageUtilization là yếu tố kích hoạt điều khiển số bản sao." } },
    { topic: { en: "VPA needs TWO prerequisites", vi: "VPA cần HAI điều kiện tiên quyết" }, detail: { en: "The slide lists two distinct VPA requirements: (1) a component exposing the resource.metrics.k8s.io API (typically metrics-server) so VPA can read usage, and (2) the VPA Controllers themselves must be installed. Both are separate from HPA's single metrics-server requirement.", vi: "Slide liệt kê hai yêu cầu riêng cho VPA: (1) một thành phần phơi API resource.metrics.k8s.io (thường là metrics-server) để VPA đọc mức dùng, và (2) bản thân các VPA Controller phải được cài. Cả hai tách biệt với yêu cầu metrics-server đơn lẻ của HPA." } },
    { topic: { en: "VPA uses container resource policies with min/maxAllowed", vi: "VPA dùng resource policy theo container với min/maxAllowed" }, detail: { en: "The VPA manifest defines containerPolicies with containerName \"*\" and minAllowed / maxAllowed bounds (e.g. CPU 100m to 1, memory 128Mi to 1Gi). These bounds cap how big or small VPA may right-size the pod's requests.", vi: "Manifest VPA định nghĩa containerPolicies với containerName \"*\" và các giới hạn minAllowed / maxAllowed (vd CPU 100m tới 1, bộ nhớ 128Mi tới 1Gi). Các giới hạn này chặn việc VPA có thể chỉnh request của pod to hay nhỏ tới đâu." } },
    { topic: { en: "VPA typically applies new limits on pod recreation", vi: "VPA thường áp limit mới khi tạo lại pod" }, detail: { en: "The comparison slide notes VPA 'typically applies resource limits on new pods'. Adjusting a running pod's resources usually means recreating it, which is why VPA can be disruptive to in-flight workloads.", vi: "Slide so sánh lưu ý VPA 'thường áp resource limit lên pod mới'. Chỉnh tài nguyên của một pod đang chạy thường nghĩa là tạo lại nó, nên VPA có thể gây gián đoạn workload đang chạy." } },
    { topic: { en: "Scale-down drains nodes slowly over time", vi: "Scale-down rút node từ từ theo thời gian" }, detail: { en: "On scale-down, Cluster Autoscaler doesn't drop a node instantly: it moves the pods elsewhere and, over a period of time, the underutilized node is slowly drained and then removed. This graceful drain avoids disrupting running pods.", vi: "Khi scale-down, Cluster Autoscaler không bỏ node ngay lập tức: nó chuyển pod đi nơi khác và, qua một khoảng thời gian, node ít dùng được rút từ từ rồi mới xoá. Việc drain nhẹ nhàng này tránh làm gián đoạn pod đang chạy." } },
    { topic: { en: "Cluster Autoscaler talks directly to the cloud provider API", vi: "Cluster Autoscaler nói trực tiếp với API cloud provider" }, detail: { en: "Because CA scales actual infrastructure (nodes/VMs), it integrates directly with the cloud provider's API — AWS (EKS), Google Cloud (GKE), Azure (AKS). HPA and VPA, by contrast, only manipulate Kubernetes objects.", vi: "Vì CA scale hạ tầng thực (node/VM), nó tích hợp trực tiếp với API của cloud provider — AWS (EKS), Google Cloud (GKE), Azure (AKS). Ngược lại, HPA và VPA chỉ thao tác trên các đối tượng Kubernetes." } },
  ],
  scenarios: [
    { situation: { en: "Your cluster has many nodes that remain mostly idle for long periods.", vi: "Cluster của bạn có nhiều node phần lớn rảnh rỗi trong thời gian dài." }, answer: { en: "Cluster Autoscaler (remove nodes)", vi: "Cluster Autoscaler (xoá node)" }, why: { en: "Cluster Autoscaler automatically drains and removes underutilized nodes, so you stop paying for idle capacity. It reacts to current low utilization.", vi: "Cluster Autoscaler tự rút và xoá các node ít dùng, để bạn không trả tiền cho năng lực rảnh. Nó phản ứng theo mức dùng thấp hiện tại." } },
    { situation: { en: "An e-commerce platform receives sudden traffic spikes during a sale event.", vi: "Một nền tảng TMĐT nhận các đợt tăng lưu lượng đột ngột trong sự kiện sale." }, answer: { en: "HPA (scale pods) + Cluster Autoscaler (scale nodes)", vi: "HPA (scale pod) + Cluster Autoscaler (scale node)" }, why: { en: "HPA adds pod replicas to absorb the spike based on current metrics; when nodes run out of capacity, Cluster Autoscaler adds new nodes. This is the classic pairing.", vi: "HPA thêm bản sao pod để hấp thụ đợt tăng theo metric hiện tại; khi node hết năng lực, Cluster Autoscaler thêm node mới. Đây là cặp kinh điển." } },
    { situation: { en: "A batch processing application requires more memory but does not need multiple replicas.", vi: "Một ứng dụng xử lý batch cần thêm bộ nhớ nhưng không cần nhiều bản sao." }, answer: { en: "Vertical Pod Autoscaler (VPA)", vi: "Vertical Pod Autoscaler (VPA)" }, why: { en: "VPA right-sizes the CPU/memory requests of the pod using historical usage instead of adding replicas — ideal when one bigger pod is needed, not more of them.", vi: "VPA chỉnh đúng request CPU/bộ nhớ của pod dựa trên mức dùng lịch sử thay vì thêm bản sao — lý tưởng khi cần một pod to hơn, không phải nhiều pod hơn." } },
    { situation: { en: "New pods stay in Pending state because the cluster lacks enough CPU or memory.", vi: "Pod mới kẹt ở trạng thái Pending vì cluster thiếu CPU hoặc bộ nhớ." }, answer: { en: "Cluster Autoscaler (add nodes)", vi: "Cluster Autoscaler (thêm node)" }, why: { en: "Unschedulable/pending pods signal there is no node with enough capacity; Cluster Autoscaler automatically adds new nodes so the pods can be scheduled.", vi: "Pod không lập lịch được/pending báo hiệu không node nào đủ năng lực; Cluster Autoscaler tự thêm node mới để pod được lập lịch." } },
  ],
  slideLink: SLIDE,
  title: {
    en: "Scaling Options in Kubernetes",
    vi: "Các tuỳ chọn scaling trong Kubernetes",
  },
  summary: {
    en: "Kubernetes scales at two levels: the application (pods) and the cluster (nodes). Three main auto-scalers: (1) Horizontal Pod Autoscaler (HPA) scales the NUMBER of pod replicas in a deployment using CURRENT metrics (e.g. CPU/memory utilization). It is built into Kubernetes but needs the metrics-server add-on. (2) Vertical Pod Autoscaler (VPA) scales the RESOURCES (CPU/memory requests & limits) assigned to a pod — making pods bigger/smaller rather than adding replicas — using HISTORICAL metrics. It is NOT built in: you must install the VPA controller (plus metrics-server). (3) Cluster Autoscaler (CA) scales the NUMBER of nodes: it adds nodes when pods are unschedulable (pending) and drains/removes underutilized nodes. CA scales infrastructure, so it needs cloud-provider support (works on AWS/Azure/Google Cloud). In GKE: HPA and VPA work in both Standard and Autopilot mode, but Cluster Autoscaler is needed only in Standard — Autopilot manages node scaling for you. Common pattern: combine HPA (pods) + Cluster Autoscaler (nodes) for traffic spikes.",
    vi: "Kubernetes scale ở hai cấp: ứng dụng (pod) và cluster (node). Ba auto-scaler chính: (1) Horizontal Pod Autoscaler (HPA) scale SỐ LƯỢNG bản sao pod của một deployment dựa trên metric HIỆN TẠI (vd CPU/bộ nhớ). Là tính năng có sẵn của Kubernetes nhưng cần add-on metrics-server. (2) Vertical Pod Autoscaler (VPA) scale TÀI NGUYÊN (CPU/bộ nhớ request & limit) cấp cho pod — làm pod to/nhỏ hơn thay vì thêm bản sao — dựa trên metric LỊCH SỬ. KHÔNG có sẵn: phải cài VPA controller (kèm metrics-server). (3) Cluster Autoscaler (CA) scale SỐ LƯỢNG node: thêm node khi pod không lập lịch được (pending) và rút/xoá node ít dùng. CA scale hạ tầng nên cần hỗ trợ từ cloud provider (chạy trên AWS/Azure/Google Cloud). Trong GKE: HPA và VPA chạy ở cả Standard lẫn Autopilot, nhưng Cluster Autoscaler chỉ cần ở Standard — Autopilot tự quản việc scale node. Mẫu phổ biến: kết hợp HPA (pod) + Cluster Autoscaler (node) cho các đợt tăng lưu lượng.",
  },
  simpleExplain: {
    en: `Think of a restaurant during a busy night. There are three ways to handle a crowd. First, hire more waiters who all do the same job (that's HPA: add more identical copies of your app when it gets busy). Second, instead of more waiters, give one waiter a bigger tray so he can carry more at once (that's VPA: make a single copy stronger with more memory or CPU, instead of adding copies).

Third, the waiters need tables to work at. If there aren't enough tables, you bring in more tables; when the night is quiet, you fold them away to save money. That's the Cluster Autoscaler adding or removing the machines (nodes) the app runs on.

The usual combo for a sudden rush is "more waiters plus more tables" (HPA plus Cluster Autoscaler). And on Google's easy mode (Autopilot), you don't even manage the tables yourself, it does that for you.`,
    vi: `Hãy nghĩ tới một nhà hàng vào tối đông khách. Có ba cách xử lý đám đông. Thứ nhất, thuê thêm phục vụ làm cùng một việc (đó là HPA: thêm nhiều bản sao y hệt của app khi đông). Thứ hai, thay vì thêm phục vụ, đưa cho một phục vụ cái khay to hơn để bê được nhiều hơn mỗi lần (đó là VPA: làm một bản sao mạnh hơn bằng thêm bộ nhớ hay CPU, thay vì thêm bản sao).

Thứ ba, phục vụ cần bàn để làm việc. Nếu thiếu bàn thì kê thêm bàn; lúc vắng thì gấp bàn cất đi cho đỡ tốn tiền. Đó là Cluster Autoscaler thêm hoặc bớt mấy cái máy (node) mà app chạy trên đó.

Combo quen thuộc cho lúc khách ùa vào là "thêm phục vụ kèm thêm bàn" (HPA cộng Cluster Autoscaler). Và ở chế độ dễ của Google (Autopilot), bạn còn chẳng phải tự lo chuyện bàn ghế, nó tự làm cho bạn.`,
  },
  deepDive: {
    what: {
      en: "Kubernetes scaling works at two levels — pods and nodes — through three auto-scalers. The Horizontal Pod Autoscaler (HPA) changes the NUMBER of pod replicas based on current metrics like CPU. The Vertical Pod Autoscaler (VPA) changes the RESOURCES (CPU/memory requests and limits) of a pod based on historical usage. The Cluster Autoscaler (CA) changes the NUMBER of nodes, adding them for pending pods and draining underutilized ones.",
      vi: "Scaling Kubernetes làm việc ở hai cấp — pod và node — qua ba auto-scaler. Horizontal Pod Autoscaler (HPA) đổi SỐ LƯỢNG bản sao pod theo metric hiện tại như CPU. Vertical Pod Autoscaler (VPA) đổi TÀI NGUYÊN (CPU/bộ nhớ request và limit) của pod theo mức dùng lịch sử. Cluster Autoscaler (CA) đổi SỐ LƯỢNG node, thêm node cho pod pending và rút node ít dùng.",
    },
    why: {
      en: "Fixed capacity either wastes money when idle or fails under load. Auto-scaling matches resources to demand automatically: HPA absorbs traffic spikes by adding pods, VPA right-sizes a pod when you do not know the correct CPU/memory upfront, and CA ensures there are enough nodes for the pods (and removes idle nodes to save cost). Together they keep apps responsive and clusters cost-efficient without manual intervention.",
      vi: "Năng lực cố định thì hoặc lãng phí tiền lúc rảnh hoặc sập khi tải cao. Auto-scaling tự khớp tài nguyên với nhu cầu: HPA hấp thụ đợt tăng lưu lượng bằng cách thêm pod, VPA chỉnh đúng kích cỡ pod khi bạn chưa biết CPU/bộ nhớ chuẩn, và CA đảm bảo đủ node cho pod (và xoá node rảnh để tiết kiệm). Kết hợp lại giúp app luôn đáp ứng và cluster tiết kiệm mà không cần can thiệp tay.",
    },
    when: {
      en: "Use HPA for stateless apps with variable traffic. Use VPA for workloads needing more CPU/memory rather than more replicas (e.g. a batch job) or when you are unsure how much to allocate. Use Cluster Autoscaler when pods stay Pending for lack of capacity or nodes sit idle. Combine HPA + CA for traffic spikes. Avoid running HPA and VPA on the same CPU/memory metric (they conflict). In GKE Autopilot you do not configure CA — GKE manages node scaling.",
      vi: "Dùng HPA cho app stateless lưu lượng biến động. Dùng VPA cho workload cần thêm CPU/bộ nhớ thay vì thêm bản sao (vd job batch) hoặc khi chưa chắc cấp bao nhiêu. Dùng Cluster Autoscaler khi pod kẹt Pending vì thiếu năng lực hoặc node rảnh. Kết hợp HPA + CA cho đợt tăng lưu lượng. Tránh chạy HPA và VPA trên cùng metric CPU/bộ nhớ (xung đột). Ở GKE Autopilot bạn không cấu hình CA — GKE tự quản scale node.",
    },
    how: {
      en: "Create an HPA imperatively with kubectl autoscale deployment <name> --max=10 --cpu-percent=70, or declaratively with an autoscaling/v2 HorizontalPodAutoscaler (minReplicas/maxReplicas + averageUtilization target); it needs metrics-server. VPA is not built in — install the VPA controller (plus metrics-server) and define containerPolicies with minAllowed/maxAllowed; new limits apply when pods are recreated. Enable Cluster Autoscaler on a GKE Standard node pool with gcloud container clusters update --enable-autoscaling --min-nodes --max-nodes.",
      vi: "Tạo HPA kiểu mệnh lệnh bằng kubectl autoscale deployment <name> --max=10 --cpu-percent=70, hoặc khai báo bằng HorizontalPodAutoscaler autoscaling/v2 (minReplicas/maxReplicas + mục tiêu averageUtilization); cần metrics-server. VPA không có sẵn — cài VPA controller (kèm metrics-server) và định nghĩa containerPolicies với minAllowed/maxAllowed; limit mới áp khi pod được tạo lại. Bật Cluster Autoscaler trên node pool GKE Standard bằng gcloud container clusters update --enable-autoscaling --min-nodes --max-nodes.",
    },
    examples: [
      { en: "An HPA scales a web deployment from 2 to 10 replicas when average CPU utilization crosses the 70% target.", vi: "Một HPA scale web deployment từ 2 lên 10 replica khi mức dùng CPU trung bình vượt mục tiêu 70%." },
      { en: "A memory-hungry batch job uses VPA to grow its memory request from 128Mi to 1Gi without adding replicas.", vi: "Một job batch ngốn bộ nhớ dùng VPA để tăng request bộ nhớ từ 128Mi lên 1Gi mà không thêm replica." },
      { en: "Pods stuck in Pending because no node has spare CPU trigger Cluster Autoscaler to add a new node.", vi: "Pod kẹt Pending vì không node nào còn CPU khiến Cluster Autoscaler thêm một node mới." },
      { en: "During a sale spike, HPA adds pods and Cluster Autoscaler adds nodes when capacity runs out — the classic pairing.", vi: "Trong đợt tăng dịp sale, HPA thêm pod và Cluster Autoscaler thêm node khi hết năng lực — cặp kinh điển." },
      { en: "On GKE Autopilot you configure HPA but never touch Cluster Autoscaler — GKE scales nodes for you automatically.", vi: "Trên GKE Autopilot bạn cấu hình HPA nhưng không bao giờ động tới Cluster Autoscaler — GKE tự scale node cho bạn." },
    ],
  },
  objectives: [
    { en: "Identify the two scaling levels (pods vs nodes) and the three main auto-scalers (HPA, VPA, Cluster Autoscaler).", vi: "Nhận diện hai cấp scaling (pod vs node) và ba auto-scaler chính (HPA, VPA, Cluster Autoscaler)." },
    { en: "Explain HPA: scales replica count on current metrics; built in; needs metrics-server.", vi: "Giải thích HPA: scale số bản sao theo metric hiện tại; có sẵn; cần metrics-server." },
    { en: "Explain VPA: adjusts CPU/memory of pods on historical metrics; NOT built in (install VPA controller).", vi: "Giải thích VPA: chỉnh CPU/bộ nhớ của pod theo metric lịch sử; KHÔNG có sẵn (cài VPA controller)." },
    { en: "Explain Cluster Autoscaler: adds nodes for pending pods, removes underutilized nodes; needs cloud-provider support.", vi: "Giải thích Cluster Autoscaler: thêm node cho pod pending, xoá node ít dùng; cần hỗ trợ cloud provider." },
    { en: "Know the GKE nuance: HPA/VPA in both modes; Cluster Autoscaler only needed in Standard (Autopilot manages nodes).", vi: "Biết điểm GKE: HPA/VPA chạy cả hai mode; Cluster Autoscaler chỉ cần ở Standard (Autopilot tự quản node)." },
    { en: "Match scaling scenarios to the right autoscaler (or combination).", vi: "Khớp tình huống scaling với autoscaler đúng (hoặc tổ hợp)." },
  ],
  keyConcepts: [
    { term: "Horizontal Pod Autoscaler (HPA)", en: "Scales the NUMBER of pod replicas in a deployment up/down based on CURRENT utilization (e.g. CPU 70% target, memory, custom metrics). Built into Kubernetes. Needs the metrics-server add-on.", vi: "Scale SỐ LƯỢNG bản sao pod của một deployment lên/xuống theo mức dùng HIỆN TẠI (vd mục tiêu CPU 70%, bộ nhớ, metric tuỳ chỉnh). Có sẵn trong Kubernetes. Cần add-on metrics-server." },
    { term: "Vertical Pod Autoscaler (VPA)", en: "Scales the RESOURCES (CPU/memory requests & limits) for a pod — makes a pod bigger/smaller instead of adding replicas. Uses HISTORICAL metrics. NOT built in: install the VPA controller + metrics-server. New resource limits applied when a pod is recreated.", vi: "Scale TÀI NGUYÊN (CPU/bộ nhớ request & limit) cho một pod — làm pod to/nhỏ hơn thay vì thêm bản sao. Dùng metric LỊCH SỬ. KHÔNG có sẵn: cài VPA controller + metrics-server. Limit mới được áp khi pod được tạo lại." },
    { term: "Cluster Autoscaler (CA)", en: "Scales the NUMBER of nodes in the cluster. Scale-up: adds a node when a pod is unschedulable (pending) for lack of CPU/memory. Scale-down: drains and removes underutilized nodes (pods moved elsewhere). Scales infrastructure → needs cloud-provider support.", vi: "Scale SỐ LƯỢNG node trong cluster. Scale-up: thêm node khi một pod không lập lịch được (pending) vì thiếu CPU/bộ nhớ. Scale-down: rút và xoá node ít dùng (chuyển pod đi nơi khác). Scale hạ tầng → cần hỗ trợ cloud provider." },
    { term: "Current vs historical metrics", en: "HPA reacts to CURRENT usage; CA reacts to CURRENT scheduling (pending pods / low utilization). VPA uses HISTORICAL usage over time to right-size requests/limits.", vi: "HPA phản ứng theo mức dùng HIỆN TẠI; CA phản ứng theo lập lịch HIỆN TẠI (pod pending / dùng thấp). VPA dùng mức dùng LỊCH SỬ theo thời gian để chỉnh đúng request/limit." },
    { term: "metrics-server", en: "Add-on that exposes CPU/memory metrics. Prerequisite for HPA (and VPA, which also reads historical metrics).", vi: "Add-on phơi metric CPU/bộ nhớ. Là điều kiện tiên quyết cho HPA (và VPA, vốn cũng đọc metric lịch sử)." },
    { term: "GKE Standard vs Autopilot", en: "HPA and VPA work in BOTH modes. Cluster Autoscaler is needed only in Standard mode — in Autopilot, GKE manages node scaling automatically (no CA to configure).", vi: "HPA và VPA chạy ở CẢ HAI mode. Cluster Autoscaler chỉ cần ở mode Standard — ở Autopilot, GKE tự quản việc scale node (không cần cấu hình CA)." },
    { term: "Combining autoscalers", en: "HPA + Cluster Autoscaler is the classic pairing for traffic spikes: HPA adds pods, and when nodes run out CA adds nodes. (Avoid HPA + VPA on the same CPU/memory metric — they conflict.)", vi: "HPA + Cluster Autoscaler là cặp kinh điển cho đợt tăng lưu lượng: HPA thêm pod, khi hết node thì CA thêm node. (Tránh HPA + VPA trên cùng metric CPU/bộ nhớ — chúng xung đột.)" },
  ],
  handsOn: [
    { en: "Create an HPA imperatively: scale a deployment by CPU target.", vi: "Tạo HPA kiểu mệnh lệnh: scale một deployment theo mục tiêu CPU.", cmd: "kubectl autoscale deployment hello-world-rest-api --max=10 --cpu-percent=70" },
    { en: "Same HPA declaratively (min 2, max 10, 70% CPU).", vi: "HPA tương đương kiểu khai báo (min 2, max 10, 70% CPU).", cmd: "kubectl apply -f - <<'EOF'\napiVersion: autoscaling/v2\nkind: HorizontalPodAutoscaler\nmetadata: { name: hello-hpa }\nspec:\n  scaleTargetRef: { kind: Deployment, name: hello-world-rest-api }\n  minReplicas: 2\n  maxReplicas: 10\n  metrics:\n  - type: Resource\n    resource: { name: cpu, target: { type: Utilization, averageUtilization: 70 } }\nEOF" },
    { en: "Inspect HPA status (needs metrics-server installed).", vi: "Xem trạng thái HPA (cần đã cài metrics-server).", cmd: "kubectl get hpa\nkubectl top pods" },
    { en: "Enable Cluster Autoscaler on a GKE Standard node pool (Autopilot manages this automatically).", vi: "Bật Cluster Autoscaler trên node pool GKE Standard (Autopilot tự quản việc này).", cmd: "gcloud container clusters update demo-cluster \\\n  --enable-autoscaling --min-nodes=1 --max-nodes=5 \\\n  --zone=us-central1-a --node-pool=default-pool" },
  ],
  examTips: [
    { en: "WHAT is scaled: HPA = number of pods (replicas); VPA = CPU/memory of a pod; Cluster Autoscaler = number of nodes.", vi: "CÁI gì được scale: HPA = số pod (bản sao); VPA = CPU/bộ nhớ của pod; Cluster Autoscaler = số node." },
    { en: "Metrics: HPA = current; Cluster Autoscaler = current (pending pods / low utilization); VPA = historical. Setup: HPA built-in; VPA needs the VPA controller; CA needs cloud-provider support.", vi: "Metric: HPA = hiện tại; Cluster Autoscaler = hiện tại (pod pending / dùng thấp); VPA = lịch sử. Cài đặt: HPA có sẵn; VPA cần VPA controller; CA cần hỗ trợ cloud provider." },
    { en: "Scenario keywords: 'idle/underutilized nodes' or 'pods stuck Pending, not enough CPU/memory' → Cluster Autoscaler; 'traffic spike' → HPA (+ CA); 'needs more memory, not more replicas / unsure how much' → VPA.", vi: "Từ khoá tình huống: 'node rảnh/ít dùng' hoặc 'pod kẹt Pending, thiếu CPU/bộ nhớ' → Cluster Autoscaler; 'tăng lưu lượng' → HPA (+ CA); 'cần thêm bộ nhớ, không cần thêm bản sao / chưa rõ bao nhiêu' → VPA." },
    { en: "GKE trap: in Autopilot you do NOT configure Cluster Autoscaler — GKE manages node scaling. HPA/VPA still apply in both modes.", vi: "Bẫy GKE: ở Autopilot bạn KHÔNG cấu hình Cluster Autoscaler — GKE tự quản scale node. HPA/VPA vẫn dùng được ở cả hai mode." },
  ],
  mindmap: {
    en: `# Kubernetes Scaling
## Two levels
- Application → pods
- Cluster → nodes
## HPA (Horizontal Pod Autoscaler)
- Scales: number of pod replicas
- Metrics: current (CPU/mem/custom)
- Built into Kubernetes
- Needs metrics-server
- kubectl autoscale deployment ...
## VPA (Vertical Pod Autoscaler)
- Scales: CPU/memory of a pod
- Bigger/smaller pods, not more replicas
- Metrics: historical
- NOT built in → install VPA controller
- New limits applied on pod recreate
## Cluster Autoscaler (CA)
- Scales: number of nodes
- Scale-up: pending/unschedulable pods
- Scale-down: drain underutilized nodes
- Scales infrastructure → needs cloud support
## GKE modes
- HPA + VPA: Standard & Autopilot
- Cluster Autoscaler: only Standard
- Autopilot manages nodes automatically
## Combine
- Spike → HPA (pods) + CA (nodes)`,
    vi: `# Scaling Kubernetes
## Hai cấp
- Ứng dụng → pod
- Cluster → node
## HPA (Horizontal Pod Autoscaler)
- Scale: số bản sao pod
- Metric: hiện tại (CPU/bộ nhớ/tuỳ chỉnh)
- Có sẵn trong Kubernetes
- Cần metrics-server
- kubectl autoscale deployment ...
## VPA (Vertical Pod Autoscaler)
- Scale: CPU/bộ nhớ của pod
- Pod to/nhỏ hơn, không thêm bản sao
- Metric: lịch sử
- KHÔNG có sẵn → cài VPA controller
- Limit mới áp khi tạo lại pod
## Cluster Autoscaler (CA)
- Scale: số node
- Scale-up: pod pending/không lập lịch được
- Scale-down: drain node ít dùng
- Scale hạ tầng → cần hỗ trợ cloud
## Mode GKE
- HPA + VPA: Standard & Autopilot
- Cluster Autoscaler: chỉ Standard
- Autopilot tự quản node
## Kết hợp
- Đợt tăng → HPA (pod) + CA (node)`,
  },
  comparison: {
    title: { en: "HPA vs VPA vs Cluster Autoscaler", vi: "HPA vs VPA vs Cluster Autoscaler" },
    columns: [
      { en: "Aspect", vi: "Khía cạnh" },
      { en: "HPA", vi: "HPA" },
      { en: "VPA", vi: "VPA" },
      { en: "Cluster Autoscaler", vi: "Cluster Autoscaler" },
    ],
    rows: [
      { cells: [{ en: "What is scaled", vi: "Scale cái gì" }, { en: "Number of pod replicas", vi: "Số bản sao pod" }, { en: "CPU/memory of a pod", vi: "CPU/bộ nhớ của pod" }, { en: "Number of nodes", vi: "Số node" }] },
      { cells: [{ en: "Mechanism", vi: "Cơ chế" }, { en: "Add/remove pods", vi: "Thêm/bớt pod" }, { en: "Adjust resource requests/limits", vi: "Chỉnh request/limit tài nguyên" }, { en: "Add/remove (drain) nodes", vi: "Thêm/bớt (drain) node" }] },
      { cells: [{ en: "Metrics used", vi: "Metric dùng" }, { en: "Current utilization (CPU/mem/custom)", vi: "Mức dùng hiện tại (CPU/bộ nhớ/tuỳ chỉnh)" }, { en: "Historical usage", vi: "Mức dùng lịch sử" }, { en: "Current: pending pods / low utilization", vi: "Hiện tại: pod pending / dùng thấp" }] },
      { cells: [{ en: "Setup", vi: "Cài đặt" }, { en: "Built-in (needs metrics-server)", vi: "Có sẵn (cần metrics-server)" }, { en: "Install VPA controller (+ metrics-server)", vi: "Cài VPA controller (+ metrics-server)" }, { en: "Needs cloud-provider support", vi: "Cần hỗ trợ cloud provider" }] },
      { cells: [{ en: "GKE Autopilot", vi: "GKE Autopilot" }, { en: "Works", vi: "Dùng được" }, { en: "Works", vi: "Dùng được" }, { en: "Managed by GKE (not configured)", vi: "Do GKE quản (không cấu hình)" }] },
      { cells: [{ en: "Typical use", vi: "Dùng điển hình" }, { en: "Traffic spikes, stateless web apps", vi: "Đợt tăng lưu lượng, web app stateless" }, { en: "Right-size memory/CPU when unsure", vi: "Chỉnh đúng bộ nhớ/CPU khi chưa chắc" }, { en: "Idle nodes / pending pods", vi: "Node rảnh / pod pending" }] },
    ],
  },
  quiz: [
    {
      q: { en: "New pods stay in Pending state because no node has enough CPU/memory. Which autoscaler fixes this?", vi: "Pod mới kẹt ở trạng thái Pending vì không node nào đủ CPU/bộ nhớ. Autoscaler nào xử lý?" },
      options: [
        { en: "Horizontal Pod Autoscaler", vi: "Horizontal Pod Autoscaler" },
        { en: "Vertical Pod Autoscaler", vi: "Vertical Pod Autoscaler" },
        { en: "Cluster Autoscaler", vi: "Cluster Autoscaler" },
        { en: "metrics-server", vi: "metrics-server" },
      ],
      answer: 2,
      explain: { en: "Unschedulable/pending pods due to lack of node capacity → Cluster Autoscaler adds nodes.", vi: "Pod không lập lịch được/pending do thiếu năng lực node → Cluster Autoscaler thêm node." },
    },
    {
      q: { en: "A batch job needs MORE MEMORY but NOT more replicas, and you're unsure how much to allocate. Best autoscaler?", vi: "Một job batch cần THÊM BỘ NHỚ nhưng KHÔNG cần thêm bản sao, và bạn chưa chắc cấp bao nhiêu. Autoscaler tốt nhất?" },
      options: [
        { en: "HPA", vi: "HPA" },
        { en: "VPA (Vertical Pod Autoscaler)", vi: "VPA (Vertical Pod Autoscaler)" },
        { en: "Cluster Autoscaler", vi: "Cluster Autoscaler" },
        { en: "NodePort", vi: "NodePort" },
      ],
      answer: 1,
      explain: { en: "VPA looks at historical usage and right-sizes CPU/memory for the pod — adjusting resources, not replica count.", vi: "VPA nhìn mức dùng lịch sử và chỉnh đúng CPU/bộ nhớ cho pod — điều chỉnh tài nguyên, không phải số bản sao." },
    },
    {
      q: { en: "Which statement about VPA is TRUE?", vi: "Phát biểu nào về VPA là ĐÚNG?" },
      options: [
        { en: "VPA is built into Kubernetes by default", vi: "VPA có sẵn trong Kubernetes mặc định" },
        { en: "VPA adds and removes pod replicas", vi: "VPA thêm và bớt bản sao pod" },
        { en: "VPA is NOT built in — you install the VPA controller — and it uses historical metrics", vi: "VPA KHÔNG có sẵn — phải cài VPA controller — và dùng metric lịch sử" },
        { en: "VPA scales the number of nodes", vi: "VPA scale số node" },
      ],
      answer: 2,
      explain: { en: "HPA is built in; VPA requires installing the VPA controller and uses historical metrics to adjust CPU/memory.", vi: "HPA có sẵn; VPA cần cài VPA controller và dùng metric lịch sử để chỉnh CPU/bộ nhớ." },
    },
    {
      q: { en: "An e-commerce app gets sudden traffic spikes during a sale and may exhaust node capacity. Best combination?", vi: "App TMĐT bị tăng lưu lượng đột ngột trong đợt sale và có thể cạn năng lực node. Tổ hợp tốt nhất?" },
      options: [
        { en: "VPA only", vi: "Chỉ VPA" },
        { en: "HPA (scale pods) + Cluster Autoscaler (scale nodes)", vi: "HPA (scale pod) + Cluster Autoscaler (scale node)" },
        { en: "Cluster Autoscaler only", vi: "Chỉ Cluster Autoscaler" },
        { en: "metrics-server only", vi: "Chỉ metrics-server" },
      ],
      answer: 1,
      explain: { en: "HPA adds pods for the spike; when nodes run out, Cluster Autoscaler adds nodes. Classic pairing.", vi: "HPA thêm pod cho đợt tăng; khi hết node, Cluster Autoscaler thêm node. Cặp kinh điển." },
    },
    {
      q: { en: "In which GKE mode do you NOT need to configure the Cluster Autoscaler?", vi: "Ở mode GKE nào bạn KHÔNG cần cấu hình Cluster Autoscaler?" },
      options: [
        { en: "Standard", vi: "Standard" },
        { en: "Autopilot — GKE manages node scaling automatically", vi: "Autopilot — GKE tự quản scale node" },
        { en: "Both modes require it", vi: "Cả hai mode đều cần" },
        { en: "Neither mode supports it", vi: "Cả hai mode đều không hỗ trợ" },
      ],
      answer: 1,
      explain: { en: "In Autopilot, GKE manages node scaling for you; HPA/VPA still apply in both modes.", vi: "Ở Autopilot, GKE tự quản scale node; HPA/VPA vẫn dùng ở cả hai mode." },
    },
  ],
  flashcards: [
    { front: { en: "HPA scales what?", vi: "HPA scale cái gì?" }, back: { en: "The number of pod replicas, based on current metrics (e.g. CPU 70%). Built-in; needs metrics-server.", vi: "Số bản sao pod, theo metric hiện tại (vd CPU 70%). Có sẵn; cần metrics-server." } },
    { front: { en: "VPA scales what?", vi: "VPA scale cái gì?" }, back: { en: "The CPU/memory (requests & limits) of a pod — bigger/smaller, not more replicas. Uses historical metrics. NOT built in.", vi: "CPU/bộ nhớ (request & limit) của pod — to/nhỏ hơn, không thêm bản sao. Dùng metric lịch sử. KHÔNG có sẵn." } },
    { front: { en: "Cluster Autoscaler scales what?", vi: "Cluster Autoscaler scale cái gì?" }, back: { en: "The number of nodes: adds nodes for pending pods, removes underutilized nodes. Needs cloud-provider support.", vi: "Số node: thêm node cho pod pending, xoá node ít dùng. Cần hỗ trợ cloud provider." } },
    { front: { en: "Which autoscaler uses HISTORICAL metrics?", vi: "Autoscaler nào dùng metric LỊCH SỬ?" }, back: { en: "VPA. HPA and Cluster Autoscaler react to current state.", vi: "VPA. HPA và Cluster Autoscaler phản ứng theo trạng thái hiện tại." } },
    { front: { en: "Which autoscalers are built-in vs add-on?", vi: "Autoscaler nào có sẵn vs add-on?" }, back: { en: "HPA = built-in (metrics-server). VPA = install VPA controller. CA = needs cloud-provider support.", vi: "HPA = có sẵn (metrics-server). VPA = cài VPA controller. CA = cần hỗ trợ cloud provider." } },
    { front: { en: "GKE Autopilot & Cluster Autoscaler", vi: "GKE Autopilot & Cluster Autoscaler" }, back: { en: "Not configured — GKE manages node scaling. HPA/VPA still work in both Standard and Autopilot.", vi: "Không cấu hình — GKE tự quản scale node. HPA/VPA vẫn chạy ở cả Standard và Autopilot." } },
    { front: { en: "Classic pairing for traffic spikes", vi: "Cặp kinh điển cho đợt tăng lưu lượng" }, back: { en: "HPA (more pods) + Cluster Autoscaler (more nodes).", vi: "HPA (thêm pod) + Cluster Autoscaler (thêm node)." } },
  ],
};
