import type { Section } from "../../types";

const SLIDE =
  "https://github.com/in28minutes/course-material/raw/main/14-google-certified-professional-cloud-developer/Course-Presentation-GoogleCloudProfessionalCloudDeveloper-v2.pdf";

export const s31: Section = {
  id: "31-authentication-and-authorization-in-google-cloud-with-cloud-",
  number: "31",
  group: "iam",
  videoCount: 14,
  estMinutes: 98,
  slideNotes: [
    { topic: { en: "gcloud auth: login / list / revoke", vi: "gcloud auth: login / list / revoke" }, detail: { en: "gcloud auth login authenticates your local machine with Google user credentials; gcloud auth list shows active accounts; gcloud auth revoke removes credentials. This is how you authenticate to Google Cloud from a local machine.", vi: "gcloud auth login xác thực máy cục bộ bằng Google user credentials; gcloud auth list hiện các tài khoản đang hoạt động; gcloud auth revoke gỡ credentials. Đây là cách xác thực tới Google Cloud từ máy cục bộ." } },
    { topic: { en: "The four IAM-policy verbs on a project", vi: "Bốn động từ IAM-policy trên project" }, detail: { en: "gcloud projects supports get-iam-policy (list ALL bindings), add-iam-policy-binding (grant a member a role), remove-iam-policy-binding (revoke), and set-iam-policy (replace the whole policy from a file). To grant a single user, prefer add-iam-policy-binding with --member and --role.", vi: "gcloud projects hỗ trợ get-iam-policy (liệt kê MỌI binding), add-iam-policy-binding (cấp role cho member), remove-iam-policy-binding (thu hồi), và set-iam-policy (thay toàn bộ policy từ file). Để cấp cho một user, ưu tiên add-iam-policy-binding với --member và --role." } },
    { topic: { en: "gcloud iam roles: describe / create / copy", vi: "gcloud iam roles: describe / create / copy" }, detail: { en: "Custom roles are managed with gcloud iam roles — create takes --project, --permissions and --stage (alpha/beta/GA). copy duplicates a role, even from one organization to another, which is the answer to 'copy a role across orgs'.", vi: "Custom role quản lý bằng gcloud iam roles — create nhận --project, --permissions và --stage (alpha/beta/GA). copy sao chép role, kể cả từ tổ chức này sang tổ chức khác, là đáp án cho 'sao chép role giữa các org'." } },
    { topic: { en: "Moving a project between organizations", vi: "Di chuyển project giữa các tổ chức" }, detail: { en: "gcloud projects move PROJECT_ID --organization=ORGANIZATION_ID relocates an existing project under a different organization in the resource hierarchy.", vi: "gcloud projects move PROJECT_ID --organization=ORGANIZATION_ID di chuyển một project hiện có sang tổ chức khác trong hệ thống phân cấp tài nguyên." } },
    { topic: { en: "create/delete/undelete a project", vi: "create/delete/undelete một project" }, detail: { en: "gcloud projects supports create, delete AND undelete — a deleted project can be recovered within the recovery window before it is permanently removed.", vi: "gcloud projects hỗ trợ create, delete VÀ undelete — project đã xoá có thể khôi phục trong cửa sổ recovery trước khi bị xoá vĩnh viễn." } },
    { topic: { en: "gcloud services: enable/disable/list APIs", vi: "gcloud services: bật/tắt/liệt kê API" }, detail: { en: "gcloud services list --enabled shows enabled APIs; --available shows all that can be enabled; enable/disable turn an API on/off for a project, e.g. gcloud services enable compute.googleapis.com --project=PROJECT-ID. APIs must be enabled before their resources can be used.", vi: "gcloud services list --enabled hiện API đang bật; --available hiện tất cả API có thể bật; enable/disable bật/tắt một API cho project, vd gcloud services enable compute.googleapis.com --project=PROJECT-ID. Phải bật API trước khi dùng tài nguyên của nó." } },
    { topic: { en: "gcloud compute project-info describe", vi: "gcloud compute project-info describe" }, detail: { en: "Describes the current project's Compute Engine metadata (default region/zone, quotas, common instance metadata) — useful to confirm the active project context before running commands.", vi: "Mô tả metadata Compute Engine của project hiện tại (region/zone mặc định, quota, common instance metadata) — hữu ích để xác nhận ngữ cảnh project đang dùng trước khi chạy lệnh." } },
  ],
  scenarios: [
    { situation: { en: "An application on a Compute Engine VM needs to access a Cloud Storage bucket.", vi: "Một ứng dụng trên VM Compute Engine cần truy cập một bucket Cloud Storage." }, answer: { en: "Attach a service account (Google-managed keys) to the VM", vi: "Gắn service account (key do Google quản lý) vào VM" }, why: { en: "Inside GCP you attach the service account directly, so keys are Google-managed and auto-rotated — no passwords or credential files needed.", vi: "Trong GCP bạn gắn service account trực tiếp, nên key do Google quản lý và tự xoay vòng — không cần mật khẩu hay file credentials." } },
    { situation: { en: "An application on a VM needs to publish a message to a Pub/Sub topic.", vi: "Một ứng dụng trên VM cần publish một message lên Pub/Sub topic." }, answer: { en: "Attach a service account with the right permissions on the topic", vi: "Gắn service account có đúng quyền trên topic" }, why: { en: "Same pattern as VM→Cloud Storage; only the permissions differ — here the service account is granted access to the Pub/Sub topic.", vi: "Cùng mẫu như VM→Cloud Storage; chỉ khác permission — ở đây service account được cấp quyền trên Pub/Sub topic." } },
    { situation: { en: "A VM using the default service account in Project A must access a Cloud Storage bucket in Project B.", vi: "Một VM dùng service account mặc định ở Project A phải truy cập bucket Cloud Storage ở Project B." }, answer: { en: "In Project B, grant Project A's service account the storage object role on the bucket", vi: "Ở Project B, cấp cho service account của Project A role storage object trên bucket" }, why: { en: "The resource lives in Project B, so you grant the role in the project that OWNS the resource — add the cross-project service account there.", vi: "Tài nguyên nằm ở Project B, nên cấp role trong project SỞ HỮU tài nguyên — thêm service account liên project vào đó." } },
    { situation: { en: "An on-premises application needs LONG-LIVED access to Cloud Storage.", vi: "Một ứng dụng on-premises cần truy cập DÀI HẠN tới Cloud Storage." }, answer: { en: "Service account user-managed key + GOOGLE_APPLICATION_CREDENTIALS (ADC)", vi: "Key user-managed của service account + GOOGLE_APPLICATION_CREDENTIALS (ADC)" }, why: { en: "You cannot attach a service account to an on-prem machine, so create a user-managed JSON key and point GOOGLE_APPLICATION_CREDENTIALS at it; client libraries use ADC.", vi: "Không thể gắn service account vào máy on-prem, nên tạo key JSON user-managed và trỏ GOOGLE_APPLICATION_CREDENTIALS tới nó; client library dùng ADC." } },
    { situation: { en: "An off-GCP service needs SHORT-LIVED access to Google Cloud APIs (a few hours or less).", vi: "Một dịch vụ ngoài GCP cần truy cập NGẮN HẠN tới Google Cloud API (vài giờ hoặc ngắn hơn)." }, answer: { en: "Access tokens / OIDC ID tokens / signed JWTs via impersonation", vi: "Access token / OIDC ID token / signed JWT qua impersonation" }, why: { en: "Short-lived credentials reduce the risk of sharing service-account keys; a member impersonates the SA for a temporary OAuth 2.0 token, and OIDC ID tokens suit service-to-service auth.", vi: "Credential ngắn hạn giảm rủi ro chia sẻ key service account; member impersonate SA để lấy token OAuth 2.0 tạm thời, và OIDC ID token phù hợp xác thực service-to-service." } },
    { situation: { en: "Customize access to only a SUBSET of objects in a bucket.", vi: "Tuỳ biến truy cập chỉ một TẬP CON object trong bucket." }, answer: { en: "Access Control Lists (fine-grained access)", vi: "Access Control List (fine-grained)" }, why: { en: "IAM applies uniformly to all objects; for per-object control on a subset use ACLs. Access is granted if IAM OR ACL allows it.", vi: "IAM áp đồng đều cho mọi object; để kiểm soát từng object trên một tập con dùng ACL. Được phép nếu IAM HOẶC ACL cho phép." } },
    { situation: { en: "Allow a user limited-time access to objects without requiring a Google account.", vi: "Cho phép user truy cập object có giới hạn thời gian mà không cần tài khoản Google." }, answer: { en: "A signed URL", vi: "Signed URL" }, why: { en: "A signed URL grants time-limited permission for a specific action on an object; it is built from a service-account key (gsutil signurl).", vi: "Signed URL cấp quyền có giới hạn thời gian cho một hành động cụ thể trên object; tạo từ key service account (gsutil signurl)." } },
    { situation: { en: "Host a static website (HTML/CSS/JS/images) publicly with no servers to manage.", vi: "Lưu trữ website tĩnh (HTML/CSS/JS/ảnh) công khai mà không phải quản lý server." }, answer: { en: "Cloud Storage bucket: disable public access prevention + grant allUsers the Storage Object Viewer role", vi: "Bucket Cloud Storage: tắt public access prevention + cấp role Storage Object Viewer cho allUsers" }, why: { en: "Cloud Storage serves static content fully managed and highly available; you disable public access prevention and give the allUsers principal storage.objectViewer so everyone can read the objects.", vi: "Cloud Storage phục vụ nội dung tĩnh, fully managed và highly available; bạn tắt public access prevention và cấp cho principal allUsers role storage.objectViewer để ai cũng đọc được object." } },
  ],
  slideLink: SLIDE,
  title: {
    en: "Authentication & Authorization in Google Cloud - Cloud IAM",
    vi: "Xác thực & Uỷ quyền trong Google Cloud - Cloud IAM",
  },
  summary: {
    en: "Cloud IAM answers two questions: authentication (is it the right user?) and authorization (do they have the right access?), with granular control (who can do what action on which resource, from which IP, during which time). Core model: a MEMBER (user, group, service account, domain, allUsers) gets PERMISSIONS only through a ROLE, and a POLICY binds roles to members (optionally with conditions). Permissions are NEVER assigned directly to a member. Three role types: basic/primitive (Owner/Editor/Viewer — broad, not for production), predefined (fine-grained, managed by Google, e.g. storage.admin), and custom (you build). A SERVICE ACCOUNT is a non-human identity (no password; RSA key pair) AND a resource; types are default (has Editor — not recommended), user-managed (recommended) and Google-managed. Use cases: VM→Cloud Storage = attach a service account (Google-managed keys); on-prem long-lived = service account user-managed key + GOOGLE_APPLICATION_CREDENTIALS/ADC; on-prem short-lived = access tokens / OIDC ID tokens / signed JWTs by impersonation. Cloud Storage access control: IAM (uniform, all objects) vs ACLs (fine-grained, per object) — access is granted if EITHER allows it. A signed URL gives time-limited object access without a Google account.",
    vi: "Cloud IAM trả lời hai câu hỏi: xác thực (đúng người dùng không?) và uỷ quyền (có đúng quyền không?), với kiểm soát chi tiết (ai làm hành động gì trên tài nguyên nào, từ IP nào, trong khung giờ nào). Mô hình cốt lõi: một MEMBER (user, group, service account, domain, allUsers) chỉ nhận PERMISSION qua một ROLE, và một POLICY gắn (bind) role với member (kèm condition tuỳ chọn). Permission KHÔNG BAO GIỜ gán trực tiếp cho member. Ba loại role: basic/primitive (Owner/Editor/Viewer — rộng, không dùng production), predefined (chi tiết, do Google quản lý, vd storage.admin), và custom (bạn tự tạo). SERVICE ACCOUNT là danh tính phi-người (không mật khẩu; cặp khoá RSA) VÀ là tài nguyên; các loại: default (có Editor — không khuyến nghị), user-managed (khuyến nghị) và Google-managed. Tình huống: VM→Cloud Storage = gắn service account (key do Google quản lý); on-prem dài hạn = key user-managed của service account + GOOGLE_APPLICATION_CREDENTIALS/ADC; on-prem ngắn hạn = access token / OIDC ID token / signed JWT bằng impersonation. Kiểm soát truy cập Cloud Storage: IAM (uniform, mọi object) vs ACL (fine-grained, từng object) — được truy cập nếu MỘT trong hai cho phép. Signed URL cấp truy cập object có giới hạn thời gian mà không cần tài khoản Google.",
  },
  simpleExplain: {
    en: `Imagine Google Cloud is a big office building with a security desk. IAM is that security system, and it asks two questions: first, "are you really who you say you are?" (showing your ID card = authentication), and second, "are you allowed into this room?" (authorization).
Here is the key trick: people do not get permissions pinned directly on them. Instead there are job badges (roles) like "can enter the storage room." A list called a policy says "give this badge to these people." So a person gets in only because a policy handed them a badge. There are giant master badges (Owner/Editor/Viewer — too powerful, avoid them), neat ready-made badges Google designed for each room (predefined, the good choice), and badges you cut yourself (custom).
A service account is a badge for a robot, not a person — your app or virtual machine carries it. There is no password to type; it uses a secret key card. Inside the building you just clip the badge onto the machine and Google handles the key. For a machine outside the building (on-prem), you have to carry a physical key file and point your app at it. Finally, for files in storage, you can give the same access to everyone (IAM, uniform) or fine-tune per file (ACL), and a signed URL is a short-lived guest pass to one file with no badge at all.`,
    vi: `Hãy tưởng tượng Google Cloud là một toà nhà văn phòng lớn có bàn bảo vệ. IAM chính là hệ thống bảo vệ đó, và nó hỏi hai câu: thứ nhất, "bạn có đúng là người bạn nói không?" (trình thẻ căn cước = authentication), và thứ hai, "bạn có được vào phòng này không?" (authorization).
Điểm mấu chốt: người ta không được gắn quyền trực tiếp lên người. Thay vào đó có các thẻ chức năng (role) kiểu "được vào kho." Một danh sách gọi là policy ghi "cấp thẻ này cho những người này." Vậy một người vào được chỉ vì policy đã trao cho họ một thẻ. Có thẻ tổng siêu mạnh (Owner/Editor/Viewer — quá mạnh, nên tránh), thẻ làm sẵn gọn gàng Google thiết kế cho từng phòng (predefined, lựa chọn tốt), và thẻ bạn tự cắt (custom).
Service account là thẻ cho robot chứ không phải người — app hay máy ảo của bạn đeo nó. Không phải gõ mật khẩu; nó dùng một thẻ chìa bí mật. Bên trong toà nhà bạn chỉ cần kẹp thẻ vào máy và Google lo phần chìa. Với máy ở ngoài toà nhà (on-prem), bạn phải mang theo một file chìa và trỏ app vào đó. Cuối cùng, với file trong kho, bạn có thể cấp cùng quyền cho tất cả (IAM, đồng đều) hoặc tinh chỉnh từng file (ACL), và signed URL là vé khách ngắn hạn cho đúng một file mà không cần thẻ nào.`,
  },
  deepDive: {
    what: {
      en: "Cloud IAM (Identity and Access Management) controls who can do what on which Google Cloud resource. It answers two questions: authentication (are you really who you say you are?) and authorization (do you have permission for this action?). The model is member to role to policy: a member (user, group, service account, domain, allUsers) receives permissions only through a role, and a policy binds roles to members. Permissions are never assigned directly to a member.",
      vi: "Cloud IAM (Identity and Access Management) kiem soat ai duoc lam gi tren tai nguyen Google Cloud nao. No tra loi hai cau hoi: authentication (ban co dung la nguoi ban noi khong?) va authorization (ban co quyen cho hanh dong nay khong?). Mo hinh la member toi role toi policy: mot member (user, group, service account, domain, allUsers) chi nhan permission qua mot role, va policy gan role voi member. Permission khong bao gio gan truc tiep cho member.",
    },
    why: {
      en: "Without centralized access control you would scatter passwords and ad-hoc permissions everywhere, making least-privilege impossible to enforce or audit. IAM lets you grant exactly the permissions needed, bind them to groups instead of individuals, add conditions (time, IP), and review everything in one policy. Service accounts then give applications a secure non-human identity with no passwords — keys are managed and rotated by Google when the workload runs inside GCP.",
      vi: "Khong co kiem soat truy cap tap trung, ban se rai mat khau va quyen tu phat khap noi, khien least-privilege khong the ap dat hay audit. IAM cho phep cap dung permission can thiet, gan vao group thay vi tung ca nhan, them condition (thoi gian, IP), va xem het trong mot policy. Service account thi cho ung dung mot danh tinh phi-nguoi an toan ma khong can mat khau — key duoc Google quan ly va xoay vong khi workload chay trong GCP.",
    },
    when: {
      en: "Use predefined roles for production (fine-grained, Google-maintained) and avoid basic roles Owner/Editor/Viewer except for simple cases. For an app inside GCP (VM, GKE, Cloud Run), attach a service account — never embed passwords or keys. For an on-prem app needing long-lived access, use a user-managed key with GOOGLE_APPLICATION_CREDENTIALS (ADC); for short-lived off-GCP access, prefer access tokens / OIDC / signed JWTs via impersonation. Build a custom role only when no predefined role fits.",
      vi: "Dung predefined role cho production (chi tiet, Google duy tri) va tranh basic role Owner/Editor/Viewer tru truong hop don gian. Voi app trong GCP (VM, GKE, Cloud Run), gan service account — dung nhung mat khau hay key. Voi app on-prem can truy cap dai han, dung key user-managed voi GOOGLE_APPLICATION_CREDENTIALS (ADC); voi truy cap ngan han ngoai GCP, uu tien access token / OIDC / signed JWT qua impersonation. Chi tao custom role khi khong predefined role nao hop.",
    },
    how: {
      en: "Grant access with gcloud projects add-iam-policy-binding PROJECT --member='user:x@y.com' --role='roles/...'; list with get-iam-policy; revoke with remove-iam-policy-binding. Create an identity for an app with gcloud iam service-accounts create. For an on-prem key: gcloud iam service-accounts keys create key.json then export GOOGLE_APPLICATION_CREDENTIALS=key.json. For Cloud Storage choose Uniform (IAM only) or Fine-grained (IAM plus ACLs); access is allowed if IAM OR an ACL grants it.",
      vi: "Cap quyen bang gcloud projects add-iam-policy-binding PROJECT --member='user:x@y.com' --role='roles/...'; liet ke bang get-iam-policy; thu hoi bang remove-iam-policy-binding. Tao danh tinh cho app bang gcloud iam service-accounts create. Voi key on-prem: gcloud iam service-accounts keys create key.json roi export GOOGLE_APPLICATION_CREDENTIALS=key.json. Voi Cloud Storage chon Uniform (chi IAM) hoac Fine-grained (IAM cong ACL); duoc phep neu IAM HOAC mot ACL cho phep.",
    },
    examples: [
      { en: "An app on a Compute Engine VM needs a Cloud Storage bucket — attach a service account with the right role; keys are Google-managed.", vi: "Mot app tren VM Compute Engine can mot bucket Cloud Storage — gan service account co dung role; key do Google quan ly." },
      { en: "A VM in Project A must read a bucket in Project B — grant Project A's service account the storage role in Project B (the project that owns the resource).", vi: "Mot VM o Project A phai doc bucket o Project B — cap cho service account cua Project A role storage o Project B (project so huu tai nguyen)." },
      { en: "An on-prem app needs long-lived access to Cloud Storage — create a user-managed key and set GOOGLE_APPLICATION_CREDENTIALS (ADC).", vi: "Mot app on-prem can truy cap dai han toi Cloud Storage — tao key user-managed va dat GOOGLE_APPLICATION_CREDENTIALS (ADC)." },
      { en: "You must customize access to only a subset of objects in a bucket — use ACLs (fine-grained), since IAM applies uniformly to all objects.", vi: "Ban phai tuy bien truy cap chi mot tap con object trong bucket — dung ACL (fine-grained), vi IAM ap dong deu cho moi object." },
      { en: "Give a user 10-minute access to one object without a Google account — generate a signed URL from a service-account key.", vi: "Cho user truy cap 10 phut toi mot object ma khong can tai khoan Google — tao signed URL tu key service account." },
    ],
  },
  objectives: [
    { en: "Define IAM: authentication vs authorization, and granular control.", vi: "Định nghĩa IAM: xác thực vs uỷ quyền, và kiểm soát chi tiết." },
    { en: "Explain the member → role → policy model (permissions only via roles).", vi: "Giải thích mô hình member → role → policy (permission chỉ qua role)." },
    { en: "Distinguish basic/primitive vs predefined vs custom roles and when to use each.", vi: "Phân biệt role basic/primitive vs predefined vs custom và khi nào dùng." },
    { en: "Describe service accounts (identity + resource) and pick the right key strategy per use case.", vi: "Mô tả service account (vừa danh tính vừa tài nguyên) và chọn chiến lược key đúng theo tình huống." },
    { en: "Compare IAM vs ACLs for Cloud Storage and know signed URLs.", vi: "So sánh IAM vs ACL cho Cloud Storage và biết signed URL." },
  ],
  keyConcepts: [
    { term: "Member / principal", en: "WHO. Identified by a prefix: user:, serviceAccount:, group:, domain:, allUsers/allAuthenticatedUsers. Can be human (Google account, group) or non-human (service account, on-prem app). Groups are recommended.", vi: "AI. Nhận diện bằng tiền tố: user:, serviceAccount:, group:, domain:, allUsers/allAuthenticatedUsers. Có thể là người (Google account, group) hoặc phi-người (service account, app on-prem). Khuyến nghị dùng group." },
    { term: "Role", en: "A SET OF PERMISSIONS to perform actions on resources. Roles know NOTHING about members. (Note: GCP roles ≠ AWS roles.) A member can hold multiple roles.", vi: "Một TẬP PERMISSION để thực hiện hành động trên tài nguyên. Role KHÔNG biết gì về member. (Lưu ý: role GCP ≠ role AWS.) Một member có thể giữ nhiều role." },
    { term: "Policy & binding", en: "A policy is a list of BINDINGS; each binding maps one role → a list of members (+ optional conditions like time / IP). Member gets permissions THROUGH the role, never directly.", vi: "Policy là danh sách BINDING; mỗi binding gắn một role → danh sách member (+ condition tuỳ chọn như thời gian / IP). Member nhận permission QUA role, không bao giờ trực tiếp." },
    { term: "Basic / primitive roles", en: "Owner / Editor / Viewer. Broad permissions across ALL resources (Viewer=read; Editor=Viewer+edit; Owner=Editor+manage roles/permissions+billing). Oldest, NOT recommended for production.", vi: "Owner / Editor / Viewer. Quyền rộng trên MỌI tài nguyên (Viewer=đọc; Editor=Viewer+sửa; Owner=Editor+quản lý role/permission+billing). Cũ nhất, KHÔNG khuyến nghị cho production." },
    { term: "Predefined roles", en: "Fine-grained, created & maintained by Google per service (e.g. storage.admin = buckets+objects; storage.objectAdmin = objects only; storage.objectViewer; storage.objectCreator). Recommended for production.", vi: "Chi tiết, do Google tạo & duy trì theo từng dịch vụ (vd storage.admin = bucket+object; storage.objectAdmin = chỉ object; storage.objectViewer; storage.objectCreator). Khuyến nghị cho production." },
    { term: "Custom roles", en: "You build them when predefined roles aren't enough — pick exact permissions; launch stages alpha/beta/GA.", vi: "Bạn tự tạo khi predefined role không đủ — chọn chính xác permission; giai đoạn alpha/beta/GA." },
    { term: "Service account", en: "Non-human identity for apps/resources. Email-identified (…@…gserviceaccount.com), NO password, uses RSA key pair, can't log in via browser. It is BOTH an identity (holds roles) AND a resource (others can be granted access to use it).", vi: "Danh tính phi-người cho app/tài nguyên. Nhận diện bằng email (…@…gserviceaccount.com), KHÔNG mật khẩu, dùng cặp khoá RSA, không đăng nhập qua trình duyệt. Vừa là danh tính (giữ role) VỪA là tài nguyên (người khác có thể được cấp quyền dùng nó)." },
    { term: "Service account types", en: "Default (auto-created, has Editor → NOT recommended), User-managed (you create, fine-grained → recommended), Google-managed (Google handles, ignore). Don't delete a service account in use.", vi: "Default (tự tạo, có Editor → KHÔNG khuyến nghị), User-managed (bạn tạo, chi tiết → khuyến nghị), Google-managed (Google lo, bỏ qua). Đừng xoá service account đang dùng." },
    { term: "Keys & ADC", en: "On a GCP resource: attach a service account → Google-managed keys auto-rotated, no passwords/files. Off GCP (on-prem) long-lived: create a user-managed key (JSON, can't regenerate, keep secret, rotate), point GOOGLE_APPLICATION_CREDENTIALS at it; client libs use ADC. Short-lived: access tokens / OIDC / signed JWTs via impersonation.", vi: "Trên tài nguyên GCP: gắn service account → key do Google quản lý, tự xoay vòng, không mật khẩu/file. Ngoài GCP (on-prem) dài hạn: tạo key user-managed (JSON, không tái tạo được, giữ bí mật, xoay vòng), trỏ GOOGLE_APPLICATION_CREDENTIALS tới nó; client lib dùng ADC. Ngắn hạn: access token / OIDC / signed JWT qua impersonation." },
    { term: "IAM vs ACL (Cloud Storage)", en: "IAM = uniform, applies to ALL objects in a bucket. ACLs = fine-grained, per-object. Access is allowed if IAM OR ACL grants it. Choose Uniform (IAM only) or Fine-grained (IAM + ACLs) at bucket level.", vi: "IAM = uniform, áp cho MỌI object trong bucket. ACL = fine-grained, từng object. Được phép nếu IAM HOẶC ACL cho phép. Chọn Uniform (chỉ IAM) hoặc Fine-grained (IAM + ACL) ở cấp bucket." },
    { term: "Signed URL", en: "Time-limited permission for a specific action on an object, NO Google account needed. Built from a service account key (gsutil signurl).", vi: "Quyền có giới hạn thời gian cho một hành động cụ thể trên object, KHÔNG cần tài khoản Google. Tạo từ key service account (gsutil signurl)." },
  ],
  handsOn: [
    { en: "Grant a member a predefined role on a project (a policy binding).", vi: "Cấp cho member một predefined role trên project (một policy binding).", cmd: "gcloud projects add-iam-policy-binding MY_PROJECT \\\n  --member='user:friend@example.com' --role='roles/compute.admin'" },
    { en: "Create a user-managed service account with least-privilege roles.", vi: "Tạo service account user-managed với role tối thiểu.", cmd: "gcloud iam service-accounts create my-sa --display-name='My SA for compute'\ngcloud projects add-iam-policy-binding MY_PROJECT \\\n  --member='serviceAccount:my-sa@MY_PROJECT.iam.gserviceaccount.com' --role='roles/storage.objectAdmin'" },
    { en: "Create and use a user-managed key for an on-prem app (then set ADC).", vi: "Tạo và dùng key user-managed cho app on-prem (rồi đặt ADC).", cmd: "gcloud iam service-accounts keys create key.json --iam-account=my-sa@MY_PROJECT.iam.gserviceaccount.com\nexport GOOGLE_APPLICATION_CREDENTIALS=/path/to/key.json" },
    { en: "Set uniform vs fine-grained access on a bucket.", vi: "Đặt truy cập uniform vs fine-grained trên bucket.", cmd: "gsutil uniformbucketlevelaccess set on gs://my-bucket   # IAM only\ngsutil uniformbucketlevelaccess set off gs://my-bucket  # IAM + ACLs" },
    { en: "Create a 10-minute signed URL using a service account key.", vi: "Tạo signed URL 10 phút bằng key service account.", cmd: "gsutil signurl -d 10m key.json gs://my-bucket/object.png" },
  ],
  examTips: [
    { en: "Model trap: permissions are assigned to ROLES, never directly to members; a POLICY binds role↔member. 'Member → role → policy' is the exam mantra.", vi: "Bẫy mô hình: permission gán cho ROLE, không bao giờ trực tiếp cho member; POLICY gắn role↔member. 'Member → role → policy' là câu thần chú khi thi." },
    { en: "Role keyword → type: 'Owner/Editor/Viewer, broad, not for prod' = basic/primitive; 'fine-grained, Google-managed, per service' = predefined (prefer these); 'predefined not enough, exact permissions' = custom.", vi: "Từ khoá role → loại: 'Owner/Editor/Viewer, rộng, không cho prod' = basic/primitive; 'chi tiết, Google quản lý, theo dịch vụ' = predefined (ưu tiên); 'predefined không đủ, chọn chính xác permission' = custom." },
    { en: "Service account keys: VM/GCE/GKE/App Engine/Cloud Run/Functions → ATTACH a service account (Google-managed keys, no file). On-prem long-lived → user-managed key + GOOGLE_APPLICATION_CREDENTIALS. On-prem short-lived → access token / OIDC / signed JWT by impersonation. Don't delete an in-use service account.", vi: "Key service account: VM/GCE/GKE/App Engine/Cloud Run/Functions → GẮN service account (key Google quản lý, không file). On-prem dài hạn → key user-managed + GOOGLE_APPLICATION_CREDENTIALS. On-prem ngắn hạn → access token / OIDC / signed JWT qua impersonation. Đừng xoá service account đang dùng." },
    { en: "Cloud Storage: 'customize access to a SUBSET of objects' = ACLs (fine-grained); 'same access to ALL objects' = IAM (uniform); 'time-limited access, no Google account' = signed URL. If IAM OR ACL allows → access granted. Cross-project: grant the role in the project that OWNS the resource.", vi: "Cloud Storage: 'tuỳ biến truy cập MỘT TẬP CON object' = ACL (fine-grained); 'cùng quyền cho MỌI object' = IAM (uniform); 'truy cập có hạn, không tài khoản Google' = signed URL. Nếu IAM HOẶC ACL cho phép → được truy cập. Liên project: cấp role trong project SỞ HỮU tài nguyên." },
  ],
  mindmap: {
    en: `# Cloud IAM
## Two questions
- Authentication: right user?
- Authorization: right access?
- Granular: who/what/which resource/IP/time
## Core model
- Member (who) — user/group/SA/domain/allUsers
- Role = set of permissions (no member info)
- Policy = bindings: role → members (+conditions)
- Permissions only via roles, never direct
## Role types
- Basic/primitive: Owner/Editor/Viewer (broad, no prod)
- Predefined: fine-grained, Google-managed (prefer)
- Custom: you build
## Service accounts
- Non-human, email, no password, RSA keys
- Identity AND resource
- Types: default (Editor, avoid) / user-managed (use) / Google-managed
## Keys & ADC
- On GCP: attach SA → Google-managed keys
- On-prem long-lived: user-managed key + GOOGLE_APPLICATION_CREDENTIALS
- On-prem short-lived: access token / OIDC / signed JWT
## Cloud Storage access
- IAM = uniform (all objects)
- ACL = fine-grained (per object)
- IAM OR ACL grants → allowed
- Signed URL: time-limited, no account`,
    vi: `# Cloud IAM
## Hai câu hỏi
- Authentication: đúng người dùng?
- Authorization: đúng quyền?
- Chi tiết: ai/làm gì/tài nguyên nào/IP/thời gian
## Mô hình cốt lõi
- Member (ai) — user/group/SA/domain/allUsers
- Role = tập permission (không có thông tin member)
- Policy = các binding: role → members (+ condition)
- Permission chỉ qua role, không bao giờ trực tiếp
## Loại role
- Basic/primitive: Owner/Editor/Viewer (rộng, không cho prod)
- Predefined: chi tiết, Google quản lý (ưu tiên)
- Custom: bạn tự tạo
## Service account
- Phi-người, email, không mật khẩu, khoá RSA
- Vừa là danh tính VỪA là tài nguyên
- Loại: default (Editor, tránh) / user-managed (dùng) / Google-managed
## Khoá & ADC
- Trên GCP: gắn SA → key do Google quản lý
- On-prem dài hạn: key user-managed + GOOGLE_APPLICATION_CREDENTIALS
- On-prem ngắn hạn: access token / OIDC / signed JWT
## Truy cập Cloud Storage
- IAM = uniform (mọi object)
- ACL = fine-grained (từng object)
- IAM HOẶC ACL cho phép → được truy cập
- Signed URL: giới hạn thời gian, không cần tài khoản`,
  },
  comparison: {
    title: { en: "IAM Role Types", vi: "Các loại Role IAM" },
    columns: [
      { en: "Role type", vi: "Loại role" },
      { en: "Granularity", vi: "Mức chi tiết" },
      { en: "Managed by", vi: "Quản lý bởi" },
      { en: "When to use", vi: "Khi nào dùng" },
    ],
    rows: [
      { cells: [{ en: "Basic / primitive", vi: "Basic / primitive" }, { en: "Very broad (Owner/Editor/Viewer, all resources)", vi: "Rất rộng (Owner/Editor/Viewer, mọi tài nguyên)" }, { en: "Google", vi: "Google" }, { en: "Avoid in production; OK for e.g. read-only auditor (Viewer)", vi: "Tránh trong production; OK cho vd auditor chỉ-đọc (Viewer)" }] },
      { cells: [{ en: "Predefined", vi: "Predefined" }, { en: "Fine-grained, per service (e.g. storage.objectAdmin)", vi: "Chi tiết, theo dịch vụ (vd storage.objectAdmin)" }, { en: "Google (auto-updated)", vi: "Google (tự cập nhật)" }, { en: "Recommended default for production", vi: "Mặc định khuyến nghị cho production" }] },
      { cells: [{ en: "Custom", vi: "Custom" }, { en: "Exactly the permissions you pick", vi: "Đúng các permission bạn chọn" }, { en: "You", vi: "Bạn" }, { en: "When predefined roles aren't sufficient", vi: "Khi predefined role không đủ" }] },
    ],
  },
  quiz: [
    {
      q: { en: "How does a member get permissions in Cloud IAM?", vi: "Một member nhận permission trong Cloud IAM bằng cách nào?" },
      options: [
        { en: "Permissions are assigned directly to the member", vi: "Permission gán trực tiếp cho member" },
        { en: "Through a role, bound to the member by a policy", vi: "Qua một role, được policy gắn vào member" },
        { en: "Through the service account password", vi: "Qua mật khẩu của service account" },
        { en: "Only via ACLs", vi: "Chỉ qua ACL" },
      ],
      answer: 1,
      explain: { en: "Permissions live in roles; a policy binding maps a role to a member. Permissions are never assigned directly.", vi: "Permission nằm trong role; binding của policy gắn role với member. Permission không bao giờ gán trực tiếp." },
    },
    {
      q: { en: "An application on a Compute Engine VM needs to access a Cloud Storage bucket. Best practice?", vi: "Một ứng dụng trên VM Compute Engine cần truy cập một bucket Cloud Storage. Thực hành tốt nhất?" },
      options: [
        { en: "Store a user's password in a config file", vi: "Lưu mật khẩu người dùng trong file cấu hình" },
        { en: "Attach a service account with the right role to the VM (Google-managed keys)", vi: "Gắn service account có đúng role vào VM (key do Google quản lý)" },
        { en: "Create a user-managed key and embed it in the app", vi: "Tạo key user-managed và nhúng vào app" },
        { en: "Use the Owner basic role", vi: "Dùng role basic Owner" },
      ],
      answer: 1,
      explain: { en: "Inside GCP, attach a service account to the VM; keys are Google-managed and auto-rotated — no passwords or key files needed.", vi: "Trong GCP, gắn service account vào VM; key do Google quản lý và tự xoay vòng — không cần mật khẩu hay file key." },
    },
    {
      q: { en: "You must customize access to only a SUBSET of objects in a bucket. What do you use?", vi: "Bạn phải tuỳ biến truy cập chỉ MỘT TẬP CON object trong bucket. Dùng gì?" },
      options: [
        { en: "Uniform bucket-level access (IAM only)", vi: "Uniform bucket-level access (chỉ IAM)" },
        { en: "Access Control Lists (fine-grained)", vi: "Access Control List (fine-grained)" },
        { en: "A signed URL", vi: "Signed URL" },
        { en: "The Owner role", vi: "Role Owner" },
      ],
      answer: 1,
      explain: { en: "IAM applies uniformly to all objects; for per-object (subset) control use ACLs (fine-grained). Access is granted if IAM OR ACL allows.", vi: "IAM áp đồng đều cho mọi object; để kiểm soát từng object (tập con) dùng ACL (fine-grained). Được phép nếu IAM HOẶC ACL cho phép." },
    },
    {
      q: { en: "An on-prem application needs LONG-LIVED access to a Cloud Storage bucket. Recommended approach?", vi: "Một ứng dụng on-prem cần truy cập DÀI HẠN tới một bucket Cloud Storage. Cách khuyến nghị?" },
      options: [
        { en: "Attach a service account directly to the on-prem server", vi: "Gắn service account trực tiếp vào server on-prem" },
        { en: "Create a service account user-managed key and set GOOGLE_APPLICATION_CREDENTIALS", vi: "Tạo key user-managed của service account và đặt GOOGLE_APPLICATION_CREDENTIALS" },
        { en: "Use a signed URL forever", vi: "Dùng signed URL mãi mãi" },
        { en: "Use an OIDC ID token", vi: "Dùng OIDC ID token" },
      ],
      answer: 1,
      explain: { en: "You cannot attach a service account to an on-prem machine, so create a user-managed key and point GOOGLE_APPLICATION_CREDENTIALS at it (ADC). Short-lived would use access tokens/OIDC.", vi: "Không thể gắn service account vào máy on-prem, nên tạo key user-managed và trỏ GOOGLE_APPLICATION_CREDENTIALS tới nó (ADC). Ngắn hạn thì dùng access token/OIDC." },
    },
    {
      q: { en: "Which is TRUE about a service account?", vi: "Điều nào ĐÚNG về service account?" },
      options: [
        { en: "It has a password for browser login", vi: "Nó có mật khẩu để đăng nhập trình duyệt" },
        { en: "It is only an identity, never a resource", vi: "Nó chỉ là danh tính, không bao giờ là tài nguyên" },
        { en: "It is both an identity and a resource; uses an RSA key pair, no password", vi: "Nó vừa là danh tính vừa là tài nguyên; dùng cặp khoá RSA, không mật khẩu" },
        { en: "The default service account has Viewer only", vi: "Service account default chỉ có Viewer" },
      ],
      answer: 2,
      explain: { en: "A service account is both an identity (holds roles) and a resource (others can be granted access to use it); no password, RSA keys. The DEFAULT one has Editor (not recommended).", vi: "Service account vừa là danh tính (giữ role) vừa là tài nguyên (người khác có thể được cấp quyền dùng); không mật khẩu, khoá RSA. Cái DEFAULT có Editor (không khuyến nghị)." },
    },
  ],
  flashcards: [
    { front: { en: "Member → ? → Policy", vi: "Member → ? → Policy" }, back: { en: "Role. Member gets permissions through a role; a policy binds role↔member.", vi: "Role. Member nhận permission qua role; policy gắn role↔member." } },
    { front: { en: "Three role types", vi: "Ba loại role" }, back: { en: "Basic/primitive (Owner/Editor/Viewer), Predefined (Google, per service), Custom (you)", vi: "Basic/primitive (Owner/Editor/Viewer), Predefined (Google, theo dịch vụ), Custom (bạn)" } },
    { front: { en: "Service account = ?", vi: "Service account = ?" }, back: { en: "Non-human identity AND a resource; email, no password, RSA keys", vi: "Danh tính phi-người VÀ là tài nguyên; email, không mật khẩu, khoá RSA" } },
    { front: { en: "Default vs user-managed SA", vi: "SA default vs user-managed" }, back: { en: "Default has Editor (avoid); user-managed = fine-grained (recommended)", vi: "Default có Editor (tránh); user-managed = chi tiết (khuyến nghị)" } },
    { front: { en: "On-prem long-lived auth", vi: "Xác thực on-prem dài hạn" }, back: { en: "User-managed key + GOOGLE_APPLICATION_CREDENTIALS (ADC)", vi: "Key user-managed + GOOGLE_APPLICATION_CREDENTIALS (ADC)" } },
    { front: { en: "IAM vs ACL in Cloud Storage", vi: "IAM vs ACL trong Cloud Storage" }, back: { en: "IAM = uniform (all objects); ACL = per-object; allowed if EITHER grants", vi: "IAM = uniform (mọi object); ACL = từng object; được phép nếu MỘT trong hai cho phép" } },
    { front: { en: "Signed URL", vi: "Signed URL" }, back: { en: "Time-limited object access, no Google account; from a service account key", vi: "Truy cập object có giới hạn thời gian, không cần tài khoản Google; từ key service account" } },
  ],
};
