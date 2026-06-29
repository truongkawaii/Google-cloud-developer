import type { Section } from "../../types";

const SLIDE =
  "https://github.com/in28minutes/course-material/raw/main/14-google-certified-professional-cloud-developer/Course-Presentation-GoogleCloudProfessionalCloudDeveloper-v2.pdf";

export const s23: Section = {
  id: "23-exploring-multi-cluster-ingress-vs-multi-cluster-gateway",
  number: "23",
  group: "kubernetes",
  videoCount: 2,
  estMinutes: 14,
  slideNotes: [
    { topic: { en: "A single-region workload can be killed by a regional outage", vi: "Workload một region có thể bị một sự cố region hạ gục" }, detail: { en: "The opening question on the slide: yes, a regional outage CAN take down your app if the workload is limited to a single region. The fix is to spread across two or more regions.", vi: "Câu hỏi mở đầu trong slide: đúng, một sự cố region CÓ THỂ hạ gục app nếu workload chỉ ở một region. Cách khắc phục là trải ra hai region trở lên." } },
    { topic: { en: "MCI deploys a shared global ALB (Application Load Balancer)", vi: "MCI triển khai một ALB toàn cầu dùng chung" }, detail: { en: "Multi-Cluster Ingress specifically deploys a single GLOBAL Application Load Balancer that routes to Service objects running across clusters in different regions — it is fully managed and integrates with Cloud Load Balancing.", vi: "Multi-Cluster Ingress cụ thể triển khai một Application Load Balancer TOÀN CẦU duy nhất định tuyến tới các Service chạy trên các cluster ở những region khác nhau — được quản lý hoàn toàn và tích hợp với Cloud Load Balancing." } },
    { topic: { en: "Proximity routing uses Anycast", vi: "Định tuyến theo khoảng cách dùng Anycast" }, detail: { en: "The slide notes that MCI achieves proximity-based routing via Anycast — the same single VIP is advertised from multiple locations, so clients are automatically served from the nearest healthy region, reducing latency.", vi: "Slide lưu ý MCI đạt được định tuyến theo khoảng cách qua Anycast — cùng một VIP duy nhất được quảng bá từ nhiều địa điểm, nên client tự động được phục vụ từ region khoẻ mạnh gần nhất, giảm độ trễ." } },
    { topic: { en: "MCG provides global L7 load balancing", vi: "MCG cung cấp cân bằng tải L7 toàn cầu" }, detail: { en: "Multi-Cluster Gateway gives a standardized, vendor-neutral, extensible API plus global Layer-7 load balancing that works with Google's global load balancer — designed for flexibility and future extensibility.", vi: "Multi-Cluster Gateway cho một API chuẩn hoá, trung lập nhà cung cấp, mở rộng được, cùng cân bằng tải Layer-7 toàn cầu hoạt động với global load balancer của Google — thiết kế cho sự linh hoạt và mở rộng tương lai." } },
    { topic: { en: "MCG config model is modular", vi: "Mô hình cấu hình MCG là module hoá" }, detail: { en: "Where MCI uses a simpler Ingress-only YAML, MCG's configuration is modular — split across GatewayClass, Gateway, and HTTPRoute objects. This modularity is what enables separation of concerns between platform and app teams.", vi: "Trong khi MCI dùng YAML chỉ-Ingress đơn giản hơn, cấu hình của MCG là module hoá — tách thành các đối tượng GatewayClass, Gateway và HTTPRoute. Sự module hoá này chính là cái cho phép tách biệt mối quan tâm giữa đội platform và đội ứng dụng." } },
  ],
  scenarios: [
    { situation: { en: "A critical app runs in a single GKE region — can a regional outage take it down, and how do you prevent that?", vi: "Một app quan trọng chạy ở một region GKE — một sự cố region có thể hạ gục nó không, và ngăn thế nào?" }, answer: { en: "Yes; run multiple regional GKE clusters", vi: "Có; chạy nhiều cluster GKE theo region" }, why: { en: "A workload limited to one region goes down with that region; spreading clusters across two or more regions survives a regional failure.", vi: "Workload chỉ ở một region sẽ ngừng khi region đó hỏng; trải cluster ra hai region trở lên giúp sống sót khi một region hỏng." } },
    { situation: { en: "Global users need low latency and you want one consistent entry point that routes each user to the nearest healthy cluster.", vi: "Người dùng toàn cầu cần độ trễ thấp và bạn muốn một điểm vào nhất quán định tuyến mỗi người tới cluster khoẻ gần nhất." }, answer: { en: "Multi-Cluster Ingress or Multi-Cluster Gateway (single global IP)", vi: "Multi-Cluster Ingress hoặc Multi-Cluster Gateway (một IP toàn cầu)" }, why: { en: "Both expose one global IP and use proximity-based routing (Anycast) plus health-check failover to serve from the nearest healthy region.", vi: "Cả hai phơi một IP toàn cầu và dùng định tuyến theo khoảng cách (Anycast) cùng failover qua health check để phục vụ từ region khoẻ gần nhất." } },
    { situation: { en: "A new multi-region GKE deployment needs a vendor-neutral, future-proof traffic API with platform/app team role separation.", vi: "Một triển khai GKE đa region mới cần API lưu lượng trung lập nhà cung cấp, hướng tương lai, tách vai trò đội platform/ứng dụng." }, answer: { en: "Multi-Cluster Gateway (Gateway API)", vi: "Multi-Cluster Gateway (Gateway API)" }, why: { en: "MCG is built on the modern Gateway API — the recommended next-gen standard whose modular GatewayClass/Gateway/HTTPRoute model enables role separation.", vi: "MCG dựa trên Gateway API hiện đại — chuẩn thế hệ mới được khuyến nghị, với mô hình module GatewayClass/Gateway/HTTPRoute cho phép tách vai trò." } },
  ],
  slideLink: SLIDE,
  title: {
    en: "Multi-Cluster Ingress vs Multi-Cluster Gateway",
    vi: "Multi-Cluster Ingress vs Multi-Cluster Gateway",
  },
  summary: {
    en: "A critical app in a SINGLE region goes down with a regional outage. For global reach and to survive a region failure, run multiple regional GKE clusters — separate clusters in two or more regions, so you can fail over and route users to the nearest healthy region for lower latency. To load balance ACROSS those clusters from one entry point, GKE offers two options: Multi-Cluster Ingress (MCI) and Multi-Cluster Gateway (MCG). Multi-Cluster Ingress extends Ingress to deploy a shared global Application Load Balancer with a single global IP, cross-region failover via health checks, and proximity-based routing; its config model is simple (Ingress-style YAML). Multi-Cluster Gateway is built on the modern Kubernetes Gateway API — vendor-neutral, flexible, with separation of concerns; its config is more complex (GatewayClass + Gateway + HTTPRoutes). Both give a single global IP and route to the nearest cluster. Gateway API is the next-generation standard and the recommended path going forward.",
    vi: "Một ứng dụng quan trọng đặt ở MỘT region sẽ ngừng hoạt động khi region đó gặp sự cố. Để phủ toàn cầu và sống sót khi một region hỏng, hãy chạy nhiều cluster GKE theo region — các cluster riêng ở hai region trở lên, để có thể failover và định tuyến người dùng tới region khoẻ mạnh gần nhất nhằm giảm độ trễ. Để cân bằng tải QUA các cluster đó từ một điểm vào duy nhất, GKE có hai lựa chọn: Multi-Cluster Ingress (MCI) và Multi-Cluster Gateway (MCG). Multi-Cluster Ingress mở rộng Ingress để triển khai một Application Load Balancer toàn cầu dùng chung với một IP toàn cầu, failover qua region nhờ health check, và định tuyến theo khoảng cách; mô hình cấu hình đơn giản (YAML kiểu Ingress). Multi-Cluster Gateway dựa trên Kubernetes Gateway API hiện đại — trung lập nhà cung cấp, linh hoạt, tách biệt mối quan tâm; cấu hình phức tạp hơn (GatewayClass + Gateway + HTTPRoute). Cả hai đều cho một IP toàn cầu và định tuyến tới cluster gần nhất. Gateway API là chuẩn thế hệ mới và là hướng được khuyến nghị.",
  },
  simpleExplain: {
    en: `Imagine your shop only has one building. If that building loses power, the whole shop is closed and every customer is stuck. So you open more branches in different cities. Now if one city has a blackout, the others keep serving, and each customer goes to the branch nearest them, which is faster.

But you don't want customers to memorize five different addresses. You want one phone number that automatically forwards each caller to the closest open branch. That single smart phone number across all your branches is what Multi-Cluster Ingress and Multi-Cluster Gateway give you.

They do almost the same job. Ingress is the older, simpler setup. Gateway is the newer, more flexible one that companies are now told to prefer, and it lets the building team and the app team manage their own pieces separately.`,
    vi: `Hãy tưởng tượng cửa hàng của bạn chỉ có một toà nhà. Nếu toà đó mất điện, cả cửa hàng đóng cửa và mọi khách đều kẹt. Thế nên bạn mở thêm chi nhánh ở các thành phố khác. Giờ nếu một thành phố cúp điện, các nơi khác vẫn phục vụ, và mỗi khách tới chi nhánh gần mình nhất, nhanh hơn.

Nhưng bạn không muốn khách phải nhớ năm địa chỉ khác nhau. Bạn muốn một số điện thoại duy nhất, tự động chuyển mỗi cuộc gọi tới chi nhánh đang mở gần nhất. Cái "số điện thoại thông minh dùng chung cho mọi chi nhánh" đó chính là thứ Multi-Cluster Ingress và Multi-Cluster Gateway cho bạn.

Hai cái làm gần như cùng một việc. Ingress là kiểu cũ, đơn giản hơn. Gateway là kiểu mới, linh hoạt hơn và giờ được khuyên dùng, lại cho đội toà nhà và đội ứng dụng tự quản phần riêng của mình.`,
  },
  deepDive: {
    what: {
      en: "Multi-Cluster Ingress (MCI) and Multi-Cluster Gateway (MCG) are two GKE ways to load balance ACROSS several regional GKE clusters from one entry point. Both expose a single global IP, route each user to the nearest healthy cluster (proximity-based routing), and fail over across regions via health checks. MCI extends the older Ingress API with simple config; MCG is built on the modern Gateway API (GatewayClass + Gateway + HTTPRoute) and is the recommended, vendor-neutral standard.",
      vi: "Multi-Cluster Ingress (MCI) và Multi-Cluster Gateway (MCG) là hai cách của GKE để cân bằng tải QUA nhiều cluster GKE theo region từ một điểm vào. Cả hai phơi một IP toàn cầu, định tuyến mỗi user tới cluster khoẻ gần nhất (theo khoảng cách), và failover qua region nhờ health check. MCI mở rộng Ingress API cũ với cấu hình đơn giản; MCG dựa trên Gateway API hiện đại (GatewayClass + Gateway + HTTPRoute) và là chuẩn được khuyến nghị, trung lập nhà cung cấp.",
    },
    why: {
      en: "A workload in a single region goes down entirely if that region has an outage. Running multiple regional clusters survives a regional failure, serves global users with lower latency, and supports data residency. But you do not want users to memorize a different address per region — MCI/MCG give one consistent global IP that automatically directs traffic to the closest healthy cluster and fails over when a region is unhealthy.",
      vi: "Workload ở một region sẽ ngừng hoàn toàn nếu region đó gặp sự cố. Chạy nhiều cluster theo region giúp sống sót khi một region hỏng, phục vụ user toàn cầu với độ trễ thấp hơn, và hỗ trợ lưu trú dữ liệu. Nhưng bạn không muốn user nhớ mỗi region một địa chỉ — MCI/MCG cho một IP toàn cầu nhất quán tự hướng traffic tới cluster khoẻ gần nhất và failover khi một region không khoẻ.",
    },
    when: {
      en: "Use multiple regional clusters whenever an outage of one region is unacceptable or users are spread worldwide. Pick MCI if you have a simple Ingress-style setup and want minimal config. Pick MCG for new deployments, when you need a vendor-neutral future-proof API, advanced protocols, or platform/app team role separation — Gateway API is the recommended path. Do not solve this with a separate per-region IP that clients must choose between.",
      vi: "Dùng nhiều cluster theo region khi sự cố một region là không chấp nhận được hoặc user trải toàn cầu. Chọn MCI nếu bạn có thiết lập kiểu Ingress đơn giản và muốn cấu hình tối thiểu. Chọn MCG cho triển khai mới, khi cần API trung lập hướng tương lai, giao thức nâng cao, hay tách vai trò đội platform/ứng dụng — Gateway API là hướng được khuyến nghị. Đừng giải quyết bằng IP riêng từng region buộc client phải tự chọn.",
    },
    how: {
      en: "Create regional GKE clusters in two or more regions (e.g. gcloud container clusters create-auto), register them to a fleet, then enable multi-cluster routing with gcloud container fleet ingress enable --config-membership=<cluster>. For MCI you apply a MultiClusterIngress + MultiClusterService; for MCG you apply GatewayClass + Gateway + HTTPRoute manifests. Verify with kubectl get multiclusteringress -A or kubectl get gateway -A and test by hitting the single global IP from different regions.",
      vi: "Tạo cluster GKE theo region ở hai region trở lên (vd gcloud container clusters create-auto), đăng ký vào một fleet, rồi bật định tuyến đa cluster bằng gcloud container fleet ingress enable --config-membership=<cluster>. Với MCI bạn apply MultiClusterIngress + MultiClusterService; với MCG bạn apply manifest GatewayClass + Gateway + HTTPRoute. Kiểm tra bằng kubectl get multiclusteringress -A hoặc kubectl get gateway -A và test bằng cách gọi IP toàn cầu duy nhất từ các region khác nhau.",
    },
    examples: [
      { en: "An app in us-central1 alone goes dark during a regional outage; adding a europe-west1 cluster keeps it serving.", vi: "Một app chỉ ở us-central1 tắt ngúm khi region hỏng; thêm cluster europe-west1 giúp nó tiếp tục phục vụ." },
      { en: "A user in Europe is automatically routed to the EU cluster while a US user hits the US cluster, via one global IP.", vi: "User ở châu Âu tự được định tuyến tới cluster EU còn user Mỹ tới cluster US, qua một IP toàn cầu." },
      { en: "When health checks mark the US region unhealthy, MCI/MCG fail traffic over to the EU cluster automatically.", vi: "Khi health check đánh region US không khoẻ, MCI/MCG tự failover traffic sang cluster EU." },
      { en: "A simple legacy setup uses Multi-Cluster Ingress with Ingress-style YAML and no role separation.", vi: "Một thiết lập cũ đơn giản dùng Multi-Cluster Ingress với YAML kiểu Ingress và không tách vai trò." },
      { en: "A new platform chooses Multi-Cluster Gateway so admins own the Gateway and developers own the HTTPRoutes.", vi: "Một nền tảng mới chọn Multi-Cluster Gateway để admin sở hữu Gateway còn developer sở hữu HTTPRoute." },
    ],
  },
  objectives: [
    { en: "Explain why you'd run multiple regional GKE clusters (global reach, survive regional outage, data residency, failover, lower latency).", vi: "Giải thích vì sao chạy nhiều cluster GKE theo region (phủ toàn cầu, sống sót khi region hỏng, lưu trú dữ liệu, failover, độ trễ thấp hơn)." },
    { en: "Describe what Multi-Cluster Ingress provides (shared global ALB, single global IP, cross-region failover, proximity routing).", vi: "Mô tả Multi-Cluster Ingress cung cấp gì (ALB toàn cầu dùng chung, một IP toàn cầu, failover qua region, định tuyến theo khoảng cách)." },
    { en: "Describe what Multi-Cluster Gateway provides (built on Gateway API, vendor-neutral, flexible, separation of concerns).", vi: "Mô tả Multi-Cluster Gateway cung cấp gì (dựa trên Gateway API, trung lập nhà cung cấp, linh hoạt, tách biệt mối quan tâm)." },
    { en: "Compare MCI vs MCG: underlying API, config complexity, and which is recommended.", vi: "So sánh MCI vs MCG: API nền tảng, độ phức tạp cấu hình, và cái nào được khuyến nghị." },
  ],
  keyConcepts: [
    { term: "Multiple regional GKE clusters", en: "Separate GKE clusters in two or more regions. Protects from regional outages; route users to the nearest healthy region for lower latency; enables cross-region failover and data residency.", vi: "Các cluster GKE riêng ở hai region trở lên. Bảo vệ khỏi sự cố region; định tuyến người dùng tới region khoẻ gần nhất để giảm độ trễ; cho phép failover qua region và lưu trú dữ liệu." },
    { term: "Multi-Cluster Ingress (MCI)", en: "Extends Ingress to deploy a SHARED global Application Load Balancer across clusters. Single global IP, cross-region failover via health checks, proximity-based routing. Simple Ingress-style YAML config.", vi: "Mở rộng Ingress để triển khai một Application Load Balancer toàn cầu DÙNG CHUNG qua các cluster. Một IP toàn cầu, failover qua region nhờ health check, định tuyến theo khoảng cách. Cấu hình YAML kiểu Ingress đơn giản." },
    { term: "Multi-Cluster Gateway (MCG)", en: "Built on the modern Kubernetes Gateway API. Vendor-neutral, standardized, flexible, with separation of concerns and future extensibility. Works well with Google Cloud Load Balancing.", vi: "Dựa trên Kubernetes Gateway API hiện đại. Trung lập nhà cung cấp, chuẩn hoá, linh hoạt, tách biệt mối quan tâm và mở rộng tương lai. Hợp tốt với Google Cloud Load Balancing." },
    { term: "Single global IP", en: "Both MCI and MCG expose ONE global IP as a consistent entry point; from it traffic is routed to the nearest cluster in the nearest region.", vi: "Cả MCI và MCG đều phơi MỘT IP toàn cầu làm điểm vào nhất quán; từ đó lưu lượng được định tuyến tới cluster gần nhất ở region gần nhất." },
    { term: "Cross-region failover", en: "Health checks detect a failing region; traffic automatically fails over to a healthy region's cluster.", vi: "Health check phát hiện region hỏng; lưu lượng tự động failover sang cluster ở region khoẻ mạnh." },
    { term: "Proximity-based routing", en: "Clients are routed to the nearest cluster, giving lower latency for end users.", vi: "Khách hàng được định tuyến tới cluster gần nhất, giảm độ trễ cho người dùng cuối." },
    { term: "Gateway API as next-gen standard", en: "MCG is based on the Gateway API — the recommended, next-generation standard. Config is more complex (GatewayClass + Gateway + HTTPRoute) but enables admin/developer role separation.", vi: "MCG dựa trên Gateway API — chuẩn thế hệ mới, được khuyến nghị. Cấu hình phức tạp hơn (GatewayClass + Gateway + HTTPRoute) nhưng cho phép tách vai trò admin/developer." },
  ],
  handsOn: [
    { en: "Create two regional GKE clusters in different regions (one per region).", vi: "Tạo hai cluster GKE ở hai region khác nhau (mỗi region một cluster).", cmd: "gcloud container clusters create-auto cluster-us --region=us-central1\ngcloud container clusters create-auto cluster-eu --region=europe-west1" },
    { en: "Register clusters to a fleet and enable Multi-Cluster Ingress (designate a config cluster).", vi: "Đăng ký các cluster vào fleet và bật Multi-Cluster Ingress (chỉ định một config cluster).", cmd: "gcloud container fleet ingress enable \\\n  --config-membership=cluster-us" },
    { en: "Alternatively enable Multi-Cluster Gateway (Gateway API) on the fleet.", vi: "Hoặc bật Multi-Cluster Gateway (Gateway API) trên fleet.", cmd: "gcloud container fleet ingress enable \\\n  --config-membership=cluster-us\n# then apply GatewayClass + Gateway + HTTPRoute manifests" },
    { en: "Both expose ONE global IP; verify proximity routing + failover by hitting the IP from different regions.", vi: "Cả hai phơi MỘT IP toàn cầu; kiểm tra định tuyến theo khoảng cách + failover bằng cách gọi IP từ các region khác nhau.", cmd: "kubectl get multiclusteringress -A   # or: kubectl get gateway -A" },
  ],
  examTips: [
    { en: "Keyword → 'global, survive a regional outage, GKE in multiple regions, one entry point' = multiple regional clusters + Multi-Cluster Ingress OR Multi-Cluster Gateway.", vi: "Từ khoá → 'toàn cầu, sống sót khi region hỏng, GKE ở nhiều region, một điểm vào' = nhiều cluster theo region + Multi-Cluster Ingress HOẶC Multi-Cluster Gateway." },
    { en: "MCI = based on Ingress API, simple config. MCG = based on Gateway API, more complex config but role separation + more protocols. Gateway API is the RECOMMENDED next-gen standard.", vi: "MCI = dựa trên Ingress API, cấu hình đơn giản. MCG = dựa trên Gateway API, cấu hình phức tạp hơn nhưng tách vai trò + nhiều giao thức hơn. Gateway API là chuẩn thế hệ mới được KHUYẾN NGHỊ." },
    { en: "Both give a single global IP, cross-region failover (health checks) and proximity-based routing to the nearest cluster — don't pick a per-region IP solution.", vi: "Cả hai cho một IP toàn cầu, failover qua region (health check) và định tuyến theo khoảng cách tới cluster gần nhất — đừng chọn giải pháp IP riêng từng region." },
  ],
  mindmap: {
    en: `# Multi-Cluster GKE
## Why multiple regional clusters
- Single region → regional outage kills app
- Global reach
- Survive regional outage / failover
- Nearest healthy region → low latency
- Data residency
## Load balance across clusters
- One LB → many regional clusters
- Two options: MCI & MCG
## Multi-Cluster Ingress (MCI)
- Extends Ingress API
- Shared global Application LB
- Single global IP
- Cross-region failover (health checks)
- Proximity-based routing
- Simple YAML config
## Multi-Cluster Gateway (MCG)
- Built on Gateway API (next-gen)
- Vendor-neutral, standardized
- Flexible, separation of concerns
- Works with Google Cloud LB
- More complex config (GatewayClass+Gateway+HTTPRoute)
## Both
- Single global IP
- Route to nearest cluster
- Gateway API = recommended`,
    vi: `# GKE đa cluster
## Vì sao nhiều cluster theo region
- Một region → sự cố region hạ gục app
- Phủ toàn cầu
- Sống sót khi region hỏng / failover
- Region khoẻ gần nhất → độ trễ thấp
- Lưu trú dữ liệu
## Cân bằng tải qua cluster
- Một LB → nhiều cluster theo region
- Hai lựa chọn: MCI & MCG
## Multi-Cluster Ingress (MCI)
- Mở rộng Ingress API
- Application LB toàn cầu dùng chung
- Một IP toàn cầu
- Failover qua region (health check)
- Định tuyến theo khoảng cách
- Cấu hình YAML đơn giản
## Multi-Cluster Gateway (MCG)
- Dựa trên Gateway API (thế hệ mới)
- Trung lập nhà cung cấp, chuẩn hoá
- Linh hoạt, tách biệt mối quan tâm
- Hoạt động với Google Cloud LB
- Cấu hình phức tạp hơn (GatewayClass+Gateway+HTTPRoute)
## Cả hai
- Một IP toàn cầu
- Định tuyến tới cluster gần nhất
- Gateway API = được khuyến nghị`,
  },
  comparison: {
    title: { en: "Multi-Cluster Ingress vs Multi-Cluster Gateway", vi: "Multi-Cluster Ingress vs Multi-Cluster Gateway" },
    columns: [
      { en: "Aspect", vi: "Khía cạnh" },
      { en: "Multi-Cluster Ingress (MCI)", vi: "Multi-Cluster Ingress (MCI)" },
      { en: "Multi-Cluster Gateway (MCG)", vi: "Multi-Cluster Gateway (MCG)" },
    ],
    rows: [
      { cells: [{ en: "Based on", vi: "Dựa trên" }, { en: "Ingress API (extends Ingress)", vi: "Ingress API (mở rộng Ingress)" }, { en: "Gateway API (next-gen standard)", vi: "Gateway API (chuẩn thế hệ mới)" }] },
      { cells: [{ en: "Global IP", vi: "IP toàn cầu" }, { en: "Single global IP", vi: "Một IP toàn cầu" }, { en: "Single global IP", vi: "Một IP toàn cầu" }] },
      { cells: [{ en: "Routing", vi: "Định tuyến" }, { en: "Proximity-based, to nearest cluster", vi: "Theo khoảng cách, tới cluster gần nhất" }, { en: "Proximity-based, to nearest cluster", vi: "Theo khoảng cách, tới cluster gần nhất" }] },
      { cells: [{ en: "Failover", vi: "Failover" }, { en: "Cross-region via health checks", vi: "Qua region nhờ health check" }, { en: "Cross-region (Gateway API)", vi: "Qua region (Gateway API)" }] },
      { cells: [{ en: "Config model", vi: "Mô hình cấu hình" }, { en: "Simple (Ingress-style YAML)", vi: "Đơn giản (YAML kiểu Ingress)" }, { en: "More complex (GatewayClass + Gateway + HTTPRoute)", vi: "Phức tạp hơn (GatewayClass + Gateway + HTTPRoute)" }] },
      { cells: [{ en: "Role separation", vi: "Tách vai trò" }, { en: "No", vi: "Không" }, { en: "Yes — admins manage Gateway, devs manage routes", vi: "Có — admin quản Gateway, dev quản route" }] },
      { cells: [{ en: "Recommendation", vi: "Khuyến nghị" }, { en: "Works, but older model", vi: "Dùng được, mô hình cũ hơn" }, { en: "Recommended (vendor-neutral, future-proof)", vi: "Được khuyến nghị (trung lập, hướng tương lai)" }] },
    ],
  },
  quiz: [
    {
      q: { en: "A critical app is deployed to a single GKE region. The team wants it to survive a full regional outage and serve global users with low latency. What should they do?", vi: "Một app quan trọng đang chạy ở một region GKE. Đội muốn nó sống sót khi region hỏng hoàn toàn và phục vụ người dùng toàn cầu với độ trễ thấp. Nên làm gì?" },
      options: [
        { en: "Add more nodes to the single cluster", vi: "Thêm node cho cluster đơn lẻ" },
        { en: "Run multiple regional GKE clusters and load balance with MCI or MCG", vi: "Chạy nhiều cluster GKE theo region và cân bằng tải bằng MCI hoặc MCG" },
        { en: "Use a single NodePort service", vi: "Dùng một service NodePort" },
        { en: "Switch to a single zonal cluster", vi: "Chuyển sang một cluster zonal" },
      ],
      answer: 1,
      explain: { en: "Multiple regional clusters survive a region outage; MCI/MCG provide a single global IP with proximity routing + cross-region failover.", vi: "Nhiều cluster theo region sống sót khi region hỏng; MCI/MCG cho một IP toàn cầu với định tuyến theo khoảng cách + failover qua region." },
    },
    {
      q: { en: "Which statement correctly distinguishes Multi-Cluster Ingress from Multi-Cluster Gateway?", vi: "Phát biểu nào phân biệt đúng Multi-Cluster Ingress với Multi-Cluster Gateway?" },
      options: [
        { en: "MCI is based on the Gateway API; MCG is based on the Ingress API", vi: "MCI dựa trên Gateway API; MCG dựa trên Ingress API" },
        { en: "MCI is based on the Ingress API (simpler config); MCG is based on the Gateway API (more complex, role separation)", vi: "MCI dựa trên Ingress API (cấu hình đơn giản hơn); MCG dựa trên Gateway API (phức tạp hơn, tách vai trò)" },
        { en: "Only MCG provides a global IP", vi: "Chỉ MCG cho IP toàn cầu" },
        { en: "Only MCI supports failover", vi: "Chỉ MCI hỗ trợ failover" },
      ],
      answer: 1,
      explain: { en: "MCI extends Ingress (simple YAML); MCG is built on the Gateway API (GatewayClass+Gateway+HTTPRoute, role separation). Both give a single global IP and failover.", vi: "MCI mở rộng Ingress (YAML đơn giản); MCG dựa trên Gateway API (GatewayClass+Gateway+HTTPRoute, tách vai trò). Cả hai cho một IP toàn cầu và failover." },
    },
    {
      q: { en: "For a new multi-region GKE deployment, which option is the recommended next-generation standard?", vi: "Với một triển khai GKE đa region mới, lựa chọn nào là chuẩn thế hệ mới được khuyến nghị?" },
      options: [
        { en: "Multi-Cluster Ingress", vi: "Multi-Cluster Ingress" },
        { en: "Multi-Cluster Gateway (Gateway API)", vi: "Multi-Cluster Gateway (Gateway API)" },
        { en: "A LoadBalancer service per region", vi: "Một service LoadBalancer mỗi region" },
        { en: "A NodePort per cluster", vi: "Một NodePort mỗi cluster" },
      ],
      answer: 1,
      explain: { en: "The Gateway API is the next-generation, vendor-neutral standard, so Multi-Cluster Gateway is the recommended path.", vi: "Gateway API là chuẩn thế hệ mới, trung lập nhà cung cấp, nên Multi-Cluster Gateway là hướng được khuyến nghị." },
    },
  ],
  flashcards: [
    { front: { en: "Why multiple regional GKE clusters?", vi: "Vì sao nhiều cluster GKE theo region?" }, back: { en: "Survive a regional outage, global reach, route to nearest healthy region (low latency), cross-region failover, data residency.", vi: "Sống sót khi region hỏng, phủ toàn cầu, định tuyến tới region khoẻ gần nhất (độ trễ thấp), failover qua region, lưu trú dữ liệu." } },
    { front: { en: "Multi-Cluster Ingress in one line", vi: "Multi-Cluster Ingress trong một câu" }, back: { en: "Extends Ingress: shared global Application LB, single global IP, cross-region failover, proximity routing; simple config.", vi: "Mở rộng Ingress: Application LB toàn cầu dùng chung, một IP toàn cầu, failover qua region, định tuyến theo khoảng cách; cấu hình đơn giản." } },
    { front: { en: "Multi-Cluster Gateway in one line", vi: "Multi-Cluster Gateway trong một câu" }, back: { en: "Built on the Gateway API: vendor-neutral, flexible, separation of concerns; more complex config; the recommended standard.", vi: "Dựa trên Gateway API: trung lập nhà cung cấp, linh hoạt, tách biệt mối quan tâm; cấu hình phức tạp hơn; là chuẩn được khuyến nghị." } },
    { front: { en: "What do BOTH MCI and MCG give you?", vi: "Cả MCI và MCG đều cho gì?" }, back: { en: "A single global IP and routing to the nearest cluster (proximity-based).", vi: "Một IP toàn cầu và định tuyến tới cluster gần nhất (theo khoảng cách)." } },
    { front: { en: "MCI vs MCG underlying API", vi: "API nền tảng MCI vs MCG" }, back: { en: "MCI = Ingress API. MCG = Gateway API (next-gen, recommended).", vi: "MCI = Ingress API. MCG = Gateway API (thế hệ mới, được khuyến nghị)." } },
    { front: { en: "Which has role separation?", vi: "Cái nào tách vai trò?" }, back: { en: "Multi-Cluster Gateway — admins manage GatewayClass/Gateway, developers manage routes.", vi: "Multi-Cluster Gateway — admin quản GatewayClass/Gateway, developer quản route." } },
  ],
};
