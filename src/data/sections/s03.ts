import type { Section } from "../../types";

const SLIDE =
  "https://github.com/in28minutes/course-material/raw/main/14-google-certified-professional-cloud-developer/Course-Presentation-GoogleCloudProfessionalCloudDeveloper-v2.pdf";

export const s03: Section = {
  id: "03-introduction-to-regions-and-zones",
  number: "03",
  group: "fundamentals",
  videoCount: 6,
  estMinutes: 42,
  slideNotes: [
    { topic: { en: "The 3-challenge progression", vi: "Tiến trình 3 thách thức" }, detail: { en: "The slide builds up incrementally: one data center in London = high latency + low availability; adding a second DC in London solves single-DC failure but NOT a whole-London outage; adding Mumbai (a new region) solves the region outage and partly solves latency.", vi: "Slide xây dựng từng bước: một data center ở London = độ trễ cao + sẵn sàng thấp; thêm DC thứ hai ở London khắc phục lỗi một DC nhưng KHÔNG khắc phục mất cả London; thêm Mumbai (region mới) khắc phục mất region và một phần độ trễ." } },
    { topic: { en: "Latency is only PARTLY solved by regions", vi: "Region chỉ giải quyết MỘT PHẦN độ trễ" }, detail: { en: "Adding one more region marks latency as \"partly solved\" — you must add deployments in regions near each user group to fully address slow access worldwide.", vi: "Thêm một region nữa chỉ đánh dấu độ trễ là \"giải quyết một phần\" — phải thêm bản triển khai ở các region gần từng nhóm người dùng mới xử lý trọn vẹn việc truy cập chậm toàn cầu." } },
    { topic: { en: "Five reasons to use multiple regions", vi: "Năm lý do dùng nhiều region" }, detail: { en: "Beyond latency, the slide lists: global footprint (reach customers worldwide), data residency (regulations), high availability, and disaster recovery against regional failures such as natural disasters.", vi: "Ngoài độ trễ, slide liệt kê: phủ toàn cầu (tiếp cận khách hàng khắp nơi), lưu trú dữ liệu (quy định), sẵn sàng cao, và khắc phục thảm họa trước sự cố vùng như thiên tai." } },
    { topic: { en: "Why region costs vary", vi: "Vì sao giá theo region khác nhau" }, detail: { en: "The same resource costs differently per region because of local taxes and the cost of running a data center in that specific location — not an arbitrary price difference.", vi: "Cùng một tài nguyên có giá khác nhau theo region vì thuế địa phương và chi phí vận hành data center tại nơi cụ thể đó — không phải chênh lệch giá tùy tiện." } },
    { topic: { en: "New services launch in specific regions first", vi: "Dịch vụ mới ra mắt ở một số region trước" }, detail: { en: "Service availability matters when choosing a region: not every region supports every service, and new services often roll out to specific regions first before wider availability.", vi: "Tính sẵn có của dịch vụ quan trọng khi chọn region: không phải region nào cũng hỗ trợ mọi dịch vụ, và dịch vụ mới thường ra ở một số region trước rồi mới mở rộng." } },
    { topic: { en: "A zone can hold more than one data center", vi: "Một zone có thể có nhiều data center" }, detail: { en: "A common misconception is that each zone has exactly one data center. In reality some zones contain more than one data center — and the number of zones varies by region.", vi: "Một hiểu lầm phổ biến là mỗi zone chỉ có một data center. Thực tế một số zone chứa nhiều hơn một data center — và số zone thay đổi theo từng region." } },
    { topic: { en: "Real GCP region examples (each has 3 zones)", vi: "Ví dụ region GCP thật (mỗi cái 3 zone)" }, detail: { en: "us-west1 = The Dalles, Oregon (North America); europe-north1 = Hamina, Finland (Europe); asia-south1 = Mumbai, India (APAC). In these examples each region exposes 3 zones (-a/-b/-c), and new regions/zones are constantly added.", vi: "us-west1 = The Dalles, Oregon (Bắc Mỹ); europe-north1 = Hamina, Phần Lan (Châu Âu); asia-south1 = Mumbai, Ấn Độ (APAC). Trong các ví dụ này mỗi region có 3 zone (-a/-b/-c), và region/zone mới liên tục được thêm." } },
  ],
  scenarios: [
    { situation: { en: "You must design a highly available application but are constrained to deploy within a single region.", vi: "Bạn phải thiết kế ứng dụng sẵn sàng cao nhưng bị giới hạn chỉ triển khai trong một region." }, answer: { en: "Multi-zone deployment (deploy across multiple zones in that region).", vi: "Triển khai multi-zone (triển khai qua nhiều zone trong region đó)." }, why: { en: "Zones are isolated locations with independent power/network inside one region, so spreading across zones survives a local failure while staying in the single region.", vi: "Zone là các vị trí cô lập có điện/mạng độc lập trong một region, nên trải qua nhiều zone giúp sống sót sự cố cục bộ mà vẫn ở một region." } },
    { situation: { en: "A global SaaS application has users all around the world.", vi: "Một ứng dụng SaaS toàn cầu có người dùng khắp thế giới." }, answer: { en: "Deploy across multiple regions.", vi: "Triển khai qua nhiều region." }, why: { en: "Multiple regions place resources close to each user group for low latency and give global reach worldwide.", vi: "Nhiều region đặt tài nguyên gần từng nhóm người dùng để có độ trễ thấp và phủ toàn cầu." } },
    { situation: { en: "You need the application to survive the failure of a single data center.", vi: "Bạn cần ứng dụng sống sót khi một data center đơn lẻ gặp sự cố." }, answer: { en: "Distribute the application across multiple zones.", vi: "Phân tán ứng dụng qua nhiều zone." }, why: { en: "A zone failure (which may be a data center going down) is covered by other zones in the same region serving the app.", vi: "Khi một zone hỏng (có thể là một data center sập), các zone khác trong cùng region vẫn phục vụ ứng dụng." } },
    { situation: { en: "Your application must survive an entire city or regional outage, such as a major power outage.", vi: "Ứng dụng của bạn phải sống sót khi cả thành phố hoặc cả region mất điện diện rộng." }, answer: { en: "Distribute the application across multiple regions (disaster recovery).", vi: "Phân tán ứng dụng qua nhiều region (khắc phục thảm họa)." }, why: { en: "If a whole region goes down, requests are served from another region, keeping the app available — this is disaster recovery.", vi: "Nếu cả một region sập, request được phục vụ từ region khác, giữ ứng dụng sẵn sàng — đây là khắc phục thảm họa." } },
    { situation: { en: "A country legally requires its citizens' data to stay within its borders.", vi: "Một quốc gia yêu cầu hợp pháp giữ dữ liệu công dân của họ trong biên giới." }, answer: { en: "Choose the right compliant region (data residency).", vi: "Chọn đúng region tuân thủ (lưu trú dữ liệu)." }, why: { en: "Storing data in a region located inside the required country satisfies data-residency regulations.", vi: "Lưu dữ liệu trong region nằm trong nước yêu cầu sẽ thỏa quy định lưu trú dữ liệu." } },
    { situation: { en: "You plan to use a newly launched Google Cloud service and must pick a deployment region.", vi: "Bạn định dùng một dịch vụ Google Cloud vừa ra mắt và phải chọn region triển khai." }, answer: { en: "Verify the service is available in that region before choosing it.", vi: "Kiểm tra dịch vụ có sẵn ở region đó trước khi chọn." }, why: { en: "Not all services are in every region from day one; new services often roll out to specific regions first, so service availability is a key region-selection factor.", vi: "Không phải dịch vụ nào cũng có ở mọi region ngay từ đầu; dịch vụ mới thường ra ở một số region trước, nên tính sẵn có dịch vụ là yếu tố chọn region quan trọng." } },
  ],
  slideLink: SLIDE,
  title: {
    en: "Introduction to Regions and Zones",
    vi: "Giới thiệu Region và Zone",
  },
  summary: {
    en: "A region is a specific geographical location (e.g. London, Mumbai) where a cloud provider hosts infrastructure. A zone (availability zone) is an isolated location WITHIN a region with independent power, network and connectivity; zones are connected by ultra-low-latency, high-speed links. A single data center gives slow access for distant users (latency) and low availability. Multiple zones in one region give high availability and protect against LOCAL failures (power outage, fire). Multiple regions give low latency for global users, data residency/compliance, disaster recovery and protection against a whole-region outage. Cloud providers (AWS, Azure, Google Cloud) offer regions worldwide so even a startup can deploy globally with no data centers of its own. Choose a region by: Compliance (data residency laws), Latency (closest to users), Service Availability (not every service is in every region) and Pricing (same service costs differ per region). Google Cloud naming: region us-west1 contains zones us-west1-a/b/c (zone = region name + -a/-b/-c). Example regions: europe-north1 (Finland), asia-south1 (Mumbai).",
    vi: "Region là một vị trí địa lý cụ thể (vd London, Mumbai) nơi nhà cung cấp cloud đặt hạ tầng. Zone (availability zone) là vị trí cô lập BÊN TRONG một region, có nguồn điện, mạng và kết nối độc lập; các zone nối với nhau bằng liên kết tốc độ cao, độ trễ cực thấp. Một data center duy nhất gây truy cập chậm cho người dùng ở xa (latency) và độ sẵn sàng thấp. Nhiều zone trong một region cho tính sẵn sàng cao và bảo vệ trước sự cố CỤC BỘ (mất điện, hỏa hoạn). Nhiều region cho độ trễ thấp với người dùng toàn cầu, lưu trú dữ liệu/tuân thủ, khắc phục thảm họa và chống mất cả một region. Các nhà cung cấp cloud (AWS, Azure, Google Cloud) cung cấp region khắp thế giới nên cả startup cũng triển khai toàn cầu mà không cần data center riêng. Chọn region dựa trên: Tuân thủ (luật lưu trú dữ liệu), Độ trễ (gần người dùng nhất), Tính sẵn có của dịch vụ (không phải dịch vụ nào cũng có ở mọi region) và Giá (cùng dịch vụ giá khác nhau theo region). Quy ước tên Google Cloud: region us-west1 chứa các zone us-west1-a/b/c (zone = tên region + -a/-b/-c). Ví dụ region: europe-north1 (Phần Lan), asia-south1 (Mumbai).",
  },
  simpleExplain: {
    en: `Think of a pizza chain. A "region" is a whole city where you open shops - say London or Mumbai. A "zone" is one individual shop building inside that city.

Why open more than one shop in the same city? Because if one shop catches fire or loses power, the other shops nearby keep serving customers. That is high availability - spreading across multiple zones so one local problem does not shut you down.

Why open shops in different cities too? A few reasons: customers get served by a shop close to them so their pizza arrives fast (low latency); if an entire city floods, shops in other cities keep running (disaster recovery); and some countries have laws saying local customers' info must stay in that country.

When you pick where to open, you weigh four things: the law, how close it is to your customers, whether that city even has the equipment you need, and the price - because rent is different in every city.`,
    vi: `Hãy nghĩ về một chuỗi tiệm pizza. "Region" là cả một thành phố nơi bạn mở tiệm — ví dụ London hay Mumbai. "Zone" là một toà nhà của tiệm cụ thể bên trong thành phố đó.

Vì sao mở nhiều hơn một tiệm trong cùng thành phố? Vì nếu một tiệm cháy hay mất điện, các tiệm khác gần đó vẫn phục vụ khách. Đó là tính sẵn sàng cao — trải ra nhiều zone để một sự cố cục bộ không làm bạn đóng cửa.

Vì sao cũng nên mở tiệm ở nhiều thành phố khác nhau? Vài lý do: khách được phục vụ bởi tiệm gần họ nên pizza tới nhanh (độ trễ thấp); nếu cả một thành phố ngập lụt, các tiệm ở thành phố khác vẫn chạy (khắc phục thảm hoạ); và vài nước có luật bắt thông tin khách trong nước phải ở lại trong nước đó.

Khi chọn mở ở đâu, bạn cân cả bốn thứ: luật pháp, độ gần với khách, thành phố đó có sẵn thiết bị bạn cần không, và giá cả — vì tiền thuê mỗi thành phố một khác.`,
  },
  deepDive: {
    what: {
      en: `A region is a specific geographical location (for example London or Mumbai) where a cloud provider hosts infrastructure. A zone (availability zone) is an isolated location WITHIN a region that has its own independent power, networking and connectivity; each region contains multiple zones connected by ultra-low-latency, high-speed links. In Google Cloud the naming is region + a letter, so region us-west1 contains zones us-west1-a, us-west1-b and us-west1-c.`,
      vi: `Region là một vị trí địa lý cụ thể (ví dụ London hay Mumbai) nơi nhà cung cấp cloud đặt hạ tầng. Zone (availability zone) là một vị trí cô lập BÊN TRONG một region, có nguồn điện, mạng và kết nối độc lập riêng; mỗi region chứa nhiều zone nối với nhau bằng liên kết tốc độ cao, độ trễ cực thấp. Trong Google Cloud, tên là region + một chữ cái, nên region us-west1 chứa các zone us-west1-a, us-west1-b và us-west1-c.`,
    },
    why: {
      en: `A single data center gives slow access for distant users (high latency) and low availability — it is a single point of failure. Multiple zones in one region give high availability against LOCAL failures like a power outage or fire. Multiple regions give low latency for global users, data residency/compliance, and disaster recovery against a whole-region outage. This lets even a small startup deploy worldwide without owning any data centers.`,
      vi: `Một data center duy nhất gây truy cập chậm cho người dùng ở xa (độ trễ cao) và độ sẵn sàng thấp — nó là điểm lỗi đơn. Nhiều zone trong một region cho tính sẵn sàng cao trước sự cố CỤC BỘ như mất điện hay hỏa hoạn. Nhiều region cho độ trễ thấp với người dùng toàn cầu, lưu trú dữ liệu/tuân thủ, và khắc phục thảm họa khi mất cả region. Nhờ đó cả một startup nhỏ cũng triển khai toàn cầu mà không cần sở hữu data center nào.`,
    },
    when: {
      en: `Use a multi-ZONE deployment when you need high availability but must stay within a single region. Use a multi-REGION deployment when you must survive a whole-region/city outage, serve global users with low latency, or meet data-residency laws. Choose the specific region by weighing four factors: compliance, latency to your users, service availability (not every service is in every region), and pricing (the same resource costs differently per region).`,
      vi: `Dùng triển khai multi-ZONE khi bạn cần sẵn sàng cao nhưng phải ở trong một region. Dùng triển khai multi-REGION khi phải sống sót khi mất cả region/thành phố, phục vụ người dùng toàn cầu với độ trễ thấp, hoặc tuân thủ luật lưu trú dữ liệu. Chọn region cụ thể bằng cách cân bốn yếu tố: tuân thủ, độ trễ tới người dùng, tính sẵn có của dịch vụ (không phải dịch vụ nào cũng có ở mọi region), và giá (cùng một tài nguyên có giá khác nhau theo region).`,
    },
    how: {
      en: `Explore regions and zones with the CLI: gcloud compute regions list and gcloud compute zones list show what is available and the naming convention. Set defaults for your work with gcloud config set compute/region and gcloud config set compute/zone. When designing, place resources across multiple zones (for HA) and/or multiple regions (for DR and latency), and always verify the service you need is available in the chosen region before committing.`,
      vi: `Khám phá region và zone bằng CLI: gcloud compute regions list và gcloud compute zones list cho thấy cái gì có sẵn và quy ước đặt tên. Đặt mặc định cho công việc bằng gcloud config set compute/region và gcloud config set compute/zone. Khi thiết kế, đặt tài nguyên qua nhiều zone (cho HA) và/hoặc nhiều region (cho DR và độ trễ), và luôn kiểm tra dịch vụ bạn cần có sẵn ở region đã chọn trước khi quyết.`,
    },
    examples: [
      { en: `You must design a highly available app but can only deploy in one region — spread it across multiple zones (multi-zone).`, vi: `Bạn phải thiết kế app sẵn sàng cao nhưng chỉ được triển khai trong một region — trải nó qua nhiều zone (multi-zone).` },
      { en: `A global SaaS app must survive an entire city/region power outage — deploy across multiple regions (disaster recovery).`, vi: `Một app SaaS toàn cầu phải sống sót khi cả thành phố/region mất điện — triển khai qua nhiều region (khắc phục thảm họa).` },
      { en: `A country requires citizen data to stay within its borders — choose a compliant region inside that country (data residency).`, vi: `Một quốc gia yêu cầu dữ liệu công dân ở trong biên giới — chọn region tuân thủ nằm trong nước đó (lưu trú dữ liệu).` },
      { en: `Users worldwide complain of slow access — add deployments in regions near each user group to cut latency.`, vi: `Người dùng khắp nơi than truy cập chậm — thêm bản triển khai ở các region gần từng nhóm người dùng để giảm độ trễ.` },
      { en: `You want to use a brand-new Google Cloud service — verify it is available in your target region first, since new services roll out to some regions before others.`, vi: `Bạn muốn dùng một dịch vụ Google Cloud vừa ra mắt — kiểm tra nó có sẵn ở region đích trước, vì dịch vụ mới ra ở một số region trước rồi mới mở rộng.` },
    ],
  },
  objectives: [
    { en: "Define a region (geographical area) and a zone (isolated location within a region).", vi: "Định nghĩa region (vùng địa lý) và zone (vị trí cô lập trong một region)." },
    { en: "Explain why multiple zones give high availability against LOCAL failures.", vi: "Giải thích vì sao nhiều zone cho tính sẵn sàng cao trước sự cố CỤC BỘ." },
    { en: "Explain why multiple regions give low latency, data residency and disaster recovery.", vi: "Giải thích vì sao nhiều region cho độ trễ thấp, lưu trú dữ liệu và khắc phục thảm họa." },
    { en: "List the four factors for choosing a region: compliance, latency, service availability, pricing.", vi: "Liệt kê bốn yếu tố chọn region: tuân thủ, độ trễ, tính sẵn có dịch vụ, giá." },
    { en: "Recognize Google Cloud region/zone naming (us-west1 → us-west1-a/b/c).", vi: "Nhận ra quy ước tên region/zone của Google Cloud (us-west1 → us-west1-a/b/c)." },
    { en: "Map scenarios to multi-zone vs multi-region deployments.", vi: "Ánh xạ kịch bản sang triển khai multi-zone vs multi-region." },
  ],
  keyConcepts: [
    { term: "Region", en: "A specific geographical location where the cloud provider hosts infrastructure (e.g. London, Mumbai). Regions are separated by large distances.", vi: "Vị trí địa lý cụ thể nơi nhà cung cấp cloud đặt hạ tầng (vd London, Mumbai). Các region cách nhau khoảng cách lớn." },
    { term: "Zone / Availability zone", en: "An isolated location WITHIN a region, with independent power, network and connectivity. Multiple zones per region.", vi: "Vị trí cô lập BÊN TRONG một region, có điện, mạng, kết nối độc lập. Mỗi region có nhiều zone." },
    { term: "High availability (zones)", en: "Deploy across multiple zones so a single zone failure (local outage/fire) doesn't take down your app — while staying in ONE region.", vi: "Triển khai qua nhiều zone để một zone hỏng (sự cố cục bộ/hỏa hoạn) không làm sập app — mà vẫn ở MỘT region." },
    { term: "Disaster recovery (regions)", en: "Deploy across multiple regions so a whole-region outage (e.g. power outage in London) still leaves your app available from another region.", vi: "Triển khai qua nhiều region để khi cả một region sập (vd mất điện ở London) app vẫn chạy từ region khác." },
    { term: "Data residency / compliance", en: "Some countries legally require citizen data to stay within their borders → pick a compliant region.", vi: "Một số nước yêu cầu hợp pháp giữ dữ liệu công dân trong biên giới → chọn region tuân thủ." },
    { term: "Region-selection factors", en: "Compliance, Latency, Service Availability (not all services in all regions), Pricing (costs vary per region).", vi: "Yếu tố chọn region: Tuân thủ, Độ trễ, Tính sẵn có dịch vụ (không phải dịch vụ nào cũng có ở mọi region), Giá (chi phí khác nhau theo region)." },
    { term: "Low-latency links between zones", en: "Zones in a region are connected by high-speed, ultra-low-latency links so multi-zone apps communicate fast yet stay isolated.", vi: "Các zone trong một region nối bằng liên kết tốc độ cao, độ trễ cực thấp nên app multi-zone giao tiếp nhanh mà vẫn cô lập." },
    { term: "GCP naming convention", en: "Zone name = region name + -a/-b/-c. e.g. region us-west1 → zones us-west1-a, us-west1-b, us-west1-c.", vi: "Tên zone = tên region + -a/-b/-c. Vd region us-west1 → zone us-west1-a, us-west1-b, us-west1-c." },
  ],
  handsOn: [
    { en: "List available Google Cloud regions.", vi: "Liệt kê các region Google Cloud có sẵn.", cmd: "gcloud compute regions list" },
    { en: "List zones and see the region→zone naming (e.g. us-west1-a/b/c).", vi: "Liệt kê zone và xem quy ước tên region→zone (vd us-west1-a/b/c).", cmd: "gcloud compute zones list" },
    { en: "Set a default region and zone for your CLI work.", vi: "Đặt region và zone mặc định cho công việc CLI.", cmd: "gcloud config set compute/region us-west1\ngcloud config set compute/zone us-west1-a" },
    { en: "Filter zones to a single region to confirm it has multiple zones.", vi: "Lọc zone theo một region để xác nhận region đó có nhiều zone.", cmd: "gcloud compute zones list --filter=\"region:asia-south1\"" },
  ],
  examTips: [
    { en: "Multi-ZONE = high availability within ONE region (survive local failure). Multi-REGION = disaster recovery + low global latency + data residency.", vi: "Multi-ZONE = sẵn sàng cao trong MỘT region (sống sót sự cố cục bộ). Multi-REGION = khắc phục thảm họa + độ trễ toàn cầu thấp + lưu trú dữ liệu." },
    { en: "Keyword 'survive an entire region/city outage' → multiple REGIONS. 'High availability within a single region' → multiple ZONES.", vi: "Từ khóa 'sống sót khi cả một region/thành phố sập' → nhiều REGION. 'Sẵn sàng cao trong một region' → nhiều ZONE." },
    { en: "Keyword 'data must stay in the country / compliance' → choose the right REGION (data residency).", vi: "Từ khóa 'dữ liệu phải ở trong nước / tuân thủ' → chọn đúng REGION (lưu trú dữ liệu)." },
    { en: "Traps: NOT all regions cost the same; NOT all regions have the same number of zones; ONE zone is NOT enough for HA; a zone can have more than one data center.", vi: "Bẫy: KHÔNG phải region nào cũng cùng giá; KHÔNG phải region nào cũng cùng số zone; MỘT zone KHÔNG đủ cho HA; một zone có thể có nhiều hơn một data center." },
  ],
  mindmap: {
    en: `# Regions & Zones
## Region
- Geographical location (London, Mumbai)
- Separated by large distances
- Provided worldwide by AWS/Azure/GCP
## Zone (availability zone)
- Isolated location WITHIN a region
- Independent power/network/connectivity
- Connected by ultra-low-latency links
- Multiple zones per region
## Why multiple zones
- High availability in ONE region
- Survive LOCAL failures (outage, fire)
## Why multiple regions
- Low latency for global users
- Data residency / compliance
- Disaster recovery
- Survive whole-region outage
## Choosing a region
- Compliance (data residency laws)
- Latency (closest to users)
- Service availability (not all everywhere)
- Pricing (varies per region)
## GCP naming
- us-west1 → us-west1-a/b/c
- europe-north1 = Finland
- asia-south1 = Mumbai`,
    vi: `# Region và Zone
## Region
- Vị trí địa lý (London, Mumbai)
- Cách nhau khoảng cách lớn
- AWS/Azure/GCP cung cấp khắp thế giới
## Zone (availability zone)
- Vị trí cô lập BÊN TRONG một region
- Điện/mạng/kết nối độc lập
- Nối bằng liên kết độ trễ cực thấp
- Mỗi region có nhiều zone
## Vì sao nhiều zone
- Sẵn sàng cao trong MỘT region
- Sống sót sự cố CỤC BỘ (mất điện, hỏa hoạn)
## Vì sao nhiều region
- Độ trễ thấp cho người dùng toàn cầu
- Lưu trú dữ liệu / tuân thủ
- Khắc phục thảm họa
- Sống sót khi mất cả region
## Chọn region
- Tuân thủ (luật lưu trú dữ liệu)
- Độ trễ (gần người dùng nhất)
- Tính sẵn có dịch vụ (không phải đâu cũng có)
- Giá (khác nhau theo region)
## Tên GCP
- us-west1 → us-west1-a/b/c
- europe-north1 = Phần Lan
- asia-south1 = Mumbai`,
  },
  comparison: {
    title: { en: "Region vs Zone", vi: "Region vs Zone" },
    columns: [
      { en: "Aspect", vi: "Khía cạnh" },
      { en: "Region", vi: "Region" },
      { en: "Zone (Availability Zone)", vi: "Zone (Availability Zone)" },
    ],
    rows: [
      { cells: [{ en: "What", vi: "Là gì" }, { en: "Geographical area (London, Mumbai)", vi: "Vùng địa lý (London, Mumbai)" }, { en: "Isolated location within a region", vi: "Vị trí cô lập trong một region" }] },
      { cells: [{ en: "Distance", vi: "Khoảng cách" }, { en: "Large geographic distance apart", vi: "Cách nhau khoảng cách địa lý lớn" }, { en: "Within same region, ultra-low-latency links", vi: "Trong cùng region, liên kết độ trễ cực thấp" }] },
      { cells: [{ en: "Protects against", vi: "Bảo vệ trước" }, { en: "Whole-region/city outage (disaster recovery)", vi: "Mất cả region/thành phố (khắc phục thảm họa)" }, { en: "Local failure: power outage, fire", vi: "Sự cố cục bộ: mất điện, hỏa hoạn" }] },
      { cells: [{ en: "Primary goal", vi: "Mục tiêu chính" }, { en: "DR + data residency + low global latency", vi: "DR + lưu trú dữ liệu + độ trễ toàn cầu thấp" }, { en: "High availability while in a single region", vi: "Sẵn sàng cao khi vẫn trong một region" }] },
      { cells: [{ en: "GCP example", vi: "Ví dụ GCP" }, { en: "us-west1, europe-north1, asia-south1", vi: "us-west1, europe-north1, asia-south1" }, { en: "us-west1-a / us-west1-b / us-west1-c", vi: "us-west1-a / us-west1-b / us-west1-c" }] },
    ],
  },
  quiz: [
    {
      q: { en: "You must design a highly available application but must deploy only within a SINGLE region. What do you do?", vi: "Bạn phải thiết kế ứng dụng sẵn sàng cao nhưng chỉ được triển khai trong MỘT region. Bạn làm gì?" },
      options: [
        { en: "Deploy to multiple regions", vi: "Triển khai qua nhiều region" },
        { en: "Deploy across multiple zones in that region (multi-zone)", vi: "Triển khai qua nhiều zone trong region đó (multi-zone)" },
        { en: "Deploy to a single zone with a bigger VM", vi: "Triển khai một zone với VM lớn hơn" },
        { en: "Use only one data center", vi: "Chỉ dùng một data center" },
      ],
      answer: 1,
      explain: { en: "High availability within one region = multi-zone deployment; a single zone can fail.", vi: "Sẵn sàng cao trong một region = triển khai multi-zone; một zone có thể hỏng." },
    },
    {
      q: { en: "A global SaaS app must survive an entire region/city outage. Recommended approach?", vi: "Một app SaaS toàn cầu phải sống sót khi cả một region/thành phố sập. Cách khuyến nghị?" },
      options: [
        { en: "Multiple zones in one region", vi: "Nhiều zone trong một region" },
        { en: "Multiple regions", vi: "Nhiều region" },
        { en: "One region, two data centers", vi: "Một region, hai data center" },
        { en: "A single very large region", vi: "Một region rất lớn" },
      ],
      answer: 1,
      explain: { en: "Surviving a whole-region outage requires deploying across multiple regions (disaster recovery).", vi: "Sống sót khi cả region sập đòi hỏi triển khai qua nhiều region (khắc phục thảm họa)." },
    },
    {
      q: { en: "A country legally requires citizen data to stay within its borders. What primarily addresses this?", vi: "Một quốc gia yêu cầu hợp pháp giữ dữ liệu công dân trong biên giới. Điều gì giải quyết chủ yếu?" },
      options: [
        { en: "Choosing the right region (data residency)", vi: "Chọn đúng region (lưu trú dữ liệu)" },
        { en: "Adding more zones", vi: "Thêm nhiều zone" },
        { en: "Using a larger machine type", vi: "Dùng loại máy lớn hơn" },
        { en: "Enabling auto scaling", vi: "Bật auto scaling" },
      ],
      answer: 0,
      explain: { en: "Data residency/compliance is satisfied by choosing a region within the required country.", vi: "Lưu trú dữ liệu/tuân thủ được thỏa bằng cách chọn region trong nước yêu cầu." },
    },
    {
      q: { en: "Which statement about regions and zones is TRUE?", vi: "Phát biểu nào về region và zone là ĐÚNG?" },
      options: [
        { en: "All regions cost the same", vi: "Mọi region cùng giá" },
        { en: "All regions have the same number of zones", vi: "Mọi region có cùng số zone" },
        { en: "Zones have independent power/network and are connected by low-latency links", vi: "Zone có điện/mạng độc lập và nối bằng liên kết độ trễ thấp" },
        { en: "One zone is enough for high availability", vi: "Một zone là đủ cho sẵn sàng cao" },
      ],
      answer: 2,
      explain: { en: "Zones are isolated with independent power/network, connected by low-latency links. Costs and zone counts vary per region; one zone is not enough for HA.", vi: "Zone cô lập với điện/mạng độc lập, nối bằng liên kết độ trễ thấp. Giá và số zone khác nhau theo region; một zone không đủ HA." },
    },
  ],
  flashcards: [
    { front: { en: "Region", vi: "Region" }, back: { en: "A geographical location where the cloud hosts infrastructure (London, Mumbai).", vi: "Vị trí địa lý nơi cloud đặt hạ tầng (London, Mumbai)." } },
    { front: { en: "Zone (availability zone)", vi: "Zone (availability zone)" }, back: { en: "Isolated location within a region; independent power/network; low-latency links between zones.", vi: "Vị trí cô lập trong một region; điện/mạng độc lập; liên kết độ trễ thấp giữa các zone." } },
    { front: { en: "Multi-zone protects against…", vi: "Multi-zone bảo vệ trước…" }, back: { en: "Local failures (power outage, fire) — gives HA within one region.", vi: "Sự cố cục bộ (mất điện, hỏa hoạn) — cho HA trong một region." } },
    { front: { en: "Multi-region protects against…", vi: "Multi-region bảo vệ trước…" }, back: { en: "Whole-region outage — disaster recovery; also low global latency + data residency.", vi: "Mất cả region — khắc phục thảm họa; cũng cho độ trễ toàn cầu thấp + lưu trú dữ liệu." } },
    { front: { en: "Four factors to choose a region", vi: "Bốn yếu tố chọn region" }, back: { en: "Compliance, Latency, Service Availability, Pricing.", vi: "Tuân thủ, Độ trễ, Tính sẵn có dịch vụ, Giá." } },
    { front: { en: "GCP zone naming", vi: "Quy ước tên zone GCP" }, back: { en: "Region + -a/-b/-c, e.g. us-west1 → us-west1-a/b/c.", vi: "Region + -a/-b/-c, vd us-west1 → us-west1-a/b/c." } },
    { front: { en: "Common misconceptions", vi: "Hiểu lầm phổ biến" }, back: { en: "Not all regions cost the same; not all have the same #zones; one zone isn't enough for HA; a zone may have >1 data center.", vi: "Không phải region nào cũng cùng giá; không cùng số zone; một zone không đủ HA; một zone có thể có >1 data center." } },
  ],
};
