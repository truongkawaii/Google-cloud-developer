import type { Section } from "../../types";

const SLIDE =
  "https://github.com/in28minutes/course-material/raw/main/14-google-certified-professional-cloud-developer/Course-Presentation-GoogleCloudProfessionalCloudDeveloper-v2.pdf";

export const s37: Section = {
  id: "37-exploring-iam-and-project-organization-in-google-cloud-platf",
  number: "37",
  group: "iam",
  videoCount: 6,
  estMinutes: 42,
  scenarios: [
    { situation: { en: "You have two apps (A1, A2), each needing Dev and Prod, and want complete isolation between environments.", vi: "Bạn có hai app (A1, A2), mỗi app cần Dev và Prod, và muốn cô lập hoàn toàn giữa các môi trường." }, answer: { en: "One project per application per environment (4 projects)", vi: "Một project mỗi app mỗi môi trường (4 project)" }, why: { en: "Separate projects isolate Dev from Prod so changes can't break each other, and let you give devs full Dev access while restricting Prod to operations.", vi: "Project tách biệt cô lập Dev khỏi Prod nên thay đổi không phá nhau, và cho phép cấp dev toàn quyền Dev còn Prod chỉ cho operations." } },
    { situation: { en: "You want to isolate the production applications of one department from another department.", vi: "Bạn muốn cô lập ứng dụng production của một phòng ban khỏi phòng ban khác." }, answer: { en: "Separate folders per department", vi: "Tách folder theo từng phòng ban" }, why: { en: "Folders group projects (e.g. per department), and a shared folder can hold shared resources, applying broad policies high in the hierarchy.", vi: "Folder nhóm project (vd theo phòng ban), và một folder dùng chung có thể chứa tài nguyên dùng chung, áp policy rộng ở cấp cao." } },
    { situation: { en: "A permission was granted at the folder level; you want to deny it for just one project inside that folder.", vi: "Một permission được cấp ở cấp folder; bạn muốn từ chối nó cho riêng một project trong folder đó." }, answer: { en: "Not possible — effective policy is the union of all ancestors", vi: "Không thể — policy hiệu lực là hợp của mọi cấp trên" }, why: { en: "Inheritance is transitive and additive (union); you cannot deny at a lower level what was granted higher up, so grant carefully at the top.", vi: "Kế thừa bắc cầu và cộng dồn (hợp); không thể từ chối ở cấp dưới điều đã cấp ở cấp trên, nên cẩn thận khi cấp ở cấp cao." } },
    { situation: { en: "Deploying a new App Engine version and shifting traffic to it must not be done by a single person.", vi: "Việc deploy phiên bản App Engine mới và chuyển traffic sang nó không được do một người làm cả hai." }, answer: { en: "Separation of duties (App Engine Deployer vs Service Admin)", vi: "Separation of duties (App Engine Deployer vs Service Admin)" }, why: { en: "App Engine Deployer can deploy but not shift traffic; Service Admin shifts traffic but can't deploy — requiring two different people.", vi: "App Engine Deployer deploy được nhưng không chuyển traffic; Service Admin chuyển traffic nhưng không deploy — cần hai người khác nhau." } },
    { situation: { en: "You need to analyze detailed billing data using SQL-like queries.", vi: "Bạn cần phân tích dữ liệu billing chi tiết bằng truy vấn kiểu SQL." }, answer: { en: "Export billing to BigQuery", vi: "Xuất billing sang BigQuery" }, why: { en: "BigQuery export lets you analyze billing with queries; Cloud Storage / File Export is for archiving instead.", vi: "Xuất sang BigQuery cho phép phân tích billing bằng truy vấn; Cloud Storage / File Export dùng để lưu trữ." } },
    { situation: { en: "Employees should sign in to GCP with their existing corporate Active Directory / Azure AD credentials (SSO).", vi: "Nhân viên nên đăng nhập GCP bằng danh tính Active Directory / Azure AD doanh nghiệp sẵn có (SSO)." }, answer: { en: "Federate via Cloud Identity (SAML)", vi: "Federate qua Cloud Identity (SAML)" }, why: { en: "Cloud Identity federates an external IdP (AD/Azure AD) over SAML (e.g. Google Cloud Directory Sync + ADFS) to enable SSO with corporate identities.", vi: "Cloud Identity liên kết IdP ngoài (AD/Azure AD) qua SAML (vd Google Cloud Directory Sync + ADFS) để bật SSO bằng danh tính doanh nghiệp." } },
    { situation: { en: "You want easy user management without binding roles to each person individually.", vi: "Bạn muốn quản lý user dễ dàng mà không phải gắn role cho từng người riêng lẻ." }, answer: { en: "Use Google groups", vi: "Dùng Google group" }, why: { en: "Bind roles to a group once, then add/remove people in the group — much easier than per-user bindings.", vi: "Gắn role cho group một lần, rồi thêm/xoá người trong group — dễ hơn nhiều so với gắn theo từng user." } },
  ],
  slideLink: SLIDE,
  title: {
    en: "IAM & Project Organization (Resource Hierarchy)",
    vi: "IAM & Tổ chức Project (Phân cấp tài nguyên)",
  },
  summary: {
    en: "GCP has a 4-level resource hierarchy: Organization → Folder → Project → Resources. Projects group resources; folders group projects (e.g. per department); the organization is the root. Recommendation: separate projects per environment, 'one project per application per environment' (e.g. A1-Dev, A1-Prod, A2-Dev, A2-Prod) for isolation and least-privilege access. IAM policies can be set at ANY level and resources INHERIT all ancestor policies; the effective policy is the UNION (inheritance is transitive) — you CANNOT deny at a lower level a permission granted higher up. Billing: every project needs exactly one billing account (a billing account can serve many projects); types are self-serve vs invoiced; set budgets + alerts (defaults 50/90/100%), optionally to Pub/Sub; export billing data to BigQuery (analysis) or Cloud Storage (archive). IAM best practices: least privilege (avoid basic roles, prefer predefined), least-privilege service accounts (different SA per app), separation of duties (e.g. App Engine Deployer vs Service Admin), constant monitoring of audit logs, and use groups. Member/identity types: Google account, service account, Google group, Google Workspace domain, and federated external identities via Cloud Identity (Active Directory / Azure AD via SAML, enabling SSO).",
    vi: "GCP có phân cấp tài nguyên 4 cấp: Organization → Folder → Project → Resources. Project nhóm tài nguyên; folder nhóm project (vd theo phòng ban); organization là gốc. Khuyến nghị: tách project theo môi trường, 'một project mỗi ứng dụng mỗi môi trường' (vd A1-Dev, A1-Prod, A2-Dev, A2-Prod) để cô lập và phân quyền tối thiểu. IAM policy có thể đặt ở BẤT KỲ cấp nào và tài nguyên KẾ THỪA mọi policy của cấp trên; policy hiệu lực là HỢP (union) (kế thừa có tính bắc cầu) — KHÔNG thể từ chối ở cấp dưới một permission đã cấp ở cấp trên. Billing: mỗi project cần đúng một billing account (một billing account phục vụ nhiều project); loại self-serve vs invoiced; đặt budget + alert (mặc định 50/90/100%), tuỳ chọn gửi Pub/Sub; xuất dữ liệu billing sang BigQuery (phân tích) hoặc Cloud Storage (lưu trữ). Thực hành tốt IAM: least privilege (tránh basic role, ưu tiên predefined), service account quyền tối thiểu (mỗi app một SA), separation of duties (vd App Engine Deployer vs Service Admin), giám sát liên tục audit log, và dùng group. Loại member/danh tính: Google account, service account, Google group, Google Workspace domain, và danh tính ngoài liên kết qua Cloud Identity (Active Directory / Azure AD qua SAML, bật SSO).",
  },
  simpleExplain: {
    en: `Think of Google Cloud like a big school. The whole school is the Organization. Inside it you have departments (Folders), and inside each department are classrooms (Projects), and inside each classroom are the desks and books (Resources).

To keep things tidy, each app gets its own classroom for testing (Dev) and another for the real thing (Prod) — so a mess in one room never wrecks another.

Permissions work like a rule written on a door: if the principal posts "students may enter" on the department door, it automatically applies to every classroom inside, and you cannot un-post it on just one room. Rules only add up, they never cancel out.

Money side: every classroom is linked to one wallet (billing account), one wallet can pay for many classrooms, and you can set spending alarms.

Smart habits: give people only the keys they truly need, split risky jobs between two people so nobody can do everything alone, and put people in teams (groups) instead of handing out keys one by one.`,
    vi: `Hãy hình dung Google Cloud như một ngôi trường lớn. Cả trường là Organization. Bên trong có các khoa (Folder), trong mỗi khoa có các lớp học (Project), và trong mỗi lớp là bàn ghế, sách vở (Resource).

Để gọn gàng, mỗi app có một lớp riêng để thử nghiệm (Dev) và một lớp cho bản thật (Prod) — lộn xộn ở phòng này không làm hỏng phòng kia.

Quyền hạn giống tờ nội quy dán trên cửa: nếu thầy hiệu trưởng dán "học sinh được vào" lên cửa khoa, nó tự áp dụng cho mọi lớp bên trong, và bạn không thể gỡ riêng cho một lớp. Quyền chỉ cộng thêm, không bao giờ trừ bớt.

Về tiền: mỗi lớp gắn với một cái ví (billing account), một ví trả được cho nhiều lớp, và bạn đặt được chuông báo khi tiêu nhiều.

Thói quen khôn ngoan: chỉ đưa cho người ta đúng chìa khoá họ cần, chia việc nguy hiểm cho hai người để không ai làm được tất cả một mình, và xếp người vào nhóm (group) thay vì phát chìa từng người.`,
  },
  deepDive: {
    what: {
      en: "IAM (Identity and Access Management) controls WHO can do WHAT on WHICH resources in GCP, and the resource hierarchy organizes everything into four fixed levels: Organization at the root, then Folders, then Projects, then individual Resources. A Project groups resources, a Folder groups projects (often per department), and the Organization is the top owner of everything. Billing accounts sit alongside this hierarchy to pay for the resources a project consumes.",
      vi: "IAM (Identity and Access Management) kiểm soát AI được làm GÌ trên tài nguyên NÀO trong GCP, và resource hierarchy tổ chức mọi thứ thành bốn cấp cố định: Organization ở gốc, rồi Folder, rồi Project, rồi từng Resource. Project nhóm tài nguyên, Folder nhóm các project (thường theo phòng ban), và Organization là chủ cao nhất của tất cả. Billing account đi kèm phân cấp này để trả tiền cho tài nguyên mà project tiêu thụ.",
    },
    why: {
      en: "Without a clear hierarchy and least-privilege IAM, everyone would have access to everything, and a mistake in test could destroy production. Separating projects per environment isolates failures and lets you grant developers full access to Dev while locking down Prod. Setting policies high in the hierarchy (folder/org) and using groups makes access management scalable instead of binding roles to each person one by one.",
      vi: "Nếu không có phân cấp rõ ràng và IAM least-privilege, ai cũng truy cập được mọi thứ, và một lỗi ở test có thể phá hỏng production. Tách project theo môi trường giúp cô lập sự cố và cho phép cấp dev toàn quyền ở Dev còn khoá chặt Prod. Đặt policy ở cấp cao (folder/org) và dùng group giúp quản lý truy cập mở rộng được, thay vì gắn role cho từng người một.",
    },
    when: {
      en: "Use separate projects (one per app per environment) when you need isolation between Dev/Prod or between departments; use folders to group projects per department and apply broad policies. Use groups whenever you want easy user management, and separation of duties for sensitive tasks. Do NOT try to deny at a lower level a permission granted higher up — that is impossible because effective policy is the union of all ancestors.",
      vi: "Dùng project riêng (một project mỗi app mỗi môi trường) khi cần cô lập Dev/Prod hoặc giữa các phòng ban; dùng folder để nhóm project theo phòng ban và áp policy rộng. Dùng group khi muốn quản lý user dễ dàng, và separation of duties cho tác vụ nhạy cảm. KHÔNG cố từ chối ở cấp dưới một permission đã cấp ở cấp trên — điều đó bất khả thi vì policy hiệu lực là hợp của mọi cấp trên.",
    },
    how: {
      en: "Set IAM policies at any level with commands like gcloud resource-manager folders add-iam-policy-binding or gcloud projects add-iam-policy-binding, preferring predefined roles and group members. Link each project to exactly one billing account with gcloud billing projects link, then set budgets/alerts (defaults 50/90/100%) and export billing to BigQuery (for analysis) or Cloud Storage (for archive). For corporate login, federate Active Directory / Azure AD via Cloud Identity using SAML to enable SSO.",
      vi: "Đặt IAM policy ở bất kỳ cấp nào bằng lệnh như gcloud resource-manager folders add-iam-policy-binding hoặc gcloud projects add-iam-policy-binding, ưu tiên predefined role và member là group. Liên kết mỗi project với đúng một billing account bằng gcloud billing projects link, rồi đặt budget/alert (mặc định 50/90/100%) và xuất billing sang BigQuery (để phân tích) hoặc Cloud Storage (để lưu trữ). Để đăng nhập doanh nghiệp, federate Active Directory / Azure AD qua Cloud Identity dùng SAML để bật SSO.",
    },
    examples: [
      { en: "Two apps each needing Dev and Prod with full isolation: create four projects (A1-Dev, A1-Prod, A2-Dev, A2-Prod).", vi: "Hai app mỗi app cần Dev và Prod với cô lập hoàn toàn: tạo bốn project (A1-Dev, A1-Prod, A2-Dev, A2-Prod)." },
      { en: "Deploying an App Engine version and shifting traffic must need two people: App Engine Deployer (deploy) vs Service Admin (shift traffic) — separation of duties.", vi: "Deploy phiên bản App Engine và chuyển traffic phải cần hai người: App Engine Deployer (deploy) vs Service Admin (chuyển traffic) — separation of duties." },
      { en: "You need SQL-like analysis of detailed billing data: export billing to BigQuery, not Cloud Storage.", vi: "Cần phân tích kiểu SQL trên dữ liệu billing chi tiết: xuất billing sang BigQuery, không phải Cloud Storage." },
      { en: "Employees should log in with existing corporate Azure AD credentials: federate via Cloud Identity over SAML for SSO.", vi: "Nhân viên đăng nhập bằng danh tính Azure AD doanh nghiệp sẵn có: federate qua Cloud Identity bằng SAML để SSO." },
      { en: "A permission was granted at the folder level and you want to revoke it for one project: impossible — effective policy is the union of all ancestors.", vi: "Một permission cấp ở folder và bạn muốn thu hồi cho một project: bất khả thi — policy hiệu lực là hợp của mọi cấp trên." },
    ],
  },
  objectives: [
    { en: "Describe the Organization → Folder → Project → Resource hierarchy and the 'one project per app per env' recommendation.", vi: "Mô tả phân cấp Organization → Folder → Project → Resource và khuyến nghị 'một project mỗi app mỗi môi trường'." },
    { en: "Explain IAM policy inheritance (union, transitive, can't deny lower what's granted higher).", vi: "Giải thích kế thừa IAM policy (hợp, bắc cầu, không thể từ chối ở dưới điều đã cấp ở trên)." },
    { en: "Explain billing accounts, budgets/alerts, and billing exports (BigQuery vs Cloud Storage).", vi: "Giải thích billing account, budget/alert, và xuất billing (BigQuery vs Cloud Storage)." },
    { en: "List IAM best practices (least privilege, separation of duties, monitoring, groups).", vi: "Liệt kê thực hành tốt IAM (least privilege, separation of duties, giám sát, group)." },
    { en: "Identify member types and how external identities federate via Cloud Identity.", vi: "Nhận diện loại member và cách danh tính ngoài liên kết qua Cloud Identity." },
  ],
  keyConcepts: [
    { term: "Resource hierarchy", en: "Organization (root) → Folder → Project → Resources. Folders group projects (e.g. per department / shared); projects group resources. Free-trial accounts have no org/folders, only projects.", vi: "Organization (gốc) → Folder → Project → Resources. Folder nhóm project (vd theo phòng ban / dùng chung); project nhóm tài nguyên. Tài khoản free-trial không có org/folder, chỉ project." },
    { term: "One project per app per env", en: "Recommended: separate projects for Dev/Prod of each app for isolation. Lets you give devs full access to Dev and restrict Prod to operations.", vi: "Khuyến nghị: tách project Dev/Prod cho mỗi app để cô lập. Cho phép cấp dev toàn quyền ở Dev và hạn chế Prod cho operations." },
    { term: "Policy inheritance", en: "IAM policies can be set at org/folder/project/resource. Resources inherit ALL ancestor policies; effective policy = UNION. Inheritance is transitive; you canNOT restrict (deny) at a lower level a permission granted at a higher level.", vi: "IAM policy có thể đặt ở org/folder/project/resource. Tài nguyên kế thừa MỌI policy cấp trên; policy hiệu lực = HỢP. Kế thừa có tính bắc cầu; KHÔNG thể hạn chế (deny) ở cấp dưới một permission đã cấp ở cấp trên." },
    { term: "Billing account", en: "Holds payment details. Every project with active resources needs exactly ONE billing account; a billing account can serve MANY projects. Types: self-serve (auto-pay card/bank) vs invoiced (large enterprises). Can have multiple per org.", vi: "Chứa chi tiết thanh toán. Mỗi project có tài nguyên cần đúng MỘT billing account; một billing account phục vụ NHIỀU project. Loại: self-serve (tự trả thẻ/ngân hàng) vs invoiced (doanh nghiệp lớn). Có thể nhiều billing account mỗi org." },
    { term: "Budgets, alerts & exports", en: "Set a budget + alert thresholds (defaults 50/90/100%); email billing admins/users, optionally publish to Pub/Sub. Export billing data: BigQuery (analyze with queries) or Cloud Storage / File Export (archive). Both export types are exam-relevant.", vi: "Đặt budget + ngưỡng alert (mặc định 50/90/100%); email tới billing admin/user, tuỳ chọn gửi Pub/Sub. Xuất dữ liệu billing: BigQuery (phân tích bằng truy vấn) hoặc Cloud Storage / File Export (lưu trữ). Cả hai loại export đều liên quan đề thi." },
    { term: "IAM best practices", en: "Least privilege (avoid basic roles, prefer predefined); least-privilege & per-app service accounts; separation of duties (e.g. App Engine Deployer can deploy but not shift traffic; Service Admin shifts traffic but can't deploy); constant monitoring of audit logs (archive to Cloud Storage); use GROUPS.", vi: "Least privilege (tránh basic role, ưu tiên predefined); service account quyền tối thiểu & theo từng app; separation of duties (vd App Engine Deployer deploy được nhưng không chuyển traffic; Service Admin chuyển traffic nhưng không deploy); giám sát liên tục audit log (lưu trữ ở Cloud Storage); dùng GROUP." },
    { term: "Member / identity types", en: "Google account (person), service account (app), Google group (collection, own email), Google Workspace domain (enterprise collaboration), and federated external identities via Cloud Identity.", vi: "Google account (người), service account (app), Google group (tập hợp, có email riêng), Google Workspace domain (cộng tác doanh nghiệp), và danh tính ngoài liên kết qua Cloud Identity." },
    { term: "Super admin", en: "The account that created the org (Owner). Has access to everything across org/folders/projects.", vi: "Tài khoản tạo ra org (Owner). Có quyền truy cập mọi thứ trên org/folder/project." },
    { term: "Cloud Identity & federation", en: "Cloud Identity is a unified identity/access/endpoint management platform. Link Google Workspace, or FEDERATE an external IdP (Active Directory / Azure AD) via SAML (e.g. Google Cloud Directory Sync + ADFS) to enable SSO with corporate credentials.", vi: "Cloud Identity là nền tảng quản lý danh tính/truy cập/endpoint hợp nhất. Liên kết Google Workspace, hoặc FEDERATE một IdP ngoài (Active Directory / Azure AD) qua SAML (vd Google Cloud Directory Sync + ADFS) để bật SSO bằng danh tính doanh nghiệp." },
  ],
  handsOn: [
    { en: "View the hierarchy (org → folders → projects) and manage resources.", vi: "Xem phân cấp (org → folder → project) và quản lý tài nguyên.", cmd: "gcloud organizations list\ngcloud resource-manager folders list --organization=ORG_ID\ngcloud projects list" },
    { en: "Set an IAM policy at the FOLDER level (children inherit it).", vi: "Đặt IAM policy ở cấp FOLDER (con kế thừa).", cmd: "gcloud resource-manager folders add-iam-policy-binding FOLDER_ID \\\n  --member='group:devs@example.com' --role='roles/viewer'" },
    { en: "Link a project to a billing account.", vi: "Liên kết project với billing account.", cmd: "gcloud billing projects link MY_PROJECT --billing-account=XXXXXX-XXXXXX-XXXXXX" },
    { en: "Add a user via an IAM policy binding (prefer groups in real life).", vi: "Thêm user qua IAM policy binding (thực tế nên dùng group).", cmd: "gcloud projects add-iam-policy-binding MY_PROJECT \\\n  --member='group:operations@example.com' --role='roles/editor'" },
    { en: "Note: budgets/alerts and billing exports (BigQuery / Cloud Storage) are set in Console → Billing.", vi: "Lưu ý: budget/alert và xuất billing (BigQuery / Cloud Storage) đặt ở Console → Billing.", cmd: "# Console → Billing → Budgets & alerts / Billing export" },
  ],
  examTips: [
    { en: "Hierarchy is fixed: Organization → Folder → Project → Resource. 'isolate environments / departments' → separate projects (one per app per env), folders per department. Apply broad policies high (folder/org), narrow ones low (project/resource).", vi: "Phân cấp cố định: Organization → Folder → Project → Resource. 'cô lập môi trường / phòng ban' → tách project (một mỗi app mỗi env), folder theo phòng ban. Đặt policy rộng ở cao (folder/org), hẹp ở thấp (project/resource)." },
    { en: "Inheritance trap: effective policy = UNION of resource + all ancestors, transitive. You CANNOT deny at a lower level something granted higher up — grant carefully at the top.", vi: "Bẫy kế thừa: policy hiệu lực = HỢP của tài nguyên + mọi cấp trên, bắc cầu. KHÔNG thể từ chối ở cấp dưới điều đã cấp ở cấp trên — cẩn thận khi cấp ở cấp cao." },
    { en: "Billing: one billing account per project (but one account → many projects). Export to BigQuery = analyze with queries; export to Cloud Storage = archive. Budget alerts default 50/90/100%, can go to Pub/Sub.", vi: "Billing: một billing account mỗi project (nhưng một account → nhiều project). Export sang BigQuery = phân tích bằng truy vấn; export sang Cloud Storage = lưu trữ. Alert budget mặc định 50/90/100%, có thể gửi Pub/Sub." },
    { en: "Best-practice keywords: 'two people for a sensitive task' = separation of duties (App Engine Deployer vs Service Admin); 'easy user management' = groups; 'external auditor read-only' = Viewer (a rare OK use of a basic role); 'corporate AD/Azure AD login / SSO' = federation via Cloud Identity (SAML).", vi: "Từ khoá thực hành tốt: 'cần hai người cho tác vụ nhạy cảm' = separation of duties (App Engine Deployer vs Service Admin); 'quản lý user dễ' = group; 'auditor ngoài chỉ-đọc' = Viewer (trường hợp hiếm OK dùng basic role); 'đăng nhập AD/Azure AD doanh nghiệp / SSO' = federation qua Cloud Identity (SAML)." },
  ],
  mindmap: {
    en: `# IAM & Project Organization
## Hierarchy
- Organization (root, super admin)
- Folder (per department / shared)
- Project (groups resources)
- Resources
- One project per app per env (Dev/Prod isolation)
## Policy inheritance
- Set at org / folder / project / resource
- Effective = UNION of all ancestors
- Transitive; can't deny lower what's granted higher
## Billing
- 1 billing account per project (account → many projects)
- self-serve vs invoiced
- Budgets + alerts (50/90/100%, → Pub/Sub)
- Export: BigQuery (analyze) / Cloud Storage (archive)
## Best practices
- Least privilege (avoid basic, prefer predefined)
- Per-app least-privilege service accounts
- Separation of duties (Deployer vs Service Admin)
- Constant monitoring of audit logs
- Use groups
## Members
- Google account, service account, group
- Google Workspace domain
- Federation via Cloud Identity (AD / Azure AD, SAML → SSO)`,
    vi: `# IAM & Tổ chức Project
## Phân cấp
- Organization (gốc, super admin)
- Folder (theo phòng ban / dùng chung)
- Project (nhóm tài nguyên)
- Resources
- Một project mỗi app mỗi môi trường (cô lập Dev/Prod)
## Kế thừa policy
- Đặt ở org / folder / project / resource
- Hiệu lực = HỢP của mọi cấp trên
- Bắc cầu; không thể từ chối ở dưới điều đã cấp ở trên
## Billing
- 1 billing account mỗi project (account → nhiều project)
- self-serve vs invoiced
- Budget + alert (50/90/100%, → Pub/Sub)
- Export: BigQuery (phân tích) / Cloud Storage (lưu trữ)
## Thực hành tốt
- Least privilege (tránh basic, ưu tiên predefined)
- Service account quyền tối thiểu theo từng app
- Separation of duties (Deployer vs Service Admin)
- Giám sát liên tục audit log
- Dùng group
## Danh tính
- Google account, service account, group
- Google Workspace domain
- Federation qua Cloud Identity (AD / Azure AD, SAML → SSO)`,
  },
  comparison: {
    title: { en: "IAM Policy Levels & Billing Exports", vi: "Cấp đặt IAM Policy & Xuất Billing" },
    columns: [
      { en: "Topic", vi: "Chủ đề" },
      { en: "Option A", vi: "Lựa chọn A" },
      { en: "Option B / Notes", vi: "Lựa chọn B / Lưu ý" },
    ],
    rows: [
      { cells: [{ en: "Policy level", vi: "Cấp policy" }, { en: "Org / Folder = broad, inherited downward", vi: "Org / Folder = rộng, kế thừa xuống dưới" }, { en: "Project / Resource = narrow; effective = UNION", vi: "Project / Resource = hẹp; hiệu lực = HỢP" }] },
      { cells: [{ en: "Billing account type", vi: "Loại billing account" }, { en: "Self-serve (auto-pay card/bank)", vi: "Self-serve (tự trả thẻ/ngân hàng)" }, { en: "Invoiced (large enterprises)", vi: "Invoiced (doanh nghiệp lớn)" }] },
      { cells: [{ en: "Billing export", vi: "Xuất billing" }, { en: "BigQuery = analyze with queries", vi: "BigQuery = phân tích bằng truy vấn" }, { en: "Cloud Storage / File Export = archive", vi: "Cloud Storage / File Export = lưu trữ" }] },
      { cells: [{ en: "Identity source", vi: "Nguồn danh tính" }, { en: "Google Workspace domain (link)", vi: "Google Workspace domain (liên kết)" }, { en: "External IdP (AD/Azure AD) federated via Cloud Identity (SAML)", vi: "IdP ngoài (AD/Azure AD) liên kết qua Cloud Identity (SAML)" }] },
    ],
  },
  quiz: [
    {
      q: { en: "What is the correct GCP resource hierarchy, top to bottom?", vi: "Phân cấp tài nguyên GCP đúng từ trên xuống là gì?" },
      options: [
        { en: "Project → Folder → Organization → Resource", vi: "Project → Folder → Organization → Resource" },
        { en: "Organization → Folder → Project → Resource", vi: "Organization → Folder → Project → Resource" },
        { en: "Folder → Organization → Project → Resource", vi: "Folder → Organization → Project → Resource" },
        { en: "Organization → Project → Folder → Resource", vi: "Organization → Project → Folder → Resource" },
      ],
      answer: 1,
      explain: { en: "Organization (root) → Folder → Project → Resources. Folders group projects; projects group resources.", vi: "Organization (gốc) → Folder → Project → Resources. Folder nhóm project; project nhóm tài nguyên." },
    },
    {
      q: { en: "A permission is granted at the folder level. Can you deny it for one project inside that folder?", vi: "Một permission được cấp ở cấp folder. Bạn có thể từ chối nó cho một project trong folder đó không?" },
      options: [
        { en: "Yes, lower levels override higher ones", vi: "Có, cấp dưới ghi đè cấp trên" },
        { en: "No — effective policy is the union of all ancestors; you can't deny lower what's granted higher", vi: "Không — policy hiệu lực là hợp của mọi cấp trên; không thể từ chối ở dưới điều đã cấp ở trên" },
        { en: "Only if you delete the project", vi: "Chỉ khi xoá project" },
        { en: "Only for service accounts", vi: "Chỉ với service account" },
      ],
      answer: 1,
      explain: { en: "Inheritance is transitive and additive (union). A permission granted higher up can't be restricted lower down.", vi: "Kế thừa có tính bắc cầu và cộng dồn (hợp). Permission cấp ở trên không thể bị hạn chế ở dưới." },
    },
    {
      q: { en: "You want to deploy a new App Engine version and shift traffic to it, but no single person should do both. Which best practice applies?", vi: "Bạn muốn deploy phiên bản App Engine mới và chuyển traffic sang nó, nhưng không ai được làm cả hai. Thực hành tốt nào áp dụng?" },
      options: [
        { en: "Least privilege", vi: "Least privilege" },
        { en: "Separation of duties (Deployer vs Service Admin)", vi: "Separation of duties (Deployer vs Service Admin)" },
        { en: "Use groups", vi: "Dùng group" },
        { en: "Use basic roles", vi: "Dùng basic role" },
      ],
      answer: 1,
      explain: { en: "Separation of duties: App Engine Deployer can deploy but not shift traffic; Service Admin shifts traffic but can't deploy — two people required.", vi: "Separation of duties: App Engine Deployer deploy được nhưng không chuyển traffic; Service Admin chuyển traffic nhưng không deploy — cần hai người." },
    },
    {
      q: { en: "You need to analyze detailed billing data with SQL-like queries. Where should you export it?", vi: "Bạn cần phân tích dữ liệu billing chi tiết bằng truy vấn kiểu SQL. Nên xuất đi đâu?" },
      options: [
        { en: "Cloud Storage", vi: "Cloud Storage" },
        { en: "BigQuery", vi: "BigQuery" },
        { en: "Pub/Sub", vi: "Pub/Sub" },
        { en: "Cloud SQL", vi: "Cloud SQL" },
      ],
      answer: 1,
      explain: { en: "Export billing to BigQuery to analyze with queries; Cloud Storage / File Export is for archiving.", vi: "Xuất billing sang BigQuery để phân tích bằng truy vấn; Cloud Storage / File Export dùng để lưu trữ." },
    },
  ],
  flashcards: [
    { front: { en: "GCP resource hierarchy", vi: "Phân cấp tài nguyên GCP" }, back: { en: "Organization → Folder → Project → Resources", vi: "Organization → Folder → Project → Resources" } },
    { front: { en: "Effective IAM policy on a resource", vi: "IAM policy hiệu lực trên tài nguyên" }, back: { en: "Union of the resource's policy + all ancestors (transitive, additive)", vi: "Hợp của policy tài nguyên + mọi cấp trên (bắc cầu, cộng dồn)" } },
    { front: { en: "Billing account ↔ project", vi: "Billing account ↔ project" }, back: { en: "One billing account per project; one account can serve many projects", vi: "Một billing account mỗi project; một account phục vụ nhiều project" } },
    { front: { en: "Billing export targets", vi: "Đích xuất billing" }, back: { en: "BigQuery = analyze; Cloud Storage = archive", vi: "BigQuery = phân tích; Cloud Storage = lưu trữ" } },
    { front: { en: "Separation of duties example", vi: "Ví dụ separation of duties" }, back: { en: "App Engine Deployer (deploy) vs Service Admin (shift traffic)", vi: "App Engine Deployer (deploy) vs Service Admin (chuyển traffic)" } },
    { front: { en: "Why use groups in IAM?", vi: "Vì sao dùng group trong IAM?" }, back: { en: "Easy user management — add/remove people in the group, bind roles once", vi: "Quản lý user dễ — thêm/xoá người trong group, gắn role một lần" } },
    { front: { en: "Federation with AD / Azure AD", vi: "Federation với AD / Azure AD" }, back: { en: "Use Cloud Identity + SAML to enable SSO with corporate identities", vi: "Dùng Cloud Identity + SAML để bật SSO bằng danh tính doanh nghiệp" } },
  ],
};
