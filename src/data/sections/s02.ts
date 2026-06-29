import type { Section } from "../../types";

const SLIDE =
  "https://github.com/in28minutes/course-material/raw/main/14-google-certified-professional-cloud-developer/Course-Presentation-GoogleCloudProfessionalCloudDeveloper-v2.pdf";

export const s02: Section = {
  id: "02-introduction-to-cloud-and-google-cloud",
  number: "02",
  group: "fundamentals",
  videoCount: 10,
  estMinutes: 60,
  slideNotes: [
    { topic: { en: "How a website request works (4 steps)", vi: "Một request web hoạt động thế nào (4 bước)" }, detail: { en: "Browser sends a request to the server, the server processes it and prepares a response, sends the response back, then the browser displays it. This client-server round trip is the basic model behind every web app.", vi: "Browser gửi request tới server, server xử lý và chuẩn bị response, gửi response về, rồi browser hiển thị cho người dùng. Vòng client-server này là mô hình cơ bản của mọi web app." } },
    { topic: { en: "Client vs Server roles", vi: "Vai trò Client vs Server" }, detail: { en: "The server is the PROVIDER (e.g. the in28minutes web server); the client is the REQUESTER (e.g. the browser). Servers serve websites (HTML, images, video), files (documents, backups) and emails.", vi: "Server là bên CUNG CẤP (vd web server in28minutes); client là bên YÊU CẦU (vd browser). Server phục vụ website (HTML, ảnh, video), file (tài liệu, backup) và email." } },
    { topic: { en: "Peak-load provisioning wastes resources", vi: "Cấp phát theo tải đỉnh gây lãng phí" }, detail: { en: "A shopping site has uneven demand (holidays/sales spike, quiet otherwise). The traditional fix is to buy enough servers for peak usage, so most servers sit idle during low demand — wasted money.", vi: "Trang mua sắm có nhu cầu không đều (lễ/sale tăng vọt, lúc khác vắng). Cách truyền thống là mua đủ server cho lúc đỉnh, nên phần lớn server nằm không khi nhu cầu thấp — lãng phí tiền." } },
    { topic: { en: "Over-provisioning risk for startups", vi: "Rủi ro mua dư cho startup" }, detail: { en: "If users jump from 1,000 to 1 million overnight, servers take time to buy and install. Buying in advance (over-provisioning) risks expensive hardware sitting unused if the growth never comes.", vi: "Nếu người dùng nhảy từ 1.000 lên 1 triệu sau một đêm, server cần thời gian mua và lắp. Mua trước (over-provisioning) có rủi ro phần cứng đắt tiền nằm không nếu tăng trưởng không xảy ra." } },
    { topic: { en: "Cloud is not magic", vi: "Cloud không phải phép màu" }, detail: { en: "The slide stresses: cloud is just someone else's infrastructure (servers) that you rent on demand. The key shift is renting instead of buying — \"why buy when you can rent?\"", vi: "Slide nhấn mạnh: cloud chỉ là hạ tầng (server) của người khác mà bạn thuê theo nhu cầu. Điểm mấu chốt là thuê thay vì mua — \"sao phải mua khi có thể thuê?\"" } },
    { topic: { en: "Insurance company 30/70 example", vi: "Ví dụ công ty bảo hiểm 30/70" }, detail: { en: "An insurance company spending 30% effort on infrastructure and 70% on core business should offload the infrastructure (undifferentiated heavy lifting) to cloud, freeing it to improve premium calculation or fraud detection with AI.", vi: "Công ty bảo hiểm tốn 30% công sức cho hạ tầng và 70% cho nghiệp vụ cốt lõi nên đẩy phần hạ tầng (việc nặng không tạo khác biệt) lên cloud, để tập trung cải thiện tính phí bảo hiểm hoặc phát hiện gian lận bằng AI." } },
    { topic: { en: "Availability as a key term", vi: "Availability là thuật ngữ trọng tâm" }, detail: { en: "Availability = whether applications are up when users need them. The healthcare 24x7 scenario (access even during maintenance/failures) maps to high availability, a distinct concept from elasticity or latency.", vi: "Availability = ứng dụng có sẵn sàng khi người dùng cần hay không. Kịch bản y tế 24x7 (truy cập kể cả khi bảo trì/sự cố) ánh xạ tới high availability, một khái niệm riêng so với elasticity hay latency." } },
    { topic: { en: "Google's private fiber network", vi: "Mạng cáp quang riêng của Google" }, detail: { en: "Google owns one of the world's largest private fiber-optic networks, so your data travels on Google's own \"internet\" for faster, more secure connections — a concrete differentiator beyond the service catalog.", vi: "Google sở hữu một trong những mạng cáp quang riêng lớn nhất thế giới, nên dữ liệu của bạn đi trên \"internet\" riêng của Google để kết nối nhanh và an toàn hơn — một điểm khác biệt cụ thể ngoài danh mục dịch vụ." } },
  ],
  scenarios: [
    { situation: { en: "A product team provisions infrastructure in minutes to test new features and release updates faster.", vi: "Một nhóm sản phẩm cấp phát hạ tầng trong vài phút để thử tính năng mới và ra bản cập nhật nhanh hơn." }, answer: { en: "Agility", vi: "Agility (nhanh nhẹn)" }, why: { en: "The focus is on speed — provisioning in minutes lets the team move fast and go to market faster, which is exactly agility.", vi: "Trọng tâm là tốc độ — cấp phát trong vài phút giúp nhóm làm nhanh và ra thị trường sớm hơn, đó chính là agility." } },
    { situation: { en: "A healthcare application must let patients access services 24x7, even during maintenance or failures.", vi: "Một ứng dụng y tế phải cho bệnh nhân truy cập 24x7, kể cả khi bảo trì hoặc gặp sự cố." }, answer: { en: "(High) Availability", vi: "Availability (sẵn sàng cao)" }, why: { en: "Being usable all the time, even during maintenance or failure, is the definition of high availability — the opposite of a single point of failure.", vi: "Luôn dùng được kể cả khi bảo trì hay sự cố chính là định nghĩa của high availability — ngược với single point of failure." } },
    { situation: { en: "A SaaS company deploys its application in multiple regions to serve customers worldwide with low latency.", vi: "Một công ty SaaS triển khai ứng dụng ở nhiều region để phục vụ khách hàng toàn cầu với độ trễ thấp." }, answer: { en: "Geo-distribution / global reach", vi: "Geo-distribution / phủ toàn cầu" }, why: { en: "Distributing the app across geographies gives global reach and lets each user be served from a nearby region.", vi: "Phân tán ứng dụng qua nhiều vùng địa lý cho phủ toàn cầu và để mỗi người dùng được phục vụ từ region gần họ." } },
    { situation: { en: "A media streaming platform serves videos from the location closest to each user for faster playback.", vi: "Một nền tảng streaming phát video từ vị trí gần mỗi người dùng nhất để phát mượt hơn." }, answer: { en: "Low latency", vi: "Độ trễ thấp (low latency)" }, why: { en: "Serving from a location near the user shortens the distance data travels, reducing latency and speeding up playback.", vi: "Phục vụ từ vị trí gần người dùng rút ngắn quãng đường dữ liệu đi, giảm độ trễ và phát nhanh hơn." } },
    { situation: { en: "A cloud provider buys hardware in massive quantities and offers low prices to customers.", vi: "Một nhà cung cấp cloud mua phần cứng số lượng cực lớn và đưa ra giá thấp cho khách hàng." }, answer: { en: "Economies of scale", vi: "Lợi thế quy mô (economies of scale)" }, why: { en: "Buying in huge quantities lowers cost per unit, and providers pass those savings on as lower prices.", vi: "Mua số lượng cực lớn làm giảm chi phí mỗi đơn vị, và nhà cung cấp chia sẻ lại bằng giá thấp hơn." } },
    { situation: { en: "An insurance company focuses on fraud detection and customer experience while the cloud provider manages the infrastructure.", vi: "Một công ty bảo hiểm tập trung phát hiện gian lận và trải nghiệm khách hàng, để nhà cung cấp cloud lo hạ tầng." }, answer: { en: "Avoiding undifferentiated heavy lifting", vi: "Tránh việc nặng không tạo khác biệt" }, why: { en: "Managing infrastructure adds no differentiation for an insurer; delegating it to the cloud frees the business to focus on what makes it unique.", vi: "Quản lý hạ tầng không tạo khác biệt cho công ty bảo hiểm; giao việc đó cho cloud giúp doanh nghiệp tập trung vào điều độc đáo của mình." } },
  ],
  slideLink: SLIDE,
  title: {
    en: "Introduction to Cloud and Google Cloud",
    vi: "Giới thiệu Cloud và Google Cloud",
  },
  summary: {
    en: "Why enterprises moved from their own data centers to the cloud. A server is a powerful computer that provides services; running real apps needs thousands of servers, and managing your own data center means high upfront cost (CAPEX), a dedicated ops team, guessing capacity ahead of time, and slow geographic expansion. The cloud solves this by letting you RENT infrastructure on-demand, pay-as-you-go, and scale elastically. Google Cloud runs on the same infrastructure and private fiber network as Search, Gmail and YouTube, and is regarded as a leader in data and AI.",
    vi: "Vì sao doanh nghiệp chuyển từ data center riêng sang cloud. Server là máy tính mạnh cung cấp dịch vụ; chạy ứng dụng thật cần hàng nghìn server, và tự quản lý data center kéo theo: chi phí trả trước lớn (CAPEX), cần đội vận hành riêng, phải đoán công suất trước, và mở rộng địa lý rất chậm. Cloud giải quyết bằng cách cho THUÊ hạ tầng theo nhu cầu, trả theo mức dùng, co giãn linh hoạt. Google Cloud chạy trên cùng hạ tầng và mạng cáp quang riêng của Search, Gmail, YouTube — được xem là dẫn đầu về dữ liệu và AI.",
  },
  simpleExplain: {
    en: `Think about electricity at home. You do not build your own power plant in the backyard - you just plug in and pay only for what you use. The cloud is the same idea, but for computers.

A "server" is just a powerful computer that does work for other people, like answering a website. Big apps need thousands of these. If a company buys and runs all those computers itself, it is like building your own power plant: huge cost upfront, a whole team to babysit it, and you have to guess how big to build before you know how many customers will show up.

The cloud fixes this by letting you RENT computers by the hour instead of buying them. Busy night? Rent more. Quiet day? Give them back. You only pay for what you actually use.

Google Cloud is special because it runs on the same machines and private cables that power Google Search, Gmail and YouTube, so it is fast, reliable, and strong at data and AI.`,
    vi: `Hãy nghĩ về điện ở nhà. Bạn không tự xây nhà máy điện sau vườn — bạn chỉ cắm phích vào và trả tiền theo lượng dùng. Cloud cũng dùng ý tưởng đó, nhưng dành cho máy tính.

"Server" chỉ là một máy tính mạnh làm việc phục vụ người khác, ví dụ trả về một trang web. Các app lớn cần hàng nghìn cái như vậy. Nếu công ty tự mua và tự vận hành tất cả, nó giống như tự xây nhà máy điện: tốn tiền khủng khiếp lúc đầu, cần cả một đội trông coi, và phải đoán trước xây to bao nhiêu khi chưa biết có bao nhiêu khách.

Cloud giải quyết bằng cách cho THUÊ máy tính theo giờ thay vì mua đứt. Tối đông khách? Thuê thêm. Ngày vắng? Trả lại. Bạn chỉ trả cho phần thực sự dùng.

Google Cloud đặc biệt vì nó chạy trên cùng những cỗ máy và đường cáp riêng nuôi Google Search, Gmail và YouTube, nên nó nhanh, ổn định, và mạnh về dữ liệu và AI.`,
  },
  deepDive: {
    what: {
      en: `Cloud computing means renting IT infrastructure (servers, storage, networking) on demand from a provider instead of buying and running your own data center. A server is just a powerful computer that provides services; real apps need thousands of them. Google Cloud is Google's cloud platform, running on the same infrastructure and private global fiber network that powers Search, Gmail and YouTube, and is a recognized leader in data and AI.`,
      vi: `Điện toán đám mây nghĩa là thuê hạ tầng CNTT (server, lưu trữ, mạng) theo nhu cầu từ một nhà cung cấp thay vì tự mua và tự vận hành data center. Server chỉ là một máy tính mạnh cung cấp dịch vụ; ứng dụng thật cần hàng nghìn cái. Google Cloud là nền tảng cloud của Google, chạy trên cùng hạ tầng và mạng cáp quang riêng toàn cầu nuôi Search, Gmail và YouTube, và được xem là dẫn đầu về dữ liệu và AI.`,
    },
    why: {
      en: `Owning a data center is painful: huge upfront cost (CAPEX), a dedicated ops team, guessing capacity in advance, and slow geographic expansion. The cloud replaces that with pay-as-you-go (OPEX), elasticity (scale up/down with demand), agility (provision in minutes), economies of scale, and freedom from undifferentiated heavy lifting so you focus on your core business. It also removes the single-point-of-failure risk of running everything yourself.`,
      vi: `Tự sở hữu data center rất khổ: chi phí trả trước khổng lồ (CAPEX), cần đội vận hành riêng, phải đoán công suất trước, và mở rộng địa lý chậm. Cloud thay thế bằng trả-theo-mức-dùng (OPEX), co giãn (tăng/giảm theo nhu cầu), nhanh nhẹn (cấp phát trong vài phút), lợi thế quy mô, và bỏ được việc nặng không tạo khác biệt để bạn tập trung vào nghiệp vụ cốt lõi. Nó cũng loại bỏ rủi ro điểm lỗi đơn khi tự chạy mọi thứ.`,
    },
    when: {
      en: `Choose the cloud when demand is uneven (sales spikes), when a startup may grow unpredictably, when you need global reach or high availability fast, or when infrastructure management is not your differentiator. Sticking with an own data center can still make sense for very steady, predictable workloads or strict legal constraints that forbid third-party hosting. The key shift to remember: rent instead of buy when usage is variable or uncertain.`,
      vi: `Chọn cloud khi nhu cầu không đều (đỉnh mùa sale), khi startup có thể tăng trưởng khó đoán, khi cần phủ toàn cầu hoặc sẵn sàng cao nhanh, hoặc khi quản lý hạ tầng không phải thế mạnh tạo khác biệt của bạn. Giữ data center riêng vẫn hợp lý với khối lượng công việc rất ổn định, dễ đoán hoặc ràng buộc pháp lý nghiêm cấm hosting bên thứ ba. Điểm mấu chốt cần nhớ: thuê thay vì mua khi mức dùng biến động hoặc bất định.`,
    },
    how: {
      en: `Sign up for a Google Cloud account (the free trial gives USD $300 credit and needs a card), then explore the service catalog in the Cloud Console (Compute, Storage, Databases, AI). Install and authenticate the gcloud CLI (gcloud init, gcloud auth login) to manage resources from the command line. Set a billing budget and alerts so you never overspend, then provision resources on demand and pay only for what you use.`,
      vi: `Đăng ký tài khoản Google Cloud (bản dùng thử cho 300 USD tín dụng và cần thẻ), rồi xem danh mục dịch vụ trong Cloud Console (Compute, Storage, Databases, AI). Cài và xác thực gcloud CLI (gcloud init, gcloud auth login) để quản lý tài nguyên từ dòng lệnh. Lập ngân sách và cảnh báo billing để không vượt chi, rồi cấp phát tài nguyên theo nhu cầu và chỉ trả cho phần dùng.`,
    },
    examples: [
      { en: `A product team provisions infrastructure in minutes to ship features faster — this is agility.`, vi: `Một nhóm sản phẩm cấp phát hạ tầng trong vài phút để ra tính năng nhanh hơn — đây là agility (nhanh nhẹn).` },
      { en: `Netflix adds thousands of servers Friday night and releases them Monday — this is elasticity / pay-as-you-go.`, vi: `Netflix thêm hàng nghìn server tối thứ Sáu rồi trả lại thứ Hai — đây là elasticity / trả theo mức dùng.` },
      { en: `A startup wants minimal initial cost and to pay more only as users grow — choose OPEX (cloud) over CAPEX (own data center).`, vi: `Một startup muốn chi phí ban đầu tối thiểu, chỉ trả thêm khi người dùng tăng — chọn OPEX (cloud) thay vì CAPEX (data center riêng).` },
      { en: `An insurance firm offloads infrastructure to the cloud and focuses on fraud detection — avoiding undifferentiated heavy lifting.`, vi: `Một công ty bảo hiểm đẩy hạ tầng lên cloud và tập trung phát hiện gian lận — tránh việc nặng không tạo khác biệt.` },
      { en: `A media platform serves video from the region nearest each viewer for smooth playback — low latency via geo-distribution.`, vi: `Một nền tảng media phát video từ region gần mỗi người xem nhất để mượt — độ trễ thấp nhờ phân tán địa lý.` },
    ],
  },
  objectives: [
    { en: "Explain what a server and a data center are, and the 4 needs of a data center (power, cooling, networking, security).", vi: "Giải thích server và data center là gì, và 4 nhu cầu của data center (điện, làm mát, mạng, bảo mật)." },
    { en: "List the pain points of owning a data center: high upfront cost, dedicated team, guessing capacity, geographic limits.", vi: "Liệt kê khó khăn khi tự sở hữu data center: chi phí trả trước cao, cần đội ngũ riêng, phải đoán công suất, giới hạn địa lý." },
    { en: "Define the 3 core cloud ideas: on-demand access, elasticity, pay-as-you-go.", vi: "Định nghĩa 3 ý tưởng cốt lõi của cloud: truy cập theo yêu cầu, co giãn, trả theo mức dùng." },
    { en: "Map cloud advantages to scenarios (elasticity, agility, geo-distribution, availability, economies of scale, no undifferentiated heavy lifting).", vi: "Gắn lợi ích cloud với tình huống (co giãn, nhanh nhẹn, phân tán địa lý, sẵn sàng, lợi thế quy mô, bỏ việc nặng không tạo khác biệt)." },
    { en: "Know why Google Cloud is distinctive (Google-scale infra, private fiber network, data & AI leadership).", vi: "Hiểu điểm khác biệt của Google Cloud (hạ tầng quy mô Google, mạng cáp quang riêng, dẫn đầu về dữ liệu & AI)." },
  ],
  keyConcepts: [
    { term: "Server", en: "A powerful computer that provides services (web, file, email, database). Each server has limits and is a single point of failure if used alone.", vi: "Máy tính mạnh cung cấp dịch vụ (web, file, email, database). Mỗi server có giới hạn và là điểm lỗi đơn nếu dùng một mình." },
    { term: "Data center", en: "A secure facility housing servers at massive scale. Needs 4 things: uninterrupted power, powerful cooling, high-speed networking, strong security.", vi: "Cơ sở an toàn chứa server quy mô lớn. Cần 4 thứ: nguồn điện liên tục, làm mát mạnh, mạng tốc độ cao, bảo mật chặt." },
    { term: "Elasticity", en: "Automatically increase/decrease resources based on demand. (Netflix scales up Friday night, releases Monday.)", vi: "Tự động tăng/giảm tài nguyên theo nhu cầu. (Netflix tăng tối thứ Sáu, trả lại thứ Hai.)" },
    { term: "Pay-as-you-go (OPEX)", en: "You only pay for what you use, like electricity. Moving to cloud trades CAPEX (buy upfront) for OPEX (pay rent).", vi: "Chỉ trả cho phần dùng, như điện. Lên cloud là đổi CAPEX (mua trước) lấy OPEX (trả tiền thuê)." },
    { term: "Agility", en: "Ability to move fast — provision infrastructure in minutes, ship features faster.", vi: "Khả năng làm nhanh — cấp phát hạ tầng trong vài phút, ra tính năng nhanh hơn." },
    { term: "Latency", en: "Time for a request to travel between user and server. Lower by serving from a region near the user.", vi: "Thời gian một yêu cầu đi giữa người dùng và server. Giảm bằng cách phục vụ từ region gần người dùng." },
    { term: "Economies of scale", en: "Buying in huge quantities lowers cost per unit; cloud providers pass savings to you.", vi: "Mua số lượng cực lớn làm giảm chi phí mỗi đơn vị; nhà cung cấp cloud chia sẻ lại cho bạn." },
    { term: "Undifferentiated heavy lifting", en: "Hard work (managing infra) that doesn't differentiate your business. Cloud removes it so you focus on what's unique.", vi: "Việc nặng (quản lý hạ tầng) không tạo khác biệt cho doanh nghiệp. Cloud bỏ nó đi để bạn tập trung vào thứ độc đáo." },
  ],
  handsOn: [
    { en: "Create a Google Cloud free-trial account (USD $300 free credit). You need personal details + a valid credit/debit card.", vi: "Tạo tài khoản dùng thử Google Cloud (300 USD tín dụng miễn phí). Cần thông tin cá nhân + thẻ tín dụng/ghi nợ hợp lệ.", cmd: "# Truy cập https://cloud.google.com → \"Get started for free\"" },
    { en: "Open Cloud Console and explore the service catalog (Compute, Storage, Databases, AI).", vi: "Mở Cloud Console và xem danh mục dịch vụ (Compute, Storage, Databases, AI).", cmd: "# https://console.cloud.google.com" },
    { en: "Install gcloud CLI and authenticate (you'll use this throughout the course).", vi: "Cài gcloud CLI và xác thực (sẽ dùng xuyên suốt khoá).", cmd: "gcloud init\ngcloud auth login" },
    { en: "Set up a billing budget + alert so you never overspend the free credit.", vi: "Lập ngân sách + cảnh báo billing để không vượt tín dụng miễn phí.", cmd: "# Console → Billing → Budgets & alerts → Create budget" },
  ],
  examTips: [
    { en: "Match the keyword to the concept: 'add/remove servers based on demand' = elasticity; 'pay only for use' = pay-as-you-go/OPEX; 'deploy to regions worldwide' = geo-distribution/global reach; 'always available' = availability.", vi: "Khớp từ khoá với khái niệm: 'thêm/bớt server theo nhu cầu' = elasticity; 'chỉ trả cho phần dùng' = pay-as-you-go/OPEX; 'triển khai nhiều region toàn cầu' = geo-distribution; 'luôn sẵn sàng' = availability." },
    { en: "CAPEX = upfront purchase (own data center). OPEX = renting (cloud). The exam loves this distinction.", vi: "CAPEX = mua trả trước (data center riêng). OPEX = thuê (cloud). Đề thi rất hay hỏi điểm này." },
    { en: "Single point of failure → answer is 'use multiple servers / high availability'.", vi: "Single point of failure → đáp án là 'dùng nhiều server / high availability'." },
  ],
  mindmap: {
    en: `# Cloud & Google Cloud
## Problem
- Server = powerful computer
- 1 server → limits + single point of failure
- Need 1000s of servers → Data center
- Data center needs: power, cooling, network, security
- Pain: CAPEX, ops team, guess capacity, geo limits
## Cloud = rent infra
- On-demand access
- Elasticity
- Pay-as-you-go (OPEX)
## Advantages
- Pay for use
- Economies of scale
- Stop guessing capacity
- Speed & agility
- Go global in minutes
- Avoid undifferentiated heavy lifting
## Google Cloud
- Same infra as Search/Gmail/YouTube
- Private global fiber network
- Leader in Data & AI
- $300 free trial`,
    vi: `# Cloud & Google Cloud
## Vấn đề
- Server = máy tính mạnh
- 1 server → giới hạn + single point of failure
- Cần hàng nghìn server → Data center
- Data center cần: điện, làm mát, mạng, bảo mật
- Khó khăn: CAPEX, đội vận hành, đoán công suất, giới hạn địa lý
## Cloud = thuê hạ tầng
- Truy cập theo yêu cầu
- Elasticity (co giãn)
- Pay-as-you-go (OPEX)
## Lợi ích
- Trả theo mức dùng
- Lợi thế quy mô
- Hết phải đoán công suất
- Tốc độ & nhanh nhẹn
- Phủ toàn cầu trong vài phút
- Tránh việc nặng không tạo khác biệt
## Google Cloud
- Cùng hạ tầng với Search/Gmail/YouTube
- Mạng cáp quang riêng toàn cầu
- Dẫn đầu về Data & AI
- Dùng thử miễn phí $300`,
  },
  comparison: {
    title: { en: "Own Data Center vs Cloud", vi: "Data center riêng vs Cloud" },
    columns: [
      { en: "Aspect", vi: "Tiêu chí" },
      { en: "Own Data Center", vi: "Data center riêng" },
      { en: "Cloud", vi: "Cloud" },
    ],
    rows: [
      { cells: [{ en: "Cost model", vi: "Mô hình chi phí" }, { en: "CAPEX – buy upfront", vi: "CAPEX – mua trước" }, { en: "OPEX – pay-as-you-go", vi: "OPEX – trả theo dùng" }] },
      { cells: [{ en: "Capacity", vi: "Công suất" }, { en: "Guess/peak provisioning", vi: "Đoán/cấp theo đỉnh" }, { en: "Elastic, on-demand", vi: "Co giãn, theo yêu cầu" }] },
      { cells: [{ en: "Time to provision", vi: "Thời gian cấp phát" }, { en: "Weeks–months", vi: "Vài tuần–tháng" }, { en: "Minutes", vi: "Vài phút" }] },
      { cells: [{ en: "Global reach", vi: "Phủ toàn cầu" }, { en: "Build DC per region", vi: "Xây DC từng vùng" }, { en: "Deploy to regions in minutes", vi: "Triển khai region trong vài phút" }] },
      { cells: [{ en: "Ops burden", vi: "Gánh nặng vận hành" }, { en: "Dedicated team", vi: "Đội ngũ riêng" }, { en: "Provider manages infra", vi: "Nhà cung cấp lo hạ tầng" }] },
    ],
  },
  quiz: [
    {
      q: { en: "Netflix adds thousands of servers on Friday night and releases them Monday morning. Which cloud concept is this?", vi: "Netflix thêm hàng nghìn server tối thứ Sáu rồi trả lại sáng thứ Hai. Đây là khái niệm cloud nào?" },
      options: [
        { en: "Elasticity", vi: "Elasticity (co giãn)" },
        { en: "Economies of scale", vi: "Lợi thế quy mô" },
        { en: "Undifferentiated heavy lifting", vi: "Việc nặng không khác biệt" },
        { en: "Latency", vi: "Độ trễ" },
      ],
      answer: 0,
      explain: { en: "Increasing/decreasing servers based on demand is elasticity.", vi: "Tăng/giảm server theo nhu cầu chính là elasticity." },
    },
    {
      q: { en: "A startup wants minimal initial cost and to pay more only as users grow. Which model?", vi: "Một startup muốn chi phí ban đầu tối thiểu và chỉ trả thêm khi người dùng tăng. Mô hình nào?" },
      options: [
        { en: "CAPEX – capital expenditure", vi: "CAPEX – chi phí vốn" },
        { en: "OPEX – pay-as-you-go", vi: "OPEX – trả theo mức dùng" },
        { en: "Peak load provisioning", vi: "Cấp phát theo tải đỉnh" },
        { en: "On-premises", vi: "Tại chỗ (on-prem)" },
      ],
      answer: 1,
      explain: { en: "Paying rent based on usage = OPEX / pay-as-you-go, ideal for startups.", vi: "Trả tiền theo mức dùng = OPEX / pay-as-you-go, lý tưởng cho startup." },
    },
    {
      q: { en: "What makes Google Cloud distinctive compared with other providers?", vi: "Điều gì làm Google Cloud khác biệt so với nhà cung cấp khác?" },
      options: [
        { en: "It is the cheapest in every region", vi: "Rẻ nhất ở mọi region" },
        { en: "Same infra as Google products + a private global fiber network, strong in data & AI", vi: "Cùng hạ tầng với sản phẩm Google + mạng cáp quang riêng toàn cầu, mạnh về data & AI" },
        { en: "It does not require a credit card", vi: "Không cần thẻ tín dụng" },
        { en: "It only runs in North America", vi: "Chỉ chạy ở Bắc Mỹ" },
      ],
      answer: 1,
      explain: { en: "Google Cloud uses the same infrastructure/private network as Search, Gmail, YouTube and leads in data/AI.", vi: "Google Cloud dùng cùng hạ tầng/mạng riêng với Search, Gmail, YouTube và dẫn đầu về data/AI." },
    },
  ],
  flashcards: [
    { front: { en: "3 core ideas of cloud", vi: "3 ý tưởng cốt lõi của cloud" }, back: { en: "On-demand access, Elasticity, Pay-as-you-go", vi: "Truy cập theo yêu cầu, Co giãn, Trả theo mức dùng" } },
    { front: { en: "CAPEX vs OPEX", vi: "CAPEX vs OPEX" }, back: { en: "CAPEX = buy upfront (own DC). OPEX = pay rent (cloud).", vi: "CAPEX = mua trước (DC riêng). OPEX = trả thuê (cloud)." } },
    { front: { en: "4 needs of a data center", vi: "4 nhu cầu của data center" }, back: { en: "Power, Cooling, Networking, Security", vi: "Điện, Làm mát, Mạng, Bảo mật" } },
    { front: { en: "Latency", vi: "Latency" }, back: { en: "Time for a request to travel user↔server; reduce via nearby region.", vi: "Thời gian yêu cầu đi giữa người dùng↔server; giảm nhờ region gần." } },
    { front: { en: "Free trial credit on GCP", vi: "Tín dụng dùng thử GCP" }, back: { en: "USD $300", vi: "300 USD" } },
  ],
};
