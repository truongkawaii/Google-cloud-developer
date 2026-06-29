import type { Section } from "../../types";

const SLIDE =
  "https://github.com/in28minutes/course-material/raw/main/14-google-certified-professional-cloud-developer/Course-Presentation-GoogleCloudProfessionalCloudDeveloper-v2.pdf";

export const s46: Section = {
  id: "46-exploring-security-in-google-cloud",
  number: "46",
  group: "security",
  videoCount: 9,
  estMinutes: 63,
  scenarios: [
    { situation: { en: "Find out whether a specific Cloud Storage bucket contains sensitive data (SSNs, cards).", vi: "Tìm xem một bucket Cloud Storage cụ thể có chứa dữ liệu nhạy cảm không (SSN, thẻ)." }, answer: { en: "Cloud DLP (Data Loss Prevention)", vi: "Cloud DLP (Data Loss Prevention)" }, why: { en: "Cloud DLP discovers and classifies sensitive data inside storage like buckets. It can then redact or de-identify what it finds.", vi: "Cloud DLP phát hiện và phân loại dữ liệu nhạy cảm bên trong nơi lưu trữ như bucket. Sau đó có thể redact hoặc de-identify thứ tìm được." } },
    { situation: { en: "Scan a running App Engine app for common vulnerabilities like XSS ahead of a release.", vi: "Quét một app App Engine đang chạy tìm lỗ hổng phổ biến như XSS trước khi phát hành." }, answer: { en: "Web Security Scanner", vi: "Web Security Scanner" }, why: { en: "Web Security Scanner runs scans against a running app to catch vulnerabilities. It is done ahead of time on a new release, not continuously in production.", vi: "Web Security Scanner chạy quét trên app đang chạy để bắt lỗ hổng. Làm trước thời điểm phát hành bản mới, không liên tục ở production." } },
    { situation: { en: "Detect that one of your VMs is secretly being used for Bitcoin/crypto mining.", vi: "Phát hiện một VM của bạn bị lén dùng để đào Bitcoin/crypto." }, answer: { en: "Anomaly Detection", vi: "Anomaly Detection" }, why: { en: "Anomaly Detection spots abnormal behavior signals such as coin mining or leaked credentials. It flags activity that deviates from the norm.", vi: "Anomaly Detection phát hiện tín hiệu hành vi bất thường như coin mining hay lộ credential. Nó cảnh báo hoạt động lệch khỏi bình thường." } },
    { situation: { en: "Scan your container images for known vulnerabilities before they ship.", vi: "Quét image container tìm lỗ hổng đã biết trước khi đưa ra dùng." }, answer: { en: "Container Scanning API", vi: "Container Scanning API" }, why: { en: "Container Scanning API checks images in Container/Artifact Registry for known vulnerabilities, automatically on push or on demand.", vi: "Container Scanning API kiểm tra image trong Container/Artifact Registry tìm lỗ hổng đã biết, tự động khi push hoặc theo yêu cầu." } },
    { situation: { en: "Ensure ONLY trusted container images can be deployed to Cloud Run / GKE.", vi: "Đảm bảo CHỈ image container tin cậy được deploy lên Cloud Run / GKE." }, answer: { en: "Binary Authorization", vi: "Binary Authorization" }, why: { en: "Binary Authorization is a deploy-time gate that lets only trusted/signed images run on Cloud Run, GKE and Anthos. It enforces policies with attesters.", vi: "Binary Authorization là cổng ở thời điểm deploy chỉ cho image tin cậy/đã ký chạy trên Cloud Run, GKE và Anthos. Nó áp policy bằng attester." } },
  ],
  slideLink: SLIDE,
  title: {
    en: "Exploring Security in Google Cloud",
    vi: "Khám phá bảo mật trong Google Cloud",
  },
  summary: {
    en: "A defense-in-depth tour of Google Cloud security services. Cloud Armor protects apps (in GCP, hybrid or multi-cloud) from DDoS and OWASP Top 10 attacks (XSS, SQL injection) using allow/deny lists and preconfigured policies; it integrates with Cloud Load Balancing and runs live in production. Secret Manager stores API keys, passwords and certificates (versioned, auto-rotation via Cloud Functions, audit logging, encrypted by default) — never put secrets in code. Container Scanning API scans images in Container/Artifact Registry for vulnerabilities (auto on push or manual). Binary Authorization enforces that only trusted/signed images deploy to GKE, Cloud Run, Anthos — using policies and attesters. VPC Service Controls stop data exfiltration beyond a boundary (BigQuery, Cloud Storage) independent of IAM. Cloud DLP discovers, classifies and masks sensitive data (redaction; de-identification with possible re-identification). Other tools: Web Security Scanner (pre-release vulnerability tests), Anomaly Detection, Event Threat Detection (log stream), Container Threat Detection (runtime), Security Health Analytics (misconfig + compliance like PCI DSS/ISO 27001). Security Command Center is the consolidated dashboard (Standard vs Premium tiers).",
    vi: "Một vòng tham quan theo defense-in-depth các dịch vụ bảo mật Google Cloud. Cloud Armor bảo vệ app (trong GCP, hybrid hay multi-cloud) khỏi DDoS và OWASP Top 10 (XSS, SQL injection) bằng allow/deny list và policy dựng sẵn; tích hợp với Cloud Load Balancing và chạy trực tiếp ở production. Secret Manager lưu API key, mật khẩu và chứng chỉ (có version, tự xoay qua Cloud Functions, ghi audit log, mã hoá mặc định) — đừng bao giờ để secret trong code. Container Scanning API quét image trong Container/Artifact Registry tìm lỗ hổng (tự động khi push hoặc thủ công). Binary Authorization bắt buộc chỉ image tin cậy/đã ký được deploy lên GKE, Cloud Run, Anthos — dùng policy và attester. VPC Service Controls chặn rò rỉ dữ liệu ra ngoài một ranh giới (BigQuery, Cloud Storage), độc lập với IAM. Cloud DLP phát hiện, phân loại và che dữ liệu nhạy cảm (redaction; de-identification với khả năng re-identification). Công cụ khác: Web Security Scanner (test lỗ hổng trước phát hành), Anomaly Detection, Event Threat Detection (luồng log), Container Threat Detection (runtime), Security Health Analytics (sai cấu hình + tuân thủ như PCI DSS/ISO 27001). Security Command Center là dashboard hợp nhất (tier Standard vs Premium).",
  },
  simpleExplain: {
    en: `Think of your app like a house, and these tools are different layers of security to keep bad guys out.
Cloud Armor is the strong fence and guard at the gate that blocks crowds of attackers and sneaky tricks before they get in.
Secret Manager is a locked safe where you keep your keys and passwords, instead of leaving them taped to the front door (in your code).
Before you let any delivery box (a container image) into the house, Container Scanning checks it for hidden bugs, and Binary Authorization only opens the door for boxes you trust and have signed for.
VPC Service Controls is like a wall around your yard so nobody can carry your valuable data out, even if they somehow got a key.
Cloud DLP is a helper that finds private papers like ID numbers and credit cards and blacks them out so nobody can read them.
Security Command Center is the one big screen in the security room where you watch all the cameras at once.`,
    vi: `Hãy coi ứng dụng của bạn như một ngôi nhà, còn các công cụ này là các lớp bảo vệ để giữ kẻ xấu ở ngoài.
Cloud Armor là hàng rào chắc và bác bảo vệ ở cổng, chặn đám đông kẻ tấn công và những chiêu lén lút trước khi chúng vào được.
Secret Manager là cái két sắt có khoá để cất chìa khoá và mật khẩu, thay vì dán hớ hênh ngay cửa trước (để trong code).
Trước khi cho bất kỳ thùng hàng nào (image container) vào nhà, Container Scanning kiểm tra xem có bọ ẩn không, còn Binary Authorization chỉ mở cửa cho những thùng bạn tin và đã ký nhận.
VPC Service Controls giống như bức tường quanh sân để không ai khuân được dữ liệu quý của bạn ra ngoài, kể cả khi họ lỡ có chìa khoá.
Cloud DLP là người giúp việc tìm các giấy tờ riêng tư như số chứng minh và thẻ tín dụng rồi bôi đen đi để không ai đọc được.
Security Command Center là cái màn hình lớn trong phòng bảo vệ, nơi bạn xem hết tất cả camera cùng lúc.`,
  },
  deepDive: {
    what: {
      en: "This is a defense-in-depth tour of Google Cloud security services: Cloud Armor (blocks DDoS and OWASP attacks), Secret Manager (stores keys/passwords), Container Scanning + Binary Authorization (trusted image pipeline), VPC Service Controls (stop data exfiltration), Cloud DLP (find and mask sensitive data), and the detection family with Security Command Center on top as one dashboard. Each tool guards a different layer, from the network edge to the data itself.",
      vi: "Đây là một vòng tham quan theo defense-in-depth các dịch vụ bảo mật Google Cloud: Cloud Armor (chặn DDoS và tấn công OWASP), Secret Manager (lưu key/mật khẩu), Container Scanning + Binary Authorization (pipeline image tin cậy), VPC Service Controls (chặn rò rỉ dữ liệu), Cloud DLP (tìm và che dữ liệu nhạy cảm), cùng nhóm detection và Security Command Center ở trên làm dashboard duy nhất. Mỗi công cụ bảo vệ một lớp khác nhau, từ rìa mạng tới chính dữ liệu.",
    },
    why: {
      en: "No single control stops every attack, so security is layered: if one layer fails, the next still protects you. Hardcoded secrets, unscanned images and misconfigured buckets are among the most common real-world breaches, and each of these services closes one of those gaps. Compliance regimes (PCI DSS, ISO 27001, HIPAA) also require many of these protections explicitly.",
      vi: "Không một kiểm soát đơn lẻ nào chặn được mọi tấn công, nên bảo mật phải xếp lớp: nếu một lớp thủng, lớp sau vẫn bảo vệ bạn. Secret hardcode, image chưa quét và bucket cấu hình sai là những lỗ hổng phổ biến nhất ngoài thực tế, và mỗi dịch vụ này bịt một lỗ đó. Các bộ tuân thủ (PCI DSS, ISO 27001, HIPAA) cũng yêu cầu nhiều biện pháp này một cách rõ ràng.",
    },
    when: {
      en: "Match the keyword to the tool: live DDoS/OWASP protection = Cloud Armor; store credentials = Secret Manager; scan images before ship = Container Scanning; allow only trusted images = Binary Authorization; block data leaving a boundary = VPC Service Controls; find/mask SSNs and cards = Cloud DLP. Use Web Security Scanner ahead of a release (not continuously); use the threat-detection family for runtime/log threats; use SCC for the overall picture.",
      vi: "Ghép từ khoá với công cụ: bảo vệ DDoS/OWASP trực tiếp = Cloud Armor; lưu credential = Secret Manager; quét image trước khi ship = Container Scanning; chỉ cho image tin cậy = Binary Authorization; chặn dữ liệu rời ranh giới = VPC Service Controls; tìm/che SSN và thẻ = Cloud DLP. Dùng Web Security Scanner trước phát hành (không liên tục); dùng nhóm threat-detection cho mối đe doạ runtime/log; dùng SCC để xem tổng thể.",
    },
    how: {
      en: "Attach a Cloud Armor security policy to a load-balancer backend; store secrets with gcloud secrets create and read with versions access. Enable Container Scanning on your registry and turn on Binary Authorization with attesters on GKE/Cloud Run. Define a VPC Service Controls perimeter around BigQuery/GCS. Run Cloud DLP inspection jobs over buckets. Review everything in Security Command Center (Standard vs Premium tier).",
      vi: "Gắn một security policy Cloud Armor vào backend của load balancer; lưu secret bằng gcloud secrets create và đọc bằng versions access. Bật Container Scanning trên registry và bật Binary Authorization với attester trên GKE/Cloud Run. Định nghĩa một perimeter VPC Service Controls quanh BigQuery/GCS. Chạy job kiểm tra Cloud DLP trên các bucket. Xem tất cả trong Security Command Center (tier Standard vs Premium).",
    },
    examples: [
      { en: "An e-commerce site adds a Cloud Armor deny rule for a botnet's IP range and a preconfigured SQLi policy on its load balancer.", vi: "Một site thương mại điện tử thêm rule deny Cloud Armor cho dải IP của botnet và một policy SQLi dựng sẵn trên load balancer." },
      { en: "A developer moves the database password out of code into Secret Manager and grants the service account read access.", vi: "Một lập trình viên chuyển mật khẩu database từ code vào Secret Manager và cấp quyền đọc cho service account." },
      { en: "A CI pipeline scans each image; Binary Authorization then refuses to deploy any image that lacks a passing-scan attestation.", vi: "Một pipeline CI quét mỗi image; Binary Authorization sau đó từ chối deploy bất kỳ image nào thiếu attestation đã quét đạt." },
      { en: "Cloud DLP scans a support-ticket bucket, finds credit card numbers and redacts them before analysts view the data.", vi: "Cloud DLP quét một bucket ticket hỗ trợ, tìm số thẻ tín dụng và redact trước khi nhân viên phân tích xem dữ liệu." },
      { en: "A VPC Service Controls perimeter stops an employee with BigQuery access from copying a dataset to a personal project.", vi: "Một perimeter VPC Service Controls chặn một nhân viên có quyền BigQuery sao chép dataset sang project cá nhân." },
    ],
  },
  objectives: [
    { en: "Match security needs to services: DDoS/OWASP → Cloud Armor, secrets → Secret Manager, etc.", vi: "Ghép nhu cầu bảo mật với dịch vụ: DDoS/OWASP → Cloud Armor, secret → Secret Manager, v.v." },
    { en: "Explain the image pipeline: Container Scanning → Binary Authorization (only trusted images deploy).", vi: "Giải thích pipeline image: Container Scanning → Binary Authorization (chỉ image tin cậy được deploy)." },
    { en: "Use VPC Service Controls to prevent data exfiltration beyond a boundary (independent of IAM).", vi: "Dùng VPC Service Controls để ngăn rò rỉ dữ liệu ra ngoài ranh giới (độc lập với IAM)." },
    { en: "Apply Cloud DLP to discover, classify, redact and de-identify sensitive data.", vi: "Dùng Cloud DLP để phát hiện, phân loại, redact và de-identify dữ liệu nhạy cảm." },
    { en: "Distinguish detection tools: Web Security Scanner vs the threat-detection family vs Security Health Analytics.", vi: "Phân biệt các công cụ phát hiện: Web Security Scanner vs nhóm threat-detection vs Security Health Analytics." },
    { en: "Use Security Command Center as the consolidated dashboard and know Standard vs Premium tiers.", vi: "Dùng Security Command Center làm dashboard hợp nhất và biết tier Standard vs Premium." },
  ],
  keyConcepts: [
    { term: "Cloud Armor", en: "Protects apps from DDoS and OWASP Top 10 attacks (XSS, SQL injection) via allow/deny IP lists and preconfigured policies. Integrates with Cloud Load Balancing; works for GCP, hybrid, multi-cloud. Runs LIVE in production.", vi: "Bảo vệ app khỏi DDoS và OWASP Top 10 (XSS, SQL injection) qua allow/deny list IP và policy dựng sẵn. Tích hợp Cloud Load Balancing; dùng cho GCP, hybrid, multi-cloud. Chạy TRỰC TIẾP ở production." },
    { term: "Secret Manager", en: "Securely stores API keys, passwords, certificates. Versioning, auto-rotation (via Cloud Functions), audit logging, encrypted by default. Best practice: never store secrets in code/config files.", vi: "Lưu an toàn API key, mật khẩu, chứng chỉ. Có version, tự xoay (qua Cloud Functions), ghi audit log, mã hoá mặc định. Best practice: không bao giờ để secret trong code/file cấu hình." },
    { term: "Container Scanning API", en: "Scans container images in Container Registry / Artifact Registry for known vulnerabilities — automatically on push, or triggered manually. Done BEFORE deploy.", vi: "Quét image container trong Container Registry / Artifact Registry tìm lỗ hổng đã biết — tự động khi push, hoặc kích hoạt thủ công. Làm TRƯỚC khi deploy." },
    { term: "Binary Authorization", en: "Policy-based deploy-time control ensuring ONLY trusted/signed images deploy to GKE, Cloud Run, Anthos Service Mesh, Anthos. Uses policies + attesters (e.g. require Container Analysis scan).", vi: "Kiểm soát theo policy ở thời điểm deploy, đảm bảo CHỈ image tin cậy/đã ký được deploy lên GKE, Cloud Run, Anthos Service Mesh, Anthos. Dùng policy + attester (vd yêu cầu scan bằng Container Analysis)." },
    { term: "VPC Service Controls", en: "Prevent data exfiltration — stop copy/transfer of data beyond a boundary even if a user has IAM access. Supported by BigQuery and Cloud Storage. INDEPENDENT of IAM (use both for defense in depth).", vi: "Ngăn rò rỉ dữ liệu — chặn sao chép/chuyển dữ liệu ra ngoài một ranh giới dù user có quyền IAM. Hỗ trợ bởi BigQuery và Cloud Storage. ĐỘC LẬP với IAM (dùng cả hai để defense in depth)." },
    { term: "Cloud DLP (Data Loss Prevention)", en: "Discover, classify and mask sensitive data (SSN, credit cards, passwords). Classification, redaction (replace with mask), de-identification (mask but allow trusted re-identification later). Works with Cloud Storage, BigQuery, Datastore; has APIs.", vi: "Phát hiện, phân loại và che dữ liệu nhạy cảm (SSN, thẻ tín dụng, mật khẩu). Classification, redaction (thay bằng mask), de-identification (che nhưng cho re-identification bởi bên tin cậy sau này). Dùng với Cloud Storage, BigQuery, Datastore; có API." },
    { term: "Web Security Scanner", en: "Runs security tests against a running app to find vulnerabilities (XSS, mixed content, outdated JS libraries). Done AHEAD of time (new release), not continuously in production.", vi: "Chạy test bảo mật trên app đang chạy để tìm lỗ hổng (XSS, mixed content, thư viện JS lỗi thời). Làm TRƯỚC (bản phát hành mới), không liên tục ở production." },
    { term: "Threat-detection family", en: "Anomaly Detection (behavior signals — leaked creds, coin mining), Event Threat Detection (analyze Cloud Logging stream — exfiltration, brute-force SSH), Container Threat Detection (runtime attacks — rogue binary/library executed in a running container).", vi: "Anomaly Detection (tín hiệu hành vi — lộ credential, coin mining), Event Threat Detection (phân tích luồng Cloud Logging — rò rỉ, brute-force SSH), Container Threat Detection (tấn công runtime — binary/library lạ chạy trong container đang chạy)." },
    { term: "Security Health Analytics", en: "Analyzes your GCP configuration for vulnerabilities/misconfigurations (no MFA, public bucket, public IP, no SSL) and checks compliance (PCI DSS, ISO 27001).", vi: "Phân tích cấu hình GCP tìm lỗ hổng/sai cấu hình (không MFA, bucket public, public IP, không SSL) và kiểm tra tuân thủ (PCI DSS, ISO 27001)." },
    { term: "Security Command Center (SCC)", en: "Consolidated security & data-risk dashboard — the single place for the big picture. Two tiers: Standard (Security Health Analytics, Web Security Scanner for public URLs/IPs, DLP, Cloud Armor, Anomaly Detection) and Premium (adds advanced SHA, scan all apps, Event + Container Threat Detection).", vi: "Dashboard hợp nhất về bảo mật & rủi ro dữ liệu — nơi duy nhất xem bức tranh tổng thể. Hai tier: Standard (Security Health Analytics, Web Security Scanner cho URL/IP public, DLP, Cloud Armor, Anomaly Detection) và Premium (thêm SHA nâng cao, scan mọi app, Event + Container Threat Detection)." },
  ],
  handsOn: [
    { en: "Create a Cloud Armor security policy with a deny rule and attach it to a backend service.", vi: "Tạo security policy Cloud Armor với rule deny và gắn vào backend service.", cmd: "gcloud compute security-policies create web-policy\ngcloud compute security-policies rules create 1000 --security-policy=web-policy \\\n  --src-ip-ranges=203.0.113.0/24 --action=deny-403" },
    { en: "Store a secret in Secret Manager and read it back.", vi: "Lưu một secret trong Secret Manager và đọc lại.", cmd: "printf 'super-secret' | gcloud secrets create db-password --data-file=-\ngcloud secrets versions access latest --secret=db-password" },
    { en: "Scan a container image for vulnerabilities, then list the findings.", vi: "Quét một image container tìm lỗ hổng, rồi liệt kê kết quả.", cmd: "gcloud artifacts docker images scan IMAGE_URL\ngcloud artifacts docker images list-vulnerabilities SCAN_ID" },
    { en: "Enable Binary Authorization on a cluster so only trusted images deploy.", vi: "Bật Binary Authorization trên cluster để chỉ image tin cậy được deploy.", cmd: "gcloud services enable binaryauthorization.googleapis.com\ngcloud container clusters update CLUSTER --enable-binauthz --region=us-central1" },
    { en: "Run a Cloud DLP inspection job over a Cloud Storage bucket for sensitive info types.", vi: "Chạy job kiểm tra Cloud DLP trên một bucket Cloud Storage tìm các info type nhạy cảm.", cmd: "# Console: Security → Data Loss Prevention → create inspection job → select bucket + info types (SSN, etc.)" },
  ],
  examTips: [
    { en: "Keyword → service: 'DDoS/OWASP/XSS/SQLi, live in prod' = Cloud Armor; 'store API keys/passwords' = Secret Manager; 'scan images for vulns' = Container Scanning API; 'only trusted images deploy' = Binary Authorization.", vi: "Từ khoá → dịch vụ: 'DDoS/OWASP/XSS/SQLi, trực tiếp ở prod' = Cloud Armor; 'lưu API key/mật khẩu' = Secret Manager; 'quét image tìm lỗ hổng' = Container Scanning API; 'chỉ image tin cậy được deploy' = Binary Authorization." },
    { en: "Keyword → service: 'stop data leaving a boundary even with IAM access' = VPC Service Controls; 'discover/classify/mask sensitive data (SSN, cards)' = Cloud DLP; 'overall security dashboard' = Security Command Center.", vi: "Từ khoá → dịch vụ: 'chặn dữ liệu rời ranh giới dù có quyền IAM' = VPC Service Controls; 'phát hiện/phân loại/che dữ liệu nhạy cảm (SSN, thẻ)' = Cloud DLP; 'dashboard bảo mật tổng thể' = Security Command Center." },
    { en: "Trap: Web Security Scanner runs ahead of release (test a running app); Cloud Armor protects live in production. Container Scanning/Binary Authorization are pre-deploy; Container Threat Detection is runtime.", vi: "Bẫy: Web Security Scanner chạy trước phát hành (test app đang chạy); Cloud Armor bảo vệ trực tiếp ở production. Container Scanning/Binary Authorization là trước deploy; Container Threat Detection là runtime." },
    { en: "Threat detection: leaked creds/coin mining = Anomaly Detection; log-stream threats (brute-force SSH, exfiltration) = Event Threat Detection; rogue binary in a running container = Container Threat Detection.", vi: "Phát hiện mối đe doạ: lộ credential/coin mining = Anomaly Detection; mối đe doạ trong luồng log (brute-force SSH, rò rỉ) = Event Threat Detection; binary lạ trong container đang chạy = Container Threat Detection." },
  ],
  mindmap: {
    en: `# Security in Google Cloud
## Protect apps
- Cloud Armor: DDoS + OWASP Top 10, allow/deny lists, live in prod
## Secrets
- Secret Manager: keys/passwords/certs, versioned, rotation, encrypted
## Image supply chain
- Container Scanning API (scan in Container/Artifact Registry, pre-deploy)
- Binary Authorization (only trusted/signed images → GKE/Cloud Run/Anthos)
## Data protection
- VPC Service Controls: stop exfiltration (BigQuery, GCS), independent of IAM
- Cloud DLP: discover/classify/redact/de-identify (SSN, cards)
## Vulnerability & threat detection
- Web Security Scanner (pre-release tests)
- Anomaly Detection (leaked creds, coin mining)
- Event Threat Detection (log stream: brute-force SSH, exfiltration)
- Container Threat Detection (runtime attacks)
- Security Health Analytics (misconfig + compliance PCI DSS/ISO 27001)
## Big picture
- Security Command Center
  - Standard tier
  - Premium tier (advanced SHA, all-app scan, Event + Container Threat Detection)`,
    vi: `# Bảo mật trong Google Cloud
## Bảo vệ app
- Cloud Armor: DDoS + OWASP Top 10, allow/deny list, trực tiếp ở production
## Secret
- Secret Manager: key/mật khẩu/chứng chỉ, có version, xoay, mã hoá
## Chuỗi cung ứng image
- Container Scanning API (quét trong Container/Artifact Registry, trước deploy)
- Binary Authorization (chỉ image tin cậy/đã ký → GKE/Cloud Run/Anthos)
## Bảo vệ dữ liệu
- VPC Service Controls: chặn rò rỉ (BigQuery, GCS), độc lập với IAM
- Cloud DLP: phát hiện/phân loại/redact/de-identify (SSN, thẻ)
## Phát hiện lỗ hổng & mối đe doạ
- Web Security Scanner (test trước phát hành)
- Anomaly Detection (lộ credential, coin mining)
- Event Threat Detection (luồng log: brute-force SSH, rò rỉ)
- Container Threat Detection (tấn công runtime)
- Security Health Analytics (sai cấu hình + tuân thủ PCI DSS/ISO 27001)
## Tổng thể
- Security Command Center
  - Tier Standard
  - Tier Premium (SHA nâng cao, scan mọi app, Event + Container Threat Detection)`,
  },
  comparison: {
    title: { en: "Google Cloud Security Services — Keyword Map", vi: "Dịch vụ bảo mật Google Cloud — Bản đồ từ khoá" },
    columns: [
      { en: "Service", vi: "Dịch vụ" },
      { en: "Solves", vi: "Giải quyết" },
      { en: "When / Note", vi: "Khi nào / Lưu ý" },
    ],
    rows: [
      { cells: [{ en: "Cloud Armor", vi: "Cloud Armor" }, { en: "DDoS + OWASP Top 10 (XSS, SQLi)", vi: "DDoS + OWASP Top 10 (XSS, SQLi)" }, { en: "Live in production; with Cloud Load Balancing", vi: "Trực tiếp ở production; cùng Cloud Load Balancing" }] },
      { cells: [{ en: "Secret Manager", vi: "Secret Manager" }, { en: "Store API keys/passwords/certs", vi: "Lưu API key/mật khẩu/chứng chỉ" }, { en: "Versioned, rotation, encrypted; never put secrets in code", vi: "Có version, xoay, mã hoá; không để secret trong code" }] },
      { cells: [{ en: "Container Scanning API", vi: "Container Scanning API" }, { en: "Find vulnerabilities in images", vi: "Tìm lỗ hổng trong image" }, { en: "Pre-deploy; auto on push to Container/Artifact Registry", vi: "Trước deploy; tự động khi push lên Container/Artifact Registry" }] },
      { cells: [{ en: "Binary Authorization", vi: "Binary Authorization" }, { en: "Only trusted/signed images deploy", vi: "Chỉ image tin cậy/đã ký được deploy" }, { en: "GKE, Cloud Run, Anthos; policies + attesters", vi: "GKE, Cloud Run, Anthos; policy + attester" }] },
      { cells: [{ en: "VPC Service Controls", vi: "VPC Service Controls" }, { en: "Prevent data exfiltration", vi: "Ngăn rò rỉ dữ liệu" }, { en: "BigQuery + GCS; independent of IAM", vi: "BigQuery + GCS; độc lập với IAM" }] },
      { cells: [{ en: "Cloud DLP", vi: "Cloud DLP" }, { en: "Discover/classify/mask sensitive data", vi: "Phát hiện/phân loại/che dữ liệu nhạy cảm" }, { en: "Redaction, de-identification; GCS/BigQuery/Datastore + APIs", vi: "Redaction, de-identification; GCS/BigQuery/Datastore + API" }] },
      { cells: [{ en: "Web Security Scanner", vi: "Web Security Scanner" }, { en: "Find app vulnerabilities (XSS, etc.)", vi: "Tìm lỗ hổng app (XSS, v.v.)" }, { en: "Ahead of release, tests a running app", vi: "Trước phát hành, test app đang chạy" }] },
      { cells: [{ en: "Container Threat Detection", vi: "Container Threat Detection" }, { en: "Runtime container attacks", vi: "Tấn công container ở runtime" }, { en: "Rogue binary/library executed while running", vi: "Binary/library lạ chạy khi đang chạy" }] },
      { cells: [{ en: "Security Command Center", vi: "Security Command Center" }, { en: "Consolidated security big picture", vi: "Bức tranh bảo mật tổng thể hợp nhất" }, { en: "Standard vs Premium tiers", vi: "Tier Standard vs Premium" }] },
    ],
  },
  quiz: [
    {
      q: { en: "You must protect a production app from DDoS attacks and common web vulnerabilities like SQL injection. Which service?", vi: "Bạn phải bảo vệ một app production khỏi tấn công DDoS và lỗ hổng web phổ biến như SQL injection. Dịch vụ nào?" },
      options: [
        { en: "Web Security Scanner", vi: "Web Security Scanner" },
        { en: "Cloud Armor", vi: "Cloud Armor" },
        { en: "Cloud DLP", vi: "Cloud DLP" },
        { en: "VPC Service Controls", vi: "VPC Service Controls" },
      ],
      answer: 1,
      explain: { en: "Cloud Armor protects live production apps from DDoS and OWASP Top 10. Web Security Scanner only tests ahead of release.", vi: "Cloud Armor bảo vệ app production trực tiếp khỏi DDoS và OWASP Top 10. Web Security Scanner chỉ test trước phát hành." },
    },
    {
      q: { en: "A user has IAM access to a BigQuery dataset, but you must prevent that data from being copied outside a defined boundary. What do you use?", vi: "Một user có quyền IAM tới một dataset BigQuery, nhưng bạn phải ngăn dữ liệu đó bị sao chép ra ngoài một ranh giới định trước. Bạn dùng gì?" },
      options: [
        { en: "Cloud Armor", vi: "Cloud Armor" },
        { en: "Stronger IAM roles", vi: "Role IAM chặt hơn" },
        { en: "VPC Service Controls", vi: "VPC Service Controls" },
        { en: "Binary Authorization", vi: "Binary Authorization" },
      ],
      answer: 2,
      explain: { en: "VPC Service Controls prevent data exfiltration beyond a boundary independently of IAM — use both for defense in depth.", vi: "VPC Service Controls ngăn rò rỉ dữ liệu ra ngoài ranh giới, độc lập với IAM — dùng cả hai để defense in depth." },
    },
    {
      q: { en: "You want to discover, classify and mask SSNs and credit card numbers stored in a Cloud Storage bucket. Best service?", vi: "Bạn muốn phát hiện, phân loại và che SSN và số thẻ tín dụng lưu trong một bucket Cloud Storage. Dịch vụ tốt nhất?" },
      options: [
        { en: "Cloud DLP (Data Loss Prevention)", vi: "Cloud DLP (Data Loss Prevention)" },
        { en: "Secret Manager", vi: "Secret Manager" },
        { en: "Security Health Analytics", vi: "Security Health Analytics" },
        { en: "Cloud KMS", vi: "Cloud KMS" },
      ],
      answer: 0,
      explain: { en: "Cloud DLP discovers, classifies, redacts and de-identifies sensitive data in Cloud Storage, BigQuery and Datastore.", vi: "Cloud DLP phát hiện, phân loại, redact và de-identify dữ liệu nhạy cảm trong Cloud Storage, BigQuery và Datastore." },
    },
    {
      q: { en: "You need a single consolidated dashboard for the overall security posture of your Google Cloud projects. Where do you go?", vi: "Bạn cần một dashboard hợp nhất duy nhất cho tình trạng bảo mật tổng thể của các project Google Cloud. Bạn đi đâu?" },
      options: [
        { en: "Cloud Logging", vi: "Cloud Logging" },
        { en: "Security Command Center", vi: "Security Command Center" },
        { en: "Event Threat Detection", vi: "Event Threat Detection" },
        { en: "Cloud Armor", vi: "Cloud Armor" },
      ],
      answer: 1,
      explain: { en: "Security Command Center is the consolidated security & data-risk dashboard, with Standard and Premium tiers.", vi: "Security Command Center là dashboard hợp nhất về bảo mật & rủi ro dữ liệu, có tier Standard và Premium." },
    },
    {
      q: { en: "While a container is running, an attacker downloads and executes an extra binary not in the image. Which service detects this?", vi: "Khi một container đang chạy, kẻ tấn công tải về và chạy một binary phụ không có trong image. Dịch vụ nào phát hiện điều này?" },
      options: [
        { en: "Container Scanning API", vi: "Container Scanning API" },
        { en: "Binary Authorization", vi: "Binary Authorization" },
        { en: "Container Threat Detection", vi: "Container Threat Detection" },
        { en: "Web Security Scanner", vi: "Web Security Scanner" },
      ],
      answer: 2,
      explain: { en: "Container Threat Detection finds runtime attacks (e.g. a rogue binary/library executed). Scanning and Binary Authorization act before deploy.", vi: "Container Threat Detection phát hiện tấn công runtime (vd binary/library lạ chạy). Scanning và Binary Authorization tác động trước khi deploy." },
    },
  ],
  flashcards: [
    { front: { en: "DDoS + OWASP Top 10 protection (live)", vi: "Bảo vệ DDoS + OWASP Top 10 (trực tiếp)" }, back: { en: "Cloud Armor (with Cloud Load Balancing)", vi: "Cloud Armor (cùng Cloud Load Balancing)" } },
    { front: { en: "Store API keys / passwords / certs", vi: "Lưu API key / mật khẩu / chứng chỉ" }, back: { en: "Secret Manager (versioned, rotation, encrypted — never in code)", vi: "Secret Manager (có version, xoay, mã hoá — không để trong code)" } },
    { front: { en: "Scan images vs enforce trusted images", vi: "Quét image vs bắt buộc image tin cậy" }, back: { en: "Container Scanning API finds vulns; Binary Authorization allows only trusted/signed images to deploy", vi: "Container Scanning API tìm lỗ hổng; Binary Authorization chỉ cho image tin cậy/đã ký deploy" } },
    { front: { en: "Prevent data exfiltration (even with IAM access)", vi: "Ngăn rò rỉ dữ liệu (dù có quyền IAM)" }, back: { en: "VPC Service Controls (BigQuery, GCS) — independent of IAM", vi: "VPC Service Controls (BigQuery, GCS) — độc lập với IAM" } },
    { front: { en: "Discover/classify/mask sensitive data", vi: "Phát hiện/phân loại/che dữ liệu nhạy cảm" }, back: { en: "Cloud DLP — redaction + de-identification (re-identification by trusted parties)", vi: "Cloud DLP — redaction + de-identification (re-identification bởi bên tin cậy)" } },
    { front: { en: "Web Security Scanner vs Cloud Armor timing", vi: "Thời điểm Web Security Scanner vs Cloud Armor" }, back: { en: "Scanner = ahead of release (test app); Cloud Armor = live in production", vi: "Scanner = trước phát hành (test app); Cloud Armor = trực tiếp ở production" } },
    { front: { en: "Consolidated security dashboard + tiers", vi: "Dashboard bảo mật hợp nhất + tier" }, back: { en: "Security Command Center — Standard vs Premium (Premium adds Event + Container Threat Detection, all-app scan)", vi: "Security Command Center — Standard vs Premium (Premium thêm Event + Container Threat Detection, scan mọi app)" } },
  ],
};
