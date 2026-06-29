import type { Section } from "../../types";

const SLIDE =
  "https://github.com/in28minutes/course-material/raw/main/14-google-certified-professional-cloud-developer/Course-Presentation-GoogleCloudProfessionalCloudDeveloper-v2.pdf";

export const s33: Section = {
  id: "33-authentication-and-authorization-with-identity-aware-proxy",
  number: "33",
  group: "security",
  videoCount: 9,
  estMinutes: 63,
  scenarios: [
    { situation: { en: "Let a third-party photo-editing app access files in your Google Drive WITHOUT sharing your Google password.", vi: "Cho một app sửa ảnh bên thứ ba truy cập file trong Google Drive của bạn mà KHÔNG chia sẻ mật khẩu Google." }, answer: { en: "OAuth 2.0 (delegated, scoped authorization)", vi: "OAuth 2.0 (phân quyền uỷ quyền, theo scope)" }, why: { en: "OAuth is an authorization framework: the user grants the client app limited, scoped access to resources without any password exchange — the app gets an access token.", vi: "OAuth là framework phân quyền: user cấp cho app client quyền truy cập có giới hạn, theo scope mà không trao đổi mật khẩu — app nhận access token." } },
    { situation: { en: "You need users to LOG IN to your app with their Google identity, not just grant API access.", vi: "Bạn cần user ĐĂNG NHẬP vào app bằng danh tính Google, không chỉ cấp quyền API." }, answer: { en: "OpenID Connect (OIDC)", vi: "OpenID Connect (OIDC)" }, why: { en: "OAuth alone only does authorization; OIDC extends it to add authentication (login) and returns an ID token (a JWT carrying the user's identity).", vi: "OAuth chỉ làm phân quyền; OIDC mở rộng để thêm xác thực (đăng nhập) và trả về ID token (JWT mang danh tính người dùng)." } },
    { situation: { en: "Add login + authorization to apps on App Engine, Cloud Run and GKE with minimal code and no VPN.", vi: "Thêm đăng nhập + phân quyền cho app trên App Engine, Cloud Run và GKE với ít code nhất và không VPN." }, answer: { en: "Identity-Aware Proxy (IAP)", vi: "Identity-Aware Proxy (IAP)" }, why: { en: "IAP is the easiest turnkey way to add authentication+authorization in front of these services; it intercepts requests, sends unauthenticated users to Google sign-in, and checks IAM roles.", vi: "IAP là cách sẵn dùng dễ nhất để thêm xác thực+phân quyền trước các dịch vụ này; nó chặn request, đưa user chưa xác thực tới đăng nhập Google, và kiểm tra IAM role." } },
    { situation: { en: "Protect a GCE virtual machine without a public IP, VPN or bastion host.", vi: "Bảo vệ một GCE VM mà không cần public IP, VPN hay bastion host." }, answer: { en: "Identity-Aware Proxy (IAP) — BeyondCorp model", vi: "Identity-Aware Proxy (IAP) — mô hình BeyondCorp" }, why: { en: "IAP can protect GCE VMs and gives access based on user identity and context, removing the need for a VPN, bastion host, or public IP.", vi: "IAP bảo vệ được GCE VM và cấp quyền dựa trên danh tính + ngữ cảnh người dùng, loại bỏ nhu cầu VPN, bastion host hay public IP." } },
    { situation: { en: "After IAP authenticates a user, how does the backend app learn who the user is?", vi: "Sau khi IAP xác thực user, ứng dụng backend biết user là ai bằng cách nào?" }, answer: { en: "IAP passes identity via X-Goog-Authenticated-User-Email / -Id headers", vi: "IAP chuyển danh tính qua header X-Goog-Authenticated-User-Email / -Id" }, why: { en: "Once authentication succeeds, IAP forwards the user identity to the backend in HTTP headers (email and unique user ID), so the app needn't re-call the OAuth server.", vi: "Khi xác thực thành công, IAP chuyển danh tính người dùng tới backend qua header HTTP (email và user ID duy nhất), nên app không phải gọi lại OAuth server." } },
    { situation: { en: "On App Engine you have 5 apps but want IAP authorization to differ per app.", vi: "Trên App Engine bạn có 5 app nhưng muốn phân quyền IAP khác nhau theo từng app." }, answer: { en: "Enable IAP at the app level, then configure authorization per service", vi: "Bật IAP ở mức app, rồi cấu hình phân quyền theo từng service" }, why: { en: "Turning IAP on/off applies to ALL App Engine apps in the project together; the workaround is to enable it and then customize access at each service level.", vi: "Bật/tắt IAP áp cho TẤT CẢ app App Engine trong project cùng lúc; cách lách là bật nó rồi tuỳ biến quyền ở từng service." } },
    { situation: { en: "Enable IAP for a service exposed via HTTPS Load Balancing (Ingress) on GKE.", vi: "Bật IAP cho một service expose qua HTTPS Load Balancing (Ingress) trên GKE." }, answer: { en: "Create a secret (client ID/secret) → reference it in a BackendConfig → annotate the Service", vi: "Tạo secret (client ID/secret) → tham chiếu trong BackendConfig → annotate Service" }, why: { en: "On GKE, store the OAuth client ID/secret in a Kubernetes secret, enable IAP in a BackendConfig that references it, then annotate the Service to use that BackendConfig.", vi: "Trên GKE, lưu client ID/secret OAuth trong Kubernetes secret, bật IAP trong BackendConfig tham chiếu nó, rồi annotate Service để dùng BackendConfig đó." } },
  ],
  slideLink: SLIDE,
  title: {
    en: "Authentication and Authorization with Identity-Aware Proxy",
    vi: "Xác thực và phân quyền với Identity-Aware Proxy",
  },
  summary: {
    en: "OAuth 2.0 is an AUTHORIZATION framework: it lets a user grant a client app limited, scoped access to server resources WITHOUT sharing the password (e.g. give a photo-editor app access to your Google Drive). Key terms: resource owner (you), resource, client (the app, identified by client ID + client secret), authorization server, scope (what access). Flow: the app gets an authorization code, exchanges it (with client ID/secret) for an access token (+ refresh token), then calls the API with the access token. OpenID Connect (OIDC) EXTENDS OAuth to add AUTHENTICATION (login) — it returns an ID token (a JWT with issuer, subject, audience, iat, exp + custom claims like email/name). Access token = authorization; ID token = user identity. Identity-Aware Proxy (IAP) is the easy way to add authentication + authorization to apps on App Engine, Cloud Run and GKE (and to protect GCE VMs) — NO VPN, no bastion host, no public IP needed (BeyondCorp model). Setup: enable IAP, configure the OAuth consent screen, turn IAP on, then grant the IAP-secured Web App User role. IAP intercepts requests before the app: unauthenticated users are sent to Google sign-in; authenticated users' IAM roles are checked, and identity is passed to the backend via headers (X-Goog-Authenticated-User-Email / -Id). For GKE: create a secret with the client ID/secret, reference it in a BackendConfig, and annotate the Service.",
    vi: "OAuth 2.0 là framework PHÂN QUYỀN (authorization): cho phép người dùng cấp cho app client quyền truy cập có giới hạn, theo scope vào tài nguyên máy chủ mà KHÔNG chia sẻ mật khẩu (vd cho app sửa ảnh truy cập Google Drive của bạn). Thuật ngữ: resource owner (bạn), resource, client (app, định danh bằng client ID + client secret), authorization server, scope (quyền gì). Luồng: app nhận authorization code, đổi nó (cùng client ID/secret) lấy access token (+ refresh token), rồi gọi API bằng access token. OpenID Connect (OIDC) MỞ RỘNG OAuth để thêm XÁC THỰC (đăng nhập) — trả về ID token (một JWT với issuer, subject, audience, iat, exp + claim tuỳ chỉnh như email/name). Access token = phân quyền; ID token = danh tính người dùng. Identity-Aware Proxy (IAP) là cách dễ nhất để thêm xác thực + phân quyền cho app trên App Engine, Cloud Run và GKE (và bảo vệ GCE VM) — KHÔNG cần VPN, bastion host hay public IP (mô hình BeyondCorp). Thiết lập: bật IAP, cấu hình OAuth consent screen, bật IAP, rồi cấp role IAP-secured Web App User. IAP chặn request trước khi tới app: user chưa xác thực bị đưa tới đăng nhập Google; user đã xác thực được kiểm tra IAM role, và danh tính được chuyển tới backend qua header (X-Goog-Authenticated-User-Email / -Id). Với GKE: tạo secret chứa client ID/secret, tham chiếu trong BackendConfig, và annotate Service.",
  },
  simpleExplain: {
    en: `Imagine you want a photo-editing app to grab some pictures from your Google Drive. You do NOT hand over your Google password - that would be like giving a stranger the master key to your whole house. Instead you give them a special "visitor pass" that only opens one room. That visitor pass is what OAuth 2.0 creates: limited permission, no password shared.

OAuth answers "what are you allowed to do?" (permission). But sometimes the app also needs to know "who are you?" (login). OpenID Connect adds that login part and hands back an ID card that says your name and email. So: access token = the visitor pass for doing things; ID token = the ID card saying who you are.

Now imagine a security guard standing at the front door of your building. Before anyone gets in, the guard checks their ID and their pass. That guard is Identity-Aware Proxy (IAP). It sits in front of your apps and VMs, sends strangers to log in with Google, checks if they are on the allowed list, and only then lets them through - no need for a private tunnel (VPN) or a special entry computer.`,
    vi: `Tưởng tượng bạn muốn một app sửa ảnh lấy vài tấm hình trong Google Drive của bạn. Bạn KHÔNG đưa mật khẩu Google - làm vậy giống như đưa chìa khóa tổng của cả căn nhà cho người lạ. Thay vào đó bạn đưa họ một "thẻ khách" chỉ mở được đúng một phòng. Cái thẻ khách đó chính là thứ OAuth 2.0 tạo ra: quyền có giới hạn, không chia sẻ mật khẩu.

OAuth trả lời câu "bạn được phép làm gì?" (quyền). Nhưng đôi khi app còn cần biết "bạn là ai?" (đăng nhập). OpenID Connect thêm phần đăng nhập đó và trả lại một tấm thẻ căn cước ghi tên và email của bạn. Vậy: access token = thẻ khách để làm việc; ID token = thẻ căn cước nói bạn là ai.

Giờ hình dung một bác bảo vệ đứng ngay cửa trước tòa nhà. Trước khi ai vào, bác kiểm tra căn cước và thẻ của họ. Bác bảo vệ đó chính là Identity-Aware Proxy (IAP). Nó đứng trước app và VM của bạn, đẩy người lạ đi đăng nhập bằng Google, kiểm tra xem họ có trong danh sách được phép không, rồi mới cho vào - không cần đường hầm riêng (VPN) hay máy tính cổng đặc biệt.`,
  },
  deepDive: {
    what: {
      en: "OAuth 2.0 is an authorization framework that lets a user grant a client app limited, scoped access to their resources without ever sharing a password. OpenID Connect (OIDC) is a thin layer on top of OAuth that adds authentication (login) and returns an ID token (a JWT carrying the user's identity). Identity-Aware Proxy (IAP) is a Google Cloud service that sits in front of your apps and VMs, handling sign-in and access checks for you.",
      vi: "OAuth 2.0 là framework phân quyền cho phép user cấp cho app client quyền truy cập có giới hạn, theo scope vào tài nguyên của họ mà không bao giờ chia sẻ mật khẩu. OpenID Connect (OIDC) là lớp mỏng nằm trên OAuth, thêm xác thực (đăng nhập) và trả về ID token (một JWT mang danh tính người dùng). Identity-Aware Proxy (IAP) là dịch vụ Google Cloud đứng trước app và VM của bạn, lo việc đăng nhập và kiểm tra quyền truy cập giúp bạn.",
    },
    why: {
      en: "Sharing your password with a third-party app is dangerous: it gets full access forever and you cannot revoke just that app. OAuth solves this with scoped, revocable access tokens, and OIDC adds a standard way to know who the user is. IAP saves you from writing your own auth code and from running a VPN or bastion host just to protect internal apps.",
      vi: "Chia sẻ mật khẩu cho app bên thứ ba rất nguy hiểm: nó có toàn quyền mãi mãi và bạn không thể thu hồi riêng app đó. OAuth giải quyết bằng access token theo scope, có thể thu hồi, còn OIDC thêm cách chuẩn để biết user là ai. IAP giúp bạn khỏi phải tự viết code xác thực và khỏi chạy VPN hay bastion host chỉ để bảo vệ app nội bộ.",
    },
    when: {
      en: "Use OAuth when an app needs scoped access to another service's resources; use OIDC when you additionally need to know who the user is (sign in with Google). Use IAP to protect apps on App Engine, Cloud Run, GKE or GCE VMs with minimal code and no VPN. Do not use IAP when you need protection for non-HTTP services it does not front, or when you simply need a service-to-service identity (use service accounts instead).",
      vi: "Dùng OAuth khi app cần truy cập theo scope vào tài nguyên dịch vụ khác; dùng OIDC khi còn cần biết user là ai (đăng nhập bằng Google). Dùng IAP để bảo vệ app trên App Engine, Cloud Run, GKE hay GCE VM với ít code và không VPN. Không dùng IAP khi cần bảo vệ dịch vụ không phải HTTP mà nó không đứng trước, hoặc khi chỉ cần danh tính giữa các dịch vụ (dùng service account thay thế).",
    },
    how: {
      en: "OAuth flow: the client gets an authorization code, exchanges it (with client ID + secret) for an access token plus a refresh token, then calls the API with the access token. For IAP: enable IAP, configure the OAuth consent screen, turn IAP on, then grant the IAP-secured Web App User role to members. IAP intercepts each request, redirects unauthenticated users to Google sign-in, checks IAM roles, and passes identity to the backend via X-Goog-Authenticated-User-Email / -Id headers.",
      vi: "Luồng OAuth: client nhận authorization code, đổi nó (cùng client ID + secret) lấy access token cộng refresh token, rồi gọi API bằng access token. Với IAP: bật IAP, cấu hình OAuth consent screen, bật IAP, rồi cấp role IAP-secured Web App User cho thành viên. IAP chặn mỗi request, chuyển user chưa xác thực tới đăng nhập Google, kiểm tra IAM role, và chuyển danh tính tới backend qua header X-Goog-Authenticated-User-Email / -Id.",
    },
    examples: [
      { en: "A photo-editing app reads files from your Google Drive using an OAuth access token, never your password.", vi: "Một app sửa ảnh đọc file trong Google Drive của bạn bằng OAuth access token, không bao giờ dùng mật khẩu." },
      { en: "A website adds a 'Sign in with Google' button using OIDC and receives an ID token with the user's email and name.", vi: "Một website thêm nút 'Sign in with Google' dùng OIDC và nhận ID token chứa email và tên người dùng." },
      { en: "An internal admin app on App Engine is protected by IAP so only employees with the IAP-secured Web App User role can open it.", vi: "Một app quản trị nội bộ trên App Engine được IAP bảo vệ nên chỉ nhân viên có role IAP-secured Web App User mới mở được." },
      { en: "A GCE VM with no public IP is reached through IAP TCP forwarding, removing the need for a bastion host or VPN.", vi: "Một GCE VM không có public IP được truy cập qua IAP TCP forwarding, bỏ nhu cầu bastion host hay VPN." },
      { en: "On GKE, you store the OAuth client ID/secret in a Kubernetes secret, reference it in a BackendConfig, and annotate the Service to enable IAP.", vi: "Trên GKE, bạn lưu client ID/secret OAuth trong Kubernetes secret, tham chiếu trong BackendConfig, và annotate Service để bật IAP." },
    ],
  },
  objectives: [
    { en: "Explain OAuth 2.0 as an authorization framework (no password sharing) and its key terms.", vi: "Giải thích OAuth 2.0 là framework phân quyền (không chia sẻ mật khẩu) và các thuật ngữ chính." },
    { en: "Walk through the OAuth flow: authorization code → access token (+ refresh token) → API call.", vi: "Đi qua luồng OAuth: authorization code → access token (+ refresh token) → gọi API." },
    { en: "Differentiate OIDC from OAuth: OIDC adds authentication + an ID token (JWT).", vi: "Phân biệt OIDC với OAuth: OIDC thêm xác thực + ID token (JWT)." },
    { en: "Describe IAP and where it applies (App Engine, Cloud Run, GKE, GCE VMs) — no VPN/bastion needed.", vi: "Mô tả IAP và nơi áp dụng (App Engine, Cloud Run, GKE, GCE VM) — không cần VPN/bastion." },
    { en: "Configure IAP: enable, OAuth consent screen, IAP on, grant IAP-secured Web App User role.", vi: "Cấu hình IAP: bật, OAuth consent screen, bật IAP, cấp role IAP-secured Web App User." },
    { en: "Explain how IAP works (intercept, sign-in, IAM check, identity headers) and GKE setup.", vi: "Giải thích cách IAP hoạt động (chặn, đăng nhập, kiểm tra IAM, header danh tính) và thiết lập trên GKE." },
  ],
  keyConcepts: [
    { term: "OAuth 2.0", en: "Authorization framework — lets a user grant a client app limited access to resources without sharing the password. Latest/most popular version is 2.0.", vi: "Framework phân quyền — cho user cấp cho app client quyền truy cập có giới hạn mà không chia sẻ mật khẩu. Phiên bản mới nhất/phổ biến nhất là 2.0." },
    { term: "OAuth roles & terms", en: "Resource owner (the user), resource, client (the app — has client ID + client secret), authorization server, scope (what access is allowed).", vi: "Resource owner (người dùng), resource, client (app — có client ID + client secret), authorization server, scope (quyền được phép)." },
    { term: "Authorization code & access token", en: "Flow: client gets an authorization code → exchanges it (with client ID/secret) for an access token; token gives limited-time, scoped access. A refresh token renews it before expiry.", vi: "Luồng: client nhận authorization code → đổi nó (cùng client ID/secret) lấy access token; token cho truy cập có giới hạn thời gian, theo scope. Refresh token gia hạn trước khi hết hạn." },
    { term: "OpenID Connect (OIDC)", en: "Extends OAuth to add AUTHENTICATION (login). OAuth alone is only authorization. OIDC lets users log in (e.g. with Google) and returns an ID token.", vi: "Mở rộng OAuth để thêm XÁC THỰC (đăng nhập). OAuth chỉ là phân quyền. OIDC cho user đăng nhập (vd bằng Google) và trả về ID token." },
    { term: "ID token vs access token", en: "ID token = a JWT carrying user identity (issuer, subject, audience, iat, exp + custom claims like email/name). Access token = used for authorization (API permissions).", vi: "ID token = JWT mang danh tính người dùng (issuer, subject, audience, iat, exp + claim tuỳ chỉnh như email/name). Access token = dùng để phân quyền (quyền gọi API)." },
    { term: "Identity-Aware Proxy (IAP)", en: "Easiest way to add authentication + authorization to apps on App Engine, Cloud Run, GKE, and to protect GCE VMs. Gives you user identity + context. No VPN, no bastion host, no public IP needed (BeyondCorp).", vi: "Cách dễ nhất để thêm xác thực + phân quyền cho app trên App Engine, Cloud Run, GKE, và bảo vệ GCE VM. Cung cấp danh tính + ngữ cảnh người dùng. Không cần VPN, bastion host, public IP (BeyondCorp)." },
    { term: "OAuth consent screen", en: "The screen shown to users requesting permissions (app name, scopes, developer details). Must be configured before IAP can be used. User type = internal or external.", vi: "Màn hình hiện cho user khi xin quyền (tên app, scope, thông tin nhà phát triển). Phải cấu hình trước khi dùng IAP. User type = internal hoặc external." },
    { term: "IAP access role", en: "Grant the IAP-secured Web App User role (via IAM or the IAP screen) to members (user, group, service account, domain). Special members: allUsers (public) or allAuthenticatedUsers.", vi: "Cấp role IAP-secured Web App User (qua IAM hoặc màn hình IAP) cho thành viên (user, group, service account, domain). Thành viên đặc biệt: allUsers (công khai) hoặc allAuthenticatedUsers." },
    { term: "How IAP works", en: "IAP sits in front of the app/load balancer and intercepts calls. Unauthenticated → redirect to Google sign-in. Authenticated → IAM role checked; identity passed to backend via headers X-Goog-Authenticated-User-Email and -Id.", vi: "IAP đứng trước app/load balancer và chặn các lời gọi. Chưa xác thực → chuyển tới đăng nhập Google. Đã xác thực → kiểm tra IAM role; danh tính chuyển tới backend qua header X-Goog-Authenticated-User-Email và -Id." },
    { term: "IAP scope on App Engine", en: "Enabling/disabling IAP applies to ALL App Engine apps in the project together. Workaround: configure authorization per service (instead of at the app level).", vi: "Bật/tắt IAP áp dụng cho TẤT CẢ app App Engine trong project cùng lúc. Cách lách: cấu hình phân quyền theo từng service (thay vì ở mức app)." },
    { term: "IAP with GKE", en: "Traffic comes via HTTPS Load Balancing (Ingress). Steps: 1) create a secret with the client ID + secret, 2) reference it in a BackendConfig (enable IAP), 3) annotate the Service to use the BackendConfig. Works with Anthos Service Mesh too.", vi: "Lưu lượng tới qua HTTPS Load Balancing (Ingress). Các bước: 1) tạo secret chứa client ID + secret, 2) tham chiếu trong BackendConfig (bật IAP), 3) annotate Service để dùng BackendConfig. Cũng hoạt động với Anthos Service Mesh." },
  ],
  handsOn: [
    { en: "Deploy an app to App Engine (the app you will protect with IAP).", vi: "Deploy một app lên App Engine (app sẽ được bảo vệ bằng IAP).", cmd: "gcloud app deploy" },
    { en: "Enable IAP and configure the OAuth consent screen (Security → Identity-Aware Proxy).", vi: "Bật IAP và cấu hình OAuth consent screen (Security → Identity-Aware Proxy).", cmd: "gcloud services enable iap.googleapis.com\n# Console: configure OAuth consent screen (internal/external, scopes)" },
    { en: "Turn IAP on for the App Engine app, then grant a user the IAP-secured Web App User role.", vi: "Bật IAP cho app App Engine, rồi cấp cho user role IAP-secured Web App User.", cmd: "gcloud projects add-iam-policy-binding PROJECT \\\n  --member=user:dev@example.com --role=roles/iap.httpsResourceAccessor" },
    { en: "Make an app public via the special member allUsers (or allAuthenticatedUsers for any signed-in user).", vi: "Công khai một app qua thành viên đặc biệt allUsers (hoặc allAuthenticatedUsers cho mọi user đã đăng nhập).", cmd: "gcloud projects add-iam-policy-binding PROJECT \\\n  --member=allAuthenticatedUsers --role=roles/iap.httpsResourceAccessor" },
    { en: "IAP on GKE: create the OAuth secret and reference it from a BackendConfig.", vi: "IAP trên GKE: tạo secret OAuth và tham chiếu nó từ BackendConfig.", cmd: "kubectl create secret generic my-client-secret \\\n  --from-literal=client_id=CLIENT_ID --from-literal=client_secret=CLIENT_SECRET" },
  ],
  examTips: [
    { en: "OAuth = authorization only; OIDC = OAuth + authentication (login). 'Let users log in with their Google ID' → OIDC.", vi: "OAuth = chỉ phân quyền; OIDC = OAuth + xác thực (đăng nhập). 'Cho user đăng nhập bằng Google ID' → OIDC." },
    { en: "ID token (JWT) = identity/who you are; access token = authorization/what you can call. Don't swap them.", vi: "ID token (JWT) = danh tính/bạn là ai; access token = phân quyền/được gọi gì. Đừng đổi chỗ." },
    { en: "'Easiest auth for App Engine/Cloud Run/GKE without writing OAuth code, no VPN/bastion' → Identity-Aware Proxy (IAP).", vi: "'Xác thực dễ nhất cho App Engine/Cloud Run/GKE không phải viết code OAuth, không VPN/bastion' → Identity-Aware Proxy (IAP)." },
    { en: "IAP can protect GCE VMs without a public IP, VPN, or bastion host (BeyondCorp zero-trust).", vi: "IAP bảo vệ được GCE VM không cần public IP, VPN, hay bastion host (BeyondCorp zero-trust)." },
    { en: "To grant access in IAP, assign the IAP-secured Web App User role; IAP passes identity to the backend via X-Goog-Authenticated-User-* headers.", vi: "Để cấp quyền trong IAP, gán role IAP-secured Web App User; IAP chuyển danh tính tới backend qua header X-Goog-Authenticated-User-*." },
  ],
  mindmap: {
    en: `# Auth & IAP
## OAuth 2.0 (authorization)
- Grant scoped access, no password sharing
- Terms: resource owner, resource, client (client ID + secret), auth server, scope
- Flow: auth code → access token (+ refresh token) → API call
## OpenID Connect / OIDC (authentication)
- Extends OAuth, adds login
- ID token = JWT (issuer, subject, audience, iat, exp + custom)
- Access token = authorization; ID token = identity
## Identity-Aware Proxy / IAP
- Easy auth+authz for App Engine / Cloud Run / GKE
- Protects GCE VMs (no VPN/bastion/public IP) → BeyondCorp
- Setup
  - Enable IAP
  - OAuth consent screen (internal/external)
  - Turn IAP on
  - Grant IAP-secured Web App User role
## How IAP works
- Sits before app/load balancer, intercepts
- Unauthenticated → Google sign-in
- Authenticated → check IAM role
- Identity headers: X-Goog-Authenticated-User-Email / -Id
## IAP scope & GKE
- App Engine: IAP on/off for ALL apps (per-service workaround)
- GKE: secret (client id/secret) → BackendConfig → Service annotation
- Works with Anthos Service Mesh`,
    vi: `# Xác thực & IAP
## OAuth 2.0 (phân quyền)
- Cấp quyền theo scope, không chia sẻ mật khẩu
- Thuật ngữ: resource owner, resource, client (client ID + secret), auth server, scope
- Luồng: auth code → access token (+ refresh token) → gọi API
## OpenID Connect / OIDC (xác thực)
- Mở rộng OAuth, thêm đăng nhập
- ID token = JWT (issuer, subject, audience, iat, exp + claim tuỳ chỉnh)
- Access token = phân quyền; ID token = danh tính
## Identity-Aware Proxy / IAP
- Xác thực+phân quyền dễ dàng cho App Engine / Cloud Run / GKE
- Bảo vệ GCE VM (không VPN/bastion/public IP) → BeyondCorp
- Thiết lập
  - Bật IAP
  - OAuth consent screen (internal/external)
  - Bật IAP
  - Cấp role IAP-secured Web App User
## Cách IAP hoạt động
- Đứng trước app/load balancer, chặn request
- Chưa xác thực → đăng nhập Google
- Đã xác thực → kiểm tra IAM role
- Header danh tính: X-Goog-Authenticated-User-Email / -Id
## Phạm vi IAP & GKE
- App Engine: bật/tắt IAP cho TẤT CẢ app (cách lách theo service)
- GKE: secret (client id/secret) → BackendConfig → annotate Service
- Hoạt động với Anthos Service Mesh`,
  },
  comparison: {
    title: { en: "OAuth 2.0 vs OpenID Connect vs IAP", vi: "OAuth 2.0 vs OpenID Connect vs IAP" },
    columns: [
      { en: "Item", vi: "Mục" },
      { en: "Purpose", vi: "Mục đích" },
      { en: "Key artifact", vi: "Thành phần chính" },
      { en: "Use when", vi: "Dùng khi" },
    ],
    rows: [
      { cells: [{ en: "OAuth 2.0", vi: "OAuth 2.0" }, { en: "Authorization (delegated access, no password sharing)", vi: "Phân quyền (truy cập uỷ quyền, không chia sẻ mật khẩu)" }, { en: "Access token (+ refresh token), scopes", vi: "Access token (+ refresh token), scope" }, { en: "App needs scoped access to another service's resources", vi: "App cần truy cập theo scope vào tài nguyên dịch vụ khác" }] },
      { cells: [{ en: "OpenID Connect (OIDC)", vi: "OpenID Connect (OIDC)" }, { en: "Authentication on top of OAuth (login)", vi: "Xác thực trên nền OAuth (đăng nhập)" }, { en: "ID token (JWT with user identity)", vi: "ID token (JWT chứa danh tính người dùng)" }, { en: "You need to know WHO the user is (e.g. sign in with Google)", vi: "Bạn cần biết user LÀ AI (vd đăng nhập bằng Google)" }] },
      { cells: [{ en: "Identity-Aware Proxy (IAP)", vi: "Identity-Aware Proxy (IAP)" }, { en: "Turnkey authn+authz in front of your apps/VMs", vi: "Xác thực+phân quyền sẵn dùng đặt trước app/VM" }, { en: "IAP-secured Web App User role; identity headers", vi: "Role IAP-secured Web App User; header danh tính" }, { en: "Protect App Engine/Cloud Run/GKE/GCE without coding OAuth or VPN", vi: "Bảo vệ App Engine/Cloud Run/GKE/GCE không cần code OAuth hay VPN" }] },
    ],
  },
  quiz: [
    {
      q: { en: "You want users to log in to your app with their Google identity, not just grant API access. Which standard?", vi: "Bạn muốn user đăng nhập vào app bằng danh tính Google, không chỉ cấp quyền API. Chuẩn nào?" },
      options: [
        { en: "OAuth 2.0 alone", vi: "Chỉ OAuth 2.0" },
        { en: "OpenID Connect (OIDC)", vi: "OpenID Connect (OIDC)" },
        { en: "SAML only", vi: "Chỉ SAML" },
        { en: "A client secret", vi: "Một client secret" },
      ],
      answer: 1,
      explain: { en: "OAuth is authorization only; OIDC extends it to provide authentication (login) and returns an ID token.", vi: "OAuth chỉ là phân quyền; OIDC mở rộng để cung cấp xác thực (đăng nhập) và trả về ID token." },
    },
    {
      q: { en: "Which token carries user identity (email, name) as a JWT, vs which is used to call the API?", vi: "Token nào mang danh tính người dùng (email, name) dạng JWT, còn token nào dùng để gọi API?" },
      options: [
        { en: "Access token = identity; ID token = API calls", vi: "Access token = danh tính; ID token = gọi API" },
        { en: "ID token = identity (JWT); access token = API calls/authorization", vi: "ID token = danh tính (JWT); access token = gọi API/phân quyền" },
        { en: "Refresh token = identity; access token = API calls", vi: "Refresh token = danh tính; access token = gọi API" },
        { en: "Both tokens are identical", vi: "Hai token giống hệt nhau" },
      ],
      answer: 1,
      explain: { en: "The ID token is a JWT with user identity; the access token grants scoped, time-limited authorization to call APIs.", vi: "ID token là JWT chứa danh tính; access token cấp quyền theo scope, có giới hạn thời gian để gọi API." },
    },
    {
      q: { en: "You must add login + authorization to apps on App Engine, Cloud Run and GKE with minimal code and no VPN. Best service?", vi: "Bạn phải thêm đăng nhập + phân quyền cho app trên App Engine, Cloud Run và GKE với ít code nhất và không VPN. Dịch vụ tốt nhất?" },
      options: [
        { en: "Cloud Armor", vi: "Cloud Armor" },
        { en: "Identity-Aware Proxy (IAP)", vi: "Identity-Aware Proxy (IAP)" },
        { en: "VPC Service Controls", vi: "VPC Service Controls" },
        { en: "Cloud KMS", vi: "Cloud KMS" },
      ],
      answer: 1,
      explain: { en: "IAP gives turnkey authentication+authorization for App Engine/Cloud Run/GKE and can protect GCE VMs with no VPN/bastion.", vi: "IAP cung cấp xác thực+phân quyền sẵn dùng cho App Engine/Cloud Run/GKE và bảo vệ GCE VM không cần VPN/bastion." },
    },
    {
      q: { en: "After IAP authenticates a user, how does the backend application learn who the user is?", vi: "Sau khi IAP xác thực user, ứng dụng backend biết user là ai bằng cách nào?" },
      options: [
        { en: "It must call the OAuth server again", vi: "Phải gọi lại OAuth server" },
        { en: "Via HTTP headers X-Goog-Authenticated-User-Email and -Id", vi: "Qua header HTTP X-Goog-Authenticated-User-Email và -Id" },
        { en: "Through a VPN tunnel", vi: "Qua đường hầm VPN" },
        { en: "It cannot know the identity", vi: "Không thể biết danh tính" },
      ],
      answer: 1,
      explain: { en: "IAP passes the authenticated identity to the backend via X-Goog-Authenticated-User-Email and X-Goog-Authenticated-User-Id headers.", vi: "IAP chuyển danh tính đã xác thực tới backend qua header X-Goog-Authenticated-User-Email và X-Goog-Authenticated-User-Id." },
    },
  ],
  flashcards: [
    { front: { en: "OAuth 2.0 in one line", vi: "OAuth 2.0 trong một câu" }, back: { en: "Authorization framework: grant a client scoped access to resources without sharing the password", vi: "Framework phân quyền: cấp cho client quyền theo scope mà không chia sẻ mật khẩu" } },
    { front: { en: "OAuth flow steps", vi: "Các bước luồng OAuth" }, back: { en: "Authorization code → exchange (client id/secret) for access token (+ refresh token) → call API", vi: "Authorization code → đổi (client id/secret) lấy access token (+ refresh token) → gọi API" } },
    { front: { en: "OAuth vs OIDC", vi: "OAuth vs OIDC" }, back: { en: "OAuth = authorization only; OIDC extends OAuth with authentication + an ID token (JWT)", vi: "OAuth = chỉ phân quyền; OIDC mở rộng OAuth với xác thực + ID token (JWT)" } },
    { front: { en: "ID token vs access token", vi: "ID token vs access token" }, back: { en: "ID token = user identity (JWT); access token = authorization to call APIs", vi: "ID token = danh tính người dùng (JWT); access token = quyền gọi API" } },
    { front: { en: "Identity-Aware Proxy (IAP)", vi: "Identity-Aware Proxy (IAP)" }, back: { en: "Turnkey authn+authz for App Engine/Cloud Run/GKE + GCE VMs; no VPN/bastion/public IP (BeyondCorp)", vi: "Xác thực+phân quyền sẵn dùng cho App Engine/Cloud Run/GKE + GCE VM; không VPN/bastion/public IP (BeyondCorp)" } },
    { front: { en: "IAP access role", vi: "Role truy cập IAP" }, back: { en: "IAP-secured Web App User; identity passed via X-Goog-Authenticated-User-Email/-Id headers", vi: "IAP-secured Web App User; danh tính chuyển qua header X-Goog-Authenticated-User-Email/-Id" } },
    { front: { en: "IAP on GKE setup", vi: "Thiết lập IAP trên GKE" }, back: { en: "Secret (client id/secret) → reference in BackendConfig → annotate the Service", vi: "Secret (client id/secret) → tham chiếu trong BackendConfig → annotate Service" } },
  ],
};
