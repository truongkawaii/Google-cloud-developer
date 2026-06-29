import type { Section } from "../../types";

const SLIDE =
  "https://github.com/in28minutes/course-material/raw/main/14-google-certified-professional-cloud-developer/Course-Presentation-GoogleCloudProfessionalCloudDeveloper-v2.pdf";

export const s16: Section = {
  id: "16-going-deeper-with-google-cloud-run",
  number: "16",
  group: "serverless",
  videoCount: 7,
  estMinutes: 49,
  slideNotes: [
    { topic: { en: "--no-build mechanics: source mounted on base image", vi: "Cơ chế --no-build: source mount lên base image" }, detail: { en: "With --source --no-build the source folder is uploaded to Cloud Storage and mounted directly on top of a base image (e.g. --base-image=python:3.11) — you also pass --command and --args (e.g. --command=python --args=app.py) to start it. No build step runs.", vi: "Với --source --no-build, thư mục source được tải lên Cloud Storage và mount trực tiếp lên base image (vd --base-image=python:3.11) — bạn truyền thêm --command và --args (vd --command=python --args=app.py) để khởi động. Không chạy bước build." } },
    { topic: { en: "Concrete concurrency math (800 requests)", vi: "Phép tính concurrency cụ thể (800 request)" }, detail: { en: "If 800 requests arrive at once: concurrency=1 needs ~800 instances; concurrency=80 needs only ~10. Higher concurrency directly means fewer instances, lower cost, and faster scaling.", vi: "Nếu 800 request tới cùng lúc: concurrency=1 cần ~800 instance; concurrency=80 chỉ cần ~10. Concurrency cao trực tiếp nghĩa là ít instance hơn, chi phí thấp hơn, scale nhanh hơn." } },
    { topic: { en: "Disable a service with --scaling=0", vi: "Tắt service bằng --scaling=0" }, detail: { en: "gcloud run services update SERVICE --scaling=0 disables the service entirely; --scaling=N sets a fixed manual instance count. These differ from --min/--max which tune automatic scaling.", vi: "gcloud run services update SERVICE --scaling=0 tắt hẳn service; --scaling=N đặt số instance manual cố định. Khác với --min/--max vốn tinh chỉnh automatic scaling." } },
    { topic: { en: "Concurrency configurable on deploy OR update", vi: "Concurrency cấu hình khi deploy HOẶC update" }, detail: { en: "Set concurrency either at deploy time (gcloud run deploy SERVICE --concurrency N) or on an existing service (gcloud run services update SERVICE --concurrency N) — you don't have to redeploy to change it.", vi: "Đặt concurrency khi deploy (gcloud run deploy SERVICE --concurrency N) hoặc trên service đang chạy (gcloud run services update SERVICE --concurrency N) — không cần redeploy để đổi." } },
    { topic: { en: "When instance-based billing is REQUIRED, not just recommended", vi: "Khi nào instance-based BẮT BUỘC, không chỉ khuyến nghị" }, detail: { en: "The slide distinguishes 'recommended for' (stable traffic) from 'required when' — instance-based billing is mandatory when attaching GPUs, maintaining active minimum instances, or running asynchronous background threads.", vi: "Slide phân biệt 'khuyến nghị cho' (traffic ổn định) với 'bắt buộc khi' — instance-based billing là bắt buộc khi gắn GPU, duy trì min instance active, hoặc chạy thread nền bất đồng bộ." } },
    { topic: { en: "Serverless NEGs route to multi-region backends", vi: "Serverless NEG định tuyến tới backend đa region" }, detail: { en: "For multi-region serving, a global HTTPS load balancer with a single anycast IP fronts the regions, and Serverless NEGs (Network Endpoint Groups) map Cloud Run revisions to backend targets; if one region fails traffic shifts automatically.", vi: "Để phục vụ đa region, một global HTTPS load balancer với một anycast IP đặt trước các region, và Serverless NEG (Network Endpoint Group) ánh xạ revision Cloud Run tới backend target; nếu một region lỗi thì traffic tự chuyển." } },
    { topic: { en: "Four deploy options vs three", vi: "Bốn lựa chọn deploy thay vì ba" }, detail: { en: "Note the deploy choices map cleanly to scenarios: CI/CD already built image → --image; have a Dockerfile or supported language → --source (build); JAR/script with no new image per revision → --source --no-build; need full control of image creation → --image.", vi: "Lưu ý các lựa chọn deploy ánh xạ rõ với tình huống: CI/CD đã build image → --image; có Dockerfile hoặc ngôn ngữ hỗ trợ → --source (build); JAR/script không build image mới mỗi revision → --source --no-build; cần toàn quyền tạo image → --image." } },
  ],
  scenarios: [
    { situation: { en: "You already have container images built by your CI/CD pipeline.", vi: "Bạn đã có sẵn container image do pipeline CI/CD build." }, answer: { en: "Deploy pre-created image (--image)", vi: "Deploy image build sẵn (--image)" }, why: { en: "The image already exists, so deploying by URL is easiest and gives full control over image creation.", vi: "Image đã tồn tại, nên deploy theo URL là dễ nhất và toàn quyền kiểm soát việc tạo image." } },
    { situation: { en: "You have a Dockerfile and want Cloud Run to use it during deployment.", vi: "Bạn có Dockerfile và muốn Cloud Run dùng nó khi deploy." }, answer: { en: "Deploy source with build (--source .)", vi: "Deploy source có build (--source .)" }, why: { en: "--source lets Cloud Build build the image from your Dockerfile, push to Artifact Registry, then deploy.", vi: "--source để Cloud Build build image từ Dockerfile, đẩy lên Artifact Registry rồi deploy." } },
    { situation: { en: "You have a JAR, Python script, or pre-packaged artifact ready and do not want to build a new image for each revision.", vi: "Bạn có sẵn JAR, script Python hoặc artifact đóng gói và không muốn build image mới mỗi revision." }, answer: { en: "Deploy source without build (--source . --no-build + base image)", vi: "Deploy source không build (--source . --no-build + base image)" }, why: { en: "The source is overlaid on a base image and run directly — no container is built, so deploys are faster.", vi: "Source được overlay lên base image và chạy trực tiếp — không build container, nên deploy nhanh hơn." } },
    { situation: { en: "You need full control over container image creation.", vi: "Bạn cần toàn quyền kiểm soát việc tạo container image." }, answer: { en: "Deploy pre-created image (--image)", vi: "Deploy image build sẵn (--image)" }, why: { en: "Building the image yourself and deploying with --image gives complete control over its contents.", vi: "Tự build image rồi deploy bằng --image cho toàn quyền với nội dung image." } },
    { situation: { en: "A service has sporadic or spiky traffic — which billing model?", vi: "Một service có traffic rời rạc hoặc giật cục — chọn mô hình billing nào?" }, answer: { en: "Request-based billing", vi: "Request-based billing" }, why: { en: "Request-based billing charges per request and is ideal for event-driven or highly variable traffic.", vi: "Request-based tính theo request và lý tưởng cho traffic event-driven hoặc biến động mạnh." } },
    { situation: { en: "Run a fixed number of instances always, without autoscaling.", vi: "Luôn chạy một số instance cố định, không tự co giãn." }, answer: { en: "Manual scaling (--scaling=N)", vi: "Manual scaling (--scaling=N)" }, why: { en: "Manual scaling pins a specific instance count; --scaling=0 disables the service entirely.", vi: "Manual scaling cố định số instance cụ thể; --scaling=0 tắt hẳn service." } },
    { situation: { en: "Serve global users with low latency and survive a regional outage.", vi: "Phục vụ user toàn cầu với độ trễ thấp và chịu được sự cố một region." }, answer: { en: "Multi-region deploy + global HTTPS LB (single Anycast IP)", vi: "Deploy đa region + global HTTPS LB (một Anycast IP)" }, why: { en: "Serverless NEGs route a single anycast IP to regional backends; if one region fails, traffic shifts automatically.", vi: "Serverless NEG định tuyến một anycast IP tới backend từng region; nếu một region lỗi, traffic tự chuyển." } },
  ],
  slideLink: SLIDE,
  title: {
    en: "Going Deeper with Google Cloud Run",
    vi: "Đi sâu vào Google Cloud Run",
  },
  summary: {
    en: "Cloud Run runs containers serverlessly with three deploy options: (1) deploy a pre-built image with --image (full control); (2) --source with build — Cloud Build builds the image from your source using buildpacks (Python/Node/Java/Go) or a Dockerfile, pushes it to Artifact Registry, then deploys; (3) --source --no-build — no container is built; your source is uploaded to Cloud Storage and overlaid on a base image and run directly (faster deploys). Scaling is automatic by default (scales to zero); set --min to avoid cold starts and --max to cap scaling, or --scaling=N for manual (fixed) scaling, --scaling=0 to disable. Concurrency = requests handled per instance at once (default 80); higher concurrency = fewer instances = lower cost; set --concurrency=1 if the app can't handle parallel requests. Pricing: request-based billing (default, for spiky/event-driven traffic) vs instance-based billing (for steady traffic; mandatory for GPUs, min-instances, or background threads). Deploy to multiple regions with --regions plus a global HTTPS load balancer (single Anycast IP) for low latency and HA.",
    vi: "Cloud Run chạy container kiểu serverless với ba lựa chọn deploy: (1) deploy image đã build sẵn bằng --image (toàn quyền kiểm soát); (2) --source có build — Cloud Build build image từ source bằng buildpack (Python/Node/Java/Go) hoặc Dockerfile, đẩy lên Artifact Registry rồi deploy; (3) --source --no-build — không build container; source được tải lên Cloud Storage và overlay lên base image rồi chạy trực tiếp (deploy nhanh hơn). Scaling mặc định là automatic (scale về 0); đặt --min để tránh cold start và --max để giới hạn, hoặc --scaling=N cho manual (cố định), --scaling=0 để tắt. Concurrency = số request một instance xử lý cùng lúc (mặc định 80); concurrency cao = ít instance = chi phí thấp; đặt --concurrency=1 nếu app không xử lý được request song song. Giá: request-based (mặc định, cho traffic spiky/event-driven) vs instance-based (cho traffic ổn định; bắt buộc khi dùng GPU, min-instances, hoặc thread nền). Deploy nhiều region bằng --regions cùng global HTTPS load balancer (một Anycast IP) để độ trễ thấp và HA.",
  },
  simpleExplain: {
    en: `This is the "advanced settings" tour of running your app on Cloud Run. There are three ways to hand it your app: give it a fully-packed lunchbox you already made, give it just the raw ingredients and let Cloud Run pack the lunchbox for you, or hand it your code and let it run on top of a ready-made starter box without packing anything (the fastest way).
There is also a neat trick about how many customers one worker can serve at the same time. If one worker can handle 80 people at once and 800 show up, you only need about 10 workers instead of 800, so it is much cheaper. If your app gets confused serving more than one person at a time, you tell it "one person per worker".
On paying: if visitors come in random bursts, pay only when someone visits; if there is a steady stream all day, it is cheaper to just rent the workers full-time. And if you want fast service for people all over the world that keeps working even if one city's office goes down, you open the same shop in several cities and put one smart front desk that sends each person to their nearest one.`,
    vi: `Đây là phần "cài đặt nâng cao" khi chạy app trên Cloud Run. Có ba cách đưa app cho nó: đưa hộp cơm đã đóng gói sẵn bạn tự làm, đưa nguyên liệu thô để Cloud Run tự đóng hộp giúp bạn, hoặc đưa code rồi cho chạy trên một hộp khởi đầu làm sẵn mà không cần đóng gói gì (cách nhanh nhất).
Còn có một mẹo hay về việc một nhân viên phục vụ được bao nhiêu khách cùng lúc. Nếu một người lo được 80 khách một lần và có 800 khách tới, bạn chỉ cần khoảng 10 nhân viên thay vì 800, nên rẻ hơn nhiều. Nếu app của bạn bị rối khi phục vụ nhiều người một lúc, bạn bảo nó "mỗi nhân viên một khách thôi".
Về tiền: nếu khách tới thành từng đợt thất thường, chỉ trả khi có khách ghé; nếu khách đều đặn cả ngày, thuê nhân viên trọn ngày sẽ rẻ hơn. Và nếu muốn phục vụ nhanh cho người khắp thế giới mà vẫn chạy được dù một thành phố gặp sự cố, bạn mở cùng một tiệm ở nhiều thành phố và đặt một quầy lễ tân thông minh, đưa mỗi người tới chỗ gần họ nhất.`,
  },
  deepDive: {
    what: {
      en: "This section covers the advanced controls of Cloud Run: how you hand it your app (three deploy options), how it scales, how many requests one instance handles at once (concurrency), how you are billed, and how you serve users across multiple regions. The three deploy options are --image (pre-built), --source (Cloud Build builds it), and --source --no-build (source overlaid on a base image).",
      vi: "Phan nay noi ve cac dieu khien nang cao cua Cloud Run: cach ban dua app cho no (ba lua chon deploy), cach no scale, mot instance xu ly bao nhieu request cung luc (concurrency), cach tinh tien, va cach phuc vu user qua nhieu region. Ba lua chon deploy la --image (build san), --source (Cloud Build build), va --source --no-build (source overlay len base image).",
    },
    why: {
      en: "The right deploy option saves time and gives the right level of control: --image suits an existing CI/CD pipeline, --source removes the need to build yourself, and --no-build skips container builds entirely for faster deploys. Tuning concurrency and scaling directly controls how many instances run, which directly controls cost. Choosing the correct billing model and a multi-region setup balances cost against latency and high availability.",
      vi: "Lua chon deploy dung giup tiet kiem thoi gian va cho dung muc kiem soat: --image hop voi pipeline CI/CD san co, --source bo viec tu build, va --no-build bo han buoc build container cho deploy nhanh hon. Tinh chinh concurrency va scaling truc tiep kiem soat so instance chay, tu do truc tiep kiem soat chi phi. Chon dung mo hinh billing va thiet lap da region can bang chi phi voi do tre va tinh san sang cao.",
    },
    when: {
      en: "Use --image when your image is already built and you want full control; --source when you have a Dockerfile or a supported language; --source --no-build for a jar/script when you do not want a new image per revision. Use request-based billing for spiky/event-driven traffic and instance-based for steady traffic (instance-based is mandatory for GPUs, minimum instances, or background threads). Set --concurrency=1 when the app cannot handle parallel requests.",
      vi: "Dung --image khi image da build san va ban muon toan quyen; --source khi co Dockerfile hoac ngon ngu duoc ho tro; --source --no-build cho jar/script khi khong muon image moi moi revision. Dung request-based billing cho traffic spiky/event-driven va instance-based cho traffic on dinh (instance-based bat buoc khi dung GPU, min instances, hoac thread nen). Dat --concurrency=1 khi app khong xu ly duoc request song song.",
    },
    how: {
      en: "Deploy with gcloud run deploy SERVICE plus --image, --source, or --source --no-build --base-image=python:3.11. Scaling is automatic by default (scales to zero); set --min to avoid cold starts, --max to cap it, or --scaling=N for a fixed manual count (--scaling=0 disables the service). Concurrency defaults to 80 (set with --concurrency). For multi-region, deploy with --regions=r1,r2 and front it with a global HTTPS load balancer using a single Anycast IP and Serverless NEGs.",
      vi: "Deploy bang gcloud run deploy SERVICE cong --image, --source, hoac --source --no-build --base-image=python:3.11. Scaling mac dinh la automatic (scale ve 0); dat --min de tranh cold start, --max de gioi han, hoac --scaling=N cho so co dinh manual (--scaling=0 tat service). Concurrency mac dinh 80 (dat bang --concurrency). De da region, deploy bang --regions=r1,r2 va dat truoc mot global HTTPS load balancer dung mot Anycast IP va Serverless NEG.",
    },
    examples: [
      { en: "A team whose CI/CD pipeline already builds images deploys with gcloud run deploy myapp --image=...:1.0 for full control.", vi: "Mot team co pipeline CI/CD da build san image deploy bang gcloud run deploy myapp --image=...:1.0 de toan quyen." },
      { en: "A Python developer with no Dockerfile runs gcloud run deploy myapp --source . and lets a buildpack build the image automatically.", vi: "Mot lap trinh vien Python khong co Dockerfile chay gcloud run deploy myapp --source . va de buildpack tu build image." },
      { en: "If 800 requests arrive at once with concurrency=80, Cloud Run needs only about 10 instances instead of 800.", vi: "Neu 800 request toi cung luc voi concurrency=80, Cloud Run chi can khoang 10 instance thay vi 800." },
      { en: "A service with steady all-day traffic switches to instance-based billing to pay a flat instance rate instead of per request.", vi: "Mot service co traffic on dinh ca ngay chuyen sang instance-based billing de tra phi instance co dinh thay vi theo tung request." },
      { en: "A global app deploys to us-east1 and europe-west1, fronted by a global HTTPS load balancer so a regional outage shifts traffic automatically.", vi: "Mot app toan cau deploy toi us-east1 va europe-west1, dat truoc global HTTPS load balancer de su co mot region tu chuyen traffic." },
    ],
  },
  objectives: [
    { en: "Distinguish the three Cloud Run deploy options: --image, --source (build), --source --no-build.", vi: "Phân biệt ba lựa chọn deploy Cloud Run: --image, --source (build), --source --no-build." },
    { en: "Explain how --source uses buildpacks or a Dockerfile via Cloud Build → Artifact Registry.", vi: "Giải thích --source dùng buildpack hoặc Dockerfile qua Cloud Build → Artifact Registry." },
    { en: "Configure scaling: automatic (scale to zero, --min/--max) vs manual (--scaling=N).", vi: "Cấu hình scaling: automatic (scale về 0, --min/--max) vs manual (--scaling=N)." },
    { en: "Understand concurrency (default 80) and its effect on instance count and cost.", vi: "Hiểu concurrency (mặc định 80) và ảnh hưởng tới số instance và chi phí." },
    { en: "Choose request-based vs instance-based billing for the traffic pattern.", vi: "Chọn billing request-based vs instance-based theo dạng traffic." },
    { en: "Deploy a service to multiple regions with a global HTTPS load balancer (Anycast IP).", vi: "Deploy service nhiều region với global HTTPS load balancer (Anycast IP)." },
  ],
  keyConcepts: [
    { term: "--image (pre-built)", en: "Deploy an already-built container image by URL. Easiest path and gives full control over image creation; ideal when a CI/CD pipeline already built the image.", vi: "Deploy image container đã build sẵn theo URL. Cách dễ nhất và toàn quyền kiểm soát việc tạo image; lý tưởng khi pipeline CI/CD đã build sẵn image." },
    { term: "--source (build)", en: "You give source; Cloud Build builds an image (buildpacks for Python/Node/Java/Go, or your Dockerfile), pushes to Artifact Registry, then deploys to Cloud Run. No need to build the image yourself.", vi: "Bạn cung cấp source; Cloud Build build image (buildpack cho Python/Node/Java/Go, hoặc Dockerfile của bạn), đẩy lên Artifact Registry rồi deploy lên Cloud Run. Không cần tự build image." },
    { term: "--source --no-build", en: "No image is built. Source is uploaded to Cloud Storage and overlaid on a provided --base-image, then run directly. Faster deploys; good for jars/scripts/pre-packaged artifacts.", vi: "Không build image. Source được tải lên Cloud Storage và overlay lên --base-image bạn cung cấp, rồi chạy trực tiếp. Deploy nhanh hơn; hợp với jar/script/artifact đóng gói sẵn." },
    { term: "Automatic scaling", en: "Default. Adds instances as traffic rises, removes them as it falls, and scales to zero with no traffic. Configure --min (avoid cold starts) and --max (cap scaling).", vi: "Mặc định. Thêm instance khi traffic tăng, bớt khi giảm, scale về 0 khi không có traffic. Cấu hình --min (tránh cold start) và --max (giới hạn)." },
    { term: "Manual scaling", en: "Fixed instance count via --scaling=N (e.g. 10 always running). --scaling=auto enables auto; --scaling=0 disables the service.", vi: "Số instance cố định qua --scaling=N (vd 10 luôn chạy). --scaling=auto bật auto; --scaling=0 tắt service." },
    { term: "Concurrency", en: "Max requests one instance handles simultaneously. Default 80. Higher = fewer instances = lower cost + faster scaling. Set --concurrency=1 if the app can't do parallel requests.", vi: "Số request tối đa một instance xử lý đồng thời. Mặc định 80. Càng cao = càng ít instance = chi phí thấp + scale nhanh. Đặt --concurrency=1 nếu app không xử lý song song." },
    { term: "Request-based billing", en: "Default. Billed per request plus a per-second rate for vCPU and memory used during request processing. Best for event-driven / spiky / highly variable traffic.", vi: "Mặc định. Tính theo request cộng phí theo giây cho vCPU và bộ nhớ dùng khi xử lý request. Hợp với traffic event-driven / spiky / biến động mạnh." },
    { term: "Instance-based billing", en: "Charged for the whole instance lifetime, no per-request fee. Best for steady/continuous traffic. Mandatory with GPUs, minimum active instances, or background threads.", vi: "Tính cho toàn bộ vòng đời instance, không phí theo request. Hợp với traffic ổn định/liên tục. Bắt buộc khi dùng GPU, min active instances, hoặc thread nền." },
    { term: "Multi-region + global LB", en: "Deploy the same service to several regions (--regions). Front with a global HTTPS load balancer (single global Anycast IP) for low latency and HA across regions.", vi: "Deploy cùng service tới nhiều region (--regions). Đặt trước một global HTTPS load balancer (một Anycast IP toàn cầu) để độ trễ thấp và HA giữa các region." },
  ],
  handsOn: [
    { en: "Deploy a pre-built image from Artifact Registry (full control).", vi: "Deploy image đã build sẵn từ Artifact Registry (toàn quyền).", cmd: "gcloud run deploy myapp --image=us-central1-docker.pkg.dev/PROJECT/repo/myapp:1.0" },
    { en: "Deploy from source — Cloud Build builds via buildpack or Dockerfile in the current dir.", vi: "Deploy từ source — Cloud Build build qua buildpack hoặc Dockerfile trong thư mục hiện tại.", cmd: "gcloud run deploy myapp --source ." },
    { en: "Deploy source WITHOUT building a container (faster), supplying a base image.", vi: "Deploy source mà KHÔNG build container (nhanh hơn), cung cấp base image.", cmd: "gcloud run deploy myapp --source . --no-build --base-image=python:3.11" },
    { en: "Set scaling and concurrency on deploy (min/max instances, default concurrency 80).", vi: "Đặt scaling và concurrency khi deploy (min/max instances, concurrency mặc định 80).", cmd: "gcloud run deploy myapp --image=IMAGE --min=5 --max=100 --concurrency=80" },
    { en: "Deploy to multiple regions (front later with a global HTTPS load balancer).", vi: "Deploy nhiều region (sau đó đặt trước global HTTPS load balancer).", cmd: "gcloud run deploy myapp --image=IMAGE --regions=us-east1,us-central1" },
  ],
  examTips: [
    { en: "Deploy-option keywords: 'image already built / full control' → --image; 'have a Dockerfile or supported language, let Cloud Run build' → --source; 'pre-packaged jar/script, no image per revision, faster' → --source --no-build (+ base image).", vi: "Từ khoá lựa chọn deploy: 'image đã build / toàn quyền' → --image; 'có Dockerfile hoặc ngôn ngữ hỗ trợ, để Cloud Run build' → --source; 'jar/script đóng gói sẵn, không build mỗi revision, nhanh hơn' → --source --no-build (+ base image)." },
    { en: "Concurrency trap: default is 80; 'app can't handle parallel requests' → --concurrency=1 (one instance per request). Higher concurrency lowers instance count and cost.", vi: "Bẫy concurrency: mặc định 80; 'app không xử lý request song song' → --concurrency=1 (một instance mỗi request). Concurrency cao giảm số instance và chi phí." },
    { en: "Billing trap: spiky/event-driven → request-based (default); steady traffic → instance-based. Instance-based is MANDATORY for GPUs, min-instances, or background threads.", vi: "Bẫy billing: spiky/event-driven → request-based (mặc định); traffic ổn định → instance-based. Instance-based BẮT BUỘC khi dùng GPU, min-instances, hoặc thread nền." },
    { en: "Scaling keywords: 'avoid cold starts' → --min; 'cap auto-scaling' → --max; 'fixed count always' → --scaling=N (manual); 'disable service' → --scaling=0. Global users → multi-region + global HTTPS LB (Anycast IP).", vi: "Từ khoá scaling: 'tránh cold start' → --min; 'giới hạn auto-scale' → --max; 'số cố định luôn chạy' → --scaling=N (manual); 'tắt service' → --scaling=0. User toàn cầu → multi-region + global HTTPS LB (Anycast IP)." },
  ],
  mindmap: {
    en: `# Cloud Run Deep Dive
## Deploy options
- --image (pre-built)
  - easiest, full control
- --source (build)
  - Cloud Build → buildpacks / Dockerfile
  - → Artifact Registry → Cloud Run
- --source --no-build
  - source on Cloud Storage
  - overlay on base image, run direct
  - faster, no image per revision
## Scaling
- automatic (default, scale to zero)
  - --min (avoid cold starts)
  - --max (cap scaling)
- manual: --scaling=N
- disable: --scaling=0
## Concurrency
- requests per instance (default 80)
- higher → fewer instances, lower cost
- --concurrency=1 if no parallel
## Pricing
- request-based (default): spiky/event-driven
- instance-based: steady traffic
  - mandatory: GPU / min-instances / bg threads
## Multi-region
- --regions=r1,r2
- global HTTPS LB
- single Anycast IP → low latency + HA`,
    vi: `# Đi sâu vào Cloud Run
## Lựa chọn deploy
- --image (build sẵn)
  - dễ nhất, toàn quyền
- --source (build)
  - Cloud Build → buildpacks / Dockerfile
  - → Artifact Registry → Cloud Run
- --source --no-build
  - source trên Cloud Storage
  - overlay lên base image, chạy trực tiếp
  - nhanh hơn, không build image mỗi revision
## Scaling
- automatic (mặc định, scale về 0)
  - --min (tránh cold start)
  - --max (giới hạn scale)
- manual: --scaling=N
- tắt: --scaling=0
## Concurrency
- số request mỗi instance (mặc định 80)
- càng cao → ít instance, chi phí thấp
- --concurrency=1 nếu không xử lý song song
## Giá
- request-based (mặc định): spiky/event-driven
- instance-based: traffic ổn định
  - bắt buộc: GPU / min-instances / thread nền
## Đa region
- --regions=r1,r2
- global HTTPS LB
- một Anycast IP → độ trễ thấp + HA`,
  },
  quiz: [
    {
      q: { en: "You have a Python app and want Cloud Run to build and deploy the container WITHOUT writing a Dockerfile. What do you use?", vi: "Bạn có app Python và muốn Cloud Run build rồi deploy container mà KHÔNG cần viết Dockerfile. Bạn dùng gì?" },
      options: [
        { en: "gcloud run deploy --image=...", vi: "gcloud run deploy --image=..." },
        { en: "gcloud run deploy --source . (buildpack builds it)", vi: "gcloud run deploy --source . (buildpack build)" },
        { en: "gcloud run deploy --source . --no-build", vi: "gcloud run deploy --source . --no-build" },
        { en: "docker build then push manually", vi: "docker build rồi push thủ công" },
      ],
      answer: 1,
      explain: { en: "Python is a supported language, so --source uses a buildpack via Cloud Build — no Dockerfile needed.", vi: "Python là ngôn ngữ được hỗ trợ, nên --source dùng buildpack qua Cloud Build — không cần Dockerfile." },
    },
    {
      q: { en: "800 requests arrive at once. With concurrency=80, roughly how many instances does Cloud Run need?", vi: "800 request tới cùng lúc. Với concurrency=80, Cloud Run cần khoảng bao nhiêu instance?" },
      options: [
        { en: "800", vi: "800" },
        { en: "About 10", vi: "Khoảng 10" },
        { en: "80", vi: "80" },
        { en: "1", vi: "1" },
      ],
      answer: 1,
      explain: { en: "800 / 80 ≈ 10 instances. Higher concurrency means fewer instances and lower cost. With concurrency=1 you'd need 800.", vi: "800 / 80 ≈ 10 instance. Concurrency cao → ít instance hơn và chi phí thấp hơn. Với concurrency=1 sẽ cần 800." },
    },
    {
      q: { en: "Your Cloud Run service has steady, continuous traffic. Which billing model is recommended?", vi: "Service Cloud Run của bạn có traffic ổn định, liên tục. Mô hình billing nào được khuyến nghị?" },
      options: [
        { en: "Request-based billing", vi: "Request-based billing" },
        { en: "Instance-based billing", vi: "Instance-based billing" },
        { en: "Per-GB egress billing", vi: "Billing theo GB egress" },
        { en: "Committed-use discount only", vi: "Chỉ committed-use discount" },
      ],
      answer: 1,
      explain: { en: "Steady/continuous traffic → instance-based billing. Spiky/event-driven → request-based. Instance-based is also mandatory for GPUs, min-instances or background threads.", vi: "Traffic ổn định/liên tục → instance-based. Spiky/event-driven → request-based. Instance-based còn bắt buộc với GPU, min-instances hoặc thread nền." },
    },
    {
      q: { en: "You want to avoid cold starts and keep a few instances ready at all times. What do you configure?", vi: "Bạn muốn tránh cold start và luôn có sẵn vài instance. Bạn cấu hình gì?" },
      options: [
        { en: "--max instances", vi: "--max instances" },
        { en: "--concurrency=1", vi: "--concurrency=1" },
        { en: "--min instances (minimum instances)", vi: "--min instances (minimum instances)" },
        { en: "--scaling=0", vi: "--scaling=0" },
      ],
      answer: 2,
      explain: { en: "Setting --min (minimum instances) keeps instances warm and ready, avoiding cold starts. --max caps scaling; --scaling=0 disables the service.", vi: "Đặt --min (minimum instances) giữ instance sẵn sàng, tránh cold start. --max giới hạn scale; --scaling=0 tắt service." },
    },
  ],
  flashcards: [
    { front: { en: "Three Cloud Run deploy options", vi: "Ba lựa chọn deploy Cloud Run" }, back: { en: "--image (pre-built), --source (Cloud Build builds via buildpack/Dockerfile), --source --no-build (overlay source on base image).", vi: "--image (build sẵn), --source (Cloud Build build qua buildpack/Dockerfile), --source --no-build (overlay source lên base image)." } },
    { front: { en: "Where does --source build happen?", vi: "--source build ở đâu?" }, back: { en: "In Cloud Build → image pushed to Artifact Registry → deployed to Cloud Run.", vi: "Trong Cloud Build → image đẩy lên Artifact Registry → deploy lên Cloud Run." } },
    { front: { en: "Default Cloud Run concurrency", vi: "Concurrency mặc định Cloud Run" }, back: { en: "80 requests per instance. Higher = fewer instances, lower cost. =1 if no parallel processing.", vi: "80 request mỗi instance. Càng cao = ít instance, chi phí thấp. =1 nếu không xử lý song song." } },
    { front: { en: "Avoid cold starts on Cloud Run", vi: "Tránh cold start trên Cloud Run" }, back: { en: "Set --min (minimum instances) so instances stay warm.", vi: "Đặt --min (minimum instances) để instance luôn sẵn sàng." } },
    { front: { en: "Manual scaling / disable service", vi: "Manual scaling / tắt service" }, back: { en: "--scaling=N for fixed count; --scaling=auto for auto; --scaling=0 disables it.", vi: "--scaling=N cho số cố định; --scaling=auto cho auto; --scaling=0 tắt service." } },
    { front: { en: "Request- vs instance-based billing", vi: "Billing request- vs instance-based" }, back: { en: "Request-based (default) = spiky/event-driven. Instance-based = steady; mandatory for GPU, min-instances, background threads.", vi: "Request-based (mặc định) = spiky/event-driven. Instance-based = ổn định; bắt buộc với GPU, min-instances, thread nền." } },
    { front: { en: "Serve Cloud Run from multiple regions", vi: "Phục vụ Cloud Run từ nhiều region" }, back: { en: "Deploy with --regions then front with a global HTTPS load balancer (single Anycast IP).", vi: "Deploy với --regions rồi đặt trước global HTTPS load balancer (một Anycast IP)." } },
  ],
};
