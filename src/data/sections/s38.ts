import type { Section } from "../../types";

const SLIDE =
  "https://github.com/in28minutes/course-material/raw/main/14-google-certified-professional-cloud-developer/Course-Presentation-GoogleCloudProfessionalCloudDeveloper-v2.pdf";

export const s38: Section = {
  id: "38-exploring-google-cloud-apis-and-client-libraries-with-cloud-",
  number: "38",
  group: "storage",
  videoCount: 7,
  estMinutes: 49,
  scenarios: [
    { situation: { en: "Objects accessed frequently for 30 days, then never, but must be kept 4 years for compliance — minimize cost.", vi: "Object truy cập thường xuyên trong 30 ngày, sau đó không dùng nữa, nhưng phải giữ 4 năm theo compliance — tối thiểu chi phí." }, answer: { en: "Standard class + lifecycle: move to Archive after 30 days, delete after 4 years", vi: "Standard class + lifecycle: chuyển sang Archive sau 30 ngày, xoá sau 4 năm" }, why: { en: "Standard suits the initial frequent access; a lifecycle policy moves objects to the cheap Archive class once access stops and deletes them after the 4-year retention.", vi: "Standard hợp giai đoạn truy cập nhiều ban đầu; lifecycle policy chuyển object sang Archive (rẻ) khi hết truy cập và xoá sau 4 năm lưu trữ." } },
    { situation: { en: "A customer wants to manage their own encryption keys for Cloud Storage objects.", vi: "Khách hàng muốn tự quản lý khoá mã hoá cho object Cloud Storage." }, answer: { en: "Customer-managed encryption keys (CMEK) in Cloud KMS", vi: "Customer-managed encryption keys (CMEK) trong Cloud KMS" }, why: { en: "With CMEK the keys are created and managed by the customer in Cloud KMS instead of Google managing them.", vi: "Với CMEK, khoá do khách hàng tạo và quản lý trong Cloud KMS thay vì Google quản lý." } },
    { situation: { en: "Regulatory requirement: objects must not be modified for more than two years.", vi: "Yêu cầu pháp lý: object không được sửa trong hơn hai năm." }, answer: { en: "Configure a retention policy and LOCK it", vi: "Cấu hình retention policy và KHOÁ (lock) nó" }, why: { en: "A retention policy enforces a minimum retention period; locking it guarantees objects cannot be modified or deleted before the period ends.", vi: "Retention policy ép thời gian giữ tối thiểu; khoá nó đảm bảo object không thể bị sửa/xoá trước khi hết hạn." } },
    { situation: { en: "An API call returns HTTP 429 (resource exhausted) or 503 (unavailable).", vi: "Lệnh gọi API trả về HTTP 429 (cạn tài nguyên) hoặc 503 (không khả dụng)." }, answer: { en: "Retry with exponential backoff", vi: "Retry với exponential backoff" }, why: { en: "429/500 mean quota/rate or server issues (start ~30s, then double); 503 starts ~1s then doubles. Increase the interval each retry, don't hammer at a fixed rate.", vi: "429/500 là quota/tốc độ hoặc lỗi server (bắt đầu ~30s rồi tăng gấp đôi); 503 bắt đầu ~1s rồi gấp đôi. Tăng khoảng cách mỗi lần retry, đừng dội liên tục." } },
    { situation: { en: "An API call returns HTTP 400, 401, 403 or 404.", vi: "Lệnh gọi API trả về HTTP 400, 401, 403 hoặc 404." }, answer: { en: "Fix the request — don't retry", vi: "Sửa request — đừng retry" }, why: { en: "400 = bad argument, 401 = missing/expired OAuth token, 403 = no permission, 404 = resource doesn't exist. These are client-side problems; correct the request/token/permission/URL.", vi: "400 = sai tham số, 401 = thiếu/hết hạn token OAuth, 403 = thiếu quyền, 404 = tài nguyên không tồn tại. Đây là lỗi phía client; sửa request/token/quyền/URL." } },
  ],
  slideLink: SLIDE,
  title: {
    en: "Google Cloud APIs and Client Libraries (with Cloud Storage)",
    vi: "Google Cloud APIs và Client Libraries (với Cloud Storage)",
  },
  summary: {
    en: "Almost every GCP service exposes a Cloud API supporting JSON/REST and gRPC. You can call APIs directly (low-level, must handle TLS yourself) or use client libraries. Two kinds exist: older Google API Client Libraries (JSON/REST only) and newer, recommended Google Cloud Client Libraries (REST + gRPC, best performance/usability). APIs must be ENABLED before use and accept only secure TLS requests. For auth, client libraries use Application Default Credentials (ADC): first check the GOOGLE_APPLICATION_CREDENTIALS env var → service account key file; else use the service account attached to the compute resource (Compute Engine/App Engine/Cloud Run/Functions/GKE); else error. Best practice: attach a service account to the resource. Watch quotas (e.g. Cloud Storage starts at 1000 writes/s, 5000 reads/s; double rate at most every ~20 min). On errors: 4xx (400/401/403/404) = fix your request/auth/permission/resource; retry with exponential backoff only for 429 (resource exhausted) and 500/503. gRPC vs REST: gRPC (HTTP/2 + Protobuf binary) is up to 10x faster but harder to consume; REST is easier and needs no special libraries. Cloud Storage uses a flat namespace (folders are zero-byte placeholder objects ending in '/').",
    vi: "Hầu hết mọi dịch vụ GCP đều có Cloud API hỗ trợ JSON/REST và gRPC. Bạn có thể gọi API trực tiếp (mức thấp, tự lo TLS) hoặc dùng client library. Có hai loại: Google API Client Libraries cũ (chỉ JSON/REST) và Google Cloud Client Libraries mới hơn, được khuyến nghị (REST + gRPC, hiệu năng/khả dụng tốt nhất). API phải được BẬT trước khi dùng và chỉ chấp nhận request TLS bảo mật. Về xác thực, client library dùng Application Default Credentials (ADC): trước tiên kiểm tra biến môi trường GOOGLE_APPLICATION_CREDENTIALS → file key service account; nếu không thì dùng service account gắn với tài nguyên compute (Compute Engine/App Engine/Cloud Run/Functions/GKE); nếu vẫn không thì báo lỗi. Thực hành tốt: gắn service account vào tài nguyên. Lưu ý quota (vd Cloud Storage bắt đầu 1000 ghi/s, 5000 đọc/s; tăng gấp đôi tối đa mỗi ~20 phút). Khi lỗi: 4xx (400/401/403/404) = sửa request/auth/quyền/tài nguyên; chỉ retry với exponential backoff cho 429 (resource exhausted) và 500/503. gRPC vs REST: gRPC (HTTP/2 + Protobuf nhị phân) nhanh tới 10x nhưng khó dùng; REST dễ hơn và không cần thư viện đặc biệt. Cloud Storage dùng flat namespace (folder là object placeholder 0 byte kết thúc bằng '/').",
  },
  simpleExplain: {
    en: `Imagine Google Cloud services are vending machines, and an API is the slot you talk to them through. You can press the buttons yourself (call the API directly), but it's easier to use a helper robot (a client library) that knows all the buttons for you.

There are two ways the machine can chat: REST is like sending normal text messages — slow but anyone can read them and it just works. gRPC is like a secret high-speed code — much faster (up to 10x) but you need a special decoder.

Before you can use a machine, you have to switch it on (enable the API). To prove who you are, the helper robot carries an ID badge automatically (this is ADC — it checks for a badge file, then the badge built into the computer it runs on).

If the machine answers with an error: codes like 400/401/403/404 mean YOU made a mistake (wrong request, wrong password, no permission, wrong item) — fix it, don't just press again. Codes like 429/500/503 mean the machine is busy or broke — wait a bit longer each time, then try again (exponential backoff).`,
    vi: `Hãy tưởng tượng các dịch vụ Google Cloud là máy bán hàng tự động, còn API là khe để bạn nói chuyện với chúng. Bạn có thể tự bấm nút (gọi API trực tiếp), nhưng dễ hơn là nhờ một robot trợ lý (client library) đã biết hết các nút.

Máy có hai cách trò chuyện: REST giống nhắn tin bình thường — chậm hơn nhưng ai đọc cũng hiểu và luôn chạy. gRPC giống mật mã tốc độ cao — nhanh hơn nhiều (tới 10 lần) nhưng cần bộ giải mã đặc biệt.

Trước khi dùng máy, bạn phải bật nó lên (enable API). Để chứng minh bạn là ai, robot trợ lý tự đeo thẻ ID (đó là ADC — nó tìm file thẻ trước, rồi đến cái thẻ gắn sẵn trong máy tính nó đang chạy).

Nếu máy trả về lỗi: các mã 400/401/403/404 nghĩa là BẠN sai (sai yêu cầu, sai mật khẩu, thiếu quyền, sai món) — hãy sửa, đừng bấm lại. Các mã 429/500/503 nghĩa là máy đang bận hoặc hỏng — chờ lâu hơn một chút mỗi lần rồi thử lại (exponential backoff).`,
  },
  deepDive: {
    what: {
      en: "Almost every GCP service exposes a Cloud API that you call to manage and use it, supporting both JSON/REST and gRPC. You can call these APIs directly (low-level, you handle TLS) or via client libraries that wrap the details for you. There are two library families: the older Google API Client Libraries (REST only) and the newer, recommended Google Cloud Client Libraries (REST + gRPC, best performance and usability). Cloud Storage is one such service, with a flat namespace where 'folders' are just zero-byte placeholder objects ending in '/'.",
      vi: "Hầu hết mọi dịch vụ GCP đều có Cloud API để bạn gọi nhằm quản lý và sử dụng nó, hỗ trợ cả JSON/REST và gRPC. Bạn có thể gọi API trực tiếp (mức thấp, tự lo TLS) hoặc qua client library bọc sẵn chi tiết giúp bạn. Có hai họ thư viện: Google API Client Libraries cũ (chỉ REST) và Google Cloud Client Libraries mới hơn, được khuyến nghị (REST + gRPC, hiệu năng và khả dụng tốt nhất). Cloud Storage là một dịch vụ như vậy, với flat namespace nơi 'folder' chỉ là object placeholder 0 byte kết thúc bằng '/'.",
    },
    why: {
      en: "Client libraries save you from writing low-level HTTP/TLS code, handling auth, and parsing responses, so you write less and safer code. Choosing gRPC vs REST matters because gRPC can be up to 10x faster for high-throughput services while REST is easier to consume. Understanding ADC (Application Default Credentials) and the right error-handling strategy prevents authentication bugs and avoids hammering a busy server with blind retries.",
      vi: "Client library giúp bạn khỏi viết code HTTP/TLS mức thấp, khỏi tự xử lý auth và parse response, nên bạn viết ít code hơn và an toàn hơn. Chọn gRPC vs REST quan trọng vì gRPC nhanh tới 10x cho dịch vụ thông lượng cao trong khi REST dễ tiêu thụ hơn. Hiểu ADC (Application Default Credentials) và chiến lược xử lý lỗi đúng giúp tránh lỗi xác thực và tránh dội liên tục một server đang bận bằng retry mù.",
    },
    when: {
      en: "Choose gRPC when you need best performance, binary payloads, or HTTP/2; choose REST when you want easy consumption (cURL, no special libraries). Always enable an API before using it. Retry with exponential backoff ONLY for 429 (resource exhausted) and 500/503; for 400/401/403/404 do NOT retry — fix the request, token, permission, or resource instead. Do not scale request rate faster than roughly doubling every 20 minutes for Cloud Storage.",
      vi: "Chọn gRPC khi cần hiệu năng tốt nhất, payload nhị phân, hoặc HTTP/2; chọn REST khi muốn dễ tiêu thụ (cURL, không cần thư viện đặc biệt). Luôn bật API trước khi dùng. Chỉ retry với exponential backoff cho 429 (cạn tài nguyên) và 500/503; với 400/401/403/404 thì KHÔNG retry — hãy sửa request, token, quyền, hoặc tài nguyên. Đừng tăng tốc độ request nhanh hơn khoảng gấp đôi mỗi 20 phút với Cloud Storage.",
    },
    how: {
      en: "Integration is three steps: add the client library dependency (Maven/Gradle, npm, pip), set up authentication, then write the code. Authentication uses ADC, which checks the GOOGLE_APPLICATION_CREDENTIALS env var (a service account key file) first, then the service account attached to the compute resource, else errors. Best practice is to attach a service account to the resource (Compute Engine/Cloud Run/Functions/GKE) so you avoid key files. Enable APIs with gcloud services enable, and watch usage in the API dashboard.",
      vi: "Tích hợp gồm ba bước: thêm dependency client library (Maven/Gradle, npm, pip), thiết lập xác thực, rồi viết code. Xác thực dùng ADC, nó kiểm tra biến môi trường GOOGLE_APPLICATION_CREDENTIALS (file key service account) trước, rồi service account gắn với tài nguyên compute, nếu không thì lỗi. Thực hành tốt là gắn service account vào tài nguyên (Compute Engine/Cloud Run/Functions/GKE) để khỏi dùng file key. Bật API bằng gcloud services enable, và theo dõi mức dùng trong API dashboard.",
    },
    examples: [
      { en: "A client library on a Compute Engine VM with no GOOGLE_APPLICATION_CREDENTIALS set: ADC uses the service account attached to the VM.", vi: "Client library trên VM Compute Engine không đặt GOOGLE_APPLICATION_CREDENTIALS: ADC dùng service account gắn với VM." },
      { en: "An API call returns HTTP 429 (resource exhausted): retry with exponential backoff (e.g. 30s, 1m, 2m).", vi: "Lệnh gọi API trả về HTTP 429 (cạn tài nguyên): retry với exponential backoff (vd 30s, 1m, 2m)." },
      { en: "An API call returns HTTP 403: do not retry — the caller lacks permission, so grant the right IAM role.", vi: "Lệnh gọi API trả về HTTP 403: đừng retry — người gọi thiếu quyền, hãy cấp đúng IAM role." },
      { en: "You want the recommended library with best performance: pick Google Cloud Client Libraries (REST + gRPC), not the older Google API Client Libraries.", vi: "Bạn muốn thư viện khuyến nghị có hiệu năng tốt nhất: chọn Google Cloud Client Libraries (REST + gRPC), không phải Google API Client Libraries cũ." },
      { en: "An empty folder in Cloud Storage is stored as a zero-byte placeholder object whose key ends in '/', e.g. my-folder/.", vi: "Một folder rỗng trong Cloud Storage được lưu là object placeholder 0 byte có key kết thúc bằng '/', vd my-folder/." },
    ],
  },
  objectives: [
    { en: "Compare gRPC and REST for API design (performance vs ease of consumption).", vi: "So sánh gRPC và REST khi thiết kế API (hiệu năng vs dễ tiêu thụ)." },
    { en: "Distinguish direct API calls vs client libraries, and the two library types.", vi: "Phân biệt gọi API trực tiếp vs client library, và hai loại thư viện." },
    { en: "Explain the ADC authentication algorithm used by client libraries.", vi: "Giải thích thuật toán xác thực ADC mà client library dùng." },
    { en: "Map HTTP error codes to the correct response (fix vs retry-with-backoff).", vi: "Ánh xạ mã lỗi HTTP sang cách xử lý đúng (sửa vs retry-với-backoff)." },
    { en: "Know quota limits and that Cloud Storage uses a flat namespace.", vi: "Biết giới hạn quota và Cloud Storage dùng flat namespace." },
  ],
  keyConcepts: [
    { term: "gRPC vs REST", en: "REST: addressable entities are resources, acted on via HTTP methods (POST/GET/PUT/PATCH/DELETE); easy to consume, no special libs. gRPC: RPC model, addressable entities are procedures; hides HTTP, uses HTTP/2 + Protobuf binary payload → up to 10x faster, but needs generated stubs/skeletons (harder).", vi: "REST: thực thể địa chỉ là resource, thao tác qua HTTP method (POST/GET/PUT/PATCH/DELETE); dễ tiêu thụ, không cần thư viện đặc biệt. gRPC: mô hình RPC, thực thể địa chỉ là procedure; ẩn HTTP, dùng HTTP/2 + payload nhị phân Protobuf → nhanh tới 10x, nhưng cần stub/skeleton sinh ra (khó hơn)." },
    { term: "Google Cloud APIs", en: "Almost every service has one; supports JSON/REST and gRPC. Must be ENABLED before use; only accept secure TLS requests (handled automatically by client libraries).", vi: "Gần như mọi dịch vụ đều có; hỗ trợ JSON/REST và gRPC. Phải được BẬT trước khi dùng; chỉ chấp nhận request TLS bảo mật (client library tự lo)." },
    { term: "Client library types", en: "Google API Client Libraries = older, JSON/REST only. Google Cloud Client Libraries = newer, RECOMMENDED, REST + gRPC, best performance & usability. Prefer Cloud Client Libraries; use gRPC for best performance.", vi: "Google API Client Libraries = cũ, chỉ JSON/REST. Google Cloud Client Libraries = mới hơn, ĐƯỢC KHUYẾN NGHỊ, REST + gRPC, hiệu năng & khả dụng tốt nhất. Ưu tiên Cloud Client Libraries; dùng gRPC để hiệu năng tốt nhất." },
    { term: "Application Default Credentials (ADC)", en: "How client libraries authenticate. Order: (1) GOOGLE_APPLICATION_CREDENTIALS env var → use that service account key file; (2) else service account attached to the compute resource; (3) else error.", vi: "Cách client library xác thực. Thứ tự: (1) biến môi trường GOOGLE_APPLICATION_CREDENTIALS → dùng file key service account đó; (2) nếu không thì service account gắn với tài nguyên compute; (3) nếu không thì báo lỗi." },
    { term: "Integration steps", en: "To call Cloud Storage from code: (1) add the client library dependency (Maven/Gradle, npm, pip); (2) set up authentication/authorization (service account + permissions, or ADC key); (3) write the code (e.g. storage.create / createBucket).", vi: "Để gọi Cloud Storage từ code: (1) thêm dependency client library (Maven/Gradle, npm, pip); (2) thiết lập xác thực/uỷ quyền (service account + quyền, hoặc key ADC); (3) viết code (vd storage.create / createBucket)." },
    { term: "Quotas / scaling", en: "APIs have limits. Cloud Storage starts at ~1000 object writes/s and 5000 reads/s per bucket; don't double the rate faster than ~every 20 min or you get higher latency & errors.", vi: "API có giới hạn. Cloud Storage bắt đầu ~1000 ghi/s và 5000 đọc/s mỗi bucket; đừng tăng gấp đôi nhanh hơn ~mỗi 20 phút, không thì gặp độ trễ & lỗi cao hơn." },
    { term: "Error handling", en: "200 OK. 400 invalid argument, 401 unauthenticated (bad/expired OAuth token), 403 permission denied, 404 not found → FIX the request. 429 resource exhausted & 503 unavailable & 500 internal → RETRY with exponential backoff (429/500 start ~30s; 503 start ~1s, then double).", vi: "200 OK. 400 sai tham số, 401 chưa xác thực (token OAuth sai/hết hạn), 403 từ chối quyền, 404 không tìm thấy → SỬA request. 429 cạn tài nguyên & 503 không khả dụng & 500 lỗi server → RETRY với exponential backoff (429/500 bắt đầu ~30s; 503 bắt đầu ~1s, rồi tăng gấp đôi)." },
    { term: "Flat namespace", en: "Cloud Storage has NO real folders — just key→value. A 'folder' is a zero-byte placeholder object whose key ends in '/' (e.g. my-folder/). The UI only makes it look like folders.", vi: "Cloud Storage KHÔNG có folder thật — chỉ key→value. Một 'folder' là object placeholder 0 byte có key kết thúc bằng '/' (vd my-folder/). UI chỉ làm trông giống folder." },
  ],
  handsOn: [
    { en: "Enable the Cloud Storage API before calling it.", vi: "Bật Cloud Storage API trước khi gọi.", cmd: "gcloud services enable storage.googleapis.com" },
    { en: "Add the client library dependency for your language.", vi: "Thêm dependency client library cho ngôn ngữ của bạn.", cmd: "# Java (Maven): com.google.cloud:google-cloud-storage\n# Node:   npm install --save @google-cloud/storage\n# Python: pip install --upgrade google-cloud-storage" },
    { en: "Create a service account key and point ADC at it for off-GCP apps.", vi: "Tạo key service account và trỏ ADC tới nó cho app ngoài GCP.", cmd: "gcloud iam service-accounts keys create key.json --iam-account=SA@PROJECT.iam.gserviceaccount.com\nexport GOOGLE_APPLICATION_CREDENTIALS=/path/to/key.json" },
    { en: "Inspect API usage (requests, errors, latency) in the API dashboard.", vi: "Xem mức dùng API (request, lỗi, độ trễ) trong API dashboard.", cmd: "# Console → APIs & Services → Dashboard" },
    { en: "Create an empty 'folder' (zero-byte object ending in '/').", vi: "Tạo 'folder' rỗng (object 0 byte kết thúc bằng '/').", cmd: "gsutil cp /dev/null gs://my-bucket/my-folder/" },
  ],
  examTips: [
    { en: "Keyword → choice: 'best performance / 10x faster / binary / HTTP/2' = gRPC; 'easy to consume, cURL, no special libraries' = REST; 'recommended client library' = Google Cloud Client Libraries (not the older Google API Client Libraries).", vi: "Từ khoá → lựa chọn: 'hiệu năng tốt nhất / nhanh 10x / nhị phân / HTTP/2' = gRPC; 'dễ tiêu thụ, cURL, không cần thư viện đặc biệt' = REST; 'client library khuyến nghị' = Google Cloud Client Libraries (không phải Google API Client Libraries cũ)." },
    { en: "ADC order is exam gold: GOOGLE_APPLICATION_CREDENTIALS env var first, then the attached service account, else error. Best practice = attach a service account to the compute resource (no key files).", vi: "Thứ tự ADC là điểm vàng: biến GOOGLE_APPLICATION_CREDENTIALS trước, rồi service account gắn kèm, không thì lỗi. Thực hành tốt = gắn service account vào tài nguyên compute (không file key)." },
    { en: "Error mapping trap: only 429 (resource exhausted) and 503/500 → retry with exponential backoff. 400/401/403/404 are YOUR fault — fix the request/token/permission/resource, don't blindly retry.", vi: "Bẫy ánh xạ lỗi: chỉ 429 (cạn tài nguyên) và 503/500 → retry với exponential backoff. 400/401/403/404 là lỗi CỦA BẠN — sửa request/token/quyền/tài nguyên, đừng retry mù." },
    { en: "Remember: APIs must be enabled first; Cloud Storage is a flat namespace (folders = zero-byte '/' objects); don't scale request rate faster than ~doubling every 20 min.", vi: "Nhớ: phải bật API trước; Cloud Storage là flat namespace (folder = object 0 byte '/'); đừng tăng tốc độ request nhanh hơn ~gấp đôi mỗi 20 phút." },
  ],
  mindmap: {
    en: `# Cloud APIs & Client Libraries
## API design
- REST: resources + HTTP methods; easy
- gRPC: procedures; HTTP/2 + Protobuf
  - up to 10x faster, binary payload
  - needs stubs/skeletons (harder)
## Google Cloud APIs
- Most services; JSON/REST + gRPC
- Must ENABLE before use
- Secure TLS only
- API dashboard: usage, errors, latency
## Client libraries
- Google API Client Libraries (old, REST only)
- Google Cloud Client Libraries (new, recommended)
  - REST + gRPC, best perf
## Auth = ADC
- 1. GOOGLE_APPLICATION_CREDENTIALS → key file
- 2. attached service account
- 3. else error
- Best practice: attach SA to resource
## Quotas
- GCS: 1000 writes/s, 5000 reads/s start
- double rate at most every ~20 min
## Errors
- 200 OK
- 400/401/403/404 → fix request
- 429 / 500 / 503 → retry + backoff
## Flat namespace
- No real folders, key→value
- folder = 0-byte object ending '/'`,
    vi: `# Cloud APIs & Client Libraries
## Thiết kế API
- REST: resource + HTTP method; dễ
- gRPC: procedure; HTTP/2 + Protobuf
  - nhanh tới 10x, payload nhị phân
  - cần stub/skeleton (khó hơn)
## Google Cloud APIs
- Hầu hết dịch vụ; JSON/REST + gRPC
- Phải BẬT trước khi dùng
- Chỉ TLS bảo mật
- API dashboard: mức dùng, lỗi, độ trễ
## Client libraries
- Google API Client Libraries (cũ, chỉ REST)
- Google Cloud Client Libraries (mới, khuyến nghị)
  - REST + gRPC, hiệu năng tốt nhất
## Xác thực = ADC
- 1. GOOGLE_APPLICATION_CREDENTIALS → file key
- 2. service account gắn kèm
- 3. nếu không thì lỗi
- Thực hành tốt: gắn SA vào tài nguyên
## Quota
- GCS: 1000 ghi/s, 5000 đọc/s lúc đầu
- tăng gấp đôi tối đa mỗi ~20 phút
## Lỗi
- 200 OK
- 400/401/403/404 → sửa request
- 429 / 500 / 503 → retry + backoff
## Flat namespace
- Không folder thật, key→value
- folder = object 0 byte kết thúc '/'`,
  },
  comparison: {
    title: { en: "gRPC vs REST and HTTP Error Handling", vi: "gRPC vs REST và xử lý lỗi HTTP" },
    columns: [
      { en: "Aspect / Code", vi: "Khía cạnh / Mã" },
      { en: "gRPC / Meaning", vi: "gRPC / Ý nghĩa" },
      { en: "REST / Action", vi: "REST / Hành động" },
    ],
    rows: [
      { cells: [{ en: "Model", vi: "Mô hình" }, { en: "RPC, procedures, HTTP/2 + Protobuf", vi: "RPC, procedure, HTTP/2 + Protobuf" }, { en: "Resources + HTTP methods, JSON", vi: "Resource + HTTP method, JSON" }] },
      { cells: [{ en: "Performance / ease", vi: "Hiệu năng / dễ dùng" }, { en: "Up to 10x faster, but needs stubs", vi: "Nhanh tới 10x, nhưng cần stub" }, { en: "Slower, but easy to consume (cURL)", vi: "Chậm hơn, nhưng dễ tiêu thụ (cURL)" }] },
      { cells: [{ en: "400 / 401 / 403 / 404", vi: "400 / 401 / 403 / 404" }, { en: "Bad arg / no token / no permission / not found", vi: "Sai tham số / thiếu token / thiếu quyền / không tồn tại" }, { en: "FIX the request (don't just retry)", vi: "SỬA request (đừng chỉ retry)" }] },
      { cells: [{ en: "429 / 500 / 503", vi: "429 / 500 / 503" }, { en: "Resource exhausted / internal / unavailable", vi: "Cạn tài nguyên / lỗi server / không khả dụng" }, { en: "RETRY with exponential backoff", vi: "RETRY với exponential backoff" }] },
    ],
  },
  quiz: [
    {
      q: { en: "A client library throws an authentication error when run on a Compute Engine VM with no GOOGLE_APPLICATION_CREDENTIALS set. What does ADC do first?", vi: "Một client library báo lỗi xác thực khi chạy trên VM Compute Engine mà không đặt GOOGLE_APPLICATION_CREDENTIALS. ADC làm gì đầu tiên?" },
      options: [
        { en: "Prompt for a password", vi: "Hỏi mật khẩu" },
        { en: "Look for GOOGLE_APPLICATION_CREDENTIALS, then fall back to the attached service account", vi: "Tìm GOOGLE_APPLICATION_CREDENTIALS, rồi dùng service account gắn kèm" },
        { en: "Use the user's gmail login", vi: "Dùng đăng nhập gmail của người dùng" },
        { en: "Disable TLS", vi: "Tắt TLS" },
      ],
      answer: 1,
      explain: { en: "ADC checks the env var first; if absent it uses the service account attached to the resource (the VM here); else it errors. Fix: attach a service account with the right role.", vi: "ADC kiểm tra biến môi trường trước; nếu không có thì dùng service account gắn với tài nguyên (VM ở đây); không thì lỗi. Khắc phục: gắn service account có đúng role." },
    },
    {
      q: { en: "Your API call returns HTTP 429 (resource exhausted). What is the recommended response?", vi: "Lệnh gọi API trả về HTTP 429 (cạn tài nguyên). Cách xử lý khuyến nghị là gì?" },
      options: [
        { en: "Fix the request body", vi: "Sửa thân request" },
        { en: "Pass a valid OAuth token", vi: "Truyền token OAuth hợp lệ" },
        { en: "Retry with exponential backoff", vi: "Retry với exponential backoff" },
        { en: "Add IAM permissions", vi: "Thêm quyền IAM" },
      ],
      answer: 2,
      explain: { en: "429 means you hit a quota / rate limit → retry with exponential backoff (e.g. 30s, 1m, 2m). Same for 500/503.", vi: "429 nghĩa là chạm quota / giới hạn tốc độ → retry với exponential backoff (vd 30s, 1m, 2m). 500/503 cũng vậy." },
    },
    {
      q: { en: "Which library should you choose for the best performance and is Google's recommendation today?", vi: "Nên chọn thư viện nào để hiệu năng tốt nhất và là khuyến nghị hiện nay của Google?" },
      options: [
        { en: "Google API Client Libraries (REST only)", vi: "Google API Client Libraries (chỉ REST)" },
        { en: "Google Cloud Client Libraries (REST + gRPC)", vi: "Google Cloud Client Libraries (REST + gRPC)" },
        { en: "Raw cURL", vi: "cURL thuần" },
        { en: "Any third-party SDK", vi: "SDK bên thứ ba bất kỳ" },
      ],
      answer: 1,
      explain: { en: "Newer Google Cloud Client Libraries are recommended; they support REST + gRPC and give the best performance/usability.", vi: "Google Cloud Client Libraries mới hơn được khuyến nghị; hỗ trợ REST + gRPC và cho hiệu năng/khả dụng tốt nhất." },
    },
    {
      q: { en: "How is an empty folder stored internally in Cloud Storage?", vi: "Một folder rỗng được lưu nội bộ trong Cloud Storage như thế nào?" },
      options: [
        { en: "As a real directory inode", vi: "Như một inode thư mục thật" },
        { en: "As a zero-byte placeholder object whose key ends in '/'", vi: "Như một object placeholder 0 byte có key kết thúc bằng '/'" },
        { en: "As a database row", vi: "Như một hàng trong database" },
        { en: "It cannot be empty", vi: "Không thể rỗng" },
      ],
      answer: 1,
      explain: { en: "Cloud Storage is a flat namespace (key→value). An empty folder is a zero-byte object with a key ending in '/'.", vi: "Cloud Storage là flat namespace (key→value). Folder rỗng là object 0 byte có key kết thúc bằng '/'." },
    },
  ],
  flashcards: [
    { front: { en: "gRPC advantages", vi: "Ưu điểm gRPC" }, back: { en: "HTTP/2 + Protobuf binary → up to 10x faster, hides HTTP; but needs stubs (harder to consume)", vi: "HTTP/2 + Protobuf nhị phân → nhanh tới 10x, ẩn HTTP; nhưng cần stub (khó tiêu thụ hơn)" } },
    { front: { en: "Two client library types", vi: "Hai loại client library" }, back: { en: "Google API Client Libraries (old, REST) vs Google Cloud Client Libraries (new, REST+gRPC, recommended)", vi: "Google API Client Libraries (cũ, REST) vs Google Cloud Client Libraries (mới, REST+gRPC, khuyến nghị)" } },
    { front: { en: "ADC algorithm", vi: "Thuật toán ADC" }, back: { en: "1) GOOGLE_APPLICATION_CREDENTIALS key file 2) attached service account 3) error", vi: "1) file key GOOGLE_APPLICATION_CREDENTIALS 2) service account gắn kèm 3) lỗi" } },
    { front: { en: "Retry-with-backoff error codes", vi: "Mã lỗi cần retry-backoff" }, back: { en: "429 (resource exhausted), 500, 503 — others (400/401/403/404) fix the request", vi: "429 (cạn tài nguyên), 500, 503 — còn lại (400/401/403/404) sửa request" } },
    { front: { en: "Cloud Storage start quota", vi: "Quota khởi đầu Cloud Storage" }, back: { en: "~1000 writes/s, 5000 reads/s; double rate at most ~every 20 min", vi: "~1000 ghi/s, 5000 đọc/s; tăng gấp đôi tối đa ~mỗi 20 phút" } },
    { front: { en: "Flat namespace", vi: "Flat namespace" }, back: { en: "No real folders; folder = zero-byte object ending in '/'", vi: "Không folder thật; folder = object 0 byte kết thúc bằng '/'" } },
    { front: { en: "Before using any Cloud API", vi: "Trước khi dùng Cloud API" }, back: { en: "Enable it; only TLS requests accepted (client libs handle TLS)", vi: "Bật nó; chỉ chấp nhận request TLS (client lib tự lo TLS)" } },
  ],
};
