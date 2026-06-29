import type { Section } from "../../types";

const SLIDE =
  "https://github.com/in28minutes/course-material/raw/main/14-google-certified-professional-cloud-developer/Course-Presentation-GoogleCloudProfessionalCloudDeveloper-v2.pdf";

export const s07: Section = {
  id: "07-getting-started-with-key-load-balancing-concepts",
  number: "07",
  group: "loadbalancing",
  videoCount: 4,
  estMinutes: 28,
  slideNotes: [
    { topic: { en: "Each layer has one specific job", vi: "Mỗi tầng có một nhiệm vụ riêng" }, detail: { en: "The slide frames it as a relay: Layer 3 transfers the bits across the internet, Layer 4 ensures those bits arrive correctly, and Layer 7 handles what the app actually does (web pages, API calls, email, file transfer).", vi: "Slide mô tả như một chuỗi tiếp sức: Layer 3 truyền bit qua internet, Layer 4 đảm bảo các bit đó tới đúng nơi, và Layer 7 lo việc app thực sự làm (trang web, gọi API, email, truyền file)." } },
    { topic: { en: "IP itself is unreliable", vi: "Bản thân IP không tin cậy" }, detail: { en: "At Layer 3, IP transfers packets but is explicitly unreliable — it does not guarantee delivery. Reliability is added on top at Layer 4 by TCP (with retries), which is why the layers stack.", vi: "Ở Layer 3, IP truyền packet nhưng được nói rõ là không tin cậy — không đảm bảo giao tới nơi. Độ tin cậy được thêm bên trên ở Layer 4 bởi TCP (có thử lại), đó là lý do các tầng xếp chồng." } },
    { topic: { en: "TLS = secure TCP", vi: "TLS = TCP bảo mật" }, detail: { en: "The slide lists TLS at the transport layer as 'Secure TCP'. HTTPS at Layer 7 is simply HTTP running over TLS — the security comes from the transport layer underneath.", vi: "Slide liệt kê TLS ở tầng vận chuyển là 'TCP bảo mật'. HTTPS ở Layer 7 chỉ là HTTP chạy trên TLS — bảo mật đến từ tầng vận chuyển bên dưới." } },
    { topic: { en: "Database connections want speed AND reliability", vi: "Kết nối database cần cả nhanh VÀ tin cậy" }, detail: { en: "The slide pairs database connections with Layer 4 + TCP specifically: they need ultra-fast transfer but also reliability, so TCP (not UDP) is the transport choice at L4.", vi: "Slide ghép kết nối database với Layer 4 + TCP cụ thể: chúng cần truyền cực nhanh nhưng cũng cần tin cậy, nên TCP (không phải UDP) là lựa chọn vận chuyển ở L4." } },
    { topic: { en: "Trade-off: speed vs features", vi: "Đánh đổi: tốc độ vs tính năng" }, detail: { en: "The slide states the core trade-off plainly: communicate at L4 for minimal overhead/faster processing, or at L7 for rich features and compatibility but slightly slower. Layer choice is a deliberate speed-vs-capability decision.", vi: "Slide nêu rõ đánh đổi cốt lõi: giao tiếp ở L4 để ít overhead/xử lý nhanh hơn, hoặc ở L7 để giàu tính năng và tương thích nhưng chậm hơn chút. Chọn tầng là quyết định cân nhắc tốc độ-vs-năng lực." } },
    { topic: { en: "L4 routes on IP+port, L7 on content", vi: "L4 định tuyến theo IP+port, L7 theo nội dung" }, detail: { en: "Concretely: an L4 LB decides only from source/destination IP and port and has zero awareness of payload; an L7 LB can send /api vs /login to different services because it reads URL path, host and headers.", vi: "Cụ thể: LB L4 chỉ quyết định từ IP nguồn/đích và port, hoàn toàn không biết nội dung; LB L7 có thể gửi /api vs /login tới các service khác nhau vì nó đọc URL path, host và header." } },
  ],
  scenarios: [
    { situation: { en: "Your application needs ultra-fast communication with minimal processing overhead. Which layer?", vi: "App cần giao tiếp cực nhanh với ít overhead xử lý. Chọn tầng nào?" }, answer: { en: "Communicate at the Transport Layer (Layer 4) instead of Layer 7", vi: "Giao tiếp ở tầng vận chuyển (Layer 4) thay vì Layer 7" }, why: { en: "Layer 4 has minimal overhead and faster processing; Layer 7 is feature-rich but adds latency.", vi: "Layer 4 ít overhead và xử lý nhanh hơn; Layer 7 giàu tính năng nhưng thêm độ trễ." } },
    { situation: { en: "You are building a live gaming app where latency is critical and small packet loss is acceptable. Recommend a layer and protocol.", vi: "Bạn xây app game live, độ trễ là tới hạn và mất gói nhỏ chấp nhận được. Đề xuất tầng và protocol." }, answer: { en: "UDP at the Transport Layer (Layer 4)", vi: "UDP ở tầng vận chuyển (Layer 4)" }, why: { en: "UDP prioritizes speed over reliability — ultra-fast, low-latency, and tolerant of the small loss gaming can absorb.", vi: "UDP ưu tiên tốc độ hơn tin cậy — cực nhanh, độ trễ thấp, và chấp nhận mất gói nhỏ mà game có thể chịu được." } },
    { situation: { en: "Your database connections need ultra-fast AND reliable data transfer. Recommend a layer and protocol.", vi: "Kết nối database cần truyền dữ liệu vừa cực nhanh VỪA tin cậy. Đề xuất tầng và protocol." }, answer: { en: "TCP at the Transport Layer (Layer 4)", vi: "TCP ở tầng vận chuyển (Layer 4)" }, why: { en: "Layer 4 gives speed; TCP adds reliability with retries — UDP would sacrifice the reliability a database needs.", vi: "Layer 4 cho tốc độ; TCP thêm tin cậy với cơ chế thử lại — UDP sẽ hy sinh độ tin cậy mà database cần." } },
    { situation: { en: "You are building a web application that needs standard communication with browsers.", vi: "Bạn xây web app cần giao tiếp chuẩn với trình duyệt." }, answer: { en: "Application Layer (Layer 7) protocols like HTTP/HTTPS", vi: "Protocol tầng ứng dụng (Layer 7) như HTTP/HTTPS" }, why: { en: "Browsers speak standard L7 protocols (HTTP/HTTPS) which are feature-rich and broadly compatible.", vi: "Trình duyệt dùng các protocol L7 chuẩn (HTTP/HTTPS) vốn giàu tính năng và tương thích rộng." } },
    { situation: { en: "You want to route requests based on URL paths like /api or /login, or by headers, cookies and hostnames.", vi: "Bạn muốn định tuyến request theo URL path như /api hay /login, hoặc theo header, cookie và hostname." }, answer: { en: "Layer 7 load balancer (content-based routing)", vi: "Load balancer Layer 7 (định tuyến theo nội dung)" }, why: { en: "Only an L7 LB reads application content (path/host/header/cookie); an L4 LB sees only IP and port.", vi: "Chỉ LB L7 đọc được nội dung ứng dụng (path/host/header/cookie); LB L4 chỉ thấy IP và port." } },
  ],
  slideLink: SLIDE,
  title: {
    en: "Getting Started with Key Load Balancing Concepts",
    vi: "Bắt đầu với các khái niệm cốt lõi về cân bằng tải",
  },
  summary: {
    en: "Before load balancing, understand how computers communicate across three key layers: the network layer (Layer 3, transfers bits with IP — unreliable), the transport layer (Layer 4, ensures bits arrive — TCP/TLS for reliability, UDP for speed) and the application layer (Layer 7, where apps live — HTTP/HTTPS, SMTP, FTP). Different applications have different needs: gaming/live streams favour Layer 4 + UDP (ultra-fast, tolerate small loss); database connections favour Layer 4 + TCP/TLS (fast AND reliable); web/email need Layer 7 standard protocols. This maps directly onto load balancing. Layer 4 load balancing routes only on IP + port — fast, low overhead, no understanding of app content (databases, gaming, streams). Layer 7 load balancing works at the application layer and routes on URL path, host, headers or cookies — intelligent, flexible, but slightly slower (web apps, REST APIs).",
    vi: "Trước khi học cân bằng tải, cần hiểu máy tính giao tiếp qua ba tầng quan trọng: tầng mạng (Layer 3, truyền bit bằng IP — không tin cậy), tầng vận chuyển (Layer 4, đảm bảo bit tới nơi — TCP/TLS để tin cậy, UDP để nhanh) và tầng ứng dụng (Layer 7, nơi ứng dụng nằm — HTTP/HTTPS, SMTP, FTP). Mỗi ứng dụng có nhu cầu khác nhau: game/live stream ưu tiên Layer 4 + UDP (cực nhanh, chấp nhận mất ít gói); kết nối database ưu tiên Layer 4 + TCP/TLS (nhanh VÀ tin cậy); web/email cần protocol chuẩn ở Layer 7. Điều này ánh xạ trực tiếp sang cân bằng tải. Cân bằng tải Layer 4 chỉ định tuyến theo IP + port — nhanh, ít overhead, không hiểu nội dung ứng dụng (database, game, stream). Cân bằng tải Layer 7 hoạt động ở tầng ứng dụng, định tuyến theo URL path, host, header hay cookie — thông minh, linh hoạt nhưng chậm hơn chút (web app, REST API).",
  },
  simpleExplain: {
    en: `Think about mailing a package across the country. Three teams do the work.

The bottom team just drives the trucks and carries the box (Layer 3). They move it, but they don't promise it arrives, and they don't care what's inside. The middle team is about delivery promises (Layer 4): one option (TCP) keeps re-sending until the box truly arrives, super reliable; another option (UDP) just throws it on the truck fast and doesn't fuss if a tiny piece is missing, which is great for live games where speed matters more than perfection. The top team reads what's actually inside and acts on it (Layer 7), like a smart receptionist who opens the envelope and sends "this is for the kitchen" vs "this is for the office" to the right place.

A load balancer is a traffic director splitting visitors among many servers. A "Layer 4" director is fast but blind: it only looks at the address on the outside. A "Layer 7" director is smarter: it reads the request (like the page you asked for) and sends /login and /api to different servers, at the cost of being a touch slower.`,
    vi: `Hãy nghĩ tới việc gửi một bưu kiện đi xa. Có ba đội cùng làm việc.

Đội dưới cùng chỉ lái xe và chở thùng hàng (Layer 3). Họ chuyển đi, nhưng không hứa là tới nơi, và cũng chẳng quan tâm bên trong là gì. Đội ở giữa lo chuyện cam kết giao hàng (Layer 4): một kiểu (TCP) cứ gửi lại tới khi thùng thực sự tới nơi, rất đáng tin; kiểu kia (UDP) thì quăng lên xe cho nhanh, mất một mẩu nhỏ cũng không sao, rất hợp với game online nơi tốc độ quan trọng hơn sự hoàn hảo. Đội trên cùng đọc xem thật ra bên trong là gì rồi xử lý (Layer 7), như một lễ tân thông minh mở phong bì ra và chuyển "cái này cho bếp" hay "cái này cho văn phòng" tới đúng chỗ.

Load balancer là người điều phối, chia khách tới nhiều máy chủ. Người điều phối "Layer 4" thì nhanh nhưng mù: chỉ nhìn địa chỉ bên ngoài. Người điều phối "Layer 7" thông minh hơn: đọc được nội dung yêu cầu (như trang bạn muốn vào) rồi gửi /login và /api tới các máy khác nhau, đổi lại là chậm hơn một chút.`,
  },
  deepDive: {
    what: {
      en: "This section is about how computers talk across three key layers and how that maps onto load balancing. Layer 3 (network) moves raw bits with IP but is unreliable; Layer 4 (transport) makes delivery reliable or fast with TCP/TLS or UDP; Layer 7 (application) is where apps live with HTTP/HTTPS, SMTP and FTP. A load balancer can operate at Layer 4 (route on IP and port) or Layer 7 (route on the request content).",
      vi: "Section này nói về cách máy tính giao tiếp qua ba tầng quan trọng và cách điều đó ánh xạ sang cân bằng tải. Layer 3 (mạng) chuyển bit thô bằng IP nhưng không tin cậy; Layer 4 (vận chuyển) làm việc giao tới nơi tin cậy hoặc nhanh bằng TCP/TLS hoặc UDP; Layer 7 (ứng dụng) là nơi ứng dụng nằm với HTTP/HTTPS, SMTP và FTP. Một load balancer có thể hoạt động ở Layer 4 (định tuyến theo IP và port) hoặc Layer 7 (định tuyến theo nội dung request).",
    },
    why: {
      en: "If you don't understand the layers you can't pick the right protocol or the right load balancer, and you may sacrifice speed or reliability by accident. The layer choice is a deliberate trade-off: Layer 4 gives minimal overhead and the fastest path, while Layer 7 gives intelligent, content-aware routing at a slightly higher cost. Knowing this lets you match each workload to what it actually needs.",
      vi: "Nếu không hiểu các tầng bạn không thể chọn đúng protocol hay đúng load balancer, và có thể vô tình hy sinh tốc độ hoặc độ tin cậy. Việc chọn tầng là một đánh đổi có chủ ý: Layer 4 cho ít overhead và đường nhanh nhất, còn Layer 7 cho định tuyến thông minh hiểu nội dung với chi phí cao hơn chút. Hiểu điều này giúp bạn khớp mỗi workload với đúng nhu cầu thật của nó.",
    },
    when: {
      en: "Choose Layer 4 when you need ultra-low latency or non-HTTP traffic (databases, gaming, live streams) and you route only on IP and port. Choose Layer 7 when you must route by URL path, host, header or cookie (web apps, REST APIs). Do NOT use a Layer 4 LB if you need content-based routing, and do NOT pay the Layer 7 overhead when simple IP/port forwarding is enough.",
      vi: "Chọn Layer 4 khi cần độ trễ cực thấp hoặc lưu lượng không phải HTTP (database, game, live stream) và bạn chỉ định tuyến theo IP và port. Chọn Layer 7 khi phải định tuyến theo URL path, host, header hay cookie (web app, REST API). KHÔNG dùng LB Layer 4 nếu cần định tuyến theo nội dung, và ĐỪNG chịu overhead của Layer 7 khi forward đơn giản theo IP/port là đủ.",
    },
    how: {
      en: "Match the workload to a layer and protocol: reliable transfer uses TCP, encrypted uses TLS, fast-with-tolerable-loss uses UDP, and standard web/email/file use HTTP(S)/SMTP/FTP. Then pick the matching LB: a Layer 4 LB forwards based only on IP and port, while a Layer 7 LB inspects the request and sends, say, /api and /login to different back-ends. The rule of thumb: keyword 'latency/low overhead' means L4, keyword 'route by path/header' means L7.",
      vi: "Khớp workload với một tầng và protocol: truyền tin cậy dùng TCP, mã hoá dùng TLS, nhanh-chấp-nhận-mất-gói dùng UDP, và web/email/file chuẩn dùng HTTP(S)/SMTP/FTP. Rồi chọn LB tương ứng: LB Layer 4 forward chỉ theo IP và port, còn LB Layer 7 đọc request và gửi, ví dụ, /api và /login tới các back-end khác nhau. Quy tắc nhanh: từ khoá 'độ trễ/ít overhead' là L4, từ khoá 'định tuyến theo path/header' là L7.",
    },
    examples: [
      { en: "A live multiplayer game uses Layer 4 + UDP because low latency matters more than a few lost packets.", vi: "Một game nhiều người chơi trực tiếp dùng Layer 4 + UDP vì độ trễ thấp quan trọng hơn vài gói bị mất." },
      { en: "Database connections use Layer 4 + TCP because they need both speed and guaranteed, retried delivery.", vi: "Kết nối database dùng Layer 4 + TCP vì cần cả tốc độ lẫn giao tới nơi đảm bảo, có thử lại." },
      { en: "A website sends /api requests to the API servers and /login requests to the auth servers via a Layer 7 LB.", vi: "Một website gửi request /api tới server API và request /login tới server auth qua một LB Layer 7." },
      { en: "HTTPS is just HTTP (L7) running over TLS (L4), so the encryption comes from the transport layer underneath.", vi: "HTTPS chỉ là HTTP (L7) chạy trên TLS (L4), nên việc mã hoá đến từ tầng vận chuyển bên dưới." },
      { en: "A Layer 4 LB cannot route by hostname a.site.com vs b.site.com because it never reads the request content.", vi: "Một LB Layer 4 không thể định tuyến theo hostname a.site.com vs b.site.com vì nó không bao giờ đọc nội dung request." },
    ],
  },
  objectives: [
    { en: "Describe the three key layers (network L3, transport L4, application L7) and their job.", vi: "Mô tả ba tầng quan trọng (mạng L3, vận chuyển L4, ứng dụng L7) và vai trò của mỗi tầng." },
    { en: "Map protocols to layers: IP (L3); TCP/TLS/UDP (L4); HTTP/HTTPS/SMTP/FTP (L7).", vi: "Ánh xạ protocol vào tầng: IP (L3); TCP/TLS/UDP (L4); HTTP/HTTPS/SMTP/FTP (L7)." },
    { en: "Choose the right layer + protocol from an application's needs (speed vs reliability vs features).", vi: "Chọn đúng tầng + protocol từ nhu cầu ứng dụng (nhanh vs tin cậy vs giàu tính năng)." },
    { en: "Explain Layer 4 vs Layer 7 load balancing and when to use each.", vi: "Giải thích cân bằng tải Layer 4 vs Layer 7 và khi nào dùng mỗi loại." },
    { en: "Know L4 routes on IP+port (fast); L7 routes on path/host/header/cookie (intelligent).", vi: "Biết L4 định tuyến theo IP+port (nhanh); L7 định tuyến theo path/host/header/cookie (thông minh)." },
  ],
  keyConcepts: [
    { term: "Network layer (L3)", en: "Transfers the actual bits across the internet as packets, using IP (Internet Protocol). Unreliable — does NOT verify successful delivery.", vi: "Truyền các bit thực tế qua internet dưới dạng packet, dùng IP (Internet Protocol). Không tin cậy — KHÔNG kiểm tra việc truyền có thành công không." },
    { term: "Transport layer (L4)", en: "Ensures bits arrive correctly. TCP/TLS = reliable (retries on failure); TLS also encrypts. UDP = ultra-fast, minimal overhead, tolerates small loss.", vi: "Đảm bảo bit tới nơi chính xác. TCP/TLS = tin cậy (thử lại khi lỗi); TLS còn mã hoá. UDP = cực nhanh, ít overhead, chấp nhận mất ít gói." },
    { term: "Application layer (L7)", en: "Where your application sits. Feature-rich but slightly slower. Protocols: HTTP/HTTPS (web), SMTP (email), FTP (file transfer).", vi: "Nơi ứng dụng của bạn nằm. Giàu tính năng nhưng chậm hơn chút. Protocol: HTTP/HTTPS (web), SMTP (email), FTP (truyền file)." },
    { term: "TCP vs UDP", en: "TCP = Transmission Control Protocol, reliable with retries. UDP = User Datagram Protocol, fast with small acceptable loss. TLS = secure (encrypted) TCP.", vi: "TCP = Transmission Control Protocol, tin cậy có thử lại. UDP = User Datagram Protocol, nhanh với mất gói nhỏ chấp nhận được. TLS = TCP bảo mật (mã hoá)." },
    { term: "Layer 4 load balancing", en: "Operates at transport layer. Routes only on source/destination IP and port. Fast, low overhead, NO understanding of app content. Use: databases, gaming, live streams.", vi: "Hoạt động ở tầng vận chuyển. Chỉ định tuyến theo IP nguồn/đích và port. Nhanh, ít overhead, KHÔNG hiểu nội dung ứng dụng. Dùng: database, game, live stream." },
    { term: "Layer 7 load balancing", en: "Operates at application layer. Routes on URL path, host, headers, cookies — intelligent content-based routing. Slightly slower. Use: web apps, REST APIs.", vi: "Hoạt động ở tầng ứng dụng. Định tuyến theo URL path, host, header, cookie — định tuyến thông minh theo nội dung. Chậm hơn chút. Dùng: web app, REST API." },
    { term: "Content-based routing", en: "An L7 capability: send /api and /login to different back-end services, or route by hostname (a.example.com vs b.example.com).", vi: "Năng lực của L7: gửi /api và /login tới các back-end khác nhau, hoặc định tuyến theo hostname (a.example.com vs b.example.com)." },
  ],
  handsOn: [
    { en: "Conceptual: be able to draw the 3 layers and which protocol/LB type maps to each.", vi: "Khái niệm: vẽ được 3 tầng và protocol/loại LB nào ứng với mỗi tầng.", cmd: "# L3 IP | L4 TCP/TLS/UDP | L7 HTTP/HTTPS/SMTP/FTP" },
    { en: "Scenario: ultra-fast comms, minimal overhead → communicate at L4 (transport).", vi: "Tình huống: giao tiếp cực nhanh, ít overhead → giao tiếp ở L4 (vận chuyển).", cmd: "# Layer 4 (transport), minimal overhead" },
    { en: "Scenario: live gaming, latency critical, small loss OK → L4 + UDP.", vi: "Tình huống: game live, độ trễ quan trọng, mất gói nhỏ OK → L4 + UDP.", cmd: "# Layer 4 + UDP" },
    { en: "Scenario: route by /api vs /login or by headers/cookies/host → Layer 7 LB.", vi: "Tình huống: định tuyến theo /api vs /login hoặc theo header/cookie/host → LB Layer 7.", cmd: "# Layer 7 load balancer (content-based routing)" },
  ],
  examTips: [
    { en: "Keyword → layer: 'ultra-fast / low overhead / latency critical' = Layer 4; 'route by URL path / header / cookie / host' = Layer 7.", vi: "Từ khoá → tầng: 'cực nhanh / ít overhead / độ trễ quan trọng' = Layer 4; 'định tuyến theo URL path / header / cookie / host' = Layer 7." },
    { en: "Protocol picks: reliable = TCP/TLS; secure+encrypted = TLS; fast with tolerable loss = UDP; standard web/email/file = HTTP(S)/SMTP/FTP.", vi: "Chọn protocol: tin cậy = TCP/TLS; bảo mật+mã hoá = TLS; nhanh chấp nhận mất gói = UDP; web/email/file chuẩn = HTTP(S)/SMTP/FTP." },
    { en: "Trap: a Layer 4 LB has NO understanding of application content — it cannot route by URL path or header. That requires Layer 7.", vi: "Bẫy: LB Layer 4 KHÔNG hiểu nội dung ứng dụng — không thể định tuyến theo URL path hay header. Việc đó cần Layer 7." },
    { en: "Database connections want both speed and reliability → L4 + TCP/TLS (not UDP).", vi: "Kết nối database cần cả nhanh và tin cậy → L4 + TCP/TLS (không phải UDP)." },
  ],
  mindmap: {
    en: `# Load Balancing Concepts
## Layers
- Network L3: transfer bits (IP), unreliable
- Transport L4: ensure delivery
  - TCP/TLS = reliable (+ TLS encrypts)
  - UDP = fast, small loss OK
- Application L7: apps live here
  - HTTP/HTTPS, SMTP, FTP
## App needs
- Gaming/streams → L4 + UDP
- Database conn → L4 + TCP/TLS
- Web/email → L7 standard protocols
## Layer 4 LB
- Routes on IP + port only
- Fast, low overhead
- No app content understanding
- DBs, gaming, streams
## Layer 7 LB
- Routes on path/host/header/cookie
- Intelligent + flexible
- Slightly slower
- Web apps, REST APIs`,
    vi: `# Khái niệm cân bằng tải
## Tầng
- Network L3: truyền bit (IP), không tin cậy
- Transport L4: đảm bảo giao tới nơi
  - TCP/TLS = tin cậy (+ TLS mã hoá)
  - UDP = nhanh, mất ít gói OK
- Application L7: ứng dụng nằm ở đây
  - HTTP/HTTPS, SMTP, FTP
## Nhu cầu ứng dụng
- Game/stream → L4 + UDP
- Kết nối database → L4 + TCP/TLS
- Web/email → protocol chuẩn L7
## Layer 4 LB
- Chỉ định tuyến theo IP + port
- Nhanh, ít overhead
- Không hiểu nội dung ứng dụng
- Database, game, stream
## Layer 7 LB
- Định tuyến theo path/host/header/cookie
- Thông minh + linh hoạt
- Chậm hơn chút
- Web app, REST API`,
  },
  quiz: [
    {
      q: { en: "An app needs ultra-fast communication with minimal processing overhead. Which layer should it communicate at?", vi: "Ứng dụng cần giao tiếp cực nhanh với ít overhead xử lý. Nên giao tiếp ở tầng nào?" },
      options: [
        { en: "Application layer (L7)", vi: "Tầng ứng dụng (L7)" },
        { en: "Transport layer (L4)", vi: "Tầng vận chuyển (L4)" },
        { en: "Network layer (L3)", vi: "Tầng mạng (L3)" },
        { en: "Session layer", vi: "Tầng phiên" },
      ],
      answer: 1,
      explain: { en: "Transport layer (L4) has minimal overhead and faster processing; L7 is feature-rich but slower.", vi: "Tầng vận chuyển (L4) ít overhead và xử lý nhanh hơn; L7 giàu tính năng nhưng chậm hơn." },
    },
    {
      q: { en: "You must route requests to different back-ends based on URL paths like /api and /login. Which load balancer?", vi: "Bạn cần định tuyến request tới các back-end khác nhau theo URL path như /api và /login. Dùng load balancer nào?" },
      options: [
        { en: "Layer 4 load balancer", vi: "Load balancer Layer 4" },
        { en: "Layer 7 load balancer", vi: "Load balancer Layer 7" },
        { en: "Layer 3 router", vi: "Router Layer 3" },
        { en: "A UDP proxy", vi: "Một UDP proxy" },
      ],
      answer: 1,
      explain: { en: "Content-based routing on path/host/header/cookie requires a Layer 7 (application) load balancer.", vi: "Định tuyến theo nội dung path/host/header/cookie cần load balancer Layer 7 (ứng dụng)." },
    },
    {
      q: { en: "A live gaming app needs critical latency and can tolerate small packet loss. Best layer + protocol?", vi: "Một app game live cần độ trễ tới hạn và chấp nhận mất gói nhỏ. Tầng + protocol tốt nhất?" },
      options: [
        { en: "L7 + HTTPS", vi: "L7 + HTTPS" },
        { en: "L4 + TCP", vi: "L4 + TCP" },
        { en: "L4 + UDP", vi: "L4 + UDP" },
        { en: "L3 + IP", vi: "L3 + IP" },
      ],
      answer: 2,
      explain: { en: "Latency critical → transport L4; small loss acceptable → UDP (ultra-fast, minimal overhead).", vi: "Độ trễ tới hạn → L4 vận chuyển; mất gói nhỏ chấp nhận được → UDP (cực nhanh, ít overhead)." },
    },
    {
      q: { en: "Which is TRUE about a Layer 4 load balancer?", vi: "Điều nào ĐÚNG về load balancer Layer 4?" },
      options: [
        { en: "It routes based on HTTP headers and cookies", vi: "Định tuyến theo HTTP header và cookie" },
        { en: "It understands application content", vi: "Nó hiểu nội dung ứng dụng" },
        { en: "It routes only on IP and port, with low overhead", vi: "Chỉ định tuyến theo IP và port, ít overhead" },
        { en: "It is always slower than Layer 7", vi: "Luôn chậm hơn Layer 7" },
      ],
      answer: 2,
      explain: { en: "L4 routes only on IP+port and has no understanding of app content; it is fast with low overhead.", vi: "L4 chỉ định tuyến theo IP+port và không hiểu nội dung ứng dụng; nó nhanh, ít overhead." },
    },
  ],
  flashcards: [
    { front: { en: "Three key network layers", vi: "Ba tầng mạng quan trọng" }, back: { en: "L3 network (IP), L4 transport (TCP/TLS/UDP), L7 application (HTTP/SMTP/FTP)", vi: "L3 mạng (IP), L4 vận chuyển (TCP/TLS/UDP), L7 ứng dụng (HTTP/SMTP/FTP)" } },
    { front: { en: "TCP vs UDP", vi: "TCP vs UDP" }, back: { en: "TCP = reliable (retries); UDP = fast, tolerates small loss", vi: "TCP = tin cậy (thử lại); UDP = nhanh, chấp nhận mất ít gói" } },
    { front: { en: "What is TLS?", vi: "TLS là gì?" }, back: { en: "Secure, encrypted version of TCP; HTTPS uses TLS underneath", vi: "Phiên bản TCP bảo mật, mã hoá; HTTPS dùng TLS bên dưới" } },
    { front: { en: "Layer 4 load balancing", vi: "Cân bằng tải Layer 4" }, back: { en: "Routes on IP+port only; fast, low overhead; DBs/gaming/streams", vi: "Chỉ định tuyến theo IP+port; nhanh, ít overhead; DB/game/stream" } },
    { front: { en: "Layer 7 load balancing", vi: "Cân bằng tải Layer 7" }, back: { en: "Routes on path/host/header/cookie; intelligent; web apps/REST APIs", vi: "Định tuyến theo path/host/header/cookie; thông minh; web app/REST API" } },
    { front: { en: "Why route DB connections at L4 + TCP?", vi: "Vì sao định tuyến kết nối DB ở L4 + TCP?" }, back: { en: "Need both high speed (L4) and reliable transfer (TCP/TLS)", vi: "Cần cả tốc độ cao (L4) và truyền tin cậy (TCP/TLS)" } },
  ],
  comparison: {
    title: { en: "Layer 4 vs Layer 7 Load Balancing", vi: "Cân bằng tải Layer 4 vs Layer 7" },
    columns: [
      { en: "Aspect", vi: "Khía cạnh" },
      { en: "Layer 4 (transport)", vi: "Layer 4 (vận chuyển)" },
      { en: "Layer 7 (application)", vi: "Layer 7 (ứng dụng)" },
    ],
    rows: [
      { cells: [{ en: "Routes based on", vi: "Định tuyến theo" }, { en: "Source/destination IP + port", vi: "IP nguồn/đích + port" }, { en: "URL path, host, headers, cookies", vi: "URL path, host, header, cookie" }] },
      { cells: [{ en: "App content awareness", vi: "Hiểu nội dung ứng dụng" }, { en: "None", vi: "Không" }, { en: "Yes (intelligent)", vi: "Có (thông minh)" }] },
      { cells: [{ en: "Speed / overhead", vi: "Tốc độ / overhead" }, { en: "Very fast, low overhead", vi: "Rất nhanh, ít overhead" }, { en: "Slightly slower", vi: "Chậm hơn chút" }] },
      { cells: [{ en: "Typical protocols", vi: "Protocol điển hình" }, { en: "TCP, UDP, TLS/SSL", vi: "TCP, UDP, TLS/SSL" }, { en: "HTTP, HTTPS", vi: "HTTP, HTTPS" }] },
      { cells: [{ en: "Use cases", vi: "Trường hợp dùng" }, { en: "Databases, gaming, live streams", vi: "Database, game, live stream" }, { en: "Web apps, REST APIs", vi: "Web app, REST API" }] },
    ],
  },
};
