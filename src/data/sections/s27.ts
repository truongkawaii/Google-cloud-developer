import type { Section } from "../../types";

const SLIDE =
  "https://github.com/in28minutes/course-material/raw/main/14-google-certified-professional-cloud-developer/Course-Presentation-GoogleCloudProfessionalCloudDeveloper-v2.pdf";

export const s27: Section = {
  id: "27-getting-started-with-cloud-service-mesh",
  number: "27",
  group: "kubernetes",
  videoCount: 6,
  estMinutes: 42,
  slideNotes: [
    { topic: { en: "Istiod is the named control plane component", vi: "Istiod là thành phần control plane có tên gọi" }, detail: { en: "In Istio the control plane is called Istiod: it configures all common features and pushes that config down to the Envoy proxies. Knowing the name Istiod vs Envoy (data plane) helps on exam wording.", vi: "Trong Istio control plane gọi là Istiod: nó cấu hình mọi tính năng chung và đẩy cấu hình xuống các Envoy proxy. Nhớ tên Istiod (control) vs Envoy (data plane) giúp với cách hỏi trong đề." } },
    { topic: { en: "The end result: consistency + developer focus", vi: "Kết quả cuối: nhất quán + dev tập trung" }, detail: { en: "The slide stresses the outcome of the sidecar model: consistent security and observability across ALL services, letting developers focus on business logic instead of infrastructure plumbing.", vi: "Slide nhấn mạnh kết quả của mô hình sidecar: bảo mật và observability nhất quán trên MỌI service, cho phép dev tập trung vào nghiệp vụ thay vì hạ tầng." } },
    { topic: { en: "Cloud Service Mesh offers unified APIs based on Istio", vi: "Cloud Service Mesh cung cấp API thống nhất dựa trên Istio" }, detail: { en: "Cloud Service Mesh exposes unified APIs across Google Cloud (GKE, GCE) and off-cloud environments using the Istio APIs, so the same configuration model spans managed and self-hosted meshes.", vi: "Cloud Service Mesh cung cấp API thống nhất trên Google Cloud (GKE, GCE) và môi trường ngoài cloud dùng Istio API, nên cùng một mô hình cấu hình trải khắp mesh có quản lý và tự host." } },
    { topic: { en: "Recommended managed option exists per platform", vi: "Có lựa chọn managed khuyến nghị cho từng nền tảng" }, detail: { en: "The deployment-options slide shows Managed Cloud Service Mesh is the recommended choice not only for GKE but also for GCE (VMs) and Cloud Run; only off-Google-Cloud Kubernetes uses an in-cluster control plane with Istio APIs.", vi: "Slide lựa chọn triển khai cho thấy Managed Cloud Service Mesh là lựa chọn khuyến nghị không chỉ cho GKE mà cả GCE (VM) và Cloud Run; chỉ Kubernetes ngoài Google Cloud mới dùng in-cluster control plane với Istio API." } },
    { topic: { en: "Telemetry feeds bottleneck identification and debugging", vi: "Telemetry phục vụ tìm nút thắt và gỡ lỗi" }, detail: { en: "A use case: because the mesh automatically collects telemetry (metrics, logs, traces) between every service pair, it can pinpoint bottlenecks and debug problems without per-service instrumentation.", vi: "Một use case: vì mesh tự thu telemetry (metrics, logs, traces) giữa mọi cặp service, nó định vị được nút thắt và gỡ lỗi mà không cần trang bị từng service." } },
    { topic: { en: "Where the mesh fits in the bigger picture", vi: "Mesh nằm ở đâu trong bức tranh lớn" }, detail: { en: "The review slide stacks the layers: Docker builds images, Kubernetes orchestrates containers, GKE is managed Kubernetes on Google Cloud, and Cloud Service Mesh sits on top handling cross-cutting concerns and testing patterns (canary, shadow, A/B).", vi: "Slide ôn tập xếp các lớp: Docker tạo image, Kubernetes điều phối container, GKE là Kubernetes có quản lý trên Google Cloud, và Cloud Service Mesh nằm trên cùng xử lý mối quan tâm chung và các mẫu kiểm thử (canary, shadow, A/B)." } },
  ],
  scenarios: [
    { situation: { en: "Every microservice team implements authentication differently.", vi: "Mỗi đội microservice triển khai xác thực theo một kiểu khác nhau." }, answer: { en: "Cloud Service Mesh to centralize auth/security policies", vi: "Cloud Service Mesh để tập trung policy xác thực/bảo mật" }, why: { en: "The mesh moves security to a dedicated layer so authentication and policies are applied consistently across all services, ending per-team duplication.", vi: "Mesh chuyển bảo mật sang một lớp riêng để xác thực và policy được áp nhất quán trên mọi service, chấm dứt việc mỗi đội tự làm trùng lặp." } },
    { situation: { en: "Microservice developers should focus only on business logic, not infrastructure plumbing.", vi: "Lập trình viên microservice chỉ nên tập trung vào nghiệp vụ, không phải hạ tầng." }, answer: { en: "Cloud Service Mesh handles cross-cutting concerns", vi: "Cloud Service Mesh xử lý các mối quan tâm chung" }, why: { en: "The mesh offloads observability, load balancing, security and reliability to the sidecar layer, so app code stays focused on business logic.", vi: "Mesh chuyển observability, cân bằng tải, bảo mật và độ tin cậy xuống lớp sidecar, để code ứng dụng tập trung vào nghiệp vụ." } },
    { situation: { en: "Traffic between services must be encrypted automatically with mutual authentication.", vi: "Traffic giữa các service phải được mã hoá tự động kèm xác thực hai chiều." }, answer: { en: "Enable mTLS", vi: "Bật mTLS" }, why: { en: "mTLS makes the mesh's Envoy proxies mutually authenticate services and transparently encrypt all traffic — no application code changes needed.", vi: "mTLS khiến các Envoy proxy của mesh xác thực hai chiều giữa service và mã hoá trong suốt mọi traffic — không cần đổi code ứng dụng." } },
    { situation: { en: "You need to control how traffic is distributed between two service versions.", vi: "Bạn cần điều khiển cách phân phối traffic giữa hai phiên bản service." }, answer: { en: "Configure routing rules (canary / A-B)", vi: "Cấu hình routing rule (canary / A-B)" }, why: { en: "Routing rules let you split traffic by percentage between versions, enabling canary releases, A/B testing and traffic shadowing.", vi: "Routing rule cho phép chia traffic theo phần trăm giữa các phiên bản, hỗ trợ canary, A/B testing và traffic shadowing." } },
    { situation: { en: "You need visibility into service-to-service communication without manual setup.", vi: "Bạn cần khả năng quan sát giao tiếp giữa các service mà không phải thiết lập thủ công." }, answer: { en: "Cloud Service Mesh preconfigured dashboards", vi: "Dashboard dựng sẵn của Cloud Service Mesh" }, why: { en: "The mesh automatically collects telemetry between every service pair and ships preconfigured dashboards, giving visibility with no per-service instrumentation.", vi: "Mesh tự thu telemetry giữa mọi cặp service và cung cấp dashboard dựng sẵn, cho khả năng quan sát mà không cần trang bị từng service." } },
    { situation: { en: "You want to monitor request rates, error rates and latencies for your services.", vi: "Bạn muốn theo dõi tỷ lệ request, tỷ lệ lỗi và độ trễ của các service." }, answer: { en: "Cloud Service Mesh auto telemetry → Cloud Observability", vi: "Telemetry tự động của Cloud Service Mesh → Cloud Observability" }, why: { en: "The mesh automatically collects telemetry and feeds it into Cloud Observability with no extra config, surfacing the golden signals per service.", vi: "Mesh tự thu telemetry và đưa vào Cloud Observability mà không cần cấu hình thêm, hiển thị các golden signal cho từng service." } },
  ],
  slideLink: SLIDE,
  title: {
    en: "Getting Started with Cloud Service Mesh",
    vi: "Bắt đầu với Cloud Service Mesh",
  },
  summary: {
    en: "Microservices share common needs (cross-cutting concerns): security (authn/authz/encryption), observability (logs/metrics/traces), reliability (rate limiting, circuit breakers, retries) and release management. Implementing these in every microservice causes duplication and complexity. A SERVICE MESH offloads these to a dedicated layer so app code can focus on business logic. It has two parts: the CONTROL PLANE (you configure the common features) and the DATA PLANE (a set of sidecar/proxy containers deployed beside each microservice that intercept all in/out traffic and apply the features). Istio is the most popular open-source service mesh; it integrates seamlessly with Kubernetes and uses Envoy proxies as sidecars. It enables mutual TLS (mTLS = mutual authentication + transparent encryption), observability, reliability, and advanced release management (canary, A/B testing, traffic shadowing). Cloud Service Mesh is Google's fully managed service mesh, supported on GKE, Compute Engine, Cloud Run and off-cloud/on-prem. For GKE the recommended option is Managed Cloud Service Mesh (managed control + data plane); in-cluster control plane with Istio APIs is recommended only for clusters OFF Google Cloud. Use cases: monitor SLOs + alerting, fault injection, debugging/bottlenecks, A/B testing, and mTLS security.",
    vi: "Microservices có những nhu cầu chung (cross-cutting concerns): bảo mật (xác thực/phân quyền/mã hoá), observability (logs/metrics/traces), độ tin cậy (rate limiting, circuit breaker, retry) và quản lý phát hành. Cài các tính năng này trong từng microservice gây trùng lặp và phức tạp. SERVICE MESH chuyển các việc đó sang một lớp riêng để code ứng dụng tập trung vào nghiệp vụ. Nó gồm hai phần: CONTROL PLANE (nơi bạn cấu hình các tính năng chung) và DATA PLANE (tập các container sidecar/proxy đặt cạnh mỗi microservice, chặn mọi traffic vào/ra và áp dụng tính năng). Istio là service mesh mã nguồn mở phổ biến nhất; tích hợp liền mạch với Kubernetes và dùng Envoy proxy làm sidecar. Nó hỗ trợ mutual TLS (mTLS = xác thực hai chiều + mã hoá trong suốt), observability, độ tin cậy, và quản lý phát hành nâng cao (canary, A/B testing, traffic shadowing). Cloud Service Mesh là service mesh có quản lý hoàn toàn của Google, hỗ trợ trên GKE, Compute Engine, Cloud Run và môi trường ngoài cloud/on-prem. Với GKE, lựa chọn khuyến nghị là Managed Cloud Service Mesh (managed control + data plane); in-cluster control plane với Istio API chỉ được khuyến nghị cho cluster NGOÀI Google Cloud. Use case: theo dõi SLO + alert, fault injection, gỡ lỗi/tìm nút thắt, A/B testing, và bảo mật mTLS.",
  },
  simpleExplain: {
    en: `Imagine a big company with many small offices (microservices). Every office needs the same boring stuff: a security guard, a logbook of visitors, a phone system. If each office hires and builds these on its own, you get a mess - everyone does it differently and wastes time.

A service mesh is like hiring one company-wide team to handle all that boring stuff. Now each office worker can just do their actual job (the business logic) and stop worrying about guards and phones.

How does it work? Next to each office you place a helper (a sidecar proxy called Envoy) that handles every call going in and out. A central boss (the control plane) tells all the helpers the rules. Turn on mTLS and every conversation between offices is automatically locked and verified - like sealed envelopes only the right person can open.

Cloud Service Mesh is Google's ready-made version of this team, so you don't build it yourself.`,
    vi: `Hãy tưởng tượng một công ty lớn có nhiều văn phòng nhỏ (microservices). Văn phòng nào cũng cần những thứ nhàm chán giống nhau: bảo vệ, sổ ghi khách ra vào, hệ thống điện thoại. Nếu mỗi văn phòng tự thuê và tự dựng những thứ này, sẽ rất lộn xộn - ai cũng làm một kiểu và tốn thời gian.

Service mesh giống như thuê một đội chung cho cả công ty lo hết mấy thứ nhàm chán đó. Giờ mỗi nhân viên chỉ cần làm đúng việc của mình (nghiệp vụ) và khỏi lo về bảo vệ hay điện thoại.

Nó hoạt động ra sao? Cạnh mỗi văn phòng bạn đặt một trợ lý (sidecar proxy tên Envoy) lo mọi cuộc gọi ra vào. Một ông sếp trung tâm (control plane) ra luật cho tất cả các trợ lý. Bật mTLS lên thì mọi cuộc trao đổi giữa các văn phòng tự động được khoá và xác minh - như những phong bì dán kín chỉ đúng người mới mở được.

Cloud Service Mesh là bản dựng sẵn của đội này do Google làm, nên bạn không phải tự xây.`,
  },
  deepDive: {
    what: {
      en: "A service mesh is a dedicated infrastructure layer that automatically handles cross-cutting concerns (security, observability, reliability, release management) for microservices. It has a CONTROL PLANE where you configure features and a DATA PLANE of sidecar proxies beside each service that intercept all traffic. Istio is the most popular open-source mesh and uses Envoy as its sidecar; Cloud Service Mesh is Google's fully managed version.",
      vi: "Service mesh là một lớp hạ tầng riêng tự động xử lý các mối quan tâm chung (bảo mật, observability, độ tin cậy, quản lý phát hành) cho microservices. Nó gồm CONTROL PLANE nơi bạn cấu hình tính năng và DATA PLANE gồm các proxy sidecar đặt cạnh mỗi service, chặn mọi traffic. Istio là mesh mã nguồn mở phổ biến nhất và dùng Envoy làm sidecar; Cloud Service Mesh là bản có quản lý hoàn toàn của Google.",
    },
    why: {
      en: "Every microservice needs the same plumbing: authentication, encryption, logging, retries, traffic routing. Implementing this in each service causes duplication, inconsistency and complexity. A mesh moves it to the sidecar layer so app code focuses purely on business logic, and security/observability stay consistent across ALL services with no per-team reinvention.",
      vi: "Mỗi microservice đều cần cùng phần hạ tầng: xác thực, mã hoá, ghi log, retry, định tuyến traffic. Cài trong từng service gây trùng lặp, thiếu nhất quán và phức tạp. Mesh chuyển nó xuống lớp sidecar để code ứng dụng chỉ lo nghiệp vụ, còn bảo mật/observability nhất quán trên MỌI service mà không đội nào phải làm lại.",
    },
    when: {
      en: "Use a service mesh when you have many microservices needing consistent mTLS, telemetry, traffic splitting (canary, A/B), or fault injection without changing app code. On GKE the RECOMMENDED option is Managed Cloud Service Mesh; an in-cluster control plane with Istio APIs is recommended only for clusters OFF Google Cloud. A mesh is overkill for a single monolith or just a couple of services.",
      vi: "Dùng service mesh khi bạn có nhiều microservice cần mTLS nhất quán, telemetry, chia traffic (canary, A/B), hoặc fault injection mà không đổi code. Trên GKE lựa chọn KHUYẾN NGHỊ là Managed Cloud Service Mesh; in-cluster control plane với Istio API chỉ khuyến nghị cho cluster NGOÀI Google Cloud. Mesh là thừa thãi cho một monolith đơn lẻ hay chỉ vài service.",
    },
    how: {
      en: "On GKE you enable the managed mesh with gcloud container fleet mesh enable and set --management=automatic so control + data plane are managed. Enabling injects an Envoy sidecar beside each pod. Turn on mTLS with a PeerAuthentication resource (mode STRICT) for transparent mutual auth + encryption. Split traffic between versions with a VirtualService routing rule (e.g. 90% v1, 10% v2 for canary). The mesh auto-collects telemetry into Cloud Observability.",
      vi: "Trên GKE bạn bật managed mesh bằng gcloud container fleet mesh enable và đặt --management=automatic để control + data plane được quản lý. Việc bật sẽ tiêm một Envoy sidecar cạnh mỗi pod. Bật mTLS bằng resource PeerAuthentication (mode STRICT) để xác thực hai chiều + mã hoá trong suốt. Chia traffic giữa các phiên bản bằng routing rule VirtualService (vd 90% v1, 10% v2 cho canary). Mesh tự thu telemetry vào Cloud Observability.",
    },
    examples: [
      { en: "You set PeerAuthentication to STRICT and every pod-to-pod call is mutually authenticated and encrypted with zero code changes (mTLS).", vi: "Bạn đặt PeerAuthentication thành STRICT và mọi cuộc gọi pod-tới-pod được xác thực hai chiều và mã hoá mà không đổi dòng code nào (mTLS)." },
      { en: "A VirtualService routes 10% of traffic to v2 of a service for a canary release, then ramps up if metrics look healthy.", vi: "Một VirtualService định tuyến 10% traffic sang v2 của service cho bản canary, rồi tăng dần nếu metric ổn." },
      { en: "Fault injection adds a 5-second delay to the cart service to test how the checkout flow handles slowness.", vi: "Fault injection thêm độ trễ 5 giây vào service giỏ hàng để kiểm tra luồng thanh toán xử lý chậm thế nào." },
      { en: "The mesh's auto-collected telemetry surfaces request rate, error rate and latency per service with no instrumentation code.", vi: "Telemetry tự thu của mesh hiển thị tỷ lệ request, tỷ lệ lỗi và độ trễ cho từng service mà không cần code trang bị." },
      { en: "A team off Google Cloud (on AWS) runs an in-cluster Istio control plane using the Istio APIs to get the same mesh model.", vi: "Một đội ngoài Google Cloud (trên AWS) chạy in-cluster Istio control plane dùng Istio API để có cùng mô hình mesh." },
    ],
  },
  objectives: [
    { en: "Explain the cross-cutting concerns microservices share (security, observability, reliability, release mgmt).", vi: "Giải thích các mối quan tâm chung của microservices (bảo mật, observability, độ tin cậy, quản lý phát hành)." },
    { en: "Define a service mesh and its goal of offloading cross-cutting concerns.", vi: "Định nghĩa service mesh và mục tiêu chuyển các mối quan tâm chung ra một lớp riêng." },
    { en: "Describe the architecture: control plane (config) vs data plane (sidecar/proxy containers).", vi: "Mô tả kiến trúc: control plane (cấu hình) vs data plane (container sidecar/proxy)." },
    { en: "Explain what Istio is and that it uses Envoy proxies as sidecars; know mTLS.", vi: "Giải thích Istio là gì và dùng Envoy proxy làm sidecar; hiểu mTLS." },
    { en: "Identify Cloud Service Mesh as Google's managed mesh and its deployment options/recommendations.", vi: "Nhận diện Cloud Service Mesh là mesh có quản lý của Google và các lựa chọn triển khai/khuyến nghị." },
    { en: "Match service mesh use cases: SLOs, fault injection, A/B testing, routing rules, security.", vi: "Khớp các use case service mesh: SLO, fault injection, A/B testing, routing rule, bảo mật." },
  ],
  keyConcepts: [
    { term: "Cross-cutting concerns", en: "Common features needed by every microservice: security, observability, reliability, release management. Implementing them per-service causes duplication.", vi: "Tính năng chung mọi microservice cần: bảo mật, observability, độ tin cậy, quản lý phát hành. Cài trong từng service gây trùng lặp." },
    { term: "Service mesh", en: "A dedicated layer that automatically handles cross-cutting concerns so app code focuses on business logic.", vi: "Một lớp riêng tự động xử lý các mối quan tâm chung để code ứng dụng tập trung vào nghiệp vụ." },
    { term: "Control plane", en: "Where you CONFIGURE the common features (authn/authz, mTLS, observability, routing). It pushes config to the sidecars.", vi: "Nơi bạn CẤU HÌNH các tính năng chung (xác thực/phân quyền, mTLS, observability, routing). Nó đẩy cấu hình xuống sidecar." },
    { term: "Data plane (sidecar/proxy)", en: "The set of sidecar proxy containers deployed beside each microservice. They intercept all in/out traffic and apply the features.", vi: "Tập container proxy sidecar đặt cạnh mỗi microservice. Chúng chặn mọi traffic vào/ra và áp dụng tính năng." },
    { term: "Istio", en: "Most popular open-source service mesh; integrates seamlessly with Kubernetes. Provides security, observability, reliability and release management.", vi: "Service mesh mã nguồn mở phổ biến nhất; tích hợp liền mạch với Kubernetes. Cung cấp bảo mật, observability, độ tin cậy và quản lý phát hành." },
    { term: "Envoy proxy", en: "The sidecar proxy Istio deploys beside each service to provide observability, security, traffic routing and load balancing.", vi: "Proxy sidecar Istio triển khai cạnh mỗi service để cung cấp observability, bảo mật, định tuyến traffic và cân bằng tải." },
    { term: "Mutual TLS (mTLS)", en: "Both services authenticate each other AND all traffic between them is encrypted. Transparent — no app code changes needed.", vi: "Cả hai service xác thực lẫn nhau VÀ mọi traffic giữa chúng được mã hoá. Trong suốt — không cần đổi code ứng dụng." },
    { term: "Release management (traffic)", en: "Canary release (test a new version on a subset of instances), A/B testing (compare implementations), traffic shadowing (mirror traffic to another version). Done via routing rules.", vi: "Quản lý phát hành: canary (thử bản mới trên một phần instance), A/B testing (so sánh các cách triển khai), traffic shadowing (nhân bản traffic sang bản khác). Làm qua routing rule." },
    { term: "Cloud Service Mesh", en: "Google's fully managed service mesh. Supported on GKE, Compute Engine, Cloud Run and off-cloud/on-prem. For GKE the recommended option is the managed control + data plane.", vi: "Service mesh có quản lý hoàn toàn của Google. Hỗ trợ trên GKE, Compute Engine, Cloud Run và ngoài cloud/on-prem. Với GKE, lựa chọn khuyến nghị là managed control + data plane." },
    { term: "Fault injection", en: "Simulate failures (crashes, delays) in specific microservices to test how the system behaves under failure conditions.", vi: "Mô phỏng lỗi (crash, độ trễ) ở microservice cụ thể để kiểm tra hệ thống hành xử thế nào khi gặp sự cố." },
  ],
  handsOn: [
    { en: "Conceptual: draw the mesh architecture — microservice + Envoy sidecar (data plane), all configured from the control plane.", vi: "Khái niệm: vẽ kiến trúc mesh — microservice + Envoy sidecar (data plane), tất cả cấu hình từ control plane.", cmd: "# microservice container | <-- envoy sidecar (proxy) --> | configured by control plane" },
    { en: "On GKE, enable the recommended Managed Cloud Service Mesh (managed control + data plane).", vi: "Trên GKE, bật Managed Cloud Service Mesh khuyến nghị (managed control + data plane).", cmd: "gcloud container fleet mesh enable --project=MY_PROJECT\ngcloud container fleet mesh update --management=automatic \\\n  --memberships=demo-cluster --project=MY_PROJECT" },
    { en: "Enable mTLS so all pod-to-pod traffic is mutually authenticated and encrypted (no app changes).", vi: "Bật mTLS để mọi traffic pod-tới-pod được xác thực hai chiều và mã hoá (không đổi code).", cmd: "# PeerAuthentication: spec.mtls.mode: STRICT (cap namespace hoac mesh)\nkubectl apply -f peer-authentication-strict.yaml" },
    { en: "Configure routing rules to split traffic between two service versions (e.g. canary/A-B).", vi: "Cấu hình routing rule để chia traffic giữa hai phiên bản service (vd canary/A-B).", cmd: "# VirtualService: route 90% -> v1, 10% -> v2 (canary)\nkubectl apply -f virtualservice-canary.yaml" },
  ],
  examTips: [
    { en: "Control plane = WHERE you configure features; data plane = the SIDECAR/Envoy proxies that enforce them. Istio uses Envoy sidecars and integrates with Kubernetes.", vi: "Control plane = NƠI cấu hình tính năng; data plane = các proxy SIDECAR/Envoy thực thi. Istio dùng Envoy sidecar và tích hợp với Kubernetes." },
    { en: "'Encrypt + mutually authenticate service-to-service traffic without changing app code' = mTLS on the service mesh.", vi: "'Mã hoá + xác thực hai chiều traffic service-tới-service mà không đổi code' = mTLS trên service mesh." },
    { en: "'Centralize security/observability/reliability so devs focus on business logic' = Cloud Service Mesh. 'Control traffic % between versions' = routing rules (canary/A-B).", vi: "'Tập trung bảo mật/observability/độ tin cậy để dev tập trung nghiệp vụ' = Cloud Service Mesh. 'Điều khiển % traffic giữa các phiên bản' = routing rule (canary/A-B)." },
    { en: "On GKE the RECOMMENDED option is Managed Cloud Service Mesh (managed control + data plane). In-cluster control plane with Istio APIs is recommended only OFF Google Cloud (other clouds/on-prem). Use fault injection to test resilience.", vi: "Trên GKE lựa chọn KHUYẾN NGHỊ là Managed Cloud Service Mesh (managed control + data plane). In-cluster control plane với Istio API chỉ khuyến nghị khi NGOÀI Google Cloud (cloud khác/on-prem). Dùng fault injection để kiểm tra độ bền." },
  ],
  mindmap: {
    en: `# Cloud Service Mesh
## Problem
- Microservices share cross-cutting concerns
  - Security (authn/authz/encryption)
  - Observability (logs/metrics/traces)
  - Reliability (rate limit, circuit breaker, retry)
  - Release management
- Implementing per-service = duplication + complexity
## Service Mesh
- Offload concerns to a dedicated layer
- Control plane: configure features
- Data plane: sidecar/proxy containers
  - Intercept all in/out traffic
## Istio
- Most popular open-source mesh
- Integrates with Kubernetes
- Envoy proxies as sidecars
- mTLS: mutual auth + encryption
- Release: canary, A/B testing, traffic shadowing
## Cloud Service Mesh
- Google fully managed mesh
- GKE, Compute Engine, Cloud Run, off-cloud/on-prem
- GKE recommended: Managed (control + data plane)
- Istio APIs in-cluster: recommended OFF Google Cloud
## Use cases
- Monitor SLOs + alerting
- Fault injection (simulate crashes/delays)
- Debug bottlenecks via telemetry
- A/B testing / routing rules
- mTLS security`,
    vi: `# Cloud Service Mesh
## Vấn đề
- Microservices có chung các cross-cutting concern
  - Bảo mật (authn/authz/mã hoá)
  - Observability (logs/metrics/traces)
  - Độ tin cậy (rate limit, circuit breaker, retry)
  - Quản lý phát hành
- Cài trong từng service = trùng lặp + phức tạp
## Service Mesh
- Chuyển các concern sang một lớp riêng
- Control plane: cấu hình tính năng
- Data plane: container sidecar/proxy
  - Chặn mọi traffic vào/ra
## Istio
- Mesh mã nguồn mở phổ biến nhất
- Tích hợp với Kubernetes
- Envoy proxy làm sidecar
- mTLS: xác thực hai chiều + mã hoá
- Phát hành: canary, A/B testing, traffic shadowing
## Cloud Service Mesh
- Mesh có quản lý hoàn toàn của Google
- GKE, Compute Engine, Cloud Run, ngoài cloud/on-prem
- GKE khuyến nghị: Managed (control + data plane)
- Istio API in-cluster: khuyến nghị khi NGOÀI Google Cloud
## Tình huống
- Theo dõi SLO + alerting
- Fault injection (mô phỏng crash/độ trễ)
- Gỡ lỗi nút thắt qua telemetry
- A/B testing / routing rule
- Bảo mật mTLS`,
  },
  quiz: [
    {
      q: { en: "In a service mesh, what are the sidecar/proxy containers deployed beside each microservice called collectively?", vi: "Trong service mesh, tập các container sidecar/proxy đặt cạnh mỗi microservice gọi chung là gì?" },
      options: [
        { en: "The control plane", vi: "Control plane" },
        { en: "The data plane", vi: "Data plane" },
        { en: "The ingress", vi: "Ingress" },
        { en: "The fleet", vi: "Fleet" },
      ],
      answer: 1,
      explain: { en: "The sidecar proxies form the data plane; you configure them from the control plane.", vi: "Các proxy sidecar tạo thành data plane; bạn cấu hình chúng từ control plane." },
    },
    {
      q: { en: "Which proxy does Istio deploy as a sidecar beside each service?", vi: "Istio triển khai proxy nào làm sidecar cạnh mỗi service?" },
      options: [
        { en: "Nginx", vi: "Nginx" },
        { en: "Envoy", vi: "Envoy" },
        { en: "HAProxy", vi: "HAProxy" },
        { en: "Apache", vi: "Apache" },
      ],
      answer: 1,
      explain: { en: "Istio uses Envoy proxies as sidecars to provide observability, security, routing and load balancing.", vi: "Istio dùng Envoy proxy làm sidecar để cung cấp observability, bảo mật, routing và cân bằng tải." },
    },
    {
      q: { en: "You must mutually authenticate services and encrypt all pod-to-pod traffic WITHOUT changing application code. What do you enable?", vi: "Bạn phải xác thực hai chiều giữa các service và mã hoá mọi traffic pod-tới-pod MÀ KHÔNG đổi code ứng dụng. Bật gì?" },
      options: [
        { en: "A ConfigMap", vi: "Một ConfigMap" },
        { en: "Mutual TLS (mTLS) on the service mesh", vi: "Mutual TLS (mTLS) trên service mesh" },
        { en: "A hostPath volume", vi: "Một volume hostPath" },
        { en: "Binary Authorization", vi: "Binary Authorization" },
      ],
      answer: 1,
      explain: { en: "mTLS provides mutual authentication and transparent encryption of all traffic — no app code changes.", vi: "mTLS cung cấp xác thực hai chiều và mã hoá trong suốt mọi traffic — không đổi code." },
    },
    {
      q: { en: "On GKE, which Cloud Service Mesh option is RECOMMENDED?", vi: "Trên GKE, lựa chọn Cloud Service Mesh nào được KHUYẾN NGHỊ?" },
      options: [
        { en: "In-cluster control plane with Istio APIs", vi: "In-cluster control plane với Istio API" },
        { en: "Managed Cloud Service Mesh (managed control + data plane)", vi: "Managed Cloud Service Mesh (managed control + data plane)" },
        { en: "Install Istio manually on each node", vi: "Cài Istio thủ công trên từng node" },
        { en: "Cloud Run only", vi: "Chỉ Cloud Run" },
      ],
      answer: 1,
      explain: { en: "For GKE the recommended option is the fully managed control + data plane; in-cluster Istio APIs is recommended only off Google Cloud.", vi: "Với GKE khuyến nghị dùng managed control + data plane; in-cluster Istio API chỉ khuyến nghị khi ngoài Google Cloud." },
    },
    {
      q: { en: "You want to simulate crashes and delays in specific microservices to test resilience. Which service mesh feature?", vi: "Bạn muốn mô phỏng crash và độ trễ ở microservice cụ thể để kiểm tra độ bền. Tính năng nào của service mesh?" },
      options: [
        { en: "Fault injection", vi: "Fault injection" },
        { en: "mTLS", vi: "mTLS" },
        { en: "Config Sync", vi: "Config Sync" },
        { en: "Binary Authorization", vi: "Binary Authorization" },
      ],
      answer: 0,
      explain: { en: "Fault injection simulates failures (crashes/delays) to test behavior under failure conditions.", vi: "Fault injection mô phỏng lỗi (crash/độ trễ) để kiểm tra hành vi khi gặp sự cố." },
    },
  ],
  flashcards: [
    { front: { en: "What does a service mesh do?", vi: "Service mesh làm gì?" }, back: { en: "Offloads cross-cutting concerns (security, observability, reliability, release mgmt) to a dedicated layer.", vi: "Chuyển các mối quan tâm chung (bảo mật, observability, độ tin cậy, quản lý phát hành) ra một lớp riêng." } },
    { front: { en: "Control plane vs data plane", vi: "Control plane vs data plane" }, back: { en: "Control plane = configure features; data plane = sidecar/proxy containers that enforce them.", vi: "Control plane = cấu hình tính năng; data plane = container sidecar/proxy thực thi." } },
    { front: { en: "Istio's sidecar proxy", vi: "Proxy sidecar của Istio" }, back: { en: "Envoy proxy (deployed beside each service).", vi: "Envoy proxy (đặt cạnh mỗi service)." } },
    { front: { en: "What is mTLS?", vi: "mTLS là gì?" }, back: { en: "Mutual authentication + transparent encryption of all service-to-service traffic.", vi: "Xác thực hai chiều + mã hoá trong suốt mọi traffic service-tới-service." } },
    { front: { en: "Cloud Service Mesh", vi: "Cloud Service Mesh" }, back: { en: "Google's fully managed mesh on GKE/GCE/Cloud Run/off-cloud. GKE recommended = managed control+data plane.", vi: "Mesh có quản lý của Google trên GKE/GCE/Cloud Run/ngoài cloud. GKE khuyến nghị = managed control+data plane." } },
    { front: { en: "Control traffic % between versions", vi: "Điều khiển % traffic giữa các phiên bản" }, back: { en: "Routing rules → canary release, A/B testing, traffic shadowing.", vi: "Routing rule → canary, A/B testing, traffic shadowing." } },
    { front: { en: "Test resilience by simulating failures", vi: "Kiểm tra độ bền bằng mô phỏng lỗi" }, back: { en: "Fault injection (crashes/delays).", vi: "Fault injection (crash/độ trễ)." } },
  ],
};
