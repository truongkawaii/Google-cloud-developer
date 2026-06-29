import type { Section } from "../../types";

const SLIDE =
  "https://github.com/in28minutes/course-material/raw/main/14-google-certified-professional-cloud-developer/Course-Presentation-GoogleCloudProfessionalCloudDeveloper-v2.pdf";

export const s35: Section = {
  id: "35-getting-started-with-cloud-build",
  number: "35",
  group: "devops",
  videoCount: 19,
  estMinutes: 133,
  scenarios: [
    { situation: { en: "You want to reuse a Docker image cached from one build in the next build to speed things up.", vi: "Bạn muốn dùng lại Docker image đã cache từ build trước trong build kế tiếp để tăng tốc." }, answer: { en: "cache-from option", vi: "Tuỳ chọn cache-from" }, why: { en: "The cache-from option lets a build pull and reuse a previously built image as a layer cache.", vi: "Tuỳ chọn cache-from cho phép build kéo về và tái dùng image đã build trước làm cache cho các layer." } },
    { situation: { en: "You need static analysis of your code to run regularly and block bad builds.", vi: "Bạn cần phân tích tĩnh mã chạy đều đặn và chặn các build kém chất lượng." }, answer: { en: "Integrate it into the CI build (e.g. Sonar quality gate)", vi: "Tích hợp vào build CI (vd quality gate của Sonar)" }, why: { en: "Run static analysis as part of every continuous integration build; with Sonar add a quality gate to stop the build past a threshold of errors.", vi: "Chạy phân tích tĩnh trong mỗi build CI; với Sonar thêm quality gate để dừng build khi vượt ngưỡng lỗi." } },
    { situation: { en: "Your build can't access your own custom builder image referenced in the config.", vi: "Build không truy cập được custom builder image bạn tham chiếu trong config." }, answer: { en: "Build and push the builder image to your project's registry first", vi: "Build và push builder image vào registry của project trước" }, why: { en: "Custom and community builder images must be built and pushed to your project's Container/Artifact Registry before a build can use them.", vi: "Builder image tự tạo và cộng đồng phải được build và push vào Container/Artifact Registry của project trước khi build dùng được." } },
    { situation: { en: "One build step creates a file that the next step must read.", vi: "Một step tạo file mà step kế tiếp phải đọc." }, answer: { en: "/workspace folder or shared Docker volumes", vi: "Thư mục /workspace hoặc Docker volume chia sẻ" }, why: { en: "Containers are discarded per step, but /workspace is mounted across all steps; Docker volumes are the other supported way to share.", vi: "Container bị bỏ sau mỗi step, nhưng /workspace được mount cho mọi step; Docker volume là cách chia sẻ được hỗ trợ còn lại." } },
    { situation: { en: "You're on the default machine type and want to make your build faster.", vi: "Bạn đang dùng machine type mặc định và muốn build nhanh hơn." }, answer: { en: "Request a high-CPU machine type", vi: "Yêu cầu machine type high-CPU" }, why: { en: "The default is 1 CPU; request N1_HIGHCPU_8/32 or E2_HIGHCPU_8/32 to speed up the build.", vi: "Mặc định là 1 CPU; yêu cầu N1_HIGHCPU_8/32 hoặc E2_HIGHCPU_8/32 để tăng tốc build." } },
    { situation: { en: "You need a cloud-agnostic CI/CD platform that supports advanced strategies like blue-green and canary.", vi: "Bạn cần nền tảng CI/CD trung lập cloud hỗ trợ chiến lược nâng cao như blue-green và canary." }, answer: { en: "Spinnaker", vi: "Spinnaker" }, why: { en: "Spinnaker is cloud-agnostic and natively supports blue-green and canary deployments; Cloud Build is GCP-specific.", vi: "Spinnaker trung lập cloud và hỗ trợ sẵn deploy blue-green và canary; Cloud Build chỉ riêng cho GCP." } },
  ],
  slideLink: SLIDE,
  title: {
    en: "Getting Started with Cloud Build",
    vi: "Bắt đầu với Cloud Build",
  },
  summary: {
    en: "Cloud Build is Google Cloud's SERVERLESS CI/CD platform and the most important DevOps service for the exam. A typical workflow: pull code (Cloud Source Repositories, GitHub, Bitbucket) → build a Docker image → run tests / static analysis → push to Artifact Registry → deploy to Cloud Run / GKE / App Engine / Cloud Functions / Compute Engine. You configure it with a cloudbuild.yaml (default name; YAML or JSON), inline YAML, or a Dockerfile. A build is a series of steps; EACH STEP runs in its own Docker container with a builder image (e.g. gcr.io/cloud-builders/docker, .../gcloud, gke-deploy). Steps run sequentially by default; control order with waitFor (waitFor ['-'] starts immediately; waitFor an id runs after that step). Triggers fire on push to a branch, pull request, manual run, Pub/Sub message, or webhook. Substitutions like $PROJECT_ID, $BUILD_ID, $COMMIT_SHA, $REPO_NAME are built-in; custom ones must start with underscore. Share files between steps via /workspace or Docker volumes. Cloud Build runs as a service account (PROJECT_NUMBER@cloudbuild.gserviceaccount.com); grant Cloud Run / GKE / etc. permissions in Settings. Alternatives: Spinnaker (cloud-agnostic, advanced strategies) and Tekton (Kubernetes-native).",
    vi: "Cloud Build là nền tảng CI/CD SERVERLESS của Google Cloud và là dịch vụ DevOps quan trọng nhất cho kỳ thi. Luồng điển hình: lấy code (Cloud Source Repositories, GitHub, Bitbucket) → build Docker image → chạy test / phân tích tĩnh → push lên Artifact Registry → deploy lên Cloud Run / GKE / App Engine / Cloud Functions / Compute Engine. Cấu hình bằng cloudbuild.yaml (tên mặc định; YAML hoặc JSON), inline YAML, hoặc Dockerfile. Một build là chuỗi step; MỖI STEP chạy trong container Docker riêng với một builder image (vd gcr.io/cloud-builders/docker, .../gcloud, gke-deploy). Mặc định các step chạy tuần tự; điều khiển thứ tự bằng waitFor (waitFor ['-'] chạy ngay; waitFor một id thì chạy sau step đó). Trigger kích hoạt khi push lên branch, pull request, chạy thủ công, message Pub/Sub, hoặc webhook. Substitution như $PROJECT_ID, $BUILD_ID, $COMMIT_SHA, $REPO_NAME là có sẵn; biến tự định nghĩa phải bắt đầu bằng gạch dưới. Chia sẻ file giữa step qua /workspace hoặc Docker volume. Cloud Build chạy dưới một service account (PROJECT_NUMBER@cloudbuild.gserviceaccount.com); cấp quyền Cloud Run / GKE / v.v. trong Settings. Thay thế: Spinnaker (trung lập cloud, chiến lược nâng cao) và Tekton (bản địa Kubernetes).",
  },
  simpleExplain: {
    en: `Cloud Build is like a fully automatic assembly line in a factory, except you do not have to own or run the factory - Google turns the machines on only when you need them and you pay for the minutes you use. The line does the same chores every time: grab your code, package it up, test it, store the finished box on a shelf, and ship it out to where your app lives.

You write a simple instruction sheet (a file called cloudbuild.yaml) that lists the steps in order. Here is the neat part: each step gets its OWN fresh worktable (a container) with whatever tool it needs - one table has the "build" tool, the next has the "deploy" tool. Because each table is wiped clean afterward, there is one shared shelf called /workspace where steps leave files for the next step to pick up.

By default the steps happen one after another, but you can tell a step "do not wait, start right away" or "wait until that other step finishes" using waitFor. You also set up triggers so the line starts automatically - for example the moment someone uploads new code. And there are handy fill-in-the-blank labels like the project name that Google fills in for you (your own custom labels just have to start with an underscore).`,
    vi: `Cloud Build giống như một dây chuyền lắp ráp hoàn toàn tự động trong nhà máy, nhưng bạn không phải sở hữu hay vận hành nhà máy - Google chỉ bật máy lên khi bạn cần và bạn trả tiền theo số phút dùng. Dây chuyền làm đúng những việc đó mỗi lần: lấy code của bạn, đóng gói lại, kiểm tra, cất cái hộp thành phẩm lên kệ, rồi gửi tới nơi app của bạn chạy.

Bạn viết một tờ hướng dẫn đơn giản (file tên cloudbuild.yaml) liệt kê các bước theo thứ tự. Điểm hay là: mỗi bước có một bàn làm việc RIÊNG mới tinh (một container) với đúng dụng cụ nó cần - một bàn có dụng cụ "build", bàn kế có dụng cụ "deploy". Vì mỗi bàn bị lau sạch sau khi xong, có một cái kệ chung tên /workspace để các bước để lại file cho bước sau lấy.

Mặc định các bước diễn ra lần lượt, nhưng bạn có thể bảo một bước "đừng chờ, làm ngay" hoặc "chờ tới khi bước kia xong" bằng waitFor. Bạn cũng đặt trigger để dây chuyền tự khởi động - ví dụ ngay khi có người tải code mới lên. Và có sẵn vài nhãn điền-vào-chỗ-trống như tên project mà Google tự điền giúp (nhãn tự đặt của bạn thì phải bắt đầu bằng dấu gạch dưới).`,
  },
  deepDive: {
    what: {
      en: "Cloud Build is Google Cloud's serverless CI/CD platform: it pulls your code, builds an image, runs tests, pushes to a registry, and deploys — with no servers for you to manage. A build is described in a cloudbuild.yaml file as a list of steps, and each step runs in its OWN Docker container using a builder image (docker, gcloud, gke-deploy, mvn, npm, etc.). It is the single most important DevOps service for the exam.",
      vi: "Cloud Build là nền tảng CI/CD serverless của Google Cloud: nó lấy code, build image, chạy test, push lên registry, và deploy — không có server nào bạn phải quản lý. Một build được mô tả trong file cloudbuild.yaml dưới dạng danh sách step, và mỗi step chạy trong container Docker RIÊNG dùng một builder image (docker, gcloud, gke-deploy, mvn, npm, v.v.). Đây là dịch vụ DevOps quan trọng nhất cho kỳ thi.",
    },
    why: {
      en: "It removes the burden of running and scaling CI servers (like a self-managed Jenkins) — you pay only for the build minutes you use. Because each step is an isolated container, you can mix any tools you need and keep builds reproducible. It integrates tightly with Cloud Source Repositories, Artifact Registry, Cloud Run, GKE and App Engine, making end-to-end pipelines easy on GCP.",
      vi: "Nó loại bỏ gánh nặng chạy và scale server CI (như Jenkins tự quản) — bạn chỉ trả tiền theo số phút build dùng. Vì mỗi step là một container cô lập, bạn có thể trộn bất kỳ công cụ nào cần và giữ build lặp lại được. Nó tích hợp chặt với Cloud Source Repositories, Artifact Registry, Cloud Run, GKE và App Engine, giúp dựng pipeline đầu-cuối dễ dàng trên GCP.",
    },
    when: {
      en: "Use Cloud Build for GCP-centric, serverless CI/CD pipelines. Reach for Spinnaker instead when you need cloud-agnostic CD with advanced blue-green or canary strategies across AWS/Azure/GCP, and Tekton when you want a pure Kubernetes-native pipeline. For very large or slow builds, request a high-CPU machine type and use cache-from to reuse layers.",
      vi: "Dùng Cloud Build cho pipeline CI/CD serverless thiên về GCP. Chuyển sang Spinnaker khi cần CD trung lập cloud với chiến lược blue-green hay canary nâng cao trên AWS/Azure/GCP, và Tekton khi muốn pipeline thuần bản địa Kubernetes. Với build rất lớn hoặc chậm, yêu cầu machine type high-CPU và dùng cache-from để tái dùng layer.",
    },
    how: {
      en: "Write a cloudbuild.yaml at the repo root listing steps; each step sets name (the builder image) and args. Steps run sequentially by default — control order with waitFor (['-'] starts immediately, ['id'] waits for that step). Trigger builds on push/PR/manual/Pub-Sub/webhook, use substitutions like $PROJECT_ID and $COMMIT_SHA (custom ones start with _), and share files between steps via /workspace. Grant Cloud Build's service account (PROJECT_NUMBER@cloudbuild.gserviceaccount.com) deploy permissions in Settings. Run with: gcloud builds submit --config cloudbuild.yaml .",
      vi: "Viết cloudbuild.yaml ở gốc repo liệt kê các step; mỗi step đặt name (builder image) và args. Mặc định các step chạy tuần tự — điều khiển thứ tự bằng waitFor (['-'] chạy ngay, ['id'] chờ step đó). Kích hoạt build khi push/PR/thủ công/Pub-Sub/webhook, dùng substitution như $PROJECT_ID và $COMMIT_SHA (biến tự định nghĩa bắt đầu bằng _), và chia sẻ file giữa step qua /workspace. Cấp cho service account của Cloud Build (PROJECT_NUMBER@cloudbuild.gserviceaccount.com) quyền deploy trong Settings. Chạy bằng: gcloud builds submit --config cloudbuild.yaml .",
    },
    examples: [
      { en: "A 3-step cloudbuild.yaml builds a Docker image, pushes it to Artifact Registry, then deploys to Cloud Run.", vi: "Một cloudbuild.yaml 3 step build Docker image, push lên Artifact Registry, rồi deploy lên Cloud Run." },
      { en: "A trigger fires automatically whenever someone pushes to the master branch.", vi: "Một trigger tự kích hoạt mỗi khi có người push lên branch master." },
      { en: "A test step uses waitFor: ['-'] to start immediately in parallel with the build step.", vi: "Một step test dùng waitFor: ['-'] để chạy ngay song song với step build." },
      { en: "Step 1 writes a JAR into /workspace and step 2 reads it from there to build the image.", vi: "Step 1 ghi một JAR vào /workspace và step 2 đọc nó từ đó để build image." },
      { en: "A custom substitution $_VERSION tags the image, while built-in $COMMIT_SHA records the exact commit.", vi: "Một substitution tự định nghĩa $_VERSION gắn tag cho image, còn $COMMIT_SHA có sẵn ghi đúng commit." },
    ],
  },
  objectives: [
    { en: "Describe a Cloud Build workflow: pull → build → test → push → deploy.", vi: "Mô tả luồng Cloud Build: lấy code → build → test → push → deploy." },
    { en: "Configure builds via cloudbuild.yaml, inline YAML or Dockerfile, with multiple steps.", vi: "Cấu hình build qua cloudbuild.yaml, inline YAML hoặc Dockerfile, nhiều step." },
    { en: "Understand that each step runs in its own container with a chosen builder image.", vi: "Hiểu mỗi step chạy trong container riêng với một builder image được chọn." },
    { en: "Control step order with waitFor and parallelize where possible.", vi: "Điều khiển thứ tự step bằng waitFor và song song hoá khi có thể." },
    { en: "Set up triggers (push/PR/manual/Pub-Sub/webhook), use substitutions, share files via /workspace.", vi: "Tạo trigger (push/PR/thủ công/Pub-Sub/webhook), dùng substitution, chia sẻ file qua /workspace." },
    { en: "Manage Cloud Build permissions via its service account and compare it to Spinnaker/Tekton.", vi: "Quản lý quyền Cloud Build qua service account của nó và so sánh với Spinnaker/Tekton." },
  ],
  keyConcepts: [
    { term: "Cloud Build", en: "Serverless CI/CD platform; can deploy to multiple clouds. No servers to manage — you pay per build minute.", vi: "Nền tảng CI/CD serverless; có thể deploy đa cloud. Không phải quản lý server — trả tiền theo phút build." },
    { term: "Build config (cloudbuild.yaml)", en: "Defines the build. Default file name cloudbuild.yaml at repo root; YAML or JSON. Alternatives: inline YAML in the trigger, or a Dockerfile (auto-build + push an image).", vi: "Định nghĩa build. Tên file mặc định cloudbuild.yaml ở gốc repo; YAML hoặc JSON. Lựa chọn khác: inline YAML trong trigger, hoặc Dockerfile (tự build + push image)." },
    { term: "Build step", en: "One task in the build. Each step runs in its OWN Docker container using a builder image. Steps run sequentially by default.", vi: "Một tác vụ trong build. Mỗi step chạy trong container Docker RIÊNG dùng một builder image. Mặc định chạy tuần tự." },
    { term: "Builder images", en: "Official (gcr.io/cloud-builders/*: docker, gcloud, git, gke-deploy, kubectl, mvn, npm, go, gradle...), community, or custom. Community/custom images must be pushed to your project's registry first.", vi: "Chính thức (gcr.io/cloud-builders/*: docker, gcloud, git, gke-deploy, kubectl, mvn, npm, go, gradle...), cộng đồng, hoặc tự tạo. Image cộng đồng/tự tạo phải được push vào registry của project trước." },
    { term: "waitFor (step order)", en: "No waitFor → step waits for all previous steps. waitFor: ['-'] → starts immediately at build start (parallel). waitFor: ['B'] → starts after step with id B finishes.", vi: "Không có waitFor → step chờ tất cả step trước. waitFor: ['-'] → chạy ngay khi build bắt đầu (song song). waitFor: ['B'] → chạy sau khi step id B xong." },
    { term: "Trigger", en: "Starts a build. Events: push to a branch, pull request, manual invocation, Pub/Sub message, or webhook. Choose repo + branch + config.", vi: "Khởi động build. Sự kiện: push lên branch, pull request, chạy thủ công, message Pub/Sub, hoặc webhook. Chọn repo + branch + config." },
    { term: "Substitutions", en: "Built-in vars: $PROJECT_ID, $BUILD_ID, $TRIGGER_NAME, $COMMIT_SHA, $REVISION_ID, $REPO_NAME, $BRANCH_NAME, $TAG_NAME. User-defined ones MUST start with an underscore (e.g. $_VERSION).", vi: "Biến có sẵn: $PROJECT_ID, $BUILD_ID, $TRIGGER_NAME, $COMMIT_SHA, $REVISION_ID, $REPO_NAME, $BRANCH_NAME, $TAG_NAME. Biến tự định nghĩa PHẢI bắt đầu bằng gạch dưới (vd $_VERSION)." },
    { term: "Sharing files / /workspace", en: "Containers are discarded after each step. Source is mounted at /workspace, shared across all steps. Or use Docker volumes to share between steps.", vi: "Container bị bỏ sau mỗi step. Source được mount tại /workspace, dùng chung mọi step. Hoặc dùng Docker volume để chia sẻ giữa các step." },
    { term: "Service account & permissions", en: "Builds run as PROJECT_NUMBER@cloudbuild.gserviceaccount.com. Default: builds/triggers, GCS/registry, logging, Pub/Sub. Grant Cloud Run/GKE/App Engine etc. in Cloud Build Settings.", vi: "Build chạy dưới PROJECT_NUMBER@cloudbuild.gserviceaccount.com. Mặc định: build/trigger, GCS/registry, logging, Pub/Sub. Cấp Cloud Run/GKE/App Engine v.v. trong Settings của Cloud Build." },
    { term: "Spinnaker vs Tekton", en: "Spinnaker = cloud-agnostic CD (Netflix), multi-cloud, blue-green/canary. Tekton = Kubernetes-native CI/CD (tasks, pipelines, runs as K8s resources). Cloud Build = GCP-specific.", vi: "Spinnaker = CD trung lập cloud (Netflix), đa cloud, blue-green/canary. Tekton = CI/CD bản địa Kubernetes (task, pipeline, run là tài nguyên K8s). Cloud Build = riêng cho GCP." },
  ],
  handsOn: [
    { en: "Write a cloudbuild.yaml: build → push → deploy to Cloud Run (3 steps, different builders).", vi: "Viết cloudbuild.yaml: build → push → deploy lên Cloud Run (3 step, builder khác nhau).", cmd: "# cloudbuild.yaml\nsteps:\n- name: 'gcr.io/cloud-builders/docker'\n  args: ['build','-t','us-central1-docker.pkg.dev/$PROJECT_ID/$REPO_NAME/app:$COMMIT_SHA','.']\n- name: 'gcr.io/cloud-builders/docker'\n  args: ['push','us-central1-docker.pkg.dev/$PROJECT_ID/$REPO_NAME/app:$COMMIT_SHA']\n- name: 'gcr.io/cloud-builders/gcloud'\n  args: ['run','deploy','app','--image=us-central1-docker.pkg.dev/$PROJECT_ID/$REPO_NAME/app:$COMMIT_SHA','--region=us-central1','--allow-unauthenticated']" },
    { en: "Submit a build manually from the CLI.", vi: "Gửi một build thủ công từ CLI.", cmd: "gcloud builds submit --config cloudbuild.yaml ." },
    { en: "Create a trigger that fires on push to the master branch.", vi: "Tạo trigger kích hoạt khi push lên branch master.", cmd: "gcloud builds triggers create cloud-source-repositories --repo=hello-world-python --branch-pattern=^master$ --build-config=cloudbuild.yaml" },
    { en: "Grant Cloud Build's service account permission to deploy to Cloud Run.", vi: "Cấp cho service account của Cloud Build quyền deploy lên Cloud Run.", cmd: "gcloud projects add-iam-policy-binding $PROJECT_ID --member=serviceAccount:$PROJECT_NUMBER@cloudbuild.gserviceaccount.com --role=roles/run.admin" },
  ],
  examTips: [
    { en: "Default config file is cloudbuild.yaml at the repo root. Each step = its own container; builder image is set per step (docker, gcloud, gke-deploy...).", vi: "File config mặc định là cloudbuild.yaml ở gốc repo. Mỗi step = container riêng; builder image đặt theo từng step (docker, gcloud, gke-deploy...)." },
    { en: "waitFor: ['-'] makes a step start immediately (parallel); waitFor: ['id'] makes it run after that step; no waitFor = wait for all previous.", vi: "waitFor: ['-'] làm step chạy ngay (song song); waitFor: ['id'] chạy sau step đó; không có waitFor = chờ tất cả step trước." },
    { en: "Custom substitution variables MUST start with an underscore (e.g. $_TAG). Built-ins like $PROJECT_ID, $COMMIT_SHA do not.", vi: "Biến substitution tự định nghĩa PHẢI bắt đầu bằng gạch dưới (vd $_TAG). Biến có sẵn như $PROJECT_ID, $COMMIT_SHA thì không." },
    { en: "Deploy to GKE → use the gke-deploy builder + grant 'Kubernetes Engine Developer'. Share files between steps via /workspace or Docker volumes. Custom/community builders must already be in your project's registry.", vi: "Deploy lên GKE → dùng builder gke-deploy + cấp role 'Kubernetes Engine Developer'. Chia sẻ file giữa step qua /workspace hoặc Docker volume. Builder tự tạo/cộng đồng phải có sẵn trong registry của project." },
    { en: "Need cloud-agnostic CD with blue-green/canary → Spinnaker. Pure-Kubernetes CI/CD → Tekton. GCP-only, simple → Cloud Build.", vi: "Cần CD trung lập cloud với blue-green/canary → Spinnaker. CI/CD thuần Kubernetes → Tekton. Chỉ GCP, đơn giản → Cloud Build." },
  ],
  mindmap: {
    en: `# Cloud Build
## What
- Serverless CI/CD
- Multi-cloud deploy
- Most important DevOps exam topic
## Workflow
- Pull code (CSR/GitHub/Bitbucket)
- Build Docker image
- Test / static analysis
- Push to Artifact Registry
- Deploy (Cloud Run/GKE/App Engine/Functions/CE)
## Config
- cloudbuild.yaml (default, YAML/JSON)
- Inline YAML
- Dockerfile (auto build+push)
## Steps
- Each step = own container
- Builder image per step
  - docker, gcloud, git, gke-deploy, kubectl, mvn, npm
  - official / community / custom
- Order: waitFor
  - none = after all previous
  - ['-'] = start immediately
  - ['id'] = after that step
## Triggers
- Push to branch
- Pull request
- Manual / Cloud Scheduler
- Pub/Sub message
- Webhook
## Extras
- Substitutions ($PROJECT_ID...; custom = _underscore)
- Share files: /workspace or Docker volumes
- Service account + Settings permissions
- Machine type, timeout, env, dir, images, artifacts
## Best practices
- Lean images
- cache-from / Kaniko cache
- .gcloudignore
- High-CPU machine for speed
## Alternatives
- Spinnaker (cloud-agnostic, blue-green/canary)
- Tekton (Kubernetes-native)`,
    vi: `# Cloud Build
## Là gì
- CI/CD serverless
- Deploy đa cloud
- Chủ đề DevOps quan trọng nhất trong kỳ thi
## Luồng
- Lấy code (CSR/GitHub/Bitbucket)
- Build Docker image
- Test / phân tích tĩnh
- Push lên Artifact Registry
- Deploy (Cloud Run/GKE/App Engine/Functions/CE)
## Cấu hình
- cloudbuild.yaml (mặc định, YAML/JSON)
- Inline YAML
- Dockerfile (tự build+push)
## Step
- Mỗi step = container riêng
- Builder image theo từng step
  - docker, gcloud, git, gke-deploy, kubectl, mvn, npm
  - chính thức / cộng đồng / tự tạo
- Thứ tự: waitFor
  - không có = sau tất cả step trước
  - ['-'] = chạy ngay
  - ['id'] = sau step đó
## Trigger
- Push lên branch
- Pull request
- Thủ công / Cloud Scheduler
- Message Pub/Sub
- Webhook
## Khác
- Substitution ($PROJECT_ID...; tự định nghĩa = _gạch dưới)
- Chia sẻ file: /workspace hoặc Docker volume
- Service account + quyền trong Settings
- Machine type, timeout, env, dir, images, artifacts
## Thực hành tốt
- Image gọn nhẹ
- cache-from / Kaniko cache
- .gcloudignore
- Machine high-CPU để tăng tốc
## Thay thế
- Spinnaker (trung lập cloud, blue-green/canary)
- Tekton (bản địa Kubernetes)`,
  },
  quiz: [
    {
      q: { en: "In a cloudbuild.yaml, what is true about each build step?", vi: "Trong cloudbuild.yaml, điều gì đúng về mỗi build step?" },
      options: [
        { en: "All steps share one container for the whole build", vi: "Mọi step dùng chung một container cho cả build" },
        { en: "Each step runs in its own Docker container with a builder image", vi: "Mỗi step chạy trong container Docker riêng với một builder image" },
        { en: "Steps always run in parallel", vi: "Các step luôn chạy song song" },
        { en: "Steps can only use the gcloud builder", vi: "Step chỉ dùng được builder gcloud" },
      ],
      answer: 1,
      explain: { en: "Each step runs in a separate container; you pick the builder image per step. By default they run sequentially.", vi: "Mỗi step chạy trong container riêng; bạn chọn builder image cho từng step. Mặc định chúng chạy tuần tự." },
    },
    {
      q: { en: "You want step 3 to start the moment the build begins, not wait for steps 1 and 2. What do you set?", vi: "Bạn muốn step 3 chạy ngay khi build bắt đầu, không chờ step 1 và 2. Bạn đặt gì?" },
      options: [
        { en: "timeout: '0s'", vi: "timeout: '0s'" },
        { en: "waitFor: ['-']", vi: "waitFor: ['-']" },
        { en: "waitFor: ['step1','step2']", vi: "waitFor: ['step1','step2']" },
        { en: "Nothing — that is the default", vi: "Không cần gì — đó là mặc định" },
      ],
      answer: 1,
      explain: { en: "waitFor: ['-'] makes the step start immediately at build start. With no waitFor it would wait for all previous steps.", vi: "waitFor: ['-'] làm step chạy ngay khi build bắt đầu. Không có waitFor thì sẽ chờ tất cả step trước." },
    },
    {
      q: { en: "Which is a VALID user-defined substitution variable name in Cloud Build?", vi: "Tên biến substitution tự định nghĩa nào HỢP LỆ trong Cloud Build?" },
      options: [
        { en: "$VERSION", vi: "$VERSION" },
        { en: "$PROJECT_ID", vi: "$PROJECT_ID" },
        { en: "$_VERSION", vi: "$_VERSION" },
        { en: "$COMMIT_SHA", vi: "$COMMIT_SHA" },
      ],
      answer: 2,
      explain: { en: "User-defined substitutions must start with an underscore. $PROJECT_ID and $COMMIT_SHA are built-ins.", vi: "Biến tự định nghĩa phải bắt đầu bằng gạch dưới. $PROJECT_ID và $COMMIT_SHA là biến có sẵn." },
    },
    {
      q: { en: "A build step creates a file the NEXT step must read. What is the simplest supported way to share it?", vi: "Một step tạo file mà step KẾ TIẾP phải đọc. Cách đơn giản được hỗ trợ nào để chia sẻ?" },
      options: [
        { en: "Push it to GitHub between steps", vi: "Push lên GitHub giữa các step" },
        { en: "Write it under /workspace (or use a Docker volume)", vi: "Ghi vào /workspace (hoặc dùng Docker volume)" },
        { en: "Email it to the build", vi: "Gửi email cho build" },
        { en: "It is impossible — containers are isolated", vi: "Không thể — container bị cô lập" },
      ],
      answer: 1,
      explain: { en: "/workspace is mounted across all steps; files there persist between steps. Docker volumes are the other supported option.", vi: "/workspace được mount cho mọi step; file ở đó tồn tại giữa các step. Docker volume là lựa chọn được hỗ trợ còn lại." },
    },
    {
      q: { en: "You need automated canary and blue-green deployments across AWS, Azure and GCP. Which tool fits best?", vi: "Bạn cần deploy canary và blue-green tự động trên AWS, Azure và GCP. Công cụ nào hợp nhất?" },
      options: [
        { en: "Cloud Build", vi: "Cloud Build" },
        { en: "Spinnaker", vi: "Spinnaker" },
        { en: "Cloud Source Repositories", vi: "Cloud Source Repositories" },
        { en: "Artifact Registry", vi: "Artifact Registry" },
      ],
      answer: 1,
      explain: { en: "Spinnaker is cloud-agnostic and natively supports advanced strategies (blue-green, canary) across multiple clouds. Cloud Build is GCP-specific.", vi: "Spinnaker trung lập cloud và hỗ trợ sẵn chiến lược nâng cao (blue-green, canary) trên nhiều cloud. Cloud Build chỉ riêng cho GCP." },
    },
  ],
  flashcards: [
    { front: { en: "What is Cloud Build?", vi: "Cloud Build là gì?" }, back: { en: "Google Cloud's serverless CI/CD platform; build → test → push → deploy, can target multiple clouds.", vi: "Nền tảng CI/CD serverless của Google Cloud; build → test → push → deploy, có thể nhắm nhiều cloud." } },
    { front: { en: "Default build config file", vi: "File config build mặc định" }, back: { en: "cloudbuild.yaml at repo root (YAML/JSON). Or inline YAML, or a Dockerfile.", vi: "cloudbuild.yaml ở gốc repo (YAML/JSON). Hoặc inline YAML, hoặc Dockerfile." } },
    { front: { en: "Each build step runs...", vi: "Mỗi build step chạy..." }, back: { en: "...in its own Docker container with a chosen builder image; sequential by default.", vi: "...trong container Docker riêng với builder image được chọn; mặc định tuần tự." } },
    { front: { en: "waitFor values", vi: "Giá trị waitFor" }, back: { en: "none = after all previous; ['-'] = start immediately; ['id'] = after that step.", vi: "không có = sau tất cả step trước; ['-'] = chạy ngay; ['id'] = sau step đó." } },
    { front: { en: "Custom substitution rule", vi: "Quy tắc substitution tự định nghĩa" }, back: { en: "Must start with underscore, e.g. $_TAG. Built-ins: $PROJECT_ID, $COMMIT_SHA, $REPO_NAME...", vi: "Phải bắt đầu bằng gạch dưới, vd $_TAG. Có sẵn: $PROJECT_ID, $COMMIT_SHA, $REPO_NAME..." } },
    { front: { en: "Share files between steps", vi: "Chia sẻ file giữa các step" }, back: { en: "/workspace (mounted for all steps) or Docker volumes.", vi: "/workspace (mount cho mọi step) hoặc Docker volume." } },
    { front: { en: "Cloud Build vs Spinnaker vs Tekton", vi: "Cloud Build vs Spinnaker vs Tekton" }, back: { en: "Cloud Build = GCP serverless CI/CD; Spinnaker = cloud-agnostic CD (blue-green/canary); Tekton = Kubernetes-native CI/CD.", vi: "Cloud Build = CI/CD serverless GCP; Spinnaker = CD trung lập cloud (blue-green/canary); Tekton = CI/CD bản địa Kubernetes." } },
  ],
};
