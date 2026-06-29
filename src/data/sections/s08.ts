import type { Section } from "../../types";

const SLIDE =
  "https://github.com/in28minutes/course-material/raw/main/14-google-certified-professional-cloud-developer/Course-Presentation-GoogleCloudProfessionalCloudDeveloper-v2.pdf";

export const s08: Section = {
  id: "08-getting-started-with-cloud-load-balancing",
  number: "08",
  group: "loadbalancing",
  videoCount: 3,
  estMinutes: 21,
  slideNotes: [
    { topic: { en: "The problem it solves: millions of simultaneous requests", vi: "Vấn đề nó giải: hàng triệu request cùng lúc" }, detail: { en: "The slide motivates the service with a scenario — what if your app gets millions of user requests at once? Cloud Load Balancing answers this by spreading that traffic across multiple VMs instead of one.", vi: "Slide mở đầu bằng tình huống — nếu app của bạn nhận hàng triệu request cùng lúc thì sao? Cloud Load Balancing trả lời bằng cách trải lưu lượng đó qua nhiều VM thay vì một." } },
    { topic: { en: "Five headline features", vi: "Năm tính năng nổi bật" }, detail: { en: "The slide lists them together: highly available (99.99% SLA), auto-adjusts capacity via autoscaling, global with a single Anycast IP, supports internal LB for private traffic, and routes only to healthy instances via health checks.", vi: "Slide liệt kê chúng cùng nhau: sẵn sàng cao (SLA 99.99%), tự điều chỉnh capacity qua autoscaling, global với một Anycast IP, hỗ trợ internal LB cho lưu lượng riêng, và chỉ định tuyến tới instance khoẻ nhờ health check." } },
    { topic: { en: "Back-end is a group of endpoints, not just VMs", vi: "Back-end là nhóm endpoint, không chỉ VM" }, detail: { en: "The slide explicitly names back-end examples: a MIG, Cloud Run instances, Kubernetes Pods, and external back-ends. So 'back-end' is the group of things that receive traffic from the LB — broader than a single VM type.", vi: "Slide nêu rõ ví dụ back-end: một MIG, các Cloud Run instance, Kubernetes Pod, và external back-end. Vậy 'back-end' là nhóm thứ nhận lưu lượng từ LB — rộng hơn một loại VM đơn lẻ." } },
    { topic: { en: "Front-end = IP + port + protocol (+ cert for SSL)", vi: "Front-end = IP + port + protocol (+ cert cho SSL)" }, detail: { en: "The slide defines the front-end as the IP address, port and protocol that clients hit; and adds that for SSL/HTTPS a certificate must also be assigned to the front-end.", vi: "Slide định nghĩa front-end là địa chỉ IP, port và protocol mà client truy cập; và bổ sung rằng với SSL/HTTPS phải gán thêm một certificate vào front-end." } },
    { topic: { en: "HTTP(S) routing keys: path, host, headers, methods", vi: "Khoá định tuyến HTTP(S): path, host, header, method" }, detail: { en: "For an HTTP(S) LB the slide gives routing-rule examples: path (in28minutes.com/a vs /b), host (a.in28minutes.com vs b.in28minutes.com), plus HTTP headers and methods (POST, GET). These define which back-end a request goes to.", vi: "Với LB HTTP(S) slide cho ví dụ routing rule: path (in28minutes.com/a vs /b), host (a.in28minutes.com vs b.in28minutes.com), cùng HTTP header và method (POST, GET). Chúng quyết định request đi tới back-end nào." } },
  ],
  scenarios: [
    { situation: { en: "Your application may receive millions of user requests at the same time and must stay available. What do you put in front of it?", vi: "App của bạn có thể nhận hàng triệu request cùng lúc và phải luôn sẵn sàng. Bạn đặt gì phía trước nó?" }, answer: { en: "Cloud Load Balancing (distributes traffic across many VMs, 99.99% SLA)", vi: "Cloud Load Balancing (trải lưu lượng qua nhiều VM, SLA 99.99%)" }, why: { en: "Cloud Load Balancing spreads traffic across multiple back-ends, is highly available (99.99% SLA) and autoscales capacity with demand.", vi: "Cloud Load Balancing trải lưu lượng qua nhiều back-end, sẵn sàng cao (SLA 99.99%) và tự co giãn capacity theo nhu cầu." } },
    { situation: { en: "You need ONE IP address to serve back-ends deployed across multiple regions worldwide.", vi: "Bạn cần MỘT địa chỉ IP để phục vụ back-end triển khai khắp nhiều region trên thế giới." }, answer: { en: "Global load balancer with a single Anycast IP", vi: "Load balancer global với một Anycast IP duy nhất" }, why: { en: "A global LB uses one Anycast IP that fronts back-ends across regions, routing each user to a nearby healthy back-end.", vi: "LB global dùng một Anycast IP đứng trước các back-end khắp các region, định tuyến mỗi user tới back-end khoẻ ở gần." } },
    { situation: { en: "You must route requests to different back-ends by URL path (/a vs /b) or host (a.site.com vs b.site.com).", vi: "Bạn phải định tuyến request tới các back-end khác nhau theo URL path (/a vs /b) hoặc host (a.site.com vs b.site.com)." }, answer: { en: "Application (HTTP/HTTPS, L7) load balancer with routing rules", vi: "Application LB (HTTP/HTTPS, L7) với routing rule" }, why: { en: "Path/host/header/method routing is an HTTP(S) (L7) feature; a Network (L4) LB only sees IP and port.", vi: "Định tuyến theo path/host/header/method là tính năng HTTP(S) (L7); LB Network (L4) chỉ thấy IP và port." } },
    { situation: { en: "You want the load balancer to send traffic only to instances that are actually working.", vi: "Bạn muốn load balancer chỉ gửi lưu lượng tới các instance thực sự đang hoạt động." }, answer: { en: "Configure a health check on the load balancer", vi: "Cấu hình health check trên load balancer" }, why: { en: "Health checks probe back-ends; the LB routes only to healthy instances, defining interval, timeout and thresholds.", vi: "Health check thăm dò back-end; LB chỉ định tuyến tới instance khoẻ, với interval, timeout và ngưỡng đã định." } },
    { situation: { en: "You serve a lot of static HTTP(S) content and want faster delivery to users around the globe.", vi: "Bạn phục vụ nhiều nội dung HTTP(S) tĩnh và muốn phân phối nhanh hơn cho người dùng toàn cầu." }, answer: { en: "Enable Cloud CDN on the Application LB back-end", vi: "Bật Cloud CDN trên back-end của Application LB" }, why: { en: "Cloud CDN caches content at hundreds of global edge locations close to users, cutting latency for static content.", vi: "Cloud CDN cache nội dung tại hàng trăm edge location toàn cầu gần người dùng, giảm độ trễ cho nội dung tĩnh." } },
  ],
  slideLink: SLIDE,
  title: {
    en: "Getting Started with Cloud Load Balancing",
    vi: "Bắt đầu với Cloud Load Balancing",
  },
  summary: {
    en: "Cloud Load Balancing is Google Cloud's managed service to distribute traffic across multiple VMs (or other back-ends). It is highly available with a 99.99% SLA, autoscales capacity as requests grow, can be global (one Anycast IP serving back-ends spread across regions) or internal (within a private network), and sends traffic only to healthy instances using configurable health checks. Two core terms: the front-end (the IP address + port + protocol where the LB receives traffic; optionally an SSL certificate for HTTPS) and the back-end (the group of endpoints — e.g. a managed instance group — that actually serve the traffic). When creating a load balancer you make several choices: Application (HTTP/HTTPS, L7) vs Network (TCP/UDP/SSL, L4); public/external vs internal; global vs regional. For HTTP(S) you also configure routing rules (by path/host/header/method) and can enable Cloud CDN to cache content at edge locations.",
    vi: "Cloud Load Balancing là dịch vụ có quản lý của Google Cloud để phân phối lưu lượng qua nhiều VM (hoặc back-end khác). Nó có tính sẵn sàng cao với SLA 99.99%, tự co giãn dung lượng khi request tăng, có thể là global (một Anycast IP phục vụ back-end trải khắp các region) hoặc internal (trong một mạng riêng), và chỉ gửi lưu lượng tới các instance khoẻ mạnh nhờ health check cấu hình được. Hai thuật ngữ cốt lõi: front-end (địa chỉ IP + port + protocol nơi LB nhận lưu lượng; tuỳ chọn SSL certificate cho HTTPS) và back-end (nhóm endpoint — vd một managed instance group — thực sự phục vụ lưu lượng). Khi tạo load balancer bạn phải chọn vài thứ: Application (HTTP/HTTPS, L7) vs Network (TCP/UDP/SSL, L4); public/external vs internal; global vs regional. Với HTTP(S) bạn còn cấu hình routing rule (theo path/host/header/method) và có thể bật Cloud CDN để cache nội dung tại các edge location.",
  },
  simpleExplain: {
    en: `Picture a hugely popular food court with one super-busy entrance. If everyone crowds a single stall, it collapses. So you hire a smart greeter at the door who sends each customer to a stall that still has room. That greeter is Cloud Load Balancing.

This greeter is great at the job: almost never takes a break, hires more stalls when the crowd grows, and can stand at the doors of food courts all over the world while everyone still just remembers one phone number to call. It also quietly checks each stall and stops sending people to any stall that has closed or broken down, so customers never get sent to an empty counter.

Two words to remember: the "front-end" is the door customers walk through (the address, the entrance). The "back-end" is the actual stalls cooking the food. And if you have a fancy greeter (HTTP/HTTPS one), it can even read what people want and send "pizza orders here, sushi orders there." A plain greeter just splits the crowd evenly without reading orders.`,
    vi: `Hãy hình dung một khu ẩm thực cực đông nhưng chỉ có một cửa vào. Nếu ai cũng chen vào đúng một quầy thì quầy đó sập. Vậy nên bạn thuê một anh đón khách thông minh đứng ở cửa, hướng mỗi người tới một quầy còn chỗ trống. Anh đón khách đó chính là Cloud Load Balancing.

Anh này làm việc rất giỏi: gần như không bao giờ nghỉ, mở thêm quầy khi khách đông lên, và có thể đứng ở cửa các khu ẩm thực khắp thế giới trong khi mọi người chỉ cần nhớ đúng một số điện thoại để gọi. Anh còn lặng lẽ kiểm tra từng quầy và ngừng đưa khách tới quầy đã đóng hoặc bị hỏng, nên khách không bao giờ bị đẩy tới một quầy trống không.

Hai từ cần nhớ: "front-end" là cái cửa khách bước vào (địa chỉ, lối vào). "back-end" là các quầy thật sự đang nấu ăn. Và nếu bạn có anh đón khách xịn (loại HTTP/HTTPS), anh ấy còn đọc được khách muốn gì để đưa "ai gọi pizza qua đây, ai gọi sushi qua kia." Còn anh đón khách bình thường thì chỉ chia đều đám đông mà không đọc nội dung gọi món.`,
  },
  deepDive: {
    what: {
      en: "Cloud Load Balancing is Google Cloud's fully managed service that distributes incoming traffic across many back-end endpoints. It has two core parts: the front-end (the IP address, port and protocol where clients connect, plus an SSL certificate for HTTPS) and the back-end (the group of endpoints that actually serve traffic, such as a MIG, GKE, Cloud Run or a storage bucket). It comes in flavours: Application (HTTP/HTTPS, L7) vs Network (TCP/UDP/SSL, L4), external vs internal, global vs regional.",
      vi: "Cloud Load Balancing là dịch vụ có quản lý đầy đủ của Google Cloud, phân phối lưu lượng đến qua nhiều back-end endpoint. Nó có hai phần cốt lõi: front-end (địa chỉ IP, port và protocol nơi client kết nối, kèm SSL certificate cho HTTPS) và back-end (nhóm endpoint thực sự phục vụ lưu lượng, như MIG, GKE, Cloud Run hay storage bucket). Nó có nhiều loại: Application (HTTP/HTTPS, L7) vs Network (TCP/UDP/SSL, L4), external vs internal, global vs regional.",
    },
    why: {
      en: "When an app gets millions of requests at once, a single VM collapses. A load balancer spreads that load across many back-ends so no one server is overwhelmed, and with a 99.99% SLA it keeps the app available. It also autoscales capacity with demand and, via health checks, sends traffic only to instances that are actually working, so users never land on a broken server.",
      vi: "Khi một app nhận hàng triệu request cùng lúc, một VM đơn lẻ sẽ sập. Load balancer trải tải đó qua nhiều back-end nên không server nào bị quá tải, và với SLA 99.99% nó giữ app luôn sẵn sàng. Nó còn tự co giãn capacity theo nhu cầu và, nhờ health check, chỉ gửi lưu lượng tới các instance đang hoạt động thật, nên người dùng không bao giờ rơi vào một server hỏng.",
    },
    when: {
      en: "Use Cloud Load Balancing whenever you have more than one back-end serving the same traffic, or expect spikes that one VM can't handle. Use an Application LB for HTTP/HTTPS web apps that need path/host routing, a Network LB for high-performance TCP/UDP/SSL, a global LB with one Anycast IP for worldwide back-ends, and an internal LB for private traffic inside your VPC. You don't need it for a single low-traffic instance with no HA requirement.",
      vi: "Dùng Cloud Load Balancing khi bạn có nhiều hơn một back-end phục vụ cùng lưu lượng, hoặc dự kiến spike mà một VM không chịu nổi. Dùng Application LB cho web app HTTP/HTTPS cần định tuyến theo path/host, Network LB cho TCP/UDP/SSL hiệu năng cao, global LB với một Anycast IP cho back-end toàn cầu, và internal LB cho lưu lượng riêng trong VPC. Bạn không cần nó cho một instance ít lưu lượng đơn lẻ không yêu cầu HA.",
    },
    how: {
      en: "Prepare a back-end (often a MIG from an instance template) and create a health check. Then decide the type: Application vs Network, external vs internal, global vs regional. Configure the front-end (IP, port, protocol, and an SSL cert for HTTPS) and the back-end (the instance group, the health check and a balancing mode like CPU 80%). For HTTP(S) add routing rules by path/host/header/method, and optionally enable Cloud CDN to cache static content at edge locations. Creating the LB takes about 10 to 15 minutes.",
      vi: "Chuẩn bị một back-end (thường là MIG từ instance template) và tạo một health check. Rồi quyết định loại: Application vs Network, external vs internal, global vs regional. Cấu hình front-end (IP, port, protocol, và SSL cert cho HTTPS) và back-end (instance group, health check và một balancing mode như CPU 80%). Với HTTP(S) thêm routing rule theo path/host/header/method, và tuỳ chọn bật Cloud CDN để cache nội dung tĩnh tại edge location. Tạo LB mất khoảng 10 đến 15 phút.",
    },
    examples: [
      { en: "A web app behind an external global Application LB serves users worldwide from one Anycast IP.", vi: "Một web app sau một Application LB global external phục vụ người dùng toàn cầu từ một Anycast IP." },
      { en: "Routing rules send in28minutes.com/a to one back-end and in28minutes.com/b to another on the same LB.", vi: "Routing rule gửi in28minutes.com/a tới một back-end và in28minutes.com/b tới back-end khác trên cùng một LB." },
      { en: "A health check on port 80 stops the LB from routing to a VM whose app has crashed.", vi: "Một health check trên port 80 ngăn LB định tuyến tới một VM có app đã sập." },
      { en: "Enabling Cloud CDN on the back-end caches images at edge locations so far-away users load them faster.", vi: "Bật Cloud CDN trên back-end cache hình ảnh tại edge location nên người dùng ở xa tải nhanh hơn." },
      { en: "A high-throughput TCP service uses a Network (L4) LB instead of an Application LB for lower overhead.", vi: "Một dịch vụ TCP thông lượng cao dùng Network LB (L4) thay vì Application LB để ít overhead hơn." },
    ],
  },
  objectives: [
    { en: "Explain what Cloud Load Balancing is and its key features (HA 99.99%, autoscaling, global, internal, health checks).", vi: "Giải thích Cloud Load Balancing là gì và các tính năng chính (HA 99.99%, autoscaling, global, internal, health check)." },
    { en: "Define front-end vs back-end in load balancing terminology.", vi: "Định nghĩa front-end vs back-end trong thuật ngữ cân bằng tải." },
    { en: "Distinguish Application LB (HTTP/HTTPS, L7) from Network LB (TCP/UDP/SSL, L4).", vi: "Phân biệt Application LB (HTTP/HTTPS, L7) với Network LB (TCP/UDP/SSL, L4)." },
    { en: "Choose external vs internal and global vs regional correctly.", vi: "Chọn đúng external vs internal và global vs regional." },
    { en: "Configure routing rules (path/host) and know what health checks and Cloud CDN add.", vi: "Cấu hình routing rule (path/host) và biết health check, Cloud CDN thêm gì." },
  ],
  keyConcepts: [
    { term: "Cloud Load Balancing", en: "Google Cloud's managed LB service. Distributes traffic across many VMs/back-ends. HA with 99.99% SLA, autoscales with demand.", vi: "Dịch vụ LB có quản lý của Google Cloud. Phân phối lưu lượng qua nhiều VM/back-end. HA với SLA 99.99%, tự co giãn theo nhu cầu." },
    { term: "Anycast IP (global LB)", en: "A single IP address that serves back-ends spread across multiple regions worldwide. Enables global load balancing.", vi: "Một địa chỉ IP duy nhất phục vụ back-end trải khắp nhiều region trên thế giới. Cho phép cân bằng tải toàn cầu." },
    { term: "Front-end", en: "Where the LB receives traffic: an IP address, port and protocol. For HTTPS you can also attach an SSL certificate to secure client↔LB traffic.", vi: "Nơi LB nhận lưu lượng: một địa chỉ IP, port và protocol. Với HTTPS bạn còn gắn SSL certificate để bảo mật lưu lượng client↔LB." },
    { term: "Back-end", en: "The group of endpoints that actually serve traffic — e.g. a managed instance group of VMs. Can also be GKE, App Engine, Cloud Run, Cloud Run functions, or a storage bucket.", vi: "Nhóm endpoint thực sự phục vụ lưu lượng — vd một managed instance group gồm VM. Cũng có thể là GKE, App Engine, Cloud Run, Cloud Run functions, hoặc storage bucket." },
    { term: "Health check", en: "Configured on the LB to probe back-ends; only healthy instances receive traffic. Defines check interval, timeout, and healthy/unhealthy thresholds.", vi: "Cấu hình trên LB để thăm dò back-end; chỉ instance khoẻ mới nhận lưu lượng. Định nghĩa interval kiểm tra, timeout, và ngưỡng healthy/unhealthy." },
    { term: "Application LB vs Network LB", en: "Application LB = HTTP/HTTPS (Layer 7, content routing). Network LB = TCP/UDP/SSL (Layer 4, high-performance). Pick by protocol.", vi: "Application LB = HTTP/HTTPS (Layer 7, định tuyến theo nội dung). Network LB = TCP/UDP/SSL (Layer 4, hiệu năng cao). Chọn theo protocol." },
    { term: "Routing rules", en: "For HTTP(S) LBs: route requests to different back-ends by URL path, host, HTTP header or method. Can also route to a storage bucket.", vi: "Với LB HTTP(S): định tuyến request tới các back-end khác nhau theo URL path, host, HTTP header hay method. Cũng có thể định tuyến tới storage bucket." },
    { term: "Cloud CDN", en: "Caches HTTP(S) content at hundreds of global edge locations close to users, so static content is delivered faster. Optional on an Application LB back-end.", vi: "Cache nội dung HTTP(S) tại hàng trăm edge location toàn cầu gần người dùng, để nội dung tĩnh được phân phối nhanh hơn. Tuỳ chọn trên back-end của Application LB." },
  ],
  handsOn: [
    { en: "Create a managed instance group (from an instance template) to act as the back-end.", vi: "Tạo một managed instance group (từ instance template) để làm back-end.", cmd: "gcloud compute instance-groups managed create my-ig-for-lb --template=my-first-instance-template --size=2 --zone=us-central1-a" },
    { en: "Create a health check the LB will use to detect healthy instances.", vi: "Tạo health check để LB phát hiện instance khoẻ mạnh.", cmd: "gcloud compute health-checks create http my-lb-health-check --port=80" },
    { en: "Choose: Application (HTTP/HTTPS) vs Network (TCP/UDP/SSL), public vs internal, global vs regional — for a simple web page pick Application + external + global.", vi: "Chọn: Application (HTTP/HTTPS) vs Network (TCP/UDP/SSL), public vs internal, global vs regional — với web đơn giản chọn Application + external + global.", cmd: "# Application LB + External + Global, HTTP port 80" },
    { en: "Configure front-end (IP/port/protocol) and back-end (instance group + health check + balancing mode like CPU 80%), then create the LB (takes ~10–15 min).", vi: "Cấu hình front-end (IP/port/protocol) và back-end (instance group + health check + chế độ cân bằng như CPU 80%), rồi tạo LB (mất ~10–15 phút).", cmd: "# Front-end: IPv4, ephemeral, HTTP:80\n# Back-end: instance group, CPU utilization target 80%, enable Cloud CDN (optional)" },
  ],
  examTips: [
    { en: "Keyword → choice: 'HTTP/HTTPS / web app' = Application LB (L7); 'TCP/UDP/SSL / high-performance' = Network LB (L4); 'one IP across regions' = global (Anycast IP); 'inside private network' = internal LB.", vi: "Từ khoá → lựa chọn: 'HTTP/HTTPS / web app' = Application LB (L7); 'TCP/UDP/SSL / hiệu năng cao' = Network LB (L4); 'một IP khắp region' = global (Anycast IP); 'trong mạng riêng' = internal LB." },
    { en: "Front-end = receives traffic (IP+port+protocol, optional SSL cert). Back-end = serves traffic (instance group, GKE, Cloud Run, bucket...). Don't confuse 'back-end' with a database.", vi: "Front-end = nhận lưu lượng (IP+port+protocol, tuỳ chọn SSL cert). Back-end = phục vụ lưu lượng (instance group, GKE, Cloud Run, bucket...). Đừng nhầm 'back-end' với database." },
    { en: "Only HEALTHY instances get traffic — that requires a configured health check. Routing by path/host/header is an HTTP(S) (L7) feature only.", vi: "Chỉ instance KHOẺ nhận lưu lượng — cần health check đã cấu hình. Định tuyến theo path/host/header chỉ là tính năng HTTP(S) (L7)." },
    { en: "Cloud Load Balancing SLA is 99.99%; enable Cloud CDN to cache static content at edge locations for faster delivery.", vi: "SLA của Cloud Load Balancing là 99.99%; bật Cloud CDN để cache nội dung tĩnh tại edge location cho phân phối nhanh hơn." },
  ],
  mindmap: {
    en: `# Cloud Load Balancing
## Features
- Managed, distributes traffic across VMs
- HA 99.99% SLA
- Autoscaling capacity
- Global (Anycast IP) or Internal
- Health checks → healthy instances only
## Terminology
- Front-end
  - IP + port + protocol
  - Optional SSL cert (HTTPS)
  - Receives traffic
- Back-end
  - Instance group / GKE / Cloud Run / bucket
  - Serves traffic
  - Balancing mode (CPU/rate/connections)
## Choices when creating
- Application (HTTP/HTTPS, L7) vs Network (TCP/UDP/SSL, L4)
- External (public) vs Internal
- Global vs Regional
## Extras
- Routing rules: path / host / header / method
- Cloud CDN: cache at edge locations`,
    vi: `# Cloud Load Balancing
## Tính năng
- Có quản lý, phân phối lưu lượng qua các VM
- HA SLA 99.99%
- Tự co giãn capacity
- Global (Anycast IP) hoặc Internal
- Health check → chỉ instance khoẻ
## Thuật ngữ
- Front-end
  - IP + port + protocol
  - SSL cert tuỳ chọn (HTTPS)
  - Nhận lưu lượng
- Back-end
  - Instance group / GKE / Cloud Run / bucket
  - Phục vụ lưu lượng
  - Chế độ cân bằng (CPU/rate/connection)
## Lựa chọn khi tạo
- Application (HTTP/HTTPS, L7) vs Network (TCP/UDP/SSL, L4)
- External (public) vs Internal
- Global vs Regional
## Bổ sung
- Routing rule: path / host / header / method
- Cloud CDN: cache tại edge location`,
  },
  quiz: [
    {
      q: { en: "You are setting up a load balancer for a simple HTTP web application. Which LB type fits best?", vi: "Bạn đang thiết lập load balancer cho một web app HTTP đơn giản. Loại LB nào phù hợp nhất?" },
      options: [
        { en: "Network load balancer", vi: "Network load balancer" },
        { en: "Application load balancer", vi: "Application load balancer" },
        { en: "Internal TCP load balancer", vi: "Internal TCP load balancer" },
        { en: "SSL proxy", vi: "SSL proxy" },
      ],
      answer: 1,
      explain: { en: "HTTP/HTTPS web apps use an Application (L7) load balancer; Network LB is for TCP/UDP/SSL high-performance traffic.", vi: "Web app HTTP/HTTPS dùng Application LB (L7); Network LB dành cho lưu lượng TCP/UDP/SSL hiệu năng cao." },
    },
    {
      q: { en: "In load balancing terminology, what is the 'back-end'?", vi: "Trong thuật ngữ cân bằng tải, 'back-end' là gì?" },
      options: [
        { en: "The IP address and port where the LB receives traffic", vi: "Địa chỉ IP và port nơi LB nhận lưu lượng" },
        { en: "The group of endpoints (e.g. instance group) that serves traffic", vi: "Nhóm endpoint (vd instance group) phục vụ lưu lượng" },
        { en: "The SSL certificate", vi: "SSL certificate" },
        { en: "The database only", vi: "Chỉ là database" },
      ],
      answer: 1,
      explain: { en: "Back-end = the endpoints actually serving traffic (instance group, GKE, Cloud Run, bucket...). The front-end receives traffic.", vi: "Back-end = các endpoint thực sự phục vụ lưu lượng (instance group, GKE, Cloud Run, bucket...). Front-end mới là nơi nhận lưu lượng." },
    },
    {
      q: { en: "You need ONE IP address to distribute load across back-ends deployed in multiple regions worldwide. What do you use?", vi: "Bạn cần MỘT địa chỉ IP để phân phối tải qua các back-end triển khai ở nhiều region trên thế giới. Dùng gì?" },
      options: [
        { en: "A regional load balancer", vi: "Load balancer theo region" },
        { en: "A global load balancer with an Anycast IP", vi: "Load balancer global với Anycast IP" },
        { en: "An internal load balancer", vi: "Một internal load balancer" },
        { en: "A separate IP per region", vi: "Một IP riêng cho mỗi region" },
      ],
      answer: 1,
      explain: { en: "Global load balancing uses a single Anycast IP serving back-ends across regions.", vi: "Cân bằng tải global dùng một Anycast IP duy nhất phục vụ back-end khắp các region." },
    },
    {
      q: { en: "How does Cloud Load Balancing ensure traffic only reaches working instances?", vi: "Cloud Load Balancing đảm bảo lưu lượng chỉ tới các instance hoạt động bằng cách nào?" },
      options: [
        { en: "By using a static IP", vi: "Bằng cách dùng IP tĩnh" },
        { en: "By configuring health checks", vi: "Bằng cách cấu hình health check" },
        { en: "By enabling Cloud CDN", vi: "Bằng cách bật Cloud CDN" },
        { en: "By using HTTPS only", vi: "Bằng cách chỉ dùng HTTPS" },
      ],
      answer: 1,
      explain: { en: "Configurable health checks probe back-ends; only healthy instances receive traffic.", vi: "Health check cấu hình được thăm dò back-end; chỉ instance khoẻ mới nhận lưu lượng." },
    },
  ],
  flashcards: [
    { front: { en: "Cloud Load Balancing in one line", vi: "Cloud Load Balancing trong một câu" }, back: { en: "Managed GCP service distributing traffic across VMs/back-ends; HA 99.99%, autoscaling", vi: "Dịch vụ GCP có quản lý phân phối lưu lượng qua VM/back-end; HA 99.99%, autoscaling" } },
    { front: { en: "Front-end vs back-end", vi: "Front-end vs back-end" }, back: { en: "Front-end = IP+port+protocol that receives traffic; back-end = endpoints that serve it", vi: "Front-end = IP+port+protocol nhận lưu lượng; back-end = endpoint phục vụ lưu lượng" } },
    { front: { en: "Application LB vs Network LB", vi: "Application LB vs Network LB" }, back: { en: "Application = HTTP/HTTPS (L7); Network = TCP/UDP/SSL (L4)", vi: "Application = HTTP/HTTPS (L7); Network = TCP/UDP/SSL (L4)" } },
    { front: { en: "Anycast IP", vi: "Anycast IP" }, back: { en: "One IP serving back-ends across multiple regions → global LB", vi: "Một IP phục vụ back-end qua nhiều region → LB global" } },
    { front: { en: "Health check purpose", vi: "Mục đích health check" }, back: { en: "Send traffic only to healthy instances; defines interval/timeout/thresholds", vi: "Chỉ gửi lưu lượng tới instance khoẻ; định nghĩa interval/timeout/ngưỡng" } },
    { front: { en: "Cloud CDN", vi: "Cloud CDN" }, back: { en: "Caches static HTTP(S) content at edge locations for faster delivery", vi: "Cache nội dung HTTP(S) tĩnh tại edge location cho phân phối nhanh hơn" } },
    { front: { en: "HTTP(S) LB routing rules route by what?", vi: "Routing rule của LB HTTP(S) định tuyến theo gì?" }, back: { en: "URL path, host, HTTP header or method (or to a bucket)", vi: "URL path, host, HTTP header hay method (hoặc tới bucket)" } },
  ],
  comparison: {
    title: { en: "Choosing a Cloud Load Balancer", vi: "Chọn một Cloud Load Balancer" },
    columns: [
      { en: "Decision", vi: "Quyết định" },
      { en: "Option A", vi: "Lựa chọn A" },
      { en: "Option B", vi: "Lựa chọn B" },
      { en: "How to pick", vi: "Cách chọn" },
    ],
    rows: [
      { cells: [{ en: "LB type", vi: "Loại LB" }, { en: "Application LB (HTTP/HTTPS, L7)", vi: "Application LB (HTTP/HTTPS, L7)" }, { en: "Network LB (TCP/UDP/SSL, L4)", vi: "Network LB (TCP/UDP/SSL, L4)" }, { en: "Web app → Application; high-perf TCP/UDP → Network", vi: "Web app → Application; TCP/UDP hiệu năng cao → Network" }] },
      { cells: [{ en: "Exposure", vi: "Phạm vi" }, { en: "External (public, from internet)", vi: "External (public, từ internet)" }, { en: "Internal (private network only)", vi: "Internal (chỉ mạng riêng)" }, { en: "Internet clients → external; private traffic → internal", vi: "Client internet → external; lưu lượng riêng → internal" }] },
      { cells: [{ en: "Scope", vi: "Phạm vi địa lý" }, { en: "Global (Anycast IP, multi-region)", vi: "Global (Anycast IP, đa region)" }, { en: "Regional (single region)", vi: "Regional (một region)" }, { en: "Worldwide back-ends → global; one region → regional", vi: "Back-end toàn cầu → global; một region → regional" }] },
      { cells: [{ en: "Content routing", vi: "Định tuyến nội dung" }, { en: "Yes (path/host/header)", vi: "Có (path/host/header)" }, { en: "No (IP+port only)", vi: "Không (chỉ IP+port)" }, { en: "Need URL-based routing → Application LB", vi: "Cần định tuyến theo URL → Application LB" }] },
    ],
  },
};
