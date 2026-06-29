import type { Section } from "../../types";

const SLIDE =
  "https://github.com/in28minutes/course-material/raw/main/14-google-certified-professional-cloud-developer/Course-Presentation-GoogleCloudProfessionalCloudDeveloper-v2.pdf";

export const s22: Section = {
  id: "22-getting-started-with-kubernetes-networking",
  number: "22",
  group: "kubernetes",
  videoCount: 10,
  estMinutes: 70,
  slideNotes: [
    { topic: { en: "kubectl expose creates a Service", vi: "kubectl expose tạo một Service" }, detail: { en: "The slide shows you create a Service imperatively with `kubectl expose deployment <name> --type=TYPE`. The --type flag picks ClusterIP, NodePort, or LoadBalancer; omitting it defaults to ClusterIP.", vi: "Slide cho thấy bạn tạo Service kiểu mệnh lệnh bằng `kubectl expose deployment <name> --type=TYPE`. Cờ --type chọn ClusterIP, NodePort hay LoadBalancer; bỏ trống thì mặc định là ClusterIP." } },
    { topic: { en: "NodePort port range 30000-32767", vi: "Dải cổng NodePort 30000-32767" }, detail: { en: "NodePort exposes the service on a STATIC port chosen from the 30000-32767 range on every node. This fixed range is worth memorizing for the exam.", vi: "NodePort mở service trên một cổng TĨNH lấy từ dải 30000-32767 trên mọi node. Dải cố định này đáng nhớ để thi." } },
    { topic: { en: "DNS hierarchy: TLD / SLD / subdomain", vi: "Phân cấp DNS: TLD / SLD / subdomain" }, detail: { en: "A domain like www.in28minutes.com is a hierarchy: com = Top Level Domain (TLD), in28minutes = Second Level Domain (SLD), www = subdomain. Understanding this explains the structure of the Kubernetes FQDN.", vi: "Một tên miền như www.in28minutes.com là một phân cấp: com = Top Level Domain (TLD), in28minutes = Second Level Domain (SLD), www = subdomain. Hiểu điều này giải thích cấu trúc của FQDN trong Kubernetes." } },
    { topic: { en: "FQDN ends with a trailing dot", vi: "FQDN kết thúc bằng dấu chấm" }, detail: { en: "A true FQDN like service.namespace.svc.cluster.local. ends with a dot denoting the root of the DNS tree. The trailing dot is usually omitted in day-to-day usage but is technically part of the fully qualified name.", vi: "Một FQDN thực sự như service.namespace.svc.cluster.local. kết thúc bằng dấu chấm biểu thị gốc của cây DNS. Dấu chấm cuối thường được bỏ trong dùng hằng ngày nhưng về kỹ thuật là một phần của tên đầy đủ." } },
    { topic: { en: "Concrete service discovery example", vi: "Ví dụ service discovery cụ thể" }, detail: { en: "The slide walks through currency-conversion calling currency-exchange: the pod issues a DNS lookup for currency-exchange.default.svc.cluster.local, which the cluster resolves to the service's ClusterIP, then load-balances to a healthy pod.", vi: "Slide minh hoạ currency-conversion gọi currency-exchange: pod phát một DNS lookup cho currency-exchange.default.svc.cluster.local, cluster phân giải nó thành ClusterIP của service, rồi cân bằng tải tới một pod khoẻ mạnh." } },
    { topic: { en: "Ingress needs ClusterIP/NodePort services behind it", vi: "Ingress cần service ClusterIP/NodePort phía sau" }, detail: { en: "The Ingress example requires the backend services (currency-exchange, currency-conversion) to be type ClusterIP or NodePort — NOT LoadBalancer. The Ingress itself is the single external entry point.", vi: "Ví dụ Ingress yêu cầu các service backend (currency-exchange, currency-conversion) phải là loại ClusterIP hoặc NodePort — KHÔNG phải LoadBalancer. Bản thân Ingress là điểm vào ngoài duy nhất." } },
    { topic: { en: "Ingress is stored in etcd but has no effect alone", vi: "Ingress lưu trong etcd nhưng tự nó vô tác dụng" }, detail: { en: "An Ingress object is purely declarative — it has no execution logic. It is stored in etcd, but until an Ingress Controller reads it and translates the rules into actual load-balancer config, nothing routes.", vi: "Đối tượng Ingress hoàn toàn khai báo — không có logic thực thi. Nó được lưu trong etcd, nhưng cho tới khi một Ingress Controller đọc và dịch luật thành cấu hình load balancer thực tế, sẽ không có định tuyến nào." } },
    { topic: { en: "Gateway API multi-tenant routing flow", vi: "Luồng định tuyến đa tenant của Gateway API" }, detail: { en: "The slide's example shows one shared Gateway in an 'infra' namespace (port 80, allowedRoutes from All namespaces) that HTTPRoutes in separate team namespaces (team-a routes /currency-exchange, team-b routes /metrics) attach to via parentRefs. This demonstrates many teams sharing one entry point.", vi: "Ví dụ trong slide cho thấy một Gateway dùng chung ở namespace 'infra' (cổng 80, allowedRoutes từ tất cả namespace) mà các HTTPRoute ở các namespace đội riêng (team-a định tuyến /currency-exchange, team-b định tuyến /metrics) gắn vào qua parentRefs. Điều này minh hoạ nhiều đội dùng chung một điểm vào." } },
    { topic: { en: "GatewayClass binds to a controller", vi: "GatewayClass gắn với một controller" }, detail: { en: "A GatewayClass (e.g. controllerName nginx.org/gateway-controller) defines a reusable gateway configuration. The matching controller takes ownership of any Gateway that references it — but no infrastructure is provisioned until a Gateway object actually exists.", vi: "Một GatewayClass (vd controllerName nginx.org/gateway-controller) định nghĩa một cấu hình gateway tái sử dụng. Controller tương ứng nhận quyền sở hữu mọi Gateway tham chiếu tới nó — nhưng không hạ tầng nào được cấp cho tới khi một đối tượng Gateway thực sự tồn tại." } },
    { topic: { en: "Routing API versions to avoid breaking consumers", vi: "Định tuyến phiên bản API để không phá vỡ consumer" }, detail: { en: "A scenario in the slide: to prevent API consumers being impacted by changes, use Ingress or Gateway API path/host routing so /v1 and /v2 go to different services — versions coexist without breaking clients.", vi: "Một tình huống trong slide: để consumer không bị ảnh hưởng bởi thay đổi API, dùng định tuyến path/host của Ingress hoặc Gateway API để /v1 và /v2 tới các service khác nhau — các phiên bản tồn tại song song mà không phá vỡ client." } },
  ],
  scenarios: [
    { situation: { en: "Test a new microservice in a dev environment with quick external access using a node's IP and port.", vi: "Test một microservice mới trong môi trường dev với truy cập ngoài nhanh qua IP và port của node." }, answer: { en: "NodePort", vi: "NodePort" }, why: { en: "NodePort exposes the service on a static port on every node, reachable at nodeIP:nodePort — ideal for quick dev/test.", vi: "NodePort mở service trên cổng tĩnh ở mọi node, truy cập qua nodeIP:nodePort — lý tưởng cho dev/test nhanh." } },
    { situation: { en: "Deploy a production web app that must be publicly accessible with high availability and load balancing.", vi: "Triển khai web app production phải truy cập công khai, sẵn sàng cao và cân bằng tải." }, answer: { en: "LoadBalancer", vi: "LoadBalancer" }, why: { en: "A LoadBalancer service provisions a cloud load balancer with a public IP for highly available public access.", vi: "Service LoadBalancer cấp cloud load balancer kèm IP public cho truy cập công khai sẵn sàng cao." } },
    { situation: { en: "Frontend must be publicly accessible from the internet while backend services stay internal.", vi: "Frontend phải truy cập công khai từ internet còn các service backend giữ nội bộ." }, answer: { en: "Expose frontend via LoadBalancer/Ingress; backends use ClusterIP", vi: "Phơi frontend qua LoadBalancer/Ingress; backend dùng ClusterIP" }, why: { en: "Public entry (LoadBalancer or Ingress) faces the internet while ClusterIP keeps backends reachable only inside the cluster.", vi: "Điểm vào public (LoadBalancer hoặc Ingress) hướng ra internet còn ClusterIP giữ backend chỉ truy cập trong cluster." } },
    { situation: { en: "Prevent API consumers from being impacted by API changes in a microservices app.", vi: "Ngăn consumer API bị ảnh hưởng bởi thay đổi API trong app microservices." }, answer: { en: "Ingress/Gateway API path- or host-based routing (/v1, /v2)", vi: "Định tuyến theo path/host của Ingress/Gateway API (/v1, /v2)" }, why: { en: "Routing different versions to different services lets /v1 and /v2 coexist, so changes never break existing clients.", vi: "Định tuyến các phiên bản tới service khác nhau cho /v1 và /v2 cùng tồn tại, nên thay đổi không phá vỡ client cũ." } },
    { situation: { en: "Different teams deploy services in separate namespaces but all must share a single entry point.", vi: "Các đội triển khai service ở các namespace riêng nhưng đều phải dùng chung một điểm vào." }, answer: { en: "Gateway API: HTTPRoutes per namespace attached to one Gateway", vi: "Gateway API: HTTPRoute mỗi namespace gắn vào một Gateway" }, why: { en: "Gateway API supports multi-namespace routes, so per-namespace HTTPRoutes can attach to the same shared Gateway.", vi: "Gateway API hỗ trợ route đa namespace, nên HTTPRoute theo từng namespace gắn vào cùng một Gateway dùng chung." } },
    { situation: { en: "A platform team wants to control infrastructure while app teams only define routing rules.", vi: "Đội platform muốn kiểm soát hạ tầng còn đội ứng dụng chỉ định nghĩa luật định tuyến." }, answer: { en: "Gateway API role separation (GatewayClass/Gateway vs HTTPRoute)", vi: "Tách vai trò Gateway API (GatewayClass/Gateway vs HTTPRoute)" }, why: { en: "The platform team owns GatewayClass and Gateway; app teams only create HTTPRoutes — a clean separation of concerns.", vi: "Đội platform sở hữu GatewayClass và Gateway; đội ứng dụng chỉ tạo HTTPRoute — tách biệt mối quan tâm rõ ràng." } },
  ],
  slideLink: SLIDE,
  title: {
    en: "Getting Started with Kubernetes Networking",
    vi: "Bắt đầu với mạng trong Kubernetes",
  },
  summary: {
    en: "Pods are ephemeral — their IPs keep changing — so a Kubernetes Service provides a stable IP + DNS name for a set of pods, plus load balancing across them. Three Service types: ClusterIP (internal only, the default), NodePort (exposes a static port on every node, good for dev/test) and LoadBalancer (provisions a cloud load balancer with a public IP). Every Service (even NodePort/LoadBalancer) gets a ClusterIP and a DNS name of the form service.namespace.svc.cluster.local — this is service discovery, so microservices talk by name, not hardcoded IPs. Exposing one LoadBalancer per microservice is wasteful (one cloud LB each); an Ingress lets ONE load balancer route to many services via path-based or host-based routing. An Ingress is just configuration — an Ingress Controller (NGINX, GKE built-in) applies the rules. The newer Gateway API is more powerful: it supports HTTP/HTTPS/TCP/UDP/gRPC/TLS, gives better status/debugging, multi-namespace routing, and role separation (platform team owns the GatewayClass/Gateway, app teams own the HTTPRoutes).",
    vi: "Pod là phù du — IP của chúng liên tục thay đổi — nên Kubernetes Service cung cấp IP + tên DNS ổn định cho một tập pod, kèm cân bằng tải giữa chúng. Có ba loại Service: ClusterIP (chỉ nội bộ, là mặc định), NodePort (mở một cổng tĩnh trên mọi node, hợp dev/test) và LoadBalancer (cấp một cloud load balancer kèm IP public). Mọi Service (kể cả NodePort/LoadBalancer) đều được gán một ClusterIP và một tên DNS dạng service.namespace.svc.cluster.local — đây là service discovery, để các microservice gọi nhau bằng tên thay vì hardcode IP. Tạo mỗi microservice một LoadBalancer thì lãng phí (mỗi cái một cloud LB); một Ingress cho phép MỘT load balancer định tuyến tới nhiều service qua định tuyến theo path hoặc theo host. Ingress chỉ là cấu hình — Ingress Controller (NGINX, controller có sẵn của GKE) mới áp dụng luật. Gateway API mới hơn thì mạnh hơn: hỗ trợ HTTP/HTTPS/TCP/UDP/gRPC/TLS, cho trạng thái/gỡ lỗi tốt hơn, định tuyến đa namespace, và tách vai trò (đội platform quản GatewayClass/Gateway, đội ứng dụng quản HTTPRoute).",
  },
  simpleExplain: {
    en: `Your app's little workers (pods) are like food stalls that keep moving around the market, so their address keeps changing. A Service is like a fixed signboard with one name and one address that always points customers to whichever stalls are open right now, and shares people out evenly so no stall is overwhelmed.

There are three kinds of signboard: one only visible inside the market (ClusterIP), one that pokes a small door to the street for quick testing (NodePort), and one that hires a real doorman out front for the public (LoadBalancer).

Hiring a separate doorman for every stall is expensive. An Ingress is one smart front desk that reads "you want the pizza stall? go left; the drinks stall? go right." Gateway API is a newer, fancier version of that front desk that handles more situations and lets the building managers and the stall owners each manage their own part.`,
    vi: `Mấy bạn nhân viên nhỏ của app (pod) giống các quầy đồ ăn cứ di chuyển quanh chợ, nên địa chỉ của chúng đổi liên tục. Service giống một tấm biển cố định, có một cái tên và một địa chỉ, luôn chỉ khách tới những quầy đang mở, và chia khách đều ra để không quầy nào quá tải.

Có ba loại biển: loại chỉ thấy bên trong chợ (ClusterIP), loại mở một cửa nhỏ ra đường để test nhanh (NodePort), và loại thuê hẳn một bác bảo vệ đứng trước cho công chúng (LoadBalancer).

Thuê mỗi quầy một bác bảo vệ thì tốn kém. Ingress giống một quầy lễ tân thông minh, đọc yêu cầu: "muốn quầy pizza? rẽ trái; quầy nước? rẽ phải." Gateway API là phiên bản lễ tân mới và xịn hơn, xử lý nhiều tình huống hơn và cho ban quản lý toà nhà với chủ quầy mỗi bên tự lo phần của mình.`,
  },
  deepDive: {
    what: {
      en: "Kubernetes networking is how pods are reached and how they reach each other. Because pods are ephemeral and their IPs change, a Service gives a stable IP plus a DNS name and load balances across the matching pods. There are three Service types — ClusterIP (internal only, the default), NodePort (a static port on every node) and LoadBalancer (a cloud load balancer with a public IP). For routing many services behind one entry point you use an Ingress, or the newer Gateway API.",
      vi: "Mạng Kubernetes là cách pod được truy cập và cách chúng gọi nhau. Vì pod phù du và IP đổi liên tục, một Service cho IP ổn định cùng tên DNS và cân bằng tải qua các pod khớp. Có ba loại Service — ClusterIP (chỉ nội bộ, mặc định), NodePort (cổng tĩnh trên mọi node) và LoadBalancer (cloud load balancer kèm IP public). Để định tuyến nhiều service sau một điểm vào, bạn dùng Ingress, hoặc Gateway API mới hơn.",
    },
    why: {
      en: "Without a Service, clients would have to track pod IPs that constantly change, which is impossible at scale. A Service decouples callers from pods and spreads load automatically. DNS service discovery lets microservices call each other by name instead of hardcoded IPs. An Ingress avoids the waste of one cloud load balancer (and one external IP) per microservice by letting a single load balancer route to many services.",
      vi: "Không có Service, client phải theo dõi IP pod liên tục đổi, điều bất khả ở quy mô lớn. Service tách caller khỏi pod và phân tải tự động. Service discovery qua DNS cho microservice gọi nhau bằng tên thay vì hardcode IP. Một Ingress tránh lãng phí kiểu mỗi microservice một cloud load balancer (và một IP ngoài) bằng cách cho một load balancer định tuyến tới nhiều service.",
    },
    when: {
      en: "Use ClusterIP for backend/database services no external user should reach; NodePort for quick external dev/test access via nodeIP:nodePort; LoadBalancer for a public, highly available standalone app. Use an Ingress when many web apps share one entry point (HTTP/HTTPS only). Choose the Gateway API when you need TCP/UDP/gRPC/TLS, multi-namespace routing, better status, or platform/app team role separation. Do not give each microservice its own LoadBalancer.",
      vi: "Dùng ClusterIP cho service backend/database không cho người ngoài truy cập; NodePort để truy cập ngoài nhanh trong dev/test qua nodeIP:nodePort; LoadBalancer cho một app đơn lẻ public, sẵn sàng cao. Dùng Ingress khi nhiều web app dùng chung một điểm vào (chỉ HTTP/HTTPS). Chọn Gateway API khi cần TCP/UDP/gRPC/TLS, định tuyến đa namespace, trạng thái tốt hơn, hay tách vai trò đội platform/ứng dụng. Đừng cấp cho mỗi microservice một LoadBalancer riêng.",
    },
    how: {
      en: "Create a Service imperatively with kubectl expose deployment <name> --type=TYPE, or declaratively via a Service manifest with a selector and ports (port = front-end, targetPort = container). Call another service by its DNS name service.namespace.svc.cluster.local (same namespace can use just the short name). For an Ingress, apply an Ingress manifest with path/host rules pointing to ClusterIP backends — but it only routes once an Ingress Controller (NGINX, GKE built-in) is installed. Gateway API uses GatewayClass + Gateway + HTTPRoute objects.",
      vi: "Tạo Service kiểu mệnh lệnh bằng kubectl expose deployment <name> --type=TYPE, hoặc khai báo qua manifest Service với selector và ports (port = front-end, targetPort = container). Gọi service khác bằng tên DNS service.namespace.svc.cluster.local (cùng namespace chỉ cần tên ngắn). Với Ingress, apply manifest Ingress có luật path/host trỏ tới backend ClusterIP — nhưng nó chỉ định tuyến khi đã cài Ingress Controller (NGINX, của GKE). Gateway API dùng các đối tượng GatewayClass + Gateway + HTTPRoute.",
    },
    examples: [
      { en: "A payments backend uses ClusterIP so only other in-cluster services can reach it, never the public internet.", vi: "Backend thanh toán dùng ClusterIP để chỉ service trong cluster gọi được, không ra internet công khai." },
      { en: "Currency-conversion calls currency-exchange by DNS name currency-exchange.default.svc.cluster.local, no hardcoded IP.", vi: "Currency-conversion gọi currency-exchange bằng tên DNS currency-exchange.default.svc.cluster.local, không hardcode IP." },
      { en: "Five microservices share one Ingress that path-routes /orders, /users, /payments instead of five separate cloud LBs.", vi: "Năm microservice dùng chung một Ingress định tuyến theo path /orders, /users, /payments thay vì năm cloud LB riêng." },
      { en: "An applied Ingress YAML does nothing until an NGINX Ingress Controller is installed to apply its rules.", vi: "Một YAML Ingress đã apply không làm gì cho tới khi cài NGINX Ingress Controller để áp luật của nó." },
      { en: "Team-a and team-b in separate namespaces attach their HTTPRoutes to one shared Gateway via the Gateway API.", vi: "Team-a và team-b ở các namespace riêng gắn HTTPRoute của họ vào một Gateway dùng chung qua Gateway API." },
    ],
  },
  objectives: [
    { en: "Explain why pods need a Service (ephemeral pods, changing IPs) and what a Service provides (stable IP + DNS + load balancing).", vi: "Giải thích vì sao pod cần Service (pod phù du, IP đổi liên tục) và Service cung cấp gì (IP + DNS ổn định + cân bằng tải)." },
    { en: "Distinguish the three Service types: ClusterIP vs NodePort vs LoadBalancer and pick the right one per scenario.", vi: "Phân biệt ba loại Service: ClusterIP vs NodePort vs LoadBalancer và chọn đúng cho từng tình huống." },
    { en: "Use Kubernetes DNS service discovery (service.namespace.svc.cluster.local) and its short forms.", vi: "Dùng service discovery qua DNS của Kubernetes (service.namespace.svc.cluster.local) và các dạng rút gọn." },
    { en: "Explain why an Ingress beats one LoadBalancer-per-service, and that an Ingress needs an Ingress Controller to work.", vi: "Giải thích vì sao Ingress tốt hơn mỗi service một LoadBalancer, và Ingress cần Ingress Controller mới hoạt động." },
    { en: "Compare Ingress vs Gateway API (protocols, role separation, namespaces, status reporting).", vi: "So sánh Ingress vs Gateway API (giao thức, tách vai trò, namespace, báo cáo trạng thái)." },
  ],
  keyConcepts: [
    { term: "Kubernetes Service", en: "Stable IP + DNS name for a set of pods, plus even load balancing across them. Solves the problem that pods are ephemeral and get new IPs.", vi: "IP + tên DNS ổn định cho một tập pod, kèm cân bằng tải đều giữa chúng. Giải quyết việc pod phù du và nhận IP mới." },
    { term: "ClusterIP", en: "Internal-only access within the cluster. The DEFAULT type if none specified. Use for backend/database services that no external user should reach.", vi: "Chỉ truy cập nội bộ trong cluster. Là loại MẶC ĐỊNH nếu không khai báo. Dùng cho service backend/database không cho người ngoài truy cập." },
    { term: "NodePort", en: "Exposes the service on a static port on EVERY node. Access via nodeIP:nodePort. Good for quick dev/test access from outside.", vi: "Mở service trên một cổng tĩnh ở MỌI node. Truy cập qua nodeIP:nodePort. Hợp để truy cập nhanh từ ngoài trong dev/test." },
    { term: "LoadBalancer", en: "Provisions a cloud load balancer with a PUBLIC IP. Public, highly available access. Each LoadBalancer service = a separate cloud LB and a separate external IP.", vi: "Cấp một cloud load balancer kèm IP PUBLIC. Truy cập công khai, sẵn sàng cao. Mỗi service LoadBalancer = một cloud LB riêng và một IP ngoài riêng." },
    { term: "ClusterIP (virtual IP)", en: "Every service gets a virtual IP that does NOT change; requests to it are auto load balanced to healthy pods. Even NodePort/LoadBalancer have a ClusterIP underneath.", vi: "Mọi service được gán một IP ảo KHÔNG đổi; request tới nó được tự cân bằng tải tới các pod khoẻ mạnh. Cả NodePort/LoadBalancer bên dưới đều có ClusterIP." },
    { term: "FQDN / DNS service discovery", en: "Each service gets a DNS name service.namespace.svc.cluster.local. Microservices resolve each other by name (no hardcoded IP). Short forms: same namespace → just 'service'; cross-namespace → 'service.namespace'.", vi: "Mỗi service có tên DNS service.namespace.svc.cluster.local. Microservice phân giải lẫn nhau bằng tên (không hardcode IP). Dạng rút gọn: cùng namespace → chỉ 'service'; khác namespace → 'service.namespace'." },
    { term: "Ingress", en: "ONE entry point routing HTTP/HTTPS to many backend services via path-based or host-based routing. Shares ONE external IP. Behind it use ClusterIP services (not LoadBalancer).", vi: "MỘT điểm vào định tuyến HTTP/HTTPS tới nhiều service backend qua định tuyến theo path hoặc theo host. Dùng chung MỘT IP ngoài. Phía sau dùng service ClusterIP (không phải LoadBalancer)." },
    { term: "Ingress Controller", en: "The component that actually applies Ingress rules. Ingress alone is just config (stored in etcd, no effect). Examples: NGINX, GKE built-in, AWS.", vi: "Thành phần thực sự áp dụng luật Ingress. Ingress đơn thuần chỉ là cấu hình (lưu trong etcd, chưa có tác dụng). Ví dụ: NGINX, controller có sẵn của GKE, AWS." },
    { term: "Gateway API", en: "Newer, more powerful traffic API. Supports HTTP/HTTPS/TCP/UDP/gRPC/TLS, better status/debugging, multi-namespace routes, and role separation (GatewayClass + Gateway by platform team, HTTPRoute by app teams).", vi: "API lưu lượng mới hơn, mạnh hơn. Hỗ trợ HTTP/HTTPS/TCP/UDP/gRPC/TLS, trạng thái/gỡ lỗi tốt hơn, route đa namespace, và tách vai trò (GatewayClass + Gateway do đội platform, HTTPRoute do đội ứng dụng)." },
  ],
  handsOn: [
    { en: "Expose a deployment as a ClusterIP service (default, internal only).", vi: "Mở một deployment thành service ClusterIP (mặc định, chỉ nội bộ).", cmd: "kubectl expose deployment hello --port=80 --target-port=8080 --type=ClusterIP" },
    { en: "Expose for quick external dev/test access with NodePort, then with a public LoadBalancer.", vi: "Mở để truy cập ngoài nhanh trong dev/test bằng NodePort, rồi bằng LoadBalancer public.", cmd: "kubectl expose deployment hello --type=NodePort --port=80\nkubectl expose deployment hello --type=LoadBalancer --port=80" },
    { en: "Test in-cluster DNS service discovery from another pod using the FQDN.", vi: "Kiểm tra service discovery qua DNS trong cluster từ một pod khác bằng FQDN.", cmd: "kubectl run tmp --rm -it --image=busybox -- \\\n  wget -qO- http://currency-exchange.default.svc.cluster.local" },
    { en: "Create an Ingress that path-routes /currency-exchange and /currency-conversion to two ClusterIP services.", vi: "Tạo một Ingress định tuyến theo path /currency-exchange và /currency-conversion tới hai service ClusterIP.", cmd: "kubectl apply -f - <<'EOF'\napiVersion: networking.k8s.io/v1\nkind: Ingress\nmetadata: { name: api-ingress }\nspec:\n  rules:\n  - http:\n      paths:\n      - path: /currency-exchange\n        pathType: Prefix\n        backend: { service: { name: currency-exchange, port: { number: 80 } } }\nEOF" },
  ],
  examTips: [
    { en: "Keyword → type: 'internal only / backend / database not reachable externally' = ClusterIP; 'quick dev/test external via node IP:port' = NodePort; 'public, HA web app' = LoadBalancer.", vi: "Từ khoá → loại: 'chỉ nội bộ / backend / database không ra ngoài' = ClusterIP; 'dev/test truy cập ngoài nhanh qua node IP:port' = NodePort; 'web app public, HA' = LoadBalancer." },
    { en: "Trap: one LoadBalancer per microservice = many cloud LBs + many external IPs (wasteful). Many services behind one entry point → Ingress (or Gateway API), with ClusterIP services behind it.", vi: "Bẫy: mỗi microservice một LoadBalancer = nhiều cloud LB + nhiều IP ngoài (lãng phí). Nhiều service sau một điểm vào → Ingress (hoặc Gateway API), phía sau là service ClusterIP." },
    { en: "Ingress is just config — without an Ingress Controller (NGINX/GKE) nothing routes. Ingress = HTTP/HTTPS only; need TCP/UDP/gRPC, role separation, multi-namespace, better status → Gateway API.", vi: "Ingress chỉ là cấu hình — không có Ingress Controller (NGINX/GKE) thì không định tuyến gì. Ingress = chỉ HTTP/HTTPS; cần TCP/UDP/gRPC, tách vai trò, đa namespace, trạng thái tốt hơn → Gateway API." },
    { en: "DNS: same namespace → 'service'; different namespace → 'service.namespace'; full FQDN → service.namespace.svc.cluster.local. Use names, never hardcode pod IPs.", vi: "DNS: cùng namespace → 'service'; khác namespace → 'service.namespace'; FQDN đầy đủ → service.namespace.svc.cluster.local. Dùng tên, đừng hardcode IP pod." },
  ],
  mindmap: {
    en: `# Kubernetes Networking
## Why Service
- Pods ephemeral → IPs change
- Stable IP + DNS name
- Load balancing across pods
## Service Types
- ClusterIP (default)
  - Internal only
  - Backend / database
- NodePort
  - Static port on every node
  - nodeIP:nodePort, dev/test
- LoadBalancer
  - Cloud LB + public IP
  - Public HA app, 1 LB per service
## Service Discovery
- Every service → virtual ClusterIP (stable)
- DNS: service.namespace.svc.cluster.local
- Same ns → service
- Other ns → service.namespace
## Ingress
- 1 LB → many services
- Path-based / host-based routing
- Backed by ClusterIP services
- Ingress = config only
- Ingress Controller applies rules (NGINX/GKE)
## Gateway API
- HTTP/HTTPS/TCP/UDP/gRPC/TLS
- Better status / debugging
- Multi-namespace routes
- Role separation: platform vs app teams`,
    vi: `# Mạng Kubernetes
## Vì sao cần Service
- Pod phù du → IP thay đổi
- IP + tên DNS ổn định
- Cân bằng tải giữa các pod
## Loại Service
- ClusterIP (mặc định)
  - Chỉ nội bộ
  - Backend / database
- NodePort
  - Cổng tĩnh trên mọi node
  - nodeIP:nodePort, dev/test
- LoadBalancer
  - Cloud LB + IP public
  - App public HA, 1 LB mỗi service
## Service Discovery
- Mọi service → ClusterIP ảo (ổn định)
- DNS: service.namespace.svc.cluster.local
- Cùng ns → service
- Khác ns → service.namespace
## Ingress
- 1 LB → nhiều service
- Định tuyến theo path / host
- Phía sau là service ClusterIP
- Ingress = chỉ là cấu hình
- Ingress Controller áp dụng luật (NGINX/GKE)
## Gateway API
- HTTP/HTTPS/TCP/UDP/gRPC/TLS
- Trạng thái / gỡ lỗi tốt hơn
- Route đa namespace
- Tách vai trò: đội platform vs ứng dụng`,
  },
  comparison: {
    title: { en: "Ingress vs Gateway API vs LoadBalancer Service", vi: "Ingress vs Gateway API vs Service LoadBalancer" },
    columns: [
      { en: "Aspect", vi: "Khía cạnh" },
      { en: "LoadBalancer Service", vi: "Service LoadBalancer" },
      { en: "Ingress", vi: "Ingress" },
      { en: "Gateway API", vi: "Gateway API" },
    ],
    rows: [
      { cells: [{ en: "Scope", vi: "Phạm vi" }, { en: "Exposes ONE service externally", vi: "Mở MỘT service ra ngoài" }, { en: "Router for MANY services", vi: "Router cho NHIỀU service" }, { en: "Router for MANY services", vi: "Router cho NHIỀU service" }] },
      { cells: [{ en: "External IP", vi: "IP ngoài" }, { en: "Separate IP per service", vi: "Mỗi service một IP riêng" }, { en: "One IP shared by all routes", vi: "Một IP dùng chung cho mọi route" }, { en: "One IP shared by all routes", vi: "Một IP dùng chung cho mọi route" }] },
      { cells: [{ en: "Protocols", vi: "Giao thức" }, { en: "TCP/UDP (per cloud LB)", vi: "TCP/UDP (theo cloud LB)" }, { en: "HTTP/HTTPS only", vi: "Chỉ HTTP/HTTPS" }, { en: "HTTP/HTTPS/TCP/UDP/gRPC/TLS", vi: "HTTP/HTTPS/TCP/UDP/gRPC/TLS" }] },
      { cells: [{ en: "Role separation", vi: "Tách vai trò" }, { en: "—", vi: "—" }, { en: "None", vi: "Không" }, { en: "Yes: platform (GatewayClass/Gateway) vs app (HTTPRoute)", vi: "Có: platform (GatewayClass/Gateway) vs app (HTTPRoute)" }] },
      { cells: [{ en: "Multi-namespace", vi: "Đa namespace" }, { en: "—", vi: "—" }, { en: "Limited", vi: "Hạn chế" }, { en: "Yes, routes across namespaces", vi: "Có, route qua nhiều namespace" }] },
      { cells: [{ en: "Status / debugging", vi: "Trạng thái / gỡ lỗi" }, { en: "—", vi: "—" }, { en: "Minimal, can silently fail", vi: "Tối thiểu, có thể lỗi âm thầm" }, { en: "Detailed status, easy troubleshooting", vi: "Trạng thái chi tiết, dễ xử lý sự cố" }] },
      { cells: [{ en: "Best for", vi: "Hợp nhất" }, { en: "A single standalone app/API/DB", vi: "Một app/API/DB đơn lẻ" }, { en: "Many web apps behind shared entry point", vi: "Nhiều web app sau một điểm vào chung" }, { en: "Same, plus advanced protocols + team roles", vi: "Như Ingress, thêm giao thức nâng cao + vai trò đội" }] },
    ],
  },
  quiz: [
    {
      q: { en: "A backend API must be reachable only by other services inside the cluster, never externally. Which Service type?", vi: "Một API backend chỉ được các service khác trong cluster gọi, không ra ngoài. Dùng loại Service nào?" },
      options: [
        { en: "LoadBalancer", vi: "LoadBalancer" },
        { en: "NodePort", vi: "NodePort" },
        { en: "ClusterIP", vi: "ClusterIP" },
        { en: "Ingress", vi: "Ingress" },
      ],
      answer: 2,
      explain: { en: "Internal-only access = ClusterIP (also the default type).", vi: "Chỉ truy cập nội bộ = ClusterIP (cũng là loại mặc định)." },
    },
    {
      q: { en: "You have 5 microservices and don't want 5 separate cloud load balancers and 5 external IPs. Best approach?", vi: "Bạn có 5 microservice và không muốn 5 cloud load balancer riêng cùng 5 IP ngoài. Cách tốt nhất?" },
      options: [
        { en: "Five LoadBalancer services", vi: "Năm service LoadBalancer" },
        { en: "One Ingress routing by path/host to ClusterIP services", vi: "Một Ingress định tuyến theo path/host tới các service ClusterIP" },
        { en: "Five NodePort services", vi: "Năm service NodePort" },
        { en: "One ClusterIP service for all", vi: "Một service ClusterIP cho tất cả" },
      ],
      answer: 1,
      explain: { en: "An Ingress lets one load balancer (one external IP) route to many services via path/host-based routing, backed by ClusterIP services.", vi: "Ingress cho một load balancer (một IP ngoài) định tuyến tới nhiều service qua path/host, phía sau là service ClusterIP." },
    },
    {
      q: { en: "How does the Currency Conversion service talk to Currency Exchange in the SAME namespace (default)?", vi: "Service Currency Conversion gọi Currency Exchange trong CÙNG namespace (default) thế nào?" },
      options: [
        { en: "Hardcode the pod IP", vi: "Hardcode IP của pod" },
        { en: "currency-exchange (short name) or the full FQDN currency-exchange.default.svc.cluster.local", vi: "currency-exchange (tên ngắn) hoặc FQDN đầy đủ currency-exchange.default.svc.cluster.local" },
        { en: "The node's external IP", vi: "IP ngoài của node" },
        { en: "It cannot, without an Ingress", vi: "Không thể, nếu không có Ingress" },
      ],
      answer: 1,
      explain: { en: "DNS service discovery: same namespace can use just the service name; the request is auto load balanced to healthy pods. No hardcoded IPs.", vi: "Service discovery qua DNS: cùng namespace chỉ cần tên service; request tự cân bằng tải tới pod khoẻ mạnh. Không hardcode IP." },
    },
    {
      q: { en: "Your team applied an Ingress YAML but no routing happens. Most likely cause?", vi: "Đội bạn đã apply YAML Ingress nhưng không có định tuyến nào xảy ra. Nguyên nhân khả dĩ nhất?" },
      options: [
        { en: "Ingress requires a LoadBalancer service behind it", vi: "Ingress cần một service LoadBalancer phía sau" },
        { en: "No Ingress Controller is installed — Ingress alone is just config", vi: "Chưa cài Ingress Controller — Ingress đơn thuần chỉ là cấu hình" },
        { en: "Ingress only works with NodePort", vi: "Ingress chỉ chạy với NodePort" },
        { en: "Ingress does not support path-based routing", vi: "Ingress không hỗ trợ định tuyến theo path" },
      ],
      answer: 1,
      explain: { en: "An Ingress is just rules stored in etcd; an Ingress Controller (NGINX/GKE built-in) is what actually applies them.", vi: "Ingress chỉ là luật lưu trong etcd; Ingress Controller (NGINX/của GKE) mới thực sự áp dụng chúng." },
    },
    {
      q: { en: "You need TCP and gRPC routing, multi-namespace routes, and a platform-team/app-team role split. Which?", vi: "Bạn cần định tuyến TCP và gRPC, route đa namespace, và tách vai trò đội platform/đội ứng dụng. Chọn gì?" },
      options: [
        { en: "Ingress", vi: "Ingress" },
        { en: "Gateway API", vi: "Gateway API" },
        { en: "NodePort", vi: "NodePort" },
        { en: "ClusterIP", vi: "ClusterIP" },
      ],
      answer: 1,
      explain: { en: "Gateway API supports HTTP/HTTPS/TCP/UDP/gRPC/TLS, multi-namespace routes and role separation; Ingress is HTTP/HTTPS only with no role split.", vi: "Gateway API hỗ trợ HTTP/HTTPS/TCP/UDP/gRPC/TLS, route đa namespace và tách vai trò; Ingress chỉ HTTP/HTTPS, không tách vai trò." },
    },
  ],
  flashcards: [
    { front: { en: "Why a Service?", vi: "Vì sao cần Service?" }, back: { en: "Pods are ephemeral with changing IPs; a Service gives a stable IP + DNS name + load balancing across pods.", vi: "Pod phù du, IP đổi liên tục; Service cho IP + tên DNS ổn định + cân bằng tải giữa các pod." } },
    { front: { en: "Default Service type", vi: "Loại Service mặc định" }, back: { en: "ClusterIP — internal access only.", vi: "ClusterIP — chỉ truy cập nội bộ." } },
    { front: { en: "NodePort vs LoadBalancer", vi: "NodePort vs LoadBalancer" }, back: { en: "NodePort = static port on every node (dev/test). LoadBalancer = cloud LB + public IP (production public).", vi: "NodePort = cổng tĩnh trên mọi node (dev/test). LoadBalancer = cloud LB + IP public (production public)." } },
    { front: { en: "Service DNS name format", vi: "Định dạng tên DNS của Service" }, back: { en: "service.namespace.svc.cluster.local (same ns → just service; other ns → service.namespace).", vi: "service.namespace.svc.cluster.local (cùng ns → chỉ service; khác ns → service.namespace)." } },
    { front: { en: "Ingress vs LoadBalancer service", vi: "Ingress vs service LoadBalancer" }, back: { en: "Ingress = one LB/IP routing to MANY services by path/host. LoadBalancer = one service, separate LB+IP each.", vi: "Ingress = một LB/IP định tuyến tới NHIỀU service theo path/host. LoadBalancer = một service, mỗi cái một LB+IP riêng." } },
    { front: { en: "Ingress vs Ingress Controller", vi: "Ingress vs Ingress Controller" }, back: { en: "Ingress = config (rules in etcd). Controller (NGINX/GKE) = applies the rules / does the routing.", vi: "Ingress = cấu hình (luật trong etcd). Controller (NGINX/GKE) = áp dụng luật / thực hiện định tuyến." } },
    { front: { en: "Gateway API advantages over Ingress", vi: "Ưu điểm Gateway API so với Ingress" }, back: { en: "More protocols (TCP/UDP/gRPC/TLS), better status, multi-namespace, role separation (platform vs app teams).", vi: "Nhiều giao thức hơn (TCP/UDP/gRPC/TLS), trạng thái tốt hơn, đa namespace, tách vai trò (đội platform vs ứng dụng)." } },
  ],
};
