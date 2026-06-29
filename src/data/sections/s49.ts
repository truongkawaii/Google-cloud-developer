import type { Section } from "../../types";

const SLIDE =
  "https://github.com/in28minutes/course-material/raw/main/14-google-certified-professional-cloud-developer/Course-Presentation-GoogleCloudProfessionalCloudDeveloper-v2.pdf";

export const s49: Section = {
  id: "49-google-cloud-developer-best-practices",
  number: "49",
  group: "exam",
  videoCount: 5,
  estMinutes: 35,
  scenarios: [
    { situation: { en: "You need the smallest possible Docker image for a Node.js app.", vi: "Bạn cần image Docker nhỏ nhất có thể cho một app Node.js." }, answer: { en: "Use an Alpine base image; don't copy unnecessary files", vi: "Dùng base image Alpine; không copy file thừa" }, why: { en: "Ubuntu images are huge, so prefer lightweight Alpine images. Skip files like node_modules or build output that are not needed to run the app.", vi: "Image Ubuntu rất nặng, nên ưu tiên image Alpine nhẹ. Bỏ qua file như node_modules hay output build vốn không cần để chạy app." } },
    { situation: { en: "You are releasing an incompatible, breaking API change on top of version 1.2.0.", vi: "Bạn phát hành một thay đổi API không tương thích, breaking trên phiên bản 1.2.0." }, answer: { en: "Bump MAJOR → 2.0.0", vi: "Tăng MAJOR → 2.0.0" }, why: { en: "Semantic versioning bumps the MAJOR number for incompatible/breaking API changes, so 1.2.0 becomes 2.0.0.", vi: "Semantic versioning tăng số MAJOR khi đổi API không tương thích/breaking, nên 1.2.0 thành 2.0.0." } },
    { situation: { en: "You want to build and run a GCP app fully on your laptop with no connection to Google Cloud.", vi: "Bạn muốn build và chạy app GCP hoàn toàn trên laptop, không kết nối Google Cloud." }, answer: { en: "Cloud Emulators", vi: "Cloud Emulators" }, why: { en: "Cloud Emulators reproduce Bigtable, Datastore, Firestore, Pub/Sub and Spanner locally; point your app at the emulator, then deploy once it works.", vi: "Cloud Emulators giả lập Bigtable, Datastore, Firestore, Pub/Sub và Spanner cục bộ; trỏ app vào emulator, khi chạy ổn rồi mới deploy." } },
  ],
  slideLink: SLIDE,
  title: {
    en: "Google Cloud Developer - Best Practices",
    vi: "Best Practices cho Google Cloud Developer",
  },
  summary: {
    en: "A grab-bag of developer best practices the exam likes to test. Docker images: a Dockerfile is a sequence of instructions (FROM, WORKDIR, RUN, EXPOSE, COPY, CMD); keep images small (prefer Alpine), copy only what's needed, and order layers so things that change rarely (dependencies / package.json) sit ABOVE things that change often (your code) to maximize layer reuse and speed rebuilds. Tag images with semantic versioning MAJOR.MINOR.PATCH and never depend on the 'latest' tag. For Cloud Functions identity, the default is the over-privileged App Engine default service account — best practice is to create a custom service account with least-privilege roles. Speed up dev with Cloud Code (IDE integration with GKE/Cloud Run, Skaffold for continuous build-push-deploy, Jib for building Java images without a Dockerfile) and Cloud Emulators (Bigtable, Datastore, Firestore, Pub/Sub, Spanner) to develop locally without connecting to Google Cloud.",
    vi: "Tập hợp các best practice cho developer mà đề thi hay hỏi. Docker image: Dockerfile là một chuỗi lệnh (FROM, WORKDIR, RUN, EXPOSE, COPY, CMD); giữ image nhỏ (ưu tiên Alpine), chỉ copy thứ cần thiết, và xếp layer sao cho thứ ít thay đổi (dependencies / package.json) nằm TRÊN thứ hay thay đổi (code của bạn) để tái dùng layer tối đa và build nhanh. Gắn tag image theo semantic versioning MAJOR.MINOR.PATCH và đừng phụ thuộc vào tag 'latest'. Về identity cho Cloud Functions, mặc định là App Engine default service account có quá nhiều quyền — best practice là tạo service account riêng với quyền tối thiểu (least privilege). Tăng tốc dev với Cloud Code (tích hợp IDE với GKE/Cloud Run, Skaffold cho build-push-deploy liên tục, Jib để build image Java không cần Dockerfile) và Cloud Emulators (Bigtable, Datastore, Firestore, Pub/Sub, Spanner) để phát triển cục bộ mà không cần kết nối Google Cloud.",
  },
  simpleExplain: {
    en: `Think of building an app for the cloud like packing a lunchbox to send to school.
A Dockerfile is just the recipe card: step by step, "use this box, put in this, then that". You want the box small and light (that is why we pick the tiny Alpine box, not a giant suitcase), and you only pack what you actually need to eat, not the whole kitchen.
Here is a clever trick: put the things that rarely change (your snacks that are always the same) at the bottom, and the thing you swap every day (your sandwich = your code) on top. That way each morning you only re-pack the top, not the whole box, so it is fast.
When you label the box, use clear numbers like 1.0.0 instead of just writing "newest", so you always know exactly which lunch it is.
And do not hand your house key to a robot that only needs to open the fridge: give each helper (service account) just the one key it needs, nothing more.`,
    vi: `Hãy tưởng tượng đóng gói một app để gửi lên cloud giống như xếp hộp cơm mang đi học.
Dockerfile chỉ là tờ giấy ghi công thức: từng bước một, "dùng hộp này, bỏ thứ này vào, rồi thứ kia". Bạn muốn cái hộp nhỏ và nhẹ (nên ta chọn hộp Alpine bé xíu, không phải cái vali to đùng), và chỉ xếp đúng thứ cần ăn thôi, đừng nhét cả cái bếp vào.
Có một mẹo hay: thứ ít khi đổi (mấy món ăn vặt lúc nào cũng giống nhau) để xuống đáy, còn thứ ngày nào cũng thay (cái bánh mì = code của bạn) để lên trên. Như vậy mỗi sáng chỉ cần xếp lại phần trên, không phải xếp lại cả hộp, nên rất nhanh.
Khi dán nhãn hộp, hãy ghi số rõ ràng như 1.0.0 thay vì chỉ viết "mới nhất", để luôn biết chính xác đây là hộp cơm nào.
Và đừng đưa chìa khoá nhà cho con robot chỉ cần mở tủ lạnh: hãy đưa cho mỗi người giúp việc (service account) đúng một cái chìa nó cần, không hơn.`,
  },
  deepDive: {
    what: {
      en: "This section is a round-up of developer best practices that the exam loves to test: how to write good Dockerfiles, how to keep images small and build fast, how to tag images with semantic versioning, how to give Cloud Functions a least-privilege identity, and which Google tools (Cloud Code, Skaffold, Jib, Cloud Emulators) speed up development. It is less about one single service and more about the habits of a professional cloud developer.",
      vi: "Phần này là bản tổng hợp các best practice cho developer mà đề thi rất hay hỏi: cách viết Dockerfile tốt, cách giữ image nhỏ và build nhanh, cách gắn tag image theo semantic versioning, cách cấp identity least-privilege cho Cloud Functions, và những công cụ Google nào (Cloud Code, Skaffold, Jib, Cloud Emulators) giúp tăng tốc phát triển. Nó không xoay quanh một dịch vụ duy nhất mà nói về thói quen của một cloud developer chuyên nghiệp.",
    },
    why: {
      en: "These practices directly affect cost, speed and security. Small, well-ordered images build faster and cost less to store and ship; semantic version tags make releases predictable and reproducible; a least-privilege service account limits the blast radius if a function is compromised. The exam rewards you for recognizing the best-practice answer over the technically-working-but-sloppy one.",
      vi: "Các best practice này ảnh hưởng trực tiếp tới chi phí, tốc độ và bảo mật. Image nhỏ, sắp xếp tốt thì build nhanh hơn và tốn ít chi phí lưu trữ/truyền hơn; tag semantic version giúp release dễ đoán và tái lập; service account least-privilege giới hạn thiệt hại nếu function bị tấn công. Đề thi cho điểm khi bạn chọn được đáp án best-practice thay vì đáp án chạy được nhưng cẩu thả.",
    },
    when: {
      en: "Apply these whenever you containerize and deploy an app: use Alpine and layer ordering for any Docker build, semantic versioning whenever you publish images, a custom service account whenever a Cloud Function touches real resources. Use Cloud Emulators when you want to develop locally with no cloud connection, and Skaffold/Jib when you want fast container iteration. You would NOT over-engineer a throwaway proof-of-concept, but the exam assumes a production mindset.",
      vi: "Áp dụng bất cứ khi nào bạn đóng gói và deploy app: dùng Alpine và sắp xếp layer cho mọi Docker build, semantic versioning mỗi khi publish image, service account riêng mỗi khi Cloud Function chạm vào tài nguyên thật. Dùng Cloud Emulators khi muốn phát triển cục bộ không cần kết nối cloud, và Skaffold/Jib khi muốn lặp nhanh với container. Bạn sẽ KHÔNG cần làm quá kỹ cho một proof-of-concept dùng một lần, nhưng đề thi luôn giả định tư duy production.",
    },
    how: {
      en: "Write a Dockerfile with FROM (Alpine base), WORKDIR, COPY package.json + RUN install BEFORE copying source, then EXPOSE and CMD, so dependency layers are cached. Build and tag with docker build -t app:1.0.0 (never latest). Create a custom SA with gcloud iam service-accounts create and bind only the needed roles, then deploy the function with --service-account. For local dev, run gcloud emulators start and point your app at it; use Cloud Code in your IDE for GKE/Cloud Run integration.",
      vi: "Viết Dockerfile với FROM (base Alpine), WORKDIR, COPY package.json + RUN install TRƯỚC khi copy source, rồi EXPOSE và CMD, để layer dependency được cache. Build và gắn tag bằng docker build -t app:1.0.0 (không dùng latest). Tạo SA riêng bằng gcloud iam service-accounts create và chỉ gán role cần thiết, rồi deploy function với --service-account. Để dev cục bộ, chạy gcloud emulators start và trỏ app vào nó; dùng Cloud Code trong IDE để tích hợp GKE/Cloud Run.",
    },
    examples: [
      { en: "A breaking API change on top of 1.2.0 bumps MAJOR to 2.0.0; a backward-compatible feature would be 1.3.0; a bug fix would be 1.2.1.", vi: "Một thay đổi API breaking trên 1.2.0 tăng MAJOR thành 2.0.0; một tính năng tương thích ngược sẽ là 1.3.0; một bản sửa bug sẽ là 1.2.1." },
      { en: "Slow rebuilds because deps reinstall every time → move COPY package.json + RUN npm install above COPY . . so Docker reuses the dependency layer.", vi: "Build lại chậm vì deps cài lại mỗi lần → đưa COPY package.json + RUN npm install lên trên COPY . . để Docker tái dùng layer dependency." },
      { en: "A Cloud Function that only needs to write one bucket should use a custom SA with roles/storage.objectAdmin, not the broad App Engine default SA.", vi: "Một Cloud Function chỉ cần ghi một bucket nên dùng SA riêng với roles/storage.objectAdmin, không dùng App Engine default SA quá rộng." },
      { en: "Need to build a Java container image without writing a Dockerfile → use Jib; need continuous build-push-deploy of containers on code change → use Skaffold.", vi: "Cần build image container Java mà không viết Dockerfile → dùng Jib; cần build-push-deploy container liên tục khi đổi code → dùng Skaffold." },
      { en: "A developer wants to run and test against Firestore on a laptop with no GCP connection → use the Cloud Emulators (gcloud emulators firestore start).", vi: "Một developer muốn chạy và test với Firestore trên laptop mà không kết nối GCP → dùng Cloud Emulators (gcloud emulators firestore start)." },
    ],
  },
  objectives: [
    { en: "Read a basic Dockerfile and name the key instructions (FROM, WORKDIR, RUN, EXPOSE, COPY, CMD).", vi: "Đọc được Dockerfile cơ bản và gọi tên các lệnh chính (FROM, WORKDIR, RUN, EXPOSE, COPY, CMD)." },
    { en: "Apply Docker best practices: small images (Alpine), copy only what's needed, layer ordering for reuse.", vi: "Áp dụng best practice Docker: image nhỏ (Alpine), chỉ copy thứ cần, xếp layer để tái dùng." },
    { en: "Use semantic versioning (MAJOR.MINOR.PATCH) for image tags and avoid the 'latest' tag.", vi: "Dùng semantic versioning (MAJOR.MINOR.PATCH) cho tag image và tránh tag 'latest'." },
    { en: "Apply least privilege to Cloud Functions: custom service account instead of the App Engine default.", vi: "Áp dụng least privilege cho Cloud Functions: service account riêng thay vì App Engine default." },
    { en: "Speed up development with Cloud Code (Skaffold, Jib) and Cloud Emulators (local dev).", vi: "Tăng tốc phát triển với Cloud Code (Skaffold, Jib) và Cloud Emulators (dev cục bộ)." },
  ],
  keyConcepts: [
    { term: "Dockerfile", en: "A file of step-by-step instructions to build a Docker image. FROM=base image, WORKDIR=working dir, RUN=execute a command (e.g. npm install), EXPOSE=port the container listens on, COPY=copy files into the image, CMD=default command to start the container.", vi: "File chứa các lệnh từng bước để build Docker image. FROM=base image, WORKDIR=thư mục làm việc, RUN=chạy lệnh (vd npm install), EXPOSE=port container lắng nghe, COPY=copy file vào image, CMD=lệnh mặc định khởi động container." },
    { term: "Lightweight images / Alpine", en: "Keep image size as small as possible. Ubuntu images are huge; prefer Alpine-based images. Don't copy unnecessary files (e.g. node_modules, build target output) into the image.", vi: "Giữ kích thước image nhỏ nhất có thể. Image Ubuntu rất nặng; ưu tiên image nền Alpine. Đừng copy file thừa (vd node_modules, output thư mục target) vào image." },
    { term: "Layer caching / ordering", en: "Each Dockerfile instruction creates a layer. Docker reuses unchanged layers. Put rarely-changing things (dependencies / package.json) ABOVE often-changing things (code). Copy package.json + run npm install first, THEN copy code — so dependency layers are reused on rebuilds.", vi: "Mỗi lệnh Dockerfile tạo một layer. Docker tái dùng layer không đổi. Đặt thứ ít đổi (dependencies / package.json) TRÊN thứ hay đổi (code). Copy package.json + chạy npm install trước, RỒI mới copy code — để layer dependency được tái dùng khi build lại." },
    { term: "Semantic versioning", en: "MAJOR.MINOR.PATCH. Bump MAJOR for incompatible/breaking API changes, MINOR for backward-compatible new features, PATCH for backward-compatible bug fixes. Recommended for Docker image tags.", vi: "MAJOR.MINOR.PATCH. Tăng MAJOR khi đổi API không tương thích/breaking, MINOR khi thêm tính năng tương thích ngược, PATCH khi sửa bug tương thích ngược. Khuyến nghị cho tag Docker image." },
    { term: "Avoid 'latest' tag", en: "The 'latest' tag is not mandatory and is unpredictable. Use an explicit semantic version tag so you know exactly which image you run.", vi: "Tag 'latest' không bắt buộc và khó đoán. Dùng tag phiên bản semantic rõ ràng để biết chính xác image nào đang chạy." },
    { term: "Cloud Function identity (least privilege)", en: "Default runtime SA is the App Engine default SA (PROJECT_ID@appspot.gserviceaccount.com) — too broad. Best practice: create a custom service account with only the roles needed (e.g. roles/storage.objectAdmin, plus logging/monitoring write).", vi: "SA runtime mặc định là App Engine default SA (PROJECT_ID@appspot.gserviceaccount.com) — quá rộng. Best practice: tạo service account riêng chỉ với các role cần thiết (vd roles/storage.objectAdmin, cộng quyền ghi logging/monitoring)." },
    { term: "Cloud Code", en: "Google's IDE integration that simplifies writing, debugging and deploying apps. Strong support for GKE, Cloud Run, kubectl. Available for VS Code, IntelliJ and the Cloud Shell Editor.", vi: "Tích hợp IDE của Google giúp viết, debug và deploy app dễ hơn. Hỗ trợ mạnh GKE, Cloud Run, kubectl. Có cho VS Code, IntelliJ và Cloud Shell Editor." },
    { term: "Skaffold & Jib", en: "Skaffold = continuous development for container apps (auto build → push → deploy on code change). Jib = build optimized Docker/OCI images for Java WITHOUT a Dockerfile. Both integrate with Cloud Code.", vi: "Skaffold = phát triển liên tục cho app container (tự build → push → deploy khi đổi code). Jib = build image Docker/OCI tối ưu cho Java mà KHÔNG cần Dockerfile. Cả hai tích hợp với Cloud Code." },
    { term: "Cloud Emulators", en: "Develop locally without connecting to Google Cloud. Emulate Bigtable, Datastore, Firestore, Pub/Sub and Spanner; point your app at the emulator, then deploy to GCP once it works.", vi: "Phát triển cục bộ mà không cần kết nối Google Cloud. Giả lập Bigtable, Datastore, Firestore, Pub/Sub và Spanner; trỏ app vào emulator, khi chạy ổn rồi mới deploy lên GCP." },
  ],
  handsOn: [
    { en: "Write a layered Dockerfile (copy package.json + install deps BEFORE copying code).", vi: "Viết Dockerfile có phân lớp (copy package.json + cài deps TRƯỚC khi copy code).", cmd: "# Dockerfile\nFROM node:18-alpine\nWORKDIR /app\nCOPY package.json .\nRUN npm install\nCOPY . .\nEXPOSE 5000\nCMD [\"node\", \"index.js\"]" },
    { en: "Build and tag the image with a semantic version (not 'latest').", vi: "Build và gắn tag image theo semantic version (không phải 'latest').", cmd: "docker build -t my-app:1.0.0 ." },
    { en: "Create a least-privilege service account for a Cloud Function and grant only needed roles.", vi: "Tạo service account least-privilege cho Cloud Function và chỉ cấp role cần thiết.", cmd: "gcloud iam service-accounts create fn-sa\ngcloud projects add-iam-policy-binding $PROJECT_ID \\\n  --member=serviceAccount:fn-sa@$PROJECT_ID.iam.gserviceaccount.com \\\n  --role=roles/storage.objectAdmin" },
    { en: "Deploy the function with the custom SA instead of the App Engine default.", vi: "Deploy function với SA riêng thay vì App Engine default.", cmd: "gcloud functions deploy my-fn --runtime=nodejs18 --trigger-http \\\n  --service-account=fn-sa@$PROJECT_ID.iam.gserviceaccount.com" },
    { en: "Develop locally against an emulator (e.g. Firestore) instead of the real service.", vi: "Phát triển cục bộ với emulator (vd Firestore) thay vì dịch vụ thật.", cmd: "gcloud emulators firestore start" },
  ],
  examTips: [
    { en: "'Faster Docker builds / reuse layers' → put dependencies above code; copy package.json + install first, then copy source.", vi: "'Build Docker nhanh hơn / tái dùng layer' → đặt dependencies trên code; copy package.json + cài trước, rồi copy source." },
    { en: "'Smallest image' → Alpine base + don't copy unnecessary files. 'Reproducible / pinned version' → semantic version tag, never 'latest'.", vi: "'Image nhỏ nhất' → nền Alpine + không copy file thừa. 'Tái lập / cố định phiên bản' → tag semantic version, không dùng 'latest'." },
    { en: "Trap: Cloud Function using the App Engine default SA = too many permissions. Best practice = custom SA with least privilege.", vi: "Bẫy: Cloud Function dùng App Engine default SA = quá nhiều quyền. Best practice = SA riêng với least privilege." },
    { en: "Keywords → tool: 'Java image without Dockerfile' = Jib; 'continuous build/deploy of containers' = Skaffold; 'IDE integration for GKE/Cloud Run' = Cloud Code; 'develop locally without GCP connection' = Cloud Emulators.", vi: "Từ khoá → công cụ: 'image Java không cần Dockerfile' = Jib; 'build/deploy container liên tục' = Skaffold; 'tích hợp IDE cho GKE/Cloud Run' = Cloud Code; 'dev cục bộ không kết nối GCP' = Cloud Emulators." },
  ],
  mindmap: {
    en: `# Developer Best Practices
## Docker images
- Dockerfile = instructions
  - FROM / WORKDIR / RUN / EXPOSE / COPY / CMD
- Keep small / Alpine
  - Don't copy unnecessary files
- Layer ordering for reuse
  - Rarely changes (deps/package.json) on TOP
  - Code (changes often) at BOTTOM
## Versioning
- Semantic: MAJOR.MINOR.PATCH
  - MAJOR = breaking
  - MINOR = backward-compatible feature
  - PATCH = bug fix
- Avoid 'latest' tag
## Cloud Function identity
- Default = App Engine default SA (too broad)
- Best practice = custom SA, least privilege
## Dev tooling
- Cloud Code (VS Code, IntelliJ, Cloud Shell)
  - GKE / Cloud Run / kubectl
  - Skaffold = continuous build-push-deploy
  - Jib = Java image, no Dockerfile
- Cloud Emulators (local dev)
  - Bigtable, Datastore, Firestore, Pub/Sub, Spanner`,
    vi: `# Best Practices cho Developer
## Docker images
- Dockerfile = các lệnh
  - FROM / WORKDIR / RUN / EXPOSE / COPY / CMD
- Giữ nhỏ / Alpine
  - Không copy file thừa
- Xếp thứ tự layer để tái dùng
  - Thứ ít đổi (deps/package.json) lên TRÊN
  - Code (hay đổi) xuống DƯỚI
## Versioning
- Semantic: MAJOR.MINOR.PATCH
  - MAJOR = breaking
  - MINOR = tính năng tương thích ngược
  - PATCH = sửa bug
- Tránh tag 'latest'
## Identity của Cloud Function
- Mặc định = App Engine default SA (quá rộng)
- Best practice = SA riêng, least privilege
## Công cụ dev
- Cloud Code (VS Code, IntelliJ, Cloud Shell)
  - GKE / Cloud Run / kubectl
  - Skaffold = build-push-deploy liên tục
  - Jib = image Java, không cần Dockerfile
- Cloud Emulators (dev cục bộ)
  - Bigtable, Datastore, Firestore, Pub/Sub, Spanner`,
  },
  quiz: [
    {
      q: { en: "Your Docker builds are slow because dependencies reinstall on every code change. What's the fix?", vi: "Build Docker chậm vì dependencies bị cài lại mỗi lần đổi code. Sửa thế nào?" },
      options: [
        { en: "Use the 'latest' tag", vi: "Dùng tag 'latest'" },
        { en: "Copy package.json and run install BEFORE copying source code", vi: "Copy package.json và chạy install TRƯỚC khi copy source code" },
        { en: "Switch the base image to Ubuntu", vi: "Đổi base image sang Ubuntu" },
        { en: "Put the CMD instruction first", vi: "Đặt lệnh CMD lên đầu" },
      ],
      answer: 1,
      explain: { en: "Dependencies change rarely. Copying package.json + installing first lets Docker reuse that layer; only the code layer rebuilds.", vi: "Dependencies ít thay đổi. Copy package.json + cài trước cho phép Docker tái dùng layer đó; chỉ layer code build lại." },
    },
    {
      q: { en: "A Cloud Function only needs to read/write one Cloud Storage bucket. Best identity practice?", vi: "Một Cloud Function chỉ cần đọc/ghi một bucket Cloud Storage. Best practice về identity?" },
      options: [
        { en: "Use the App Engine default service account", vi: "Dùng App Engine default service account" },
        { en: "Use the Owner role on the project", vi: "Dùng role Owner trên project" },
        { en: "Create a custom service account with only the needed storage role", vi: "Tạo service account riêng chỉ với role storage cần thiết" },
        { en: "Run it with no service account", vi: "Chạy không có service account" },
      ],
      answer: 2,
      explain: { en: "Least privilege: a custom SA with only roles/storage.objectAdmin (plus logging/monitoring) instead of the broad default SA.", vi: "Least privilege: SA riêng chỉ với roles/storage.objectAdmin (cộng logging/monitoring) thay vì default SA quá rộng." },
    },
    {
      q: { en: "You release a backward-compatible new feature on top of version 1.2.0. What's the new version?", vi: "Bạn phát hành một tính năng mới tương thích ngược trên phiên bản 1.2.0. Phiên bản mới là gì?" },
      options: [
        { en: "2.0.0", vi: "2.0.0" },
        { en: "1.3.0", vi: "1.3.0" },
        { en: "1.2.1", vi: "1.2.1" },
        { en: "latest", vi: "latest" },
      ],
      answer: 1,
      explain: { en: "Backward-compatible new feature = bump MINOR → 1.3.0. MAJOR is for breaking changes, PATCH for bug fixes.", vi: "Tính năng mới tương thích ngược = tăng MINOR → 1.3.0. MAJOR cho breaking, PATCH cho sửa bug." },
    },
    {
      q: { en: "A developer wants to build and run a GCP app entirely on their laptop without connecting to Google Cloud. What helps?", vi: "Một developer muốn build và chạy app GCP hoàn toàn trên laptop mà không kết nối Google Cloud. Cái gì giúp được?" },
      options: [
        { en: "Cloud Emulators", vi: "Cloud Emulators" },
        { en: "Cloud Interconnect", vi: "Cloud Interconnect" },
        { en: "Eventarc", vi: "Eventarc" },
        { en: "Cloud Spanner", vi: "Cloud Spanner" },
      ],
      answer: 0,
      explain: { en: "Cloud Emulators (Bigtable, Datastore, Firestore, Pub/Sub, Spanner) let you develop locally with no Google Cloud connection.", vi: "Cloud Emulators (Bigtable, Datastore, Firestore, Pub/Sub, Spanner) cho phép phát triển cục bộ mà không cần kết nối Google Cloud." },
    },
  ],
  flashcards: [
    { front: { en: "Dockerfile instructions", vi: "Các lệnh Dockerfile" }, back: { en: "FROM (base), WORKDIR, RUN (execute cmd), EXPOSE (port), COPY (files in), CMD (start container)", vi: "FROM (base), WORKDIR, RUN (chạy lệnh), EXPOSE (port), COPY (copy file), CMD (khởi động container)" } },
    { front: { en: "Docker layer-reuse rule", vi: "Quy tắc tái dùng layer Docker" }, back: { en: "Rarely-changing things (deps) on top, often-changing things (code) at bottom", vi: "Thứ ít đổi (deps) lên trên, thứ hay đổi (code) xuống dưới" } },
    { front: { en: "Semantic version meaning", vi: "Ý nghĩa semantic version" }, back: { en: "MAJOR.MINOR.PATCH = breaking . backward-compatible feature . bug fix", vi: "MAJOR.MINOR.PATCH = breaking . tính năng tương thích ngược . sửa bug" } },
    { front: { en: "Default Cloud Function SA?", vi: "SA mặc định của Cloud Function?" }, back: { en: "App Engine default SA — too broad; create a custom least-privilege SA", vi: "App Engine default SA — quá rộng; tạo SA riêng least-privilege" } },
    { front: { en: "Jib vs Skaffold", vi: "Jib vs Skaffold" }, back: { en: "Jib = build Java images without a Dockerfile. Skaffold = continuous build-push-deploy of containers", vi: "Jib = build image Java không cần Dockerfile. Skaffold = build-push-deploy container liên tục" } },
    { front: { en: "Cloud Code is for...", vi: "Cloud Code dùng để..." }, back: { en: "IDE integration to write/debug/deploy (GKE, Cloud Run); in VS Code, IntelliJ, Cloud Shell Editor", vi: "Tích hợp IDE để viết/debug/deploy (GKE, Cloud Run); trong VS Code, IntelliJ, Cloud Shell Editor" } },
    { front: { en: "What can Cloud Emulators emulate?", vi: "Cloud Emulators giả lập được gì?" }, back: { en: "Bigtable, Datastore, Firestore, Pub/Sub, Spanner — local dev, no GCP connection", vi: "Bigtable, Datastore, Firestore, Pub/Sub, Spanner — dev cục bộ, không kết nối GCP" } },
  ],
};
