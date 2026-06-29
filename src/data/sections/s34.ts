import type { Section } from "../../types";

const SLIDE =
  "https://github.com/in28minutes/course-material/raw/main/14-google-certified-professional-cloud-developer/Course-Presentation-GoogleCloudProfessionalCloudDeveloper-v2.pdf";

export const s34: Section = {
  id: "34-exploring-devops-and-sre",
  number: "34",
  group: "devops",
  videoCount: 13,
  estMinutes: 91,
  scenarios: [
    { situation: { en: "You have excess load on your application and want to drop or limit some requests rather than handle them all.", vi: "Ứng dụng quá tải và bạn muốn bỏ bớt hoặc giới hạn một phần request thay vì xử lý hết." }, answer: { en: "Load shedding / rate limiting", vi: "Load shedding / rate limiting" }, why: { en: "Reduce the load directly: set per-customer API limits, or for streaming aggregation drop a fraction of messages and still get good results.", vi: "Giảm tải trực tiếp: đặt giới hạn API theo loại khách hàng, hoặc với dữ liệu streaming aggregate thì bỏ một phần message vẫn cho kết quả tốt." } },
    { situation: { en: "Under heavy load you want to keep serving instead of failing, accepting a simpler response.", vi: "Khi tải nặng bạn muốn vẫn phục vụ thay vì lỗi, chấp nhận phản hồi đơn giản hơn." }, answer: { en: "Reduce quality of service", vi: "Giảm chất lượng dịch vụ" }, why: { en: "Return a hard-coded product list instead of calling the recommendations API, or serve static content instead of dynamic pages.", vi: "Trả về danh sách sản phẩm hard-code thay vì gọi recommendations API, hoặc trả nội dung tĩnh thay vì trang động." } },
    { situation: { en: "Microservice A keeps calling overloaded microservice B and all calls fail, piling on more load.", vi: "Microservice A liên tục gọi microservice B đang quá tải và mọi call đều lỗi, dồn thêm tải." }, answer: { en: "Circuit breaker", vi: "Circuit breaker" }, why: { en: "A stops calling B for a while and returns hard-coded responses, giving B time to recover and avoiding cascading failures.", vi: "A ngừng gọi B một lúc và trả phản hồi hard-code, cho B thời gian hồi phục và tránh lỗi dây chuyền." } },
    { situation: { en: "You want to find security vulnerabilities by simulating an authorized attack on your own GCP project.", vi: "Bạn muốn tìm lỗ hổng bảo mật bằng cách mô phỏng một cuộc tấn công có phép vào project GCP của mình." }, answer: { en: "Penetration testing (ethical hacking)", vi: "Penetration testing (ethical hacking)" }, why: { en: "On GCP you needn't notify Google; just test only your own projects within the terms of service. Can be white-box or black-box.", vi: "Trên GCP không cần báo Google; chỉ test project của chính bạn trong khuôn khổ điều khoản. Có thể white-box hoặc black-box." } },
    { situation: { en: "You want to verify the system stays acceptable even when components or the network actually fail.", vi: "Bạn muốn kiểm chứng hệ thống vẫn ổn ngay cả khi các thành phần hoặc mạng thực sự hỏng." }, answer: { en: "Resilience / chaos testing (e.g. Simian Army)", vi: "Resilience / chaos testing (vd Simian Army)" }, why: { en: "Deliberately fail layers (compute, network, DB) and stress them to see how the system reacts; include VPN/Interconnect failures.", vi: "Cố ý làm hỏng các tầng (compute, mạng, DB) và gây áp lực để xem hệ thống phản ứng ra sao; gồm cả lỗi VPN/Interconnect." } },
    { situation: { en: "You want to plan and execute a real outage in production for a defined period to validate recovery.", vi: "Bạn muốn lên kế hoạch và thực thi một sự cố thật trên production trong khoảng thời gian định trước để kiểm chứng khả năng phục hồi." }, answer: { en: "Disaster Recovery Testing (DRT)", vi: "Disaster Recovery Testing (DRT)" }, why: { en: "Communicate with teams, plan carefully, then execute a planned outage (e.g. disconnect a whole data center) and check apps cope.", vi: "Thông báo cho các đội, lên kế hoạch kỹ, rồi thực thi sự cố có kế hoạch (vd ngắt cả một data center) và xem ứng dụng có chịu được không." } },
    { situation: { en: "You created Docker images for microservices and need a private, GCP-controlled place to store images plus Maven/npm packages.", vi: "Bạn tạo Docker image cho các microservice và cần nơi riêng tư, do GCP kiểm soát để lưu image cùng gói Maven/npm." }, answer: { en: "Artifact Registry", vi: "Artifact Registry" }, why: { en: "Preferred over Container Registry: stores images and non-container artifacts, uses its own repos (pkg.dev) with repo-level IAM roles.", vi: "Ưu tiên hơn Container Registry: lưu image và artifact không phải container, dùng repo riêng (pkg.dev) với IAM theo từng repo." } },
  ],
  slideLink: SLIDE,
  title: {
    en: "Exploring DevOps and SRE",
    vi: "Khám phá DevOps và SRE",
  },
  summary: {
    en: "Software process evolved Waterfall → Agile → DevOps → SRE. DevOps is about getting better at three elements of great teams: communication (dev + business + ops as one team), fast feedback, and automation. Core practices: Continuous Integration (run tests + build/package on every commit), Continuous Deployment (also deploy to a dev/test env), Continuous Delivery (deploy to production frequently, sometimes with an approval gate), plus Infrastructure as Code (Terraform = cloud-neutral, Deployment Manager = GCP). GCP CI/CD tooling: Cloud Source Repositories (private Git), Cloud Build / Jenkins (CI), Spinnaker (multi-cloud CD), Container Registry / Artifact Registry (store images; Artifact Registry is preferred and stores more than just images). SRE is 'DevOps++ at Google': manage by SLOs, minimize toil, move fast by lowering cost of failure, share ownership. Key metrics: SLI (a measurement), SLO (SLI + target, internal), SLA (SLO + consequences in a contract, external), and error budget (drives release velocity).",
    vi: "Quy trình phần mềm tiến hoá Waterfall → Agile → DevOps → SRE. DevOps là làm tốt ba yếu tố của đội mạnh: giao tiếp (dev + business + ops thành một đội), phản hồi nhanh, và tự động hoá. Thực hành cốt lõi: Continuous Integration (chạy test + build/đóng gói mỗi lần commit), Continuous Deployment (còn deploy lên môi trường dev/test), Continuous Delivery (deploy lên production thường xuyên, đôi khi có cổng phê duyệt), cùng Infrastructure as Code (Terraform = trung lập cloud, Deployment Manager = GCP). Công cụ CI/CD trên GCP: Cloud Source Repositories (Git riêng tư), Cloud Build / Jenkins (CI), Spinnaker (CD đa cloud), Container Registry / Artifact Registry (lưu image; Artifact Registry được ưu tiên và lưu nhiều hơn chỉ image). SRE là 'DevOps++ tại Google': quản lý theo SLO, giảm toil, đi nhanh bằng cách giảm chi phí thất bại, chia sẻ trách nhiệm. Chỉ số chính: SLI (một phép đo), SLO (SLI + mục tiêu, nội bộ), SLA (SLO + hậu quả trong hợp đồng, bên ngoài), và error budget (điều phối tốc độ phát hành).",
  },
  simpleExplain: {
    en: `Think of building software like running a busy restaurant. DevOps is about three habits that make a great team: everyone talks to each other (the chefs, waiters, and managers act as ONE team), they get feedback fast (a taste-test before the dish leaves the kitchen), and they automate the boring repeated work. So every time someone changes a recipe, the kitchen automatically re-tests it and packs it up - that is "continuous integration" - and good versions get sent out to customers often.

SRE is Google's stricter version of the same idea, with measuring tools. Picture a pizza shop promising "we deliver in 30 minutes". The actual measured delivery time is the SLI. The goal you set inside the shop ("aim for under 25 min") is the SLO. The public promise on the menu with a refund if you fail is the SLA. And the "error budget" is your wiggle room: if you promise 99% on-time, you are allowed to be late 1% of the time - spend that slack on trying new things, but if you blow it, slow down and fix stuff.

There are also safety tricks: when too many orders flood in, you politely turn some away instead of crashing (load shedding). If the dessert station keeps failing, you stop sending orders there for a while so it can recover (circuit breaker). And you even rehearse disasters on purpose to make sure the shop survives them.`,
    vi: `Hãy coi việc làm phần mềm giống như vận hành một nhà hàng đông khách. DevOps là ba thói quen tạo nên đội mạnh: mọi người nói chuyện với nhau (đầu bếp, phục vụ, quản lý là MỘT đội), nhận phản hồi nhanh (nếm thử trước khi món rời bếp), và tự động hóa việc lặp đi lặp lại nhàm chán. Nên mỗi khi ai đó đổi công thức, bếp tự động nếm thử lại và đóng gói - đó là "continuous integration" - rồi bản tốt được gửi tới khách thường xuyên.

SRE là phiên bản nghiêm khắc hơn của cùng ý tưởng đó tại Google, kèm công cụ đo lường. Hình dung một tiệm pizza hứa "giao trong 30 phút". Thời gian giao thực tế đo được là SLI. Mục tiêu nội bộ bạn đặt ra ("ráng dưới 25 phút") là SLO. Lời hứa công khai trên thực đơn kèm hoàn tiền nếu trễ là SLA. Còn "error budget" là khoảng dư cho phép: nếu hứa đúng giờ 99%, bạn được phép trễ 1% - dùng phần dư đó để thử cái mới, nhưng nếu xài hết thì chậm lại và sửa lỗi.

Còn có vài mẹo an toàn: khi đơn đổ về quá nhiều, bạn lịch sự từ chối bớt thay vì sập tiệm (load shedding). Nếu quầy tráng miệng cứ hỏng, bạn ngừng đẩy đơn tới đó một lúc cho nó hồi phục (circuit breaker). Và bạn còn cố tình diễn tập thảm họa để chắc chắn tiệm sống sót qua được.`,
  },
  deepDive: {
    what: {
      en: "DevOps is a culture and set of practices aimed at improving three things on a team: communication (dev, business and ops as one team), fast feedback, and automation. SRE (Site Reliability Engineering) is Google's stricter, metrics-driven take on the same idea: manage by SLOs, minimize toil, and use error budgets. The supporting practices include CI/CD (Continuous Integration, Deployment, Delivery), Infrastructure as Code, and reliability patterns like load shedding and circuit breakers.",
      vi: "DevOps là văn hoá và tập hợp thực hành nhằm cải thiện ba thứ trong một đội: giao tiếp (dev, business và ops thành một đội), phản hồi nhanh, và tự động hoá. SRE (Site Reliability Engineering) là cách tiếp cận nghiêm khắc, dựa trên chỉ số của Google cho cùng ý tưởng: quản lý theo SLO, giảm toil, và dùng error budget. Các thực hành hỗ trợ gồm CI/CD (Continuous Integration, Deployment, Delivery), Infrastructure as Code, và các mẫu độ tin cậy như load shedding và circuit breaker.",
    },
    why: {
      en: "Without DevOps, teams ship slowly, blame each other, and break things in production. Automating tests, builds and deployments gives fast feedback and fewer manual errors. SRE adds clear reliability targets so teams know exactly how reliable to be and how fast they may release — the error budget turns 'reliability vs. speed' arguments into a simple number.",
      vi: "Không có DevOps, đội ship chậm, đổ lỗi cho nhau, và làm hỏng production. Tự động hoá test, build và deploy cho phản hồi nhanh và ít lỗi thủ công. SRE thêm mục tiêu độ tin cậy rõ ràng để đội biết chính xác cần tin cậy đến đâu và được phát hành nhanh đến đâu — error budget biến tranh cãi 'độ tin cậy vs tốc độ' thành một con số đơn giản.",
    },
    when: {
      en: "Adopt CI on every commit; add Continuous Deployment to push to dev/test automatically, and Continuous Delivery to release to production frequently. Use IaC (Terraform for cloud-neutral, Deployment Manager for GCP) whenever infrastructure must be repeatable. Apply load shedding and circuit breakers when services face overload; use chaos and DR testing for critical systems — but skip heavy SRE machinery for tiny throwaway projects.",
      vi: "Áp dụng CI mỗi lần commit; thêm Continuous Deployment để tự đẩy lên dev/test, và Continuous Delivery để phát hành lên production thường xuyên. Dùng IaC (Terraform cho trung lập cloud, Deployment Manager cho GCP) khi hạ tầng cần lặp lại được. Áp dụng load shedding và circuit breaker khi dịch vụ bị quá tải; dùng chaos và DR testing cho hệ thống quan trọng — nhưng bỏ qua bộ máy SRE nặng nề cho project nhỏ dùng một lần.",
    },
    how: {
      en: "Define SLIs (measurements like availability or latency), set SLOs (SLI + internal target), and SLAs (SLO + contractual consequences, external) — keep SLO stricter than SLA. Compute the error budget from the SLO (99% means 1% budget) and use it to gate releases. On GCP, wire Cloud Source Repositories + Cloud Build (CI) + Spinnaker (CD) and store artifacts in Artifact Registry (preferred over Container Registry).",
      vi: "Định nghĩa SLI (phép đo như availability hay latency), đặt SLO (SLI + mục tiêu nội bộ), và SLA (SLO + hậu quả hợp đồng, bên ngoài) — giữ SLO chặt hơn SLA. Tính error budget từ SLO (99% nghĩa là 1% budget) và dùng nó để kiểm soát phát hành. Trên GCP, ghép Cloud Source Repositories + Cloud Build (CI) + Spinnaker (CD) và lưu artifact trong Artifact Registry (ưu tiên hơn Container Registry).",
    },
    examples: [
      { en: "Every git push triggers Cloud Build to run unit tests and build a Docker image (Continuous Integration).", vi: "Mỗi lần git push kích hoạt Cloud Build chạy unit test và build Docker image (Continuous Integration)." },
      { en: "An SLA promises 99.99% availability with refunds if missed; internally the team sets a stricter 99.995% SLO.", vi: "Một SLA cam kết 99.99% sẵn sàng kèm hoàn tiền nếu trễ; nội bộ đội đặt SLO chặt hơn 99.995%." },
      { en: "When the budget for the month is burned by outages, the team freezes feature releases and focuses on stability.", vi: "Khi budget của tháng cạn vì sự cố, đội đóng băng phát hành tính năng và tập trung vào ổn định." },
      { en: "Service A wraps calls to overloaded service B in a circuit breaker, returning a fallback so failures do not cascade.", vi: "Service A bọc các lời gọi tới service B đang quá tải trong một circuit breaker, trả fallback để lỗi không lan dây chuyền." },
      { en: "Docker images and Maven packages are stored in Artifact Registry with repo-level IAM roles instead of Container Registry.", vi: "Docker image và gói Maven được lưu trong Artifact Registry với IAM theo từng repo thay vì Container Registry." },
    ],
  },
  objectives: [
    { en: "Describe the SDLC evolution (Waterfall → Spiral → Agile → DevOps → SRE) and why feedback matters.", vi: "Mô tả tiến hoá SDLC (Waterfall → Spiral → Agile → DevOps → SRE) và vì sao phản hồi quan trọng." },
    { en: "Distinguish Continuous Integration vs Continuous Deployment vs Continuous Delivery.", vi: "Phân biệt Continuous Integration vs Continuous Deployment vs Continuous Delivery." },
    { en: "Map GCP CI/CD tooling: Cloud Source Repositories, Cloud Build, Spinnaker, Artifact Registry.", vi: "Ánh xạ công cụ CI/CD trên GCP: Cloud Source Repositories, Cloud Build, Spinnaker, Artifact Registry." },
    { en: "Explain Infrastructure as Code: Deployment Manager (GCP) vs Terraform (cloud-neutral) + config mgmt.", vi: "Giải thích Infrastructure as Code: Deployment Manager (GCP) vs Terraform (trung lập cloud) + quản lý cấu hình." },
    { en: "Define SLI, SLO, SLA and error budget, and how SRE uses them.", vi: "Định nghĩa SLI, SLO, SLA và error budget, và cách SRE dùng chúng." },
    { en: "Recall SRE reliability best practices (load shedding, circuit breaker, chaos/resilience/DR testing).", vi: "Nhớ các best practice độ tin cậy của SRE (load shedding, circuit breaker, chaos/resilience/DR testing)." },
  ],
  keyConcepts: [
    { term: "DevOps", en: "Attitude of getting better at 3 elements of great teams: communication (dev+business+ops as one team), fast feedback, and automation (testing, provisioning, deploy, monitoring).", vi: "Tư duy làm tốt 3 yếu tố của đội mạnh: giao tiếp (dev+business+ops thành một đội), phản hồi nhanh, và tự động hoá (test, cấp hạ tầng, deploy, giám sát)." },
    { term: "Continuous Integration (CI)", en: "On every commit: automatically run unit/integration tests and build the deployable artifact (JAR/WAR or Docker image). Catch failures immediately.", vi: "Mỗi lần commit: tự động chạy unit/integration test và build artifact triển khai (JAR/WAR hoặc Docker image). Phát hiện lỗi tức thì." },
    { term: "Continuous Deployment", en: "CI plus automatically deploying to a real (dev/test/QA) environment and running automated tests there.", vi: "CI cộng việc tự động deploy lên môi trường thật (dev/test/QA) và chạy test tự động ở đó." },
    { term: "Continuous Delivery", en: "Continuously deploy to PRODUCTION (often many releases/day), sometimes with a manual approval gate for critical features.", vi: "Liên tục deploy lên PRODUCTION (thường nhiều lần/ngày), đôi khi có cổng phê duyệt thủ công cho tính năng quan trọng." },
    { term: "Infrastructure as Code (IaC)", en: "Create + version-control infrastructure like app code → repeatability, no config drift. Provisioning: Terraform (cloud-neutral) / Deployment Manager (GCP). Config mgmt: Chef/Puppet/Ansible/SaltStack.", vi: "Tạo + version-control hạ tầng như mã ứng dụng → lặp lại được, không config drift. Cấp phát: Terraform (trung lập cloud) / Deployment Manager (GCP). Quản lý cấu hình: Chef/Puppet/Ansible/SaltStack." },
    { term: "Cloud Deployment Manager", en: "GCP IaC service. YAML config + reusable templates (Python preferred, Jinja2 for simple). Auto rollback on error; free (pay for resources); deployment = managed set of resources; manifest = read-only expanded record.", vi: "Dịch vụ IaC của GCP. YAML config + template tái dùng (ưu tiên Python, Jinja2 cho đơn giản). Tự rollback khi lỗi; miễn phí (chỉ trả tiền tài nguyên); deployment = tập tài nguyên quản lý chung; manifest = bản ghi mở rộng chỉ-đọc." },
    { term: "Container Registry vs Artifact Registry", en: "Container Registry: images only, stored in GCS buckets (gcr.io). Artifact Registry (preferred): images + language/OS packages, own repos (pkg.dev), repo-level IAM roles.", vi: "Container Registry: chỉ image, lưu trong GCS bucket (gcr.io). Artifact Registry (ưu tiên): image + gói ngôn ngữ/OS, repo riêng (pkg.dev), IAM theo từng repo." },
    { term: "SLI / SLO / SLA", en: "SLI = a quantitative measure (availability, latency, throughput...). SLO = SLI + target, INTERNAL. SLA = SLO + consequences in a contract, EXTERNAL. Keep SLO stricter than SLA.", vi: "SLI = phép đo định lượng (availability, latency, throughput...). SLO = SLI + mục tiêu, NỘI BỘ. SLA = SLO + hậu quả trong hợp đồng, BÊN NGOÀI. Giữ SLO chặt hơn SLA." },
    { term: "Error budget", en: "Allowed unreliability under the SLO (e.g. 99% → 1% budget). Spend it on releases; if exhausted by failures, slow down. Lets each team set its own velocity.", vi: "Mức không tin cậy được phép dưới SLO (vd 99% → 1% budget). Dùng cho phát hành; nếu lỗi làm cạn budget thì chậm lại. Cho mỗi đội tự đặt tốc độ." },
  ],
  handsOn: [
    { en: "Create a private Git repo for your code (Cloud Source Repositories).", vi: "Tạo repo Git riêng tư cho mã (Cloud Source Repositories).", cmd: "gcloud source repos create my-app-repo\ngcloud source repos clone my-app-repo" },
    { en: "Create an Artifact Registry Docker repo (preferred over Container Registry).", vi: "Tạo repo Docker Artifact Registry (ưu tiên hơn Container Registry).", cmd: "gcloud artifacts repositories create my-images --repository-format=docker --location=us-central1" },
    { en: "Deploy infrastructure declaratively with Deployment Manager.", vi: "Triển khai hạ tầng kiểu khai báo bằng Deployment Manager.", cmd: "gcloud deployment-manager deployments create demo --config config.yaml\ngcloud deployment-manager deployments describe demo" },
    { en: "Grant an Artifact Registry role (repo-level IAM).", vi: "Cấp role Artifact Registry (IAM theo repo).", cmd: "gcloud artifacts repositories add-iam-policy-binding my-images --location=us-central1 --member=user:dev@example.com --role=roles/artifactregistry.writer" },
  ],
  examTips: [
    { en: "Keyword → service: 'private Git on GCP' = Cloud Source Repositories; 'managed CI/build artifacts' = Cloud Build; 'multi-cloud CD, blue-green/canary' = Spinnaker; 'cloud-neutral IaC' = Terraform; 'GCP-native IaC' = Deployment Manager.", vi: "Từ khoá → dịch vụ: 'Git riêng tư trên GCP' = Cloud Source Repositories; 'CI/build artifact có quản lý' = Cloud Build; 'CD đa cloud, blue-green/canary' = Spinnaker; 'IaC trung lập cloud' = Terraform; 'IaC bản địa GCP' = Deployment Manager." },
    { en: "Don't confuse SLI/SLO/SLA: SLI measures, SLO is the internal target, SLA is the external contract with penalties. SLO must be stricter than SLA.", vi: "Đừng nhầm SLI/SLO/SLA: SLI đo, SLO là mục tiêu nội bộ, SLA là hợp đồng bên ngoài có phạt. SLO phải chặt hơn SLA." },
    { en: "Error budget answers 'how fast can we release': budget left → keep shipping; budget burned by outages → slow down.", vi: "Error budget trả lời 'phát hành nhanh đến đâu': còn budget → tiếp tục ship; budget cạn vì sự cố → chậm lại." },
    { en: "Artifact Registry (not Container Registry) is the recommended store and can hold non-container artifacts too.", vi: "Artifact Registry (không phải Container Registry) là kho được khuyến nghị và còn lưu được artifact không phải container." },
  ],
  mindmap: {
    en: `# DevOps & SRE
## Evolution
- Waterfall → Spiral → Agile
- DevOps → SRE
- Feedback + automation
## DevOps = 3 elements
- Communication (dev+biz+ops)
- Fast feedback
- Automation
## CI/CD practices
- CI: tests + package on commit
- Continuous Deployment: deploy to dev/test
- Continuous Delivery: deploy to prod
- Static analysis (Lint/Sonar), security scan
## IaC
- Provisioning: Terraform (neutral) / Deployment Manager (GCP)
- Config mgmt: Chef/Puppet/Ansible/Salt
## GCP tooling
- Cloud Source Repositories (Git)
- Cloud Build / Jenkins (CI)
- Spinnaker (multi-cloud CD)
- Container Registry vs Artifact Registry
## SRE = DevOps++
- Manage by SLOs
- Minimize toil
- Move fast, low cost of failure
- Share ownership
## Metrics
- SLI: a measure
- SLO: SLI + target (internal)
- SLA: SLO + consequences (external)
- Error budget → velocity
## Reliability practices
- Load shedding / rate limiting
- Circuit breaker (avoid cascading failures)
- Penetration / load / resilience testing
- Chaos (Simian Army), DR testing`,
    vi: `# DevOps & SRE
## Tiến hoá
- Waterfall → Spiral → Agile
- DevOps → SRE
- Phản hồi + tự động hoá
## DevOps = 3 yếu tố
- Giao tiếp (dev+biz+ops)
- Phản hồi nhanh
- Tự động hoá
## Thực hành CI/CD
- CI: test + đóng gói khi commit
- Continuous Deployment: deploy lên dev/test
- Continuous Delivery: deploy lên prod
- Phân tích tĩnh (Lint/Sonar), quét bảo mật
## IaC
- Cấp phát: Terraform (trung lập) / Deployment Manager (GCP)
- Quản lý cấu hình: Chef/Puppet/Ansible/Salt
## Công cụ GCP
- Cloud Source Repositories (Git)
- Cloud Build / Jenkins (CI)
- Spinnaker (CD đa cloud)
- Container Registry vs Artifact Registry
## SRE = DevOps++
- Quản lý theo SLO
- Giảm toil
- Đi nhanh, chi phí thất bại thấp
- Chia sẻ trách nhiệm
## Chỉ số
- SLI: một phép đo
- SLO: SLI + mục tiêu (nội bộ)
- SLA: SLO + hậu quả (bên ngoài)
- Error budget → tốc độ phát hành
## Thực hành độ tin cậy
- Load shedding / rate limiting
- Circuit breaker (tránh lỗi dây chuyền)
- Penetration / load / resilience testing
- Chaos (Simian Army), DR testing`,
  },
  quiz: [
    {
      q: { en: "A team automatically runs unit + integration tests AND deploys to a QA environment on every commit, but NOT to production. Which practice?", vi: "Một đội tự động chạy unit + integration test VÀ deploy lên môi trường QA mỗi lần commit, nhưng KHÔNG lên production. Đây là thực hành nào?" },
      options: [
        { en: "Continuous Integration", vi: "Continuous Integration" },
        { en: "Continuous Deployment", vi: "Continuous Deployment" },
        { en: "Continuous Delivery", vi: "Continuous Delivery" },
        { en: "Infrastructure as Code", vi: "Infrastructure as Code" },
      ],
      answer: 1,
      explain: { en: "CI = tests + package only. Adding deploy to a real (non-prod) env = Continuous Deployment. Deploying to production = Continuous Delivery.", vi: "CI = chỉ test + đóng gói. Thêm deploy lên môi trường thật (không phải prod) = Continuous Deployment. Deploy lên production = Continuous Delivery." },
    },
    {
      q: { en: "Google offers customers 99.99% availability with financial penalties if missed, written in a contract. What is this?", vi: "Google cam kết 99.99% sẵn sàng với phạt tài chính nếu không đạt, ghi trong hợp đồng. Đây là gì?" },
      options: [
        { en: "SLI", vi: "SLI" },
        { en: "SLO", vi: "SLO" },
        { en: "SLA", vi: "SLA" },
        { en: "Error budget", vi: "Error budget" },
      ],
      answer: 2,
      explain: { en: "SLA = SLO + consequences in a contract (external). SLI is the measure; SLO is the internal target.", vi: "SLA = SLO + hậu quả trong hợp đồng (bên ngoài). SLI là phép đo; SLO là mục tiêu nội bộ." },
    },
    {
      q: { en: "You need a GCP-managed store that holds Docker images AND Maven/npm packages with per-repository IAM roles. Which service?", vi: "Bạn cần kho có quản lý của GCP lưu cả Docker image VÀ gói Maven/npm với IAM theo từng repo. Dịch vụ nào?" },
      options: [
        { en: "Container Registry", vi: "Container Registry" },
        { en: "Cloud Source Repositories", vi: "Cloud Source Repositories" },
        { en: "Artifact Registry", vi: "Artifact Registry" },
        { en: "Cloud Storage", vi: "Cloud Storage" },
      ],
      answer: 2,
      explain: { en: "Artifact Registry stores images + language/OS packages and supports repo-level roles. Container Registry stores only images in GCS buckets.", vi: "Artifact Registry lưu image + gói ngôn ngữ/OS và hỗ trợ role theo repo. Container Registry chỉ lưu image trong GCS bucket." },
    },
    {
      q: { en: "Microservice A keeps calling overloaded microservice B and failing. Which SRE pattern stops A from piling on more load until B recovers?", vi: "Microservice A liên tục gọi microservice B đang quá tải và thất bại. Mẫu SRE nào ngăn A dồn thêm tải cho tới khi B hồi phục?" },
      options: [
        { en: "Load shedding", vi: "Load shedding" },
        { en: "Circuit breaker", vi: "Circuit breaker" },
        { en: "Chaos testing", vi: "Chaos testing" },
        { en: "Penetration testing", vi: "Kiểm thử xâm nhập" },
      ],
      answer: 1,
      explain: { en: "Circuit breaker stops calls to a failing service for a while (returning a fallback) to avoid cascading failures, then retries.", vi: "Circuit breaker dừng gọi dịch vụ đang lỗi một lúc (trả về fallback) để tránh lỗi dây chuyền, rồi thử lại sau." },
    },
  ],
  flashcards: [
    { front: { en: "DevOps in one line", vi: "DevOps trong một câu" }, back: { en: "Get better at 3 things: communication (dev+biz+ops), fast feedback, automation.", vi: "Làm tốt 3 điều: giao tiếp (dev+biz+ops), phản hồi nhanh, tự động hoá." } },
    { front: { en: "CI vs Continuous Deployment vs Delivery", vi: "CI vs Continuous Deployment vs Delivery" }, back: { en: "CI = test+package; Deployment = also deploy to dev/test; Delivery = deploy to production.", vi: "CI = test+đóng gói; Deployment = thêm deploy dev/test; Delivery = deploy production." } },
    { front: { en: "Terraform vs Deployment Manager", vi: "Terraform vs Deployment Manager" }, back: { en: "Terraform = cloud-neutral IaC; Deployment Manager = GCP-native IaC (YAML + Python/Jinja2 templates).", vi: "Terraform = IaC trung lập cloud; Deployment Manager = IaC bản địa GCP (YAML + template Python/Jinja2)." } },
    { front: { en: "SLI / SLO / SLA", vi: "SLI / SLO / SLA" }, back: { en: "SLI = measure; SLO = SLI+target (internal); SLA = SLO+penalties (external). SLO stricter than SLA.", vi: "SLI = phép đo; SLO = SLI+mục tiêu (nội bộ); SLA = SLO+phạt (bên ngoài). SLO chặt hơn SLA." } },
    { front: { en: "Error budget purpose", vi: "Mục đích error budget" }, back: { en: "Drives release velocity: budget left → ship more; burned → slow down.", vi: "Điều phối tốc độ phát hành: còn budget → ship thêm; cạn → chậm lại." } },
    { front: { en: "Container Registry vs Artifact Registry", vi: "Container Registry vs Artifact Registry" }, back: { en: "CR: images only via GCS (gcr.io). AR (preferred): images + packages, own repos (pkg.dev), repo IAM.", vi: "CR: chỉ image qua GCS (gcr.io). AR (ưu tiên): image + gói, repo riêng (pkg.dev), IAM theo repo." } },
    { front: { en: "Chaos / resilience testing", vi: "Chaos / resilience testing" }, back: { en: "Deliberately fail parts (e.g. Simian Army) to verify the system stays acceptable; include network & DR.", vi: "Cố ý làm hỏng các phần (vd Simian Army) để kiểm chứng hệ thống vẫn ổn; gồm cả mạng & DR." } },
  ],
};
