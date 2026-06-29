import type { Section } from "../../types";

const SLIDE =
  "https://github.com/in28minutes/course-material/raw/main/14-google-certified-professional-cloud-developer/Course-Presentation-GoogleCloudProfessionalCloudDeveloper-v2.pdf";

export const s17: Section = {
  id: "17-going-deeper-with-containers",
  number: "17",
  group: "containers",
  videoCount: 3,
  estMinutes: 21,
  slideNotes: [
    { topic: { en: "The four layer categories", vi: "Bốn nhóm layer" }, detail: { en: "The slide groups layers conceptually: Base Image layer (minimal OS + runtime, e.g. FROM node-alpine), Instruction layers (WORKDIR, EXPOSE...), App layer (COPY source), and Dependency layer (RUN npm ci — cached as a reusable layer).", vi: "Slide nhóm layer theo khái niệm: Base Image layer (OS + runtime tối thiểu, vd FROM node-alpine), Instruction layer (WORKDIR, EXPOSE...), App layer (COPY source), và Dependency layer (RUN npm ci — cache thành layer tái dùng)." } },
    { topic: { en: "Why ordering wins: only top-of-stack rebuilds", vi: "Vì sao thứ tự quan trọng: chỉ build lại từ trên xuống" }, detail: { en: "On rebuild, only layers ON TOP of the first modified layer are rebuilt. So a source-code change should sit ABOVE the dependency layer — then npm install/pip install runs only when the dependency files actually change.", vi: "Khi rebuild, chỉ các layer NẰM TRÊN layer thay đổi đầu tiên mới build lại. Nên thay đổi mã nguồn phải nằm TRÊN layer dependency — khi đó npm install/pip install chỉ chạy khi file dependency thực sự đổi." } },
    { topic: { en: "Semantic versioning meaning of each digit", vi: "Ý nghĩa từng chữ số semantic versioning" }, detail: { en: "MAJOR.MINOR.PATCH (e.g. 1.2.5): MAJOR = breaking changes, MINOR = new backward-compatible features, PATCH = bug fixes only. Use it for image tags so consumers know the impact of an upgrade.", vi: "MAJOR.MINOR.PATCH (vd 1.2.5): MAJOR = thay đổi phá vỡ, MINOR = tính năng mới tương thích ngược, PATCH = chỉ sửa lỗi. Dùng cho tag image để người dùng biết mức ảnh hưởng khi nâng cấp." } },
    { topic: { en: "Three pillars of 'Keep It Light'", vi: "Ba trụ cột 'Keep It Light'" }, detail: { en: "Best Practice 1 combines three things: an Alpine base image (smaller), a .dockerignore (don't copy temp files), and layer caching optimization. Together they shrink image size and speed builds.", vi: "Best Practice 1 gồm ba thứ: base image Alpine (nhỏ hơn), .dockerignore (không copy file tạm), và tối ưu layer caching. Cùng nhau chúng giảm kích thước image và tăng tốc build." } },
    { topic: { en: "RUN npm ci vs npm install", vi: "RUN npm ci vs npm install" }, detail: { en: "The Node examples use 'npm ci' (clean install from the lock file) rather than 'npm install'; for Python the equivalent install step is 'pip install -r requirements.txt'. Copy the lock/descriptor file first to keep this layer cached.", vi: "Ví dụ Node dùng 'npm ci' (cài sạch từ lock file) thay vì 'npm install'; với Python bước cài tương đương là 'pip install -r requirements.txt'. Copy file lock/descriptor trước để giữ layer này được cache." } },
    { topic: { en: "Build tag and context in one command", vi: "Tag build và context trong một lệnh" }, detail: { en: "docker build -t my-python-app:1.0.0 . — the -t flag attaches a name:tag, and the trailing '.' is the build context (current directory), where the Dockerfile must live.", vi: "docker build -t my-python-app:1.0.0 . — cờ -t gắn name:tag, và dấu '.' cuối là build context (thư mục hiện tại), nơi Dockerfile phải nằm." } },
  ],
  scenarios: [
    { situation: { en: "You change only one line of application source and rebuild; the dependency install reruns every time and builds are slow.", vi: "Bạn chỉ đổi một dòng mã nguồn rồi rebuild; bước cài dependency vẫn chạy lại mỗi lần và build chậm." }, answer: { en: "Copy dependency files and install deps BEFORE copying source code", vi: "Copy file dependency và cài deps TRƯỚC khi copy mã nguồn" }, why: { en: "Only layers above the first changed layer rebuild; keeping the dependency layer below the source layer lets it stay cached.", vi: "Chỉ các layer nằm trên layer thay đổi đầu tiên mới build lại; giữ layer dependency dưới layer source giúp nó được cache." } },
    { situation: { en: "You release a new image with backward-compatible features added — how should you bump the tag from 1.2.5?", vi: "Bạn phát hành image mới thêm tính năng tương thích ngược — nên tăng tag từ 1.2.5 thế nào?" }, answer: { en: "Bump the MINOR digit (1.3.0)", vi: "Tăng chữ số MINOR (1.3.0)" }, why: { en: "In semantic versioning major=breaking, minor=backward-compatible features, patch=bug fixes only.", vi: "Trong semantic versioning major=phá vỡ, minor=tính năng tương thích ngược, patch=chỉ sửa lỗi." } },
    { situation: { en: "Your image is bloated because node_modules and temp files get copied into it.", vi: "Image của bạn phình to vì node_modules và file tạm bị copy vào." }, answer: { en: "Add a .dockerignore (and use an Alpine base)", vi: "Thêm .dockerignore (và dùng base Alpine)" }, why: { en: "A .dockerignore excludes folders like node_modules/target/temp from the build context, keeping the image small.", vi: ".dockerignore loại các thư mục như node_modules/target/file tạm khỏi build context, giữ image nhỏ." } },
  ],
  slideLink: SLIDE,
  title: {
    en: "Going Deeper with Containers",
    vi: "Đi sâu vào Containers",
  },
  summary: {
    en: "A Dockerfile is a text file with instructions to build a container image; you build it with docker build -t name:tag . (the Dockerfile must be in the build directory). Typical instructions: FROM a small base image (e.g. python:3.x-alpine or node:x-alpine — Alpine images are tiny, often <5MB), WORKDIR, COPY app files, RUN to install dependencies (pip install -r requirements.txt / npm ci), EXPOSE (documentation only) and the start command. Images are built as LAYERS — one layer per instruction stacked on the base. On rebuild, unchanged layers are reused (cached) and only layers from the first changed instruction onward are rebuilt; this saves disk and speeds rebuilds. So put rarely-changing instructions FIRST: copy dependency files and install dependencies BEFORE copying source code, so a code change doesn't bust the dependency layer. Best practices: keep images small (Alpine), use .dockerignore (exclude node_modules, target, temp files), optimize layer caching, use semantic versioning (major.minor.patch), and PIN base image versions (never node:latest).",
    vi: "Dockerfile là file văn bản chứa các chỉ thị để build container image; bạn build bằng docker build -t tên:tag . (Dockerfile phải nằm trong thư mục build). Các chỉ thị điển hình: FROM một base image nhỏ (vd python:3.x-alpine hoặc node:x-alpine — image Alpine rất nhỏ, thường <5MB), WORKDIR, COPY file ứng dụng, RUN để cài dependency (pip install -r requirements.txt / npm ci), EXPOSE (chỉ để tài liệu hoá) và lệnh khởi động. Image được build theo LỚP (layer) — mỗi chỉ thị một layer xếp chồng lên base. Khi rebuild, các layer không đổi được tái dùng (cache) và chỉ các layer từ chỉ thị thay đổi đầu tiên trở đi mới build lại; điều này tiết kiệm đĩa và tăng tốc rebuild. Vậy hãy đặt các chỉ thị ít thay đổi LÊN TRƯỚC: copy file dependency và cài dependency TRƯỚC khi copy mã nguồn, để thay đổi code không làm hỏng layer dependency. Best practice: giữ image nhỏ (Alpine), dùng .dockerignore (loại node_modules, target, file tạm), tối ưu layer caching, dùng semantic versioning (major.minor.patch), và PIN version base image (đừng dùng node:latest).",
  },
  simpleExplain: {
    en: `A container image is like a lunchbox that holds your app plus everything it needs to run. A Dockerfile is just the recipe card that says how to pack that lunchbox, step by step: start from this base box, set up here, copy these files, install these tools, and run this when ready.
Here is the clever bit: the lunchbox is packed in layers, like a stack of pancakes, one pancake per step in the recipe. The next time you pack it, any pancake that did not change gets reused for free, and only the ones from the first change upward get redone. So put the stuff that rarely changes at the bottom: install your tools BEFORE you copy your code in. That way, tweaking one line of code does not force you to re-install everything, and packing stays fast.
A few good habits: start from a tiny base box (Alpine) so the lunchbox stays small, keep a "do not pack this" list (.dockerignore) for junk you do not need, label each lunchbox with a clear version number, and always name the exact base box you want instead of saying "just give me the newest one", because the newest one might change one day and surprise you.`,
    vi: `Một container image giống cái hộp cơm chứa app của bạn cùng mọi thứ nó cần để chạy. Dockerfile chỉ là tấm thẻ công thức ghi cách đóng hộp cơm đó, từng bước một: bắt đầu từ hộp nền này, dọn chỗ ở đây, copy mấy file này, cài mấy công cụ kia, và chạy lệnh này khi xong.
Đây là chỗ thông minh: hộp cơm được đóng theo lớp, giống chồng bánh kếp, mỗi bước trong công thức là một cái bánh. Lần sau đóng lại, cái bánh nào không đổi thì được dùng lại miễn phí, chỉ làm lại từ chỗ thay đổi đầu tiên trở lên. Vậy nên hãy để những thứ ít đổi xuống dưới cùng: cài công cụ TRƯỚC khi copy code vào. Như vậy sửa một dòng code sẽ không bắt bạn cài lại mọi thứ, và việc đóng hộp vẫn nhanh.
Vài thói quen tốt: chọn hộp nền thật nhỏ (Alpine) để hộp cơm gọn nhẹ, giữ một danh sách "đừng đóng cái này" (.dockerignore) cho rác không cần, dán cho mỗi hộp một số phiên bản rõ ràng, và luôn gọi đúng tên hộp nền bạn muốn thay vì nói "cứ đưa cái mới nhất", vì cái mới nhất có ngày sẽ đổi và làm bạn bất ngờ.`,
  },
  deepDive: {
    what: {
      en: "A Dockerfile is a text file of step-by-step instructions used to build a container image, and a container image is your app packaged together with everything it needs to run. You build it with docker build -t name:tag . where the Dockerfile lives in the build context directory. Each instruction (FROM, WORKDIR, COPY, RUN, EXPOSE, CMD) creates a stacked LAYER on top of the base image.",
      vi: "Dockerfile la mot file van ban chua cac chi thi tung buoc dung de build container image, va container image la app cua ban duoc dong goi cung moi thu no can de chay. Ban build bang docker build -t name:tag . voi Dockerfile nam trong thu muc build context. Moi chi thi (FROM, WORKDIR, COPY, RUN, EXPOSE, CMD) tao mot LAYER xep chong len base image.",
    },
    why: {
      en: "Understanding layers and caching makes your builds dramatically faster: on rebuild, unchanged layers are reused and only layers from the first changed instruction onward are rebuilt. Ordering instructions well (dependencies before source code) means a one-line code change does not force a slow re-install of all dependencies. Small images (Alpine, .dockerignore) deploy faster and cost less storage, and pinning versions keeps builds reproducible.",
      vi: "Hieu layer va caching giup build nhanh hon han: khi rebuild, layer khong doi duoc tai dung va chi cac layer tu chi thi thay doi dau tien tro di moi build lai. Sap thu tu chi thi tot (dependency truoc ma nguon) nghia la sua mot dong code khong bat cai lai toan bo dependency cham chap. Image nho (Alpine, .dockerignore) deploy nhanh hon va ton it luu tru hon, va pin version giu build tai lap duoc.",
    },
    when: {
      en: "Write a Dockerfile whenever you need to package an app as a portable container for Cloud Run, GKE, or any container platform. Always copy dependency files and install dependencies BEFORE copying source code so the dependency layer stays cached. Use an Alpine base and a .dockerignore to keep images small, and always pin a specific base version (node:18) rather than node:latest so upstream changes never surprise you.",
      vi: "Viet Dockerfile bat cu khi nao can dong goi app thanh container di dong cho Cloud Run, GKE, hoac bat ky nen tang container nao. Luon copy file dependency va cai dependency TRUOC khi copy ma nguon de layer dependency duoc cache. Dung base Alpine va .dockerignore de giu image nho, va luon pin mot version base cu the (node:18) thay vi node:latest de thay doi upstream khong lam ban bat ngo.",
    },
    how: {
      en: "Start FROM a small base (python:3.11-alpine), set WORKDIR, COPY the dependency descriptor, RUN the install (pip install -r requirements.txt or npm ci), then COPY the source, declare EXPOSE, and set the CMD. Build with docker build -t my-app:1.0.0 . where -t sets name:tag and the trailing dot is the build context. Tag with semantic versioning (major.minor.patch): bump patch for fixes, minor for backward-compatible features, major for breaking changes.",
      vi: "Bat dau FROM mot base nho (python:3.11-alpine), dat WORKDIR, COPY file mo ta dependency, RUN buoc cai (pip install -r requirements.txt hoac npm ci), roi COPY ma nguon, khai bao EXPOSE, va dat CMD. Build bang docker build -t my-app:1.0.0 . voi -t dat name:tag va dau cham cuoi la build context. Gan tag bang semantic versioning (major.minor.patch): tang patch khi sua loi, minor khi them tinh nang tuong thich nguoc, major khi co thay doi pha vo.",
    },
    examples: [
      { en: "A Node Dockerfile copies package.json and runs npm ci before COPY . ., so editing one line of code reuses the cached dependency layer.", vi: "Mot Dockerfile Node copy package.json va chay npm ci truoc COPY . ., nen sua mot dong code se tai dung layer dependency da cache." },
      { en: "Adding a .dockerignore listing node_modules and *.tmp stops those junk files from bloating the final image.", vi: "Them mot .dockerignore liet ke node_modules va *.tmp ngan cac file rac do lam phinh image cuoi cung." },
      { en: "Releasing backward-compatible features bumps the tag from 1.2.5 to 1.3.0 (a MINOR change), not 2.0.0.", vi: "Phat hanh tinh nang tuong thich nguoc tang tag tu 1.2.5 len 1.3.0 (thay doi MINOR), khong phai 2.0.0." },
      { en: "Using FROM python:3.11-alpine instead of python:3.11 shrinks the image from hundreds of MB to just a few MB.", vi: "Dung FROM python:3.11-alpine thay vi python:3.11 giam image tu hang tram MB xuong chi vai MB." },
      { en: "Pinning FROM node:18 instead of node:latest stops a surprise upstream update from breaking the build months later.", vi: "Pin FROM node:18 thay vi node:latest ngan mot ban cap nhat upstream bat ngo lam hong build vai thang sau." },
    ],
  },
  objectives: [
    { en: "Write a basic Dockerfile (FROM, WORKDIR, COPY, RUN, EXPOSE, start command) for Python/Node.", vi: "Viết một Dockerfile cơ bản (FROM, WORKDIR, COPY, RUN, EXPOSE, lệnh khởi động) cho Python/Node." },
    { en: "Build an image with docker build -t name:tag . and explain the tag and build context.", vi: "Build image bằng docker build -t tên:tag . và giải thích tag cùng build context." },
    { en: "Explain that images are built as layers and how layer caching reuses unchanged layers.", vi: "Giải thích image được build theo layer và cách layer caching tái dùng layer không đổi." },
    { en: "Order instructions correctly: copy dependency files & install BEFORE copying source code.", vi: "Sắp thứ tự chỉ thị đúng: copy file dependency & cài đặt TRƯỚC khi copy mã nguồn." },
    { en: "Apply Docker best practices: small images, .dockerignore, semantic versioning, pin base versions.", vi: "Áp dụng best practice Docker: image nhỏ, .dockerignore, semantic versioning, pin version base." },
  ],
  keyConcepts: [
    { term: "Dockerfile", en: "Text file of instructions to build a container image. Common ones: FROM (base image), WORKDIR, COPY, RUN, EXPOSE, and the start command (e.g. CMD).", vi: "File văn bản chứa các chỉ thị để build container image. Phổ biến: FROM (base image), WORKDIR, COPY, RUN, EXPOSE, và lệnh khởi động (vd CMD)." },
    { term: "docker build -t name:tag .", en: "Builds the image from the Dockerfile in the current directory (build context). -t sets name:tag, e.g. my-python-app:1.0.0.", vi: "Build image từ Dockerfile trong thư mục hiện tại (build context). -t đặt tên:tag, vd my-python-app:1.0.0." },
    { term: "Alpine base image", en: "Lightweight Linux distro base (e.g. python:3.x-alpine, node:x-alpine), often <5MB. Keeps your image small — a key best practice.", vi: "Base Linux nhẹ (vd python:3.x-alpine, node:x-alpine), thường <5MB. Giữ image nhỏ — một best practice quan trọng." },
    { term: "EXPOSE", en: "Documentation-only instruction declaring which port the app listens on (e.g. 5000). It does not actually publish the port.", vi: "Chỉ thị chỉ để tài liệu hoá, khai báo app lắng nghe cổng nào (vd 5000). Không thực sự mở cổng." },
    { term: "Image layers", en: "Each Dockerfile instruction creates a layer stacked on the base. The base image layer is the minimal OS + runtime; subsequent instructions add layers.", vi: "Mỗi chỉ thị Dockerfile tạo một layer xếp chồng lên base. Layer base image là OS + runtime tối thiểu; các chỉ thị sau thêm layer." },
    { term: "Layer caching / reuse", en: "On rebuild, unchanged layers are reused; only layers from the first modified instruction onward are rebuilt. Saves disk (shared layers) and speeds rebuilds.", vi: "Khi rebuild, layer không đổi được tái dùng; chỉ các layer từ chỉ thị thay đổi đầu tiên trở đi mới build lại. Tiết kiệm đĩa (layer dùng chung) và tăng tốc rebuild." },
    { term: "Instruction ordering", en: "Put rarely-changing instructions first. Copy dependency files (requirements.txt / package.json + lock) and install deps BEFORE copying source, so a code change doesn't re-install dependencies.", vi: "Đặt chỉ thị ít thay đổi lên trước. Copy file dependency (requirements.txt / package.json + lock) và cài deps TRƯỚC khi copy source, để thay đổi code không cài lại dependency." },
    { term: ".dockerignore", en: "Like .gitignore: files/folders listed here (node_modules, target, temp files) are NOT copied into the image — keeps it smaller and builds faster.", vi: "Giống .gitignore: file/thư mục liệt kê ở đây (node_modules, target, file tạm) sẽ KHÔNG được copy vào image — giữ image nhỏ hơn và build nhanh hơn." },
    { term: "Semantic versioning", en: "Format major.minor.patch (e.g. 1.2.5): bump patch for bug fixes, minor for backward-compatible features, major for breaking changes. Recommended for image tags and APIs.", vi: "Định dạng major.minor.patch (vd 1.2.5): tăng patch khi sửa lỗi, minor khi thêm tính năng tương thích ngược, major khi có thay đổi phá vỡ. Khuyến nghị cho tag image và API." },
    { term: "Pin base image versions", en: "Specify an exact base version (node:18) rather than node:latest, so unexpected upstream changes don't break your app.", vi: "Chỉ định version base chính xác (node:18) thay vì node:latest, để thay đổi bất ngờ từ upstream không làm hỏng app." },
  ],
  handsOn: [
    { en: "Write a minimal Python Dockerfile using a small Alpine base.", vi: "Viết Dockerfile Python tối giản dùng base Alpine nhỏ.", cmd: "FROM python:3.11-alpine\nWORKDIR /app\nCOPY . .\nRUN pip install -r requirements.txt\nEXPOSE 5000\nCMD [\"python\", \"app.py\"]" },
    { en: "Build the image with a name and semantic-version tag from the current directory.", vi: "Build image với tên và tag semantic-version từ thư mục hiện tại.", cmd: "docker build -t my-python-app:1.0.0 ." },
    { en: "Optimize layer caching: copy dependency files & install BEFORE copying source (Node example).", vi: "Tối ưu layer caching: copy file dependency & cài TRƯỚC khi copy source (ví dụ Node).", cmd: "FROM node:18-alpine\nWORKDIR /app\nCOPY package.json package-lock.json ./\nRUN npm ci\nCOPY . .\nEXPOSE 3000\nCMD [\"node\", \"server.js\"]" },
    { en: "Add a .dockerignore to keep the image small.", vi: "Thêm .dockerignore để giữ image nhỏ.", cmd: "# .dockerignore\nnode_modules\ntarget\n*.tmp" },
  ],
  examTips: [
    { en: "Layer-caching trap: copy dependency files (package.json/requirements.txt) and install deps BEFORE COPY of source. Otherwise any code change busts the dependency layer and forces a re-install.", vi: "Bẫy layer-caching: copy file dependency (package.json/requirements.txt) và cài deps TRƯỚC khi COPY source. Nếu không, mọi thay đổi code làm hỏng layer dependency và buộc cài lại." },
    { en: "Keep images small → use Alpine base + .dockerignore. Smaller images = faster deploys and less storage.", vi: "Giữ image nhỏ → dùng base Alpine + .dockerignore. Image nhỏ = deploy nhanh và ít lưu trữ hơn." },
    { en: "Always PIN base versions (node:18, not node:latest); use semantic versioning (major.minor.patch) for your own image tags.", vi: "Luôn PIN version base (node:18, không phải node:latest); dùng semantic versioning (major.minor.patch) cho tag image của bạn." },
    { en: "Remember: EXPOSE is documentation only; docker build -t name:tag . requires the Dockerfile in the build context directory.", vi: "Nhớ: EXPOSE chỉ để tài liệu hoá; docker build -t tên:tag . cần Dockerfile nằm trong thư mục build context." },
  ],
  mindmap: {
    en: `# Containers Deep Dive
## Dockerfile
- FROM (base image, e.g. alpine)
- WORKDIR
- COPY app files
- RUN install deps (pip / npm ci)
- EXPOSE (docs only)
- start command (CMD)
## Build
- docker build -t name:tag .
- Dockerfile in build context dir
- tag = name:major.minor.patch
## Layers
- one layer per instruction
- base = minimal OS + runtime
- unchanged layers reused (cache)
- rebuild only from first change
## Ordering
- rarely-changing first
- copy deps + install BEFORE source
- code change → keep dep layer
## Best practices
- keep small → Alpine
- .dockerignore (node_modules, target, tmp)
- optimize layer caching
- semantic versioning (1.2.5)
- pin base versions (no :latest)`,
    vi: `# Đi sâu vào Containers
## Dockerfile
- FROM (base image, vd alpine)
- WORKDIR
- COPY file app
- RUN cài deps (pip / npm ci)
- EXPOSE (chỉ tài liệu)
- lệnh khởi động (CMD)
## Build
- docker build -t name:tag .
- Dockerfile trong thư mục build context
- tag = name:major.minor.patch
## Lớp
- một layer mỗi chỉ thị
- base = OS + runtime tối thiểu
- layer không đổi được tái dùng (cache)
- chỉ build lại từ thay đổi đầu tiên
## Thứ tự
- ít thay đổi lên trước
- copy deps + cài TRƯỚC source
- thay đổi code → giữ layer dependency
## Best practices
- giữ nhỏ → Alpine
- .dockerignore (node_modules, target, tmp)
- tối ưu layer caching
- semantic versioning (1.2.5)
- pin version base (không :latest)`,
  },
  quiz: [
    {
      q: { en: "To maximize layer-cache reuse in a Node app, what order should the Dockerfile use?", vi: "Để tối đa tái dùng layer-cache trong app Node, Dockerfile nên theo thứ tự nào?" },
      options: [
        { en: "COPY all source, then npm ci", vi: "COPY toàn bộ source, rồi npm ci" },
        { en: "COPY package.json + lock, npm ci, THEN COPY source", vi: "COPY package.json + lock, npm ci, RỒI COPY source" },
        { en: "npm ci, then COPY package.json", vi: "npm ci, rồi COPY package.json" },
        { en: "COPY source and package.json together, then npm ci", vi: "COPY source và package.json cùng lúc, rồi npm ci" },
      ],
      answer: 1,
      explain: { en: "Copy dependency files and install deps BEFORE copying source. Then a code-only change reuses the dependency layers instead of re-installing.", vi: "Copy file dependency và cài deps TRƯỚC khi copy source. Khi đó thay đổi chỉ ở code sẽ tái dùng layer dependency thay vì cài lại." },
    },
    {
      q: { en: "Which is the recommended way to keep a container image small?", vi: "Cách nào được khuyến nghị để giữ image container nhỏ?" },
      options: [
        { en: "Use node:latest as the base", vi: "Dùng node:latest làm base" },
        { en: "Copy node_modules into the image", vi: "Copy node_modules vào image" },
        { en: "Use an Alpine base image and a .dockerignore", vi: "Dùng base Alpine và .dockerignore" },
        { en: "Put all instructions on one line", vi: "Gộp mọi chỉ thị vào một dòng" },
      ],
      answer: 2,
      explain: { en: "Alpine base images are tiny (often <5MB) and .dockerignore excludes things like node_modules/target/temp from the image.", vi: "Base Alpine rất nhỏ (thường <5MB) và .dockerignore loại bỏ node_modules/target/file tạm khỏi image." },
    },
    {
      q: { en: "What does the EXPOSE instruction in a Dockerfile actually do?", vi: "Chỉ thị EXPOSE trong Dockerfile thực sự làm gì?" },
      options: [
        { en: "Publishes the port to the host automatically", vi: "Tự động mở cổng ra host" },
        { en: "It is documentation only — declares the listening port", vi: "Chỉ để tài liệu hoá — khai báo cổng lắng nghe" },
        { en: "Installs a firewall rule", vi: "Cài một luật tường lửa" },
        { en: "Starts the application", vi: "Khởi động ứng dụng" },
      ],
      answer: 1,
      explain: { en: "EXPOSE is documentation only; it declares the intended port but does not publish it.", vi: "EXPOSE chỉ để tài liệu hoá; nó khai báo cổng dự kiến nhưng không mở cổng." },
    },
    {
      q: { en: "Why is 'node:latest' discouraged as a base image?", vi: "Vì sao 'node:latest' không được khuyến khích làm base image?" },
      options: [
        { en: "It is too small", vi: "Nó quá nhỏ" },
        { en: "Unexpected upstream changes can break your app — pin a specific version instead", vi: "Thay đổi bất ngờ từ upstream có thể làm hỏng app — nên pin một version cụ thể" },
        { en: "It cannot be pushed to Artifact Registry", vi: "Không thể đẩy lên Artifact Registry" },
        { en: "It disables layer caching", vi: "Nó tắt layer caching" },
      ],
      answer: 1,
      explain: { en: "Pin base image versions (e.g. node:18) so upstream changes don't unexpectedly break your build/app.", vi: "Pin version base (vd node:18) để thay đổi upstream không bất ngờ làm hỏng build/app của bạn." },
    },
  ],
  flashcards: [
    { front: { en: "What is a Dockerfile?", vi: "Dockerfile là gì?" }, back: { en: "A text file of instructions (FROM, WORKDIR, COPY, RUN, EXPOSE, CMD) to build a container image.", vi: "File văn bản chứa các chỉ thị (FROM, WORKDIR, COPY, RUN, EXPOSE, CMD) để build container image." } },
    { front: { en: "Build an image with a tag", vi: "Build image với tag" }, back: { en: "docker build -t name:tag . (Dockerfile must be in the build context dir).", vi: "docker build -t tên:tag . (Dockerfile phải ở trong thư mục build context)." } },
    { front: { en: "Why Alpine base images?", vi: "Vì sao dùng base Alpine?" }, back: { en: "Very small (often <5MB) → keeps your image small. Key best practice.", vi: "Rất nhỏ (thường <5MB) → giữ image nhỏ. Best practice quan trọng." } },
    { front: { en: "How does layer caching work?", vi: "Layer caching hoạt động thế nào?" }, back: { en: "Unchanged layers are reused; only layers from the first changed instruction onward are rebuilt.", vi: "Layer không đổi được tái dùng; chỉ build lại từ chỉ thị thay đổi đầu tiên trở đi." } },
    { front: { en: "Best instruction ordering", vi: "Thứ tự chỉ thị tốt nhất" }, back: { en: "Rarely-changing first: copy dependency files & install deps BEFORE copying source.", vi: "Ít thay đổi lên trước: copy file dependency & cài deps TRƯỚC khi copy source." } },
    { front: { en: "What does .dockerignore do?", vi: ".dockerignore làm gì?" }, back: { en: "Excludes files/folders (node_modules, target, temp) from being copied into the image.", vi: "Loại file/thư mục (node_modules, target, file tạm) khỏi việc copy vào image." } },
    { front: { en: "Semantic versioning & pinning", vi: "Semantic versioning & pin version" }, back: { en: "major.minor.patch (patch=fix, minor=compat feature, major=breaking). Pin base versions; avoid :latest.", vi: "major.minor.patch (patch=sửa lỗi, minor=tính năng tương thích, major=phá vỡ). Pin version base; tránh :latest." } },
  ],
};
