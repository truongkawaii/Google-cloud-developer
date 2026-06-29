import type { Section } from "../../types";

const SLIDE =
  "https://github.com/in28minutes/course-material/raw/main/14-google-certified-professional-cloud-developer/Course-Presentation-GoogleCloudProfessionalCloudDeveloper-v2.pdf";

export const s21: Section = {
  id: "21-digging-deeper-into-declarative-kubernetes",
  number: "21",
  group: "kubernetes",
  videoCount: 17,
  estMinutes: 119,
  slideNotes: [
    { topic: { en: "A resource can carry many labels at once", vi: "Một tài nguyên có thể mang nhiều label cùng lúc" }, detail: { en: "The slide stresses you assign MULTIPLE labels to a single resource (app, environment, tier, version, team, group). The richer the label set, the more precisely selectors and tools can target subsets of pods.", vi: "Slide nhấn mạnh bạn gán NHIỀU label cho một tài nguyên (app, environment, tier, version, team, group). Bộ label càng giàu thì selector và công cụ càng nhắm chính xác tập con pod." } },
    { topic: { en: "Labels enable traffic splitting and ops at scale", vi: "Label cho phép chia traffic và vận hành quy mô lớn" }, detail: { en: "Concrete uses from the slide: delete all staging resources with kubectl delete pod -l environment=staging; let Prometheus/Grafana group metrics by app/team/version; and split rollouts (90% traffic to version=v1, 10% to version=v2).", vi: "Cách dùng cụ thể trong slide: xoá mọi tài nguyên staging bằng kubectl delete pod -l environment=staging; cho Prometheus/Grafana nhóm metric theo app/team/version; và chia rollout (90% traffic vào version=v1, 10% vào version=v2)." } },
    { topic: { en: "minReadySeconds delays marking a pod available", vi: "minReadySeconds trì hoãn đánh dấu pod sẵn sàng" }, detail: { en: "Beyond maxSurge/maxUnavailable, the deployment-strategy slide shows minReadySeconds — a pod must stay ready for that many seconds before being counted available, preventing the rollout from advancing too fast on flaky new pods.", vi: "Ngoài maxSurge/maxUnavailable, slide chiến lược deployment cho thấy minReadySeconds — pod phải giữ trạng thái ready trong bấy nhiêu giây mới được tính là available, ngăn rollout tiến quá nhanh trên pod mới chập chờn." } },
    { topic: { en: "Requests vs limits expressed in real units", vi: "Requests vs limits theo đơn vị thực" }, detail: { en: "The slide quantifies it: requests are the guaranteed minimum (memory: 128Mi, cpu: 250m = 0.25 core); limits are the ceiling (memory: 512Mi, cpu: 500m = 0.5 core). 1000m = 1 vCPU, and Mi = mebibytes.", vi: "Slide định lượng: requests là mức tối thiểu đảm bảo (memory: 128Mi, cpu: 250m = 0.25 core); limits là trần (memory: 512Mi, cpu: 500m = 0.5 core). 1000m = 1 vCPU, và Mi = mebibyte." } },
    { topic: { en: "Graceful shutdown sequence and the 30s grace period", vi: "Chuỗi tắt mượt và grace period 30s" }, detail: { en: "Exact termination order: Kubernetes runs preStop hooks, sends SIGTERM, then waits a grace period (default 30s); if the pod is still running it sends SIGKILL to force removal. You should handle SIGTERM (e.g. process.on('SIGTERM')) and/or define a preStop hook to close connections cleanly.", vi: "Thứ tự kết thúc chính xác: Kubernetes chạy preStop hook, gửi SIGTERM, rồi chờ grace period (mặc định 30s); nếu pod còn chạy thì gửi SIGKILL để buộc xoá. Bạn nên xử lý SIGTERM (vd process.on('SIGTERM')) và/hoặc định nghĩa preStop hook để đóng kết nối sạch sẽ." } },
    { topic: { en: "ResourceQuota enforces per-namespace CPU/memory caps", vi: "ResourceQuota áp trần CPU/bộ nhớ theo namespace" }, detail: { en: "The namespace use-case slide introduces a ResourceQuota object: it sets hard limits (requests.cpu, requests.memory, limits.cpu, limits.memory) for an entire namespace, so a team cannot exceed its allotted share of the cluster.", vi: "Slide use-case namespace giới thiệu object ResourceQuota: nó đặt hard limit (requests.cpu, requests.memory, limits.cpu, limits.memory) cho cả namespace, nên một team không thể vượt phần được cấp trong cluster." } },
    { topic: { en: "Network Policies isolate tenants within a namespace", vi: "Network Policy cô lập tenant trong namespace" }, detail: { en: "For a secure multi-tenant cluster, the scenario answer is one namespace per tenant PLUS Network Policies to enforce traffic isolation — namespaces alone are a logical boundary, not a network firewall.", vi: "Với cluster đa tenant an toàn, đáp án tình huống là một namespace mỗi tenant CỘNG Network Policy để áp cô lập traffic — namespace đơn thuần chỉ là ranh giới logic, không phải tường lửa mạng." } },
    { topic: { en: "PodDisruptionBudget: minAvailable vs maxUnavailable", vi: "PodDisruptionBudget: minAvailable vs maxUnavailable" }, detail: { en: "The slide gives concrete settings: minAvailable: 80% keeps at least 80% of pods running during maintenance, while maxUnavailable: 1 on a 10-pod deployment lets only one pod be disrupted at a time. Use one or the other.", vi: "Slide cho cấu hình cụ thể: minAvailable: 80% giữ ít nhất 80% pod chạy khi bảo trì, còn maxUnavailable: 1 trên deployment 10 pod chỉ cho phép một pod bị gián đoạn mỗi lần. Dùng một trong hai." } },
    { topic: { en: "DaemonSet auto-scales with the node count", vi: "DaemonSet tự co giãn theo số node" }, detail: { en: "A DaemonSet not only runs one pod per node but automatically creates a pod whenever a NEW node joins the cluster — ideal for Fluentd log agents, Prometheus Node Exporter, and CNI networking plugins.", vi: "DaemonSet không chỉ chạy một pod mỗi node mà còn tự tạo pod mỗi khi một node MỚI gia nhập cluster — lý tưởng cho agent log Fluentd, Prometheus Node Exporter và CNI networking plugin." } },
    { topic: { en: "Why StatefulSet over Deployment for Kafka", vi: "Vì sao StatefulSet thay vì Deployment cho Kafka" }, detail: { en: "The slide reasons it out: a Deployment gives random pod names (kafka-abc123) and no guaranteed per-pod storage, but Kafka brokers need fixed hostnames and their own durable volumes — so StatefulSet's predictable kafka-0, kafka-1 identity is required.", vi: "Slide lập luận rõ: Deployment cho tên pod ngẫu nhiên (kafka-abc123) và không đảm bảo lưu trữ theo pod, nhưng broker Kafka cần hostname cố định và volume bền riêng — nên cần định danh dự đoán được kafka-0, kafka-1 của StatefulSet." } },
  ],
  scenarios: [
    { situation: { en: "Divide one physical cluster into virtual clusters with customized access for different teams.", vi: "Chia một cluster vật lý thành các cluster ảo với quyền truy cập tuỳ biến cho các đội khác nhau." }, answer: { en: "Use namespaces", vi: "Dùng namespaces" }, why: { en: "Namespaces logically partition a single cluster, enabling per-team isolation and access control.", vi: "Namespace phân vùng logic một cluster, cho phép cô lập và kiểm soát truy cập theo từng đội." } },
    { situation: { en: "Manage resource sharing for multiple teams in the same cluster so no team exceeds its share.", vi: "Quản lý chia sẻ tài nguyên cho nhiều đội trong cùng cluster để không đội nào vượt phần của mình." }, answer: { en: "A namespace per team with ResourceQuota (requests/limits)", vi: "Mỗi đội một namespace kèm ResourceQuota (requests/limits)" }, why: { en: "A ResourceQuota sets hard CPU/memory caps per namespace, so each team stays within its allotted cluster share.", vi: "ResourceQuota đặt trần CPU/bộ nhớ cứng theo namespace, nên mỗi đội nằm trong phần cluster được cấp." } },
    { situation: { en: "Secure a multi-tenant cluster so each customer can access only their own resources.", vi: "Bảo mật cluster đa tenant để mỗi khách hàng chỉ truy cập tài nguyên của riêng họ." }, answer: { en: "A namespace per tenant + Network Policies", vi: "Mỗi tenant một namespace + Network Policy" }, why: { en: "Namespaces are only a logical boundary; Network Policies enforce the actual traffic isolation between tenants.", vi: "Namespace chỉ là ranh giới logic; Network Policy mới áp cô lập traffic thực sự giữa các tenant." } },
    { situation: { en: "Roll out a new version updating one instance at a time with no reduction in capacity.", vi: "Triển khai phiên bản mới, cập nhật một instance mỗi lần mà không giảm capacity." }, answer: { en: "RollingUpdate with maxSurge: 1, maxUnavailable: 0", vi: "RollingUpdate với maxSurge: 1, maxUnavailable: 0" }, why: { en: "maxSurge=1 adds one extra pod while maxUnavailable=0 keeps all old pods up, so capacity never drops.", vi: "maxSurge=1 thêm một pod, maxUnavailable=0 giữ mọi pod cũ chạy, nên capacity không bao giờ giảm." } },
    { situation: { en: "An app takes time to start (loading configs, warming caches) and you want to avoid premature restarts.", vi: "App khởi động chậm (nạp config, làm nóng cache) và bạn muốn tránh restart sớm." }, answer: { en: "Configure a startup probe", vi: "Cấu hình startup probe" }, why: { en: "A startup probe gives a slow-starting app time before liveness checks begin, preventing needless restarts.", vi: "Startup probe cho app khởi động chậm thời gian trước khi liveness chạy, tránh restart vô ích." } },
    { situation: { en: "During node maintenance you want at least 3 pods always running.", vi: "Khi bảo trì node bạn muốn luôn có ít nhất 3 pod chạy." }, answer: { en: "PodDisruptionBudget with minAvailable: 3", vi: "PodDisruptionBudget với minAvailable: 3" }, why: { en: "A PodDisruptionBudget enforces a minimum availability so voluntary disruptions (maintenance) cannot drop below it.", vi: "PodDisruptionBudget áp mức sẵn sàng tối thiểu nên gián đoạn tự nguyện (bảo trì) không thể xuống dưới mức đó." } },
  ],
  slideLink: SLIDE,
  title: {
    en: "Digging Deeper into Declarative Kubernetes (YAML)",
    vi: "Đào sâu Kubernetes khai báo (YAML)",
  },
  summary: {
    en: "Instead of imperative kubectl commands, Kubernetes is declarative: you write a YAML manifest of the DESIRED state and run kubectl apply -f file.yaml; Kubernetes makes the actual state match (and on re-apply it changes only what differs). Every manifest has four parts: apiVersion, kind, metadata (name, namespace, labels) and spec. Labels are key-value pairs attached to resources; selectors use them to group resources and to route Service traffic to the right pods (e.g. app + version). A Deployment spec sets replicas, a selector (matchLabels), and a pod template (pod labels + container image + containerPort, plus env vars and resource requests/limits). Deployment strategy: rolling update (default; tune maxSurge and maxUnavailable) vs recreate. Probes drive self-healing: liveness (restart unhealthy container), readiness (don't send traffic until ready / dependencies up), startup (give slow apps time before liveness runs). Graceful shutdown: preStop hook → SIGTERM (grace period, default 30s) → SIGKILL. ConfigMap stores non-sensitive config in PLAIN TEXT; Secret stores sensitive data (passwords/keys/tokens) Base64-encoded; both can be injected as env vars. A Service YAML uses a selector + ports (port = front-end, targetPort = back-end) + type (e.g. LoadBalancer). Namespaces logically partition one cluster (dev/qa/prod, per-team) for isolation, access control and resource quotas (default namespace if none set). Workload controllers beyond Deployment: StatefulSet (stable identity + per-pod persistent storage, e.g. Kafka), DaemonSet (one pod per node, e.g. logging/monitoring agents), and PodDisruptionBudget (minAvailable / maxUnavailable to keep pods up during node maintenance).",
    vi: "Thay vì lệnh kubectl mệnh lệnh, Kubernetes mang tính khai báo: bạn viết manifest YAML mô tả trạng thái MONG MUỐN rồi chạy kubectl apply -f file.yaml; Kubernetes làm trạng thái thực tế khớp theo (và khi apply lại chỉ đổi phần khác biệt). Mọi manifest có bốn phần: apiVersion, kind, metadata (name, namespace, labels) và spec. Label là cặp key-value gắn vào tài nguyên; selector dùng chúng để nhóm tài nguyên và định tuyến traffic Service tới đúng pod (vd app + version). Spec của Deployment đặt replicas, selector (matchLabels), và pod template (label pod + container image + containerPort, cùng env var và resource requests/limits). Chiến lược deployment: rolling update (mặc định; tinh chỉnh maxSurge và maxUnavailable) vs recreate. Probe điều khiển self-healing: liveness (restart container không khoẻ), readiness (không gửi traffic tới khi sẵn sàng / dependency lên), startup (cho app khởi động chậm thời gian trước khi chạy liveness). Tắt mượt: preStop hook → SIGTERM (grace period, mặc định 30s) → SIGKILL. ConfigMap lưu cấu hình không nhạy cảm dạng PLAIN TEXT; Secret lưu dữ liệu nhạy cảm (mật khẩu/key/token) mã hoá Base64; cả hai có thể inject thành env var. Service YAML dùng selector + ports (port = front-end, targetPort = back-end) + type (vd LoadBalancer). Namespace phân vùng logic một cluster (dev/qa/prod, theo team) để cô lập, kiểm soát truy cập và resource quota (namespace default nếu không đặt). Controller workload ngoài Deployment: StatefulSet (định danh ổn định + lưu trữ bền theo từng pod, vd Kafka), DaemonSet (một pod mỗi node, vd agent logging/monitoring), và PodDisruptionBudget (minAvailable / maxUnavailable giữ pod chạy khi bảo trì node).",
  },
  simpleExplain: {
    en: `Imagine you write your teacher a wish list: "I want 3 copies of my project, each with this picture and this label." You hand over the list and walk away. Kubernetes is that super-organized helper who keeps checking the list and makes reality match it. If you change the list, it only fixes the parts that changed.

Labels are like colored stickers you put on things so you can say "grab everything with the blue sticker." Some settings keep your app healthy: one checks "is it still breathing? if not, restart it," another says "don't send customers in until it's ready."

Passwords go in a locked box (Secret); normal settings go in an open folder (ConfigMap). Namespaces are like dividing one big classroom into sections so each team has its own space and can't hog all the supplies.`,
    vi: `Hãy tưởng tượng bạn đưa cho cô giáo một tờ giấy ước: "Em muốn 3 bản sao bài của em, mỗi bản có ảnh này và nhãn này." Bạn đưa tờ giấy rồi đi chỗ khác. Kubernetes chính là người phụ giúp siêu ngăn nắp đó: cứ liên tục dò lại tờ giấy và làm cho thực tế khớp đúng. Nếu bạn sửa tờ giấy, nó chỉ chỉnh đúng phần đã đổi thôi.

Nhãn (label) giống mấy miếng dán màu bạn dán lên đồ vật, để nói "lấy hết những cái dán xanh." Vài cài đặt giúp app luôn khoẻ: một cái kiểm tra "còn thở không? không thì khởi động lại," một cái nói "chưa sẵn sàng thì đừng cho khách vào."

Mật khẩu thì cất trong hộp khoá (Secret); cài đặt thường thì để trong cặp giấy mở (ConfigMap). Namespace giống như chia một phòng học to thành nhiều khu, để mỗi nhóm có chỗ riêng và không nhóm nào giành hết đồ dùng.`,
  },
  deepDive: {
    what: {
      en: "Declarative Kubernetes means you write a YAML manifest describing the DESIRED state of your resources, then run kubectl apply -f file.yaml. Every manifest has four parts: apiVersion, kind, metadata (name, namespace, labels) and spec. Kubernetes continuously reconciles actual state to match what you declared. This same model covers Deployments, Services, ConfigMaps, Secrets, namespaces and specialized controllers like StatefulSet and DaemonSet.",
      vi: "Kubernetes khai báo nghĩa là bạn viết manifest YAML mô tả trạng thái MONG MUỐN của tài nguyên, rồi chạy kubectl apply -f file.yaml. Mọi manifest có bốn phần: apiVersion, kind, metadata (name, namespace, labels) và spec. Kubernetes liên tục điều hoà trạng thái thực tế cho khớp điều bạn khai báo. Cùng mô hình này bao trùm Deployment, Service, ConfigMap, Secret, namespace và các controller chuyên biệt như StatefulSet và DaemonSet.",
    },
    why: {
      en: "Imperative kubectl commands are hard to repeat, review, or roll back; a declarative manifest is a single source of truth you can store in Git, review in a pull request, and re-apply across dev/qa/prod. On re-apply Kubernetes changes only what differs, so updates are safe and predictable. Labels, probes, ConfigMaps/Secrets and namespaces all become explicit, versioned configuration instead of ad-hoc commands.",
      vi: "Lệnh kubectl mệnh lệnh khó lặp lại, khó review hay rollback; manifest khai báo là một nguồn sự thật duy nhất bạn lưu trong Git, review trong pull request, và áp lại qua dev/qa/prod. Khi apply lại, Kubernetes chỉ đổi phần khác biệt, nên cập nhật an toàn và dự đoán được. Label, probe, ConfigMap/Secret và namespace đều trở thành cấu hình tường minh, có phiên bản thay vì lệnh tuỳ hứng.",
    },
    when: {
      en: "Use declarative YAML for any real workload you intend to maintain, version, or run in more than one environment. Use ConfigMap for non-sensitive config and Secret for passwords/keys/tokens. Pick StatefulSet when pods need stable identity and per-pod storage (Kafka, databases), DaemonSet when you need one pod per node (logging/monitoring agents), and PodDisruptionBudget during node maintenance. Avoid quick imperative kubectl run/expose except for throwaway experiments, and do not put credentials in a ConfigMap.",
      vi: "Dùng YAML khai báo cho mọi workload thực mà bạn định bảo trì, đánh phiên bản, hay chạy ở nhiều môi trường. Dùng ConfigMap cho config không nhạy cảm và Secret cho mật khẩu/key/token. Chọn StatefulSet khi pod cần định danh ổn định và lưu trữ theo pod (Kafka, database), DaemonSet khi cần một pod mỗi node (agent logging/monitoring), và PodDisruptionBudget khi bảo trì node. Tránh kubectl run/expose mệnh lệnh trừ thử nghiệm vứt đi, và đừng để credential trong ConfigMap.",
    },
    how: {
      en: "Write the manifest with apiVersion/kind/metadata/spec, set labels on the pod template and matching selector, then kubectl apply -f file.yaml. Tune the deployment strategy (rolling update with maxSurge/maxUnavailable) and add liveness/readiness/startup probes for self-healing. Inject config with configMapKeyRef and secrets with secretKeyRef as env vars. Create namespaces with kubectl create namespace and scope commands with -n; clean up with kubectl delete -f file.yaml.",
      vi: "Viết manifest với apiVersion/kind/metadata/spec, đặt label trên pod template và selector khớp, rồi kubectl apply -f file.yaml. Tinh chỉnh chiến lược deployment (rolling update với maxSurge/maxUnavailable) và thêm probe liveness/readiness/startup cho self-healing. Inject config bằng configMapKeyRef và secret bằng secretKeyRef thành env var. Tạo namespace bằng kubectl create namespace và giới hạn lệnh bằng -n; dọn dẹp bằng kubectl delete -f file.yaml.",
    },
    examples: [
      { en: "kubectl apply -f deployment.yaml creates 3 replicas; editing replicas to 5 and re-applying changes only the replica count.", vi: "kubectl apply -f deployment.yaml tạo 3 replica; sửa replicas thành 5 rồi apply lại chỉ đổi số replica." },
      { en: "A Service with selector app=hello, version=v2 routes traffic only to v2 pods even though v1 pods also carry app=hello.", vi: "Một Service với selector app=hello, version=v2 chỉ định tuyến traffic tới pod v2 dù pod v1 cũng mang app=hello." },
      { en: "Store DB_HOST and DB_PORT in a ConfigMap but the DB password in a Secret, then inject both as env vars into the pod.", vi: "Lưu DB_HOST và DB_PORT trong ConfigMap nhưng mật khẩu DB trong Secret, rồi inject cả hai thành env var vào pod." },
      { en: "Run Kafka as a StatefulSet so brokers get stable names kafka-0, kafka-1 and keep their own persistent volumes.", vi: "Chạy Kafka bằng StatefulSet để broker có tên ổn định kafka-0, kafka-1 và giữ volume bền riêng." },
      { en: "Set a PodDisruptionBudget with minAvailable: 3 so node maintenance never drops below three running pods.", vi: "Đặt PodDisruptionBudget với minAvailable: 3 để bảo trì node không bao giờ xuống dưới ba pod đang chạy." },
    ],
  },
  objectives: [
    { en: "Write a declarative manifest (apiVersion, kind, metadata, spec) and apply it with kubectl apply -f.", vi: "Viết manifest khai báo (apiVersion, kind, metadata, spec) và áp bằng kubectl apply -f." },
    { en: "Use labels and selectors to group resources and route Service traffic to the right pods.", vi: "Dùng label và selector để nhóm tài nguyên và định tuyến traffic Service tới đúng pod." },
    { en: "Configure deployment strategy (rolling update with maxSurge/maxUnavailable, vs recreate) and probes.", vi: "Cấu hình chiến lược deployment (rolling update với maxSurge/maxUnavailable, vs recreate) và probe." },
    { en: "Choose ConfigMap vs Secret and inject values as environment variables.", vi: "Chọn ConfigMap vs Secret và inject giá trị thành biến môi trường." },
    { en: "Use namespaces for logical isolation, access control and resource quotas.", vi: "Dùng namespace để cô lập logic, kiểm soát truy cập và resource quota." },
    { en: "Pick the right workload controller: Deployment vs StatefulSet vs DaemonSet, and use PodDisruptionBudget.", vi: "Chọn đúng controller workload: Deployment vs StatefulSet vs DaemonSet, và dùng PodDisruptionBudget." },
  ],
  keyConcepts: [
    { term: "Declarative model + kubectl apply", en: "You declare DESIRED state in YAML; kubectl apply -f makes it real and reconciles. Re-applying only changes what differs (e.g. only the changed Service). Reusable across environments.", vi: "Bạn khai báo trạng thái MONG MUỐN trong YAML; kubectl apply -f hiện thực và điều hoà. Apply lại chỉ đổi phần khác biệt (vd chỉ Service đã đổi). Tái dùng được qua nhiều môi trường." },
    { term: "Manifest structure", en: "Four parts: apiVersion (v1 for Service; apps/v1 for Deployment), kind (Service/Deployment/ConfigMap/Secret…), metadata (name, namespace, labels), spec (the desired configuration).", vi: "Bốn phần: apiVersion (v1 cho Service; apps/v1 cho Deployment), kind (Service/Deployment/ConfigMap/Secret…), metadata (name, namespace, labels), spec (cấu hình mong muốn)." },
    { term: "Labels & selectors", en: "Labels = key-value pairs on resources (app, version, env, team…). Selectors match labels to group resources and route Service traffic (e.g. selector app=hello + version=v2 → only v2 pods). A Service is NOT tied to one deployment — it routes to any matching pods.", vi: "Label = cặp key-value trên tài nguyên (app, version, env, team…). Selector khớp label để nhóm tài nguyên và định tuyến traffic Service (vd selector app=hello + version=v2 → chỉ pod v2). Service KHÔNG gắn chặt một deployment — định tuyến tới mọi pod khớp." },
    { term: "Deployment YAML spec", en: "replicas (# pods), selector.matchLabels (which pods), and a pod template = pod labels + container image + containerPort. Also env vars and resources (requests = guaranteed minimum, limits = max).", vi: "replicas (số pod), selector.matchLabels (pod nào), và pod template = label pod + container image + containerPort. Kèm env var và resources (requests = tối thiểu đảm bảo, limits = tối đa)." },
    { term: "Deployment strategy", en: "rolling update (default; step-by-step, no downtime) vs recreate (replace all at once, not recommended). Tune maxSurge (extra pods allowed) and maxUnavailable (pods that may be down). e.g. maxSurge=1/maxUnavailable=0 = no capacity loss.", vi: "rolling update (mặc định; từng bước, không downtime) vs recreate (thay tất cả cùng lúc, không khuyến nghị). Tinh chỉnh maxSurge (pod thêm cho phép) và maxUnavailable (pod được phép down). vd maxSurge=1/maxUnavailable=0 = không giảm capacity." },
    { term: "Probes", en: "Liveness = restart container if unhealthy. Readiness = don't send traffic until pod (and its dependencies) are ready; doesn't restart. Startup = give slow-starting apps time before liveness checks begin.", vi: "Liveness = restart container nếu không khoẻ. Readiness = không gửi traffic tới khi pod (và dependency) sẵn sàng; không restart. Startup = cho app khởi động chậm thời gian trước khi liveness chạy." },
    { term: "ConfigMap vs Secret", en: "ConfigMap = non-sensitive config (DB host/port/name) in PLAIN TEXT. Secret = sensitive data (passwords, API keys, tokens, certs), Base64-encoded. Both injectable as env vars (configMapKeyRef / secretKeyRef).", vi: "ConfigMap = config không nhạy cảm (DB host/port/name) dạng PLAIN TEXT. Secret = dữ liệu nhạy cảm (mật khẩu, API key, token, cert), mã hoá Base64. Cả hai inject được thành env var (configMapKeyRef / secretKeyRef)." },
    { term: "Service YAML & ports", en: "apiVersion v1, kind Service. selector picks target pods. port = front-end (where users access), targetPort = back-end (container port). type LoadBalancer creates an external LB.", vi: "apiVersion v1, kind Service. selector chọn pod đích. port = front-end (nơi user truy cập), targetPort = back-end (port container). type LoadBalancer tạo LB ngoài." },
    { term: "Namespaces", en: "Logically partition ONE physical cluster (dev/qa/prod, per-team/tenant). Enables isolation, access control and resource quotas. Default namespace if none set. kubectl get all -n <ns>.", vi: "Phân vùng logic MỘT cluster vật lý (dev/qa/prod, theo team/tenant). Cho phép cô lập, kiểm soát truy cập và resource quota. Namespace default nếu không đặt. kubectl get all -n <ns>." },
    { term: "StatefulSet / DaemonSet / PodDisruptionBudget", en: "StatefulSet = stable identity (fixed hostnames kafka-0…) + per-pod persistent storage (e.g. Kafka). DaemonSet = exactly one pod per node, auto-added to new nodes (logging/monitoring/networking agents). PodDisruptionBudget = minAvailable/maxUnavailable to keep pods up during node maintenance.", vi: "StatefulSet = định danh ổn định (hostname cố định kafka-0…) + lưu trữ bền theo từng pod (vd Kafka). DaemonSet = đúng một pod mỗi node, tự thêm vào node mới (agent logging/monitoring/networking). PodDisruptionBudget = minAvailable/maxUnavailable giữ pod chạy khi bảo trì node." },
  ],
  handsOn: [
    { en: "Create a namespace, then apply a deployment + service from a YAML manifest (declarative).", vi: "Tạo namespace, rồi apply deployment + service từ manifest YAML (khai báo).", cmd: "kubectl create namespace hello-world-rest-api-ns\nkubectl apply -f deployment-v1.yaml\nkubectl get pods --namespace=hello-world-rest-api-ns" },
    { en: "Route a Service to a specific version by editing its selector, then re-apply (only the Service changes).", vi: "Định tuyến Service tới một phiên bản cụ thể bằng cách sửa selector, rồi apply lại (chỉ Service đổi).", cmd: "# add 'version: v2' under spec.selector in the Service, then:\nkubectl apply -f deployment-v2.yaml" },
    { en: "Create a ConfigMap and a Secret and inspect them.", vi: "Tạo ConfigMap và Secret rồi kiểm tra.", cmd: "kubectl create configmap db-config --from-literal=DB_HOST=mydb --from-literal=DB_PORT=5432\nkubectl create secret generic my-app-secrets --from-literal=MY_APP_DB_PASSWORD=s3cr3t\nkubectl get configmap,secret -o yaml" },
    { en: "Inspect namespaces and switch the default namespace for the current context.", vi: "Kiểm tra namespace và đổi namespace mặc định cho context hiện tại.", cmd: "kubectl get namespaces\nkubectl config set-context --current --namespace=hello-world-rest-api-ns" },
    { en: "Clean up everything defined in a manifest with one command.", vi: "Dọn dẹp mọi thứ định nghĩa trong manifest bằng một lệnh.", cmd: "kubectl delete -f deployment-v2.yaml" },
  ],
  examTips: [
    { en: "ConfigMap vs Secret: 'plain-text non-sensitive config (host/port)' = ConfigMap; 'passwords/keys/tokens/certs, Base64' = Secret. Both can be injected as env vars. Don't put credentials in a ConfigMap.", vi: "ConfigMap vs Secret: 'config không nhạy cảm dạng plain-text (host/port)' = ConfigMap; 'mật khẩu/key/token/cert, Base64' = Secret. Cả hai inject được thành env var. Đừng để credential trong ConfigMap." },
    { en: "Workload controller keyword → object: 'stable identity + persistent storage per pod (Kafka/DB)' = StatefulSet; 'one pod on every node / new node auto-gets it (logging/monitoring agent)' = DaemonSet; 'keep min pods during node maintenance' = PodDisruptionBudget; otherwise stateless = Deployment.", vi: "Từ khoá controller workload → đối tượng: 'định danh ổn định + lưu trữ bền theo pod (Kafka/DB)' = StatefulSet; 'một pod mỗi node / node mới tự có (agent logging/monitoring)' = DaemonSet; 'giữ số pod tối thiểu khi bảo trì node' = PodDisruptionBudget; còn lại stateless = Deployment." },
    { en: "Probes: 'app started fully before traffic / slow startup' = startup probe; 'don't send traffic until dependencies ready, don't restart' = readiness probe; 'app unresponsive but container still running → restart it' = liveness probe (missing one = stuck unhealthy).", vi: "Probe: 'app khởi động xong trước khi nhận traffic / khởi động chậm' = startup probe; 'không gửi traffic tới khi dependency sẵn sàng, không restart' = readiness probe; 'app không phản hồi nhưng container vẫn chạy → restart nó' = liveness probe (thiếu nó = kẹt không khoẻ)." },
    { en: "Namespaces = logically split one cluster (multi-team/multi-tenant) with access control + resource quotas. Rolling update tuning: maxSurge=1/maxUnavailable=0 = update one at a time, no capacity loss. kubectl apply = declarative desired state; re-apply changes only what differs.", vi: "Namespace = chia logic một cluster (đa team/đa tenant) với kiểm soát truy cập + resource quota. Tinh chỉnh rolling update: maxSurge=1/maxUnavailable=0 = cập nhật từng cái, không giảm capacity. kubectl apply = trạng thái mong muốn khai báo; apply lại chỉ đổi phần khác biệt." },
  ],
  mindmap: {
    en: `# Declarative Kubernetes
## Declarative model
- YAML = desired state
- kubectl apply -f → reconcile
- Re-apply changes only the diff
## Manifest
- apiVersion (v1, apps/v1)
- kind (Service/Deployment/ConfigMap/Secret)
- metadata (name, namespace, labels)
- spec (desired config)
## Labels & selectors
- key-value pairs (app, version, env, team)
- group + route Service traffic
- Service not tied to one deployment
## Deployment spec
- replicas, selector.matchLabels
- pod template: labels + image + containerPort
- env vars, resources (requests/limits)
- strategy: rolling update (maxSurge/maxUnavailable) vs recreate
## Probes
- Liveness → restart if unhealthy
- Readiness → no traffic until ready
- Startup → time for slow start
## Graceful shutdown
- preStop hook → SIGTERM (30s) → SIGKILL
## Config
- ConfigMap: plain text, non-sensitive
- Secret: Base64, sensitive
- inject as env vars
## Service YAML
- selector + ports (port front / targetPort back)
- type LoadBalancer
## Namespaces
- logical split of one cluster
- isolation, access, quotas
## Workload controllers
- Deployment (stateless)
- StatefulSet (identity + storage, Kafka)
- DaemonSet (one pod per node, agents)
- PodDisruptionBudget (min during maintenance)`,
    vi: `# Kubernetes khai báo
## Mô hình khai báo
- YAML = trạng thái mong muốn
- kubectl apply -f → điều hoà
- Apply lại chỉ đổi phần khác biệt
## Manifest
- apiVersion (v1, apps/v1)
- kind (Service/Deployment/ConfigMap/Secret)
- metadata (name, namespace, labels)
- spec (cấu hình mong muốn)
## Label & selector
- cặp key-value (app, version, env, team)
- nhóm + định tuyến traffic Service
- Service không gắn chặt một deployment
## Spec deployment
- replicas, selector.matchLabels
- pod template: labels + image + containerPort
- env vars, resources (requests/limits)
- strategy: rolling update (maxSurge/maxUnavailable) vs recreate
## Probe
- Liveness → restart nếu không khoẻ
- Readiness → không gửi traffic tới khi sẵn sàng
- Startup → cho thời gian khởi động chậm
## Tắt mượt
- preStop hook → SIGTERM (30s) → SIGKILL
## Cấu hình
- ConfigMap: plain text, không nhạy cảm
- Secret: Base64, nhạy cảm
- inject thành env var
## Service YAML
- selector + ports (port front / targetPort back)
- type LoadBalancer
## Namespace
- chia logic một cluster
- cô lập, truy cập, quota
## Controller workload
- Deployment (stateless)
- StatefulSet (định danh + lưu trữ, Kafka)
- DaemonSet (một pod mỗi node, agent)
- PodDisruptionBudget (tối thiểu khi bảo trì)`,
  },
  comparison: {
    title: { en: "Kubernetes Workload Controllers", vi: "Các controller workload Kubernetes" },
    columns: [
      { en: "Controller", vi: "Controller" },
      { en: "Use when", vi: "Dùng khi" },
      { en: "Key property", vi: "Đặc tính cốt lõi" },
    ],
    rows: [
      { cells: [{ en: "Deployment", vi: "Deployment" }, { en: "Stateless apps; rolling releases", vi: "App stateless; phát hành rolling" }, { en: "Ephemeral pods, interchangeable; rolling update default", vi: "Pod ephemeral, thay thế được; rolling update mặc định" }] },
      { cells: [{ en: "StatefulSet", vi: "StatefulSet" }, { en: "Stable identity + per-pod storage (Kafka, DBs)", vi: "Định danh ổn định + lưu trữ theo pod (Kafka, DB)" }, { en: "Predictable names (kafka-0…) + persistent volumes", vi: "Tên dự đoán được (kafka-0…) + volume bền" }] },
      { cells: [{ en: "DaemonSet", vi: "DaemonSet" }, { en: "One pod per node (logging/monitoring/networking agents)", vi: "Một pod mỗi node (agent logging/monitoring/networking)" }, { en: "Exactly one pod per node; auto-added to new nodes", vi: "Đúng một pod mỗi node; tự thêm vào node mới" }] },
      { cells: [{ en: "PodDisruptionBudget", vi: "PodDisruptionBudget" }, { en: "Keep minimum pods up during node maintenance", vi: "Giữ số pod tối thiểu khi bảo trì node" }, { en: "Config minAvailable or maxUnavailable", vi: "Cấu hình minAvailable hoặc maxUnavailable" }] },
    ],
  },
  quiz: [
    {
      q: { en: "You need to store a database password for your app. Which Kubernetes object?", vi: "Bạn cần lưu mật khẩu database cho app. Đối tượng Kubernetes nào?" },
      options: [
        { en: "ConfigMap", vi: "ConfigMap" },
        { en: "Secret", vi: "Secret" },
        { en: "Service", vi: "Service" },
        { en: "Label", vi: "Label" },
      ],
      answer: 1,
      explain: { en: "Secrets store sensitive data (passwords/keys/tokens), Base64-encoded. ConfigMaps are plain text for non-sensitive config.", vi: "Secret lưu dữ liệu nhạy cảm (mật khẩu/key/token), mã hoá Base64. ConfigMap là plain text cho config không nhạy cảm." },
    },
    {
      q: { en: "A Service must send traffic ONLY to v2 pods. Both v1 and v2 pods carry app=hello-world. What do you do?", vi: "Một Service phải gửi traffic CHỈ tới pod v2. Cả pod v1 và v2 đều có app=hello-world. Bạn làm gì?" },
      options: [
        { en: "Create a separate cluster for v2", vi: "Tạo cluster riêng cho v2" },
        { en: "Add version: v2 to the Service selector (alongside app)", vi: "Thêm version: v2 vào selector của Service (cùng app)" },
        { en: "Delete the v1 deployment", vi: "Xoá deployment v1" },
        { en: "Change the Service type to NodePort", vi: "Đổi type Service sang NodePort" },
      ],
      answer: 1,
      explain: { en: "Selectors route by labels; adding version=v2 narrows matching to v2 pods only. A Service isn't tied to one deployment.", vi: "Selector định tuyến theo label; thêm version=v2 thu hẹp về chỉ pod v2. Service không gắn chặt một deployment." },
    },
    {
      q: { en: "Your app sometimes hangs (unresponsive) but the container keeps running and is never restarted. What is missing?", vi: "App đôi khi treo (không phản hồi) nhưng container vẫn chạy và không bao giờ bị restart. Thiếu gì?" },
      options: [
        { en: "A readiness probe", vi: "Readiness probe" },
        { en: "A liveness probe", vi: "Liveness probe" },
        { en: "A startup probe", vi: "Startup probe" },
        { en: "A PodDisruptionBudget", vi: "PodDisruptionBudget" },
      ],
      answer: 1,
      explain: { en: "A liveness probe detects an unhealthy-but-running app and restarts the container. Readiness only gates traffic; startup only delays liveness.", vi: "Liveness probe phát hiện app không khoẻ-nhưng-đang-chạy và restart container. Readiness chỉ chặn traffic; startup chỉ trì hoãn liveness." },
    },
    {
      q: { en: "You run Kafka and need each pod to keep a stable hostname and its own persistent volume. Which controller?", vi: "Bạn chạy Kafka và cần mỗi pod giữ hostname ổn định và volume bền riêng. Controller nào?" },
      options: [
        { en: "Deployment", vi: "Deployment" },
        { en: "DaemonSet", vi: "DaemonSet" },
        { en: "StatefulSet", vi: "StatefulSet" },
        { en: "ReplicaSet", vi: "ReplicaSet" },
      ],
      answer: 2,
      explain: { en: "StatefulSet gives predictable names (kafka-0…) and per-pod persistent storage; Deployment pods are interchangeable with no stable identity.", vi: "StatefulSet cho tên dự đoán được (kafka-0…) và lưu trữ bền theo pod; pod Deployment thay thế được, không có định danh ổn định." },
    },
    {
      q: { en: "You want one logging agent pod running on every node, including any node added later. Which object?", vi: "Bạn muốn một pod agent logging chạy trên mọi node, kể cả node thêm sau. Đối tượng nào?" },
      options: [
        { en: "Deployment with many replicas", vi: "Deployment nhiều replica" },
        { en: "DaemonSet", vi: "DaemonSet" },
        { en: "StatefulSet", vi: "StatefulSet" },
        { en: "Namespace", vi: "Namespace" },
      ],
      answer: 1,
      explain: { en: "A DaemonSet runs exactly one pod per node and automatically schedules a pod on newly joined nodes.", vi: "DaemonSet chạy đúng một pod mỗi node và tự lên lịch pod trên node mới gia nhập." },
    },
  ],
  flashcards: [
    { front: { en: "kubectl apply -f", vi: "kubectl apply -f" }, back: { en: "Declarative: applies the desired state from YAML; on re-apply, changes only what differs.", vi: "Khai báo: áp trạng thái mong muốn từ YAML; khi apply lại chỉ đổi phần khác biệt." } },
    { front: { en: "4 parts of any manifest", vi: "4 phần của mọi manifest" }, back: { en: "apiVersion, kind, metadata, spec.", vi: "apiVersion, kind, metadata, spec." } },
    { front: { en: "ConfigMap vs Secret", vi: "ConfigMap vs Secret" }, back: { en: "ConfigMap = plain-text non-sensitive config. Secret = Base64 sensitive data (passwords/keys).", vi: "ConfigMap = config không nhạy cảm plain-text. Secret = dữ liệu nhạy cảm Base64 (mật khẩu/key)." } },
    { front: { en: "Liveness / Readiness / Startup", vi: "Liveness / Readiness / Startup" }, back: { en: "Liveness = restart if unhealthy; Readiness = gate traffic; Startup = delay liveness for slow apps.", vi: "Liveness = restart nếu không khoẻ; Readiness = chặn traffic; Startup = trì hoãn liveness cho app chậm." } },
    { front: { en: "Service port vs targetPort", vi: "Service port vs targetPort" }, back: { en: "port = front-end (user access); targetPort = back-end (container port).", vi: "port = front-end (user truy cập); targetPort = back-end (port container)." } },
    { front: { en: "Namespace purpose", vi: "Mục đích namespace" }, back: { en: "Logically partition one cluster (dev/qa/prod, per-team) for isolation, access control, resource quotas.", vi: "Phân vùng logic một cluster (dev/qa/prod, theo team) để cô lập, kiểm soát truy cập, resource quota." } },
    { front: { en: "Rolling update maxSurge/maxUnavailable", vi: "Rolling update maxSurge/maxUnavailable" }, back: { en: "maxSurge = extra pods allowed; maxUnavailable = pods allowed down. 1/0 = update one at a time, no capacity loss.", vi: "maxSurge = pod thêm cho phép; maxUnavailable = pod được down. 1/0 = cập nhật từng cái, không giảm capacity." } },
  ],
};
