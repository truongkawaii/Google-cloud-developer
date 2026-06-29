import type { Section } from "../../types";

const SLIDE =
  "https://github.com/in28minutes/course-material/raw/main/14-google-certified-professional-cloud-developer/Course-Presentation-GoogleCloudProfessionalCloudDeveloper-v2.pdf";

export const s47: Section = {
  id: "47-going-advanced-with-google-compute-engine",
  number: "47",
  group: "compute",
  videoCount: 6,
  estMinutes: 42,
  slideNotes: [
    { topic: { en: "Machine family naming (e2-standard-4)", vi: "Cách đặt tên machine family (e2-standard-4)" }, detail: { en: "Decode it as <family>-<config>-<vCPUs>: 'e2' is the family, 'standard' the config type, '4' the vCPU count. Memory per vCPU varies by config: standard ~4 GB, highmem ~8 GB, highcpu ~1 GB.", vi: "Đọc theo dạng <family>-<config>-<vCPUs>: 'e2' là family, 'standard' là loại cấu hình, '4' là số vCPU. Bộ nhớ mỗi vCPU khác nhau theo config: standard ~4 GB, highmem ~8 GB, highcpu ~1 GB." } },
    { topic: { en: "Choosing a machine family by workload", vi: "Chọn machine family theo workload" }, detail: { en: "General purpose (E, N) for balanced web/dev; Memory optimized (M, X) for in-memory DBs/analytics; Compute optimized (C, H) for CPU-intensive batch/simulation; Storage optimized (Z) for high disk I/O; Accelerator optimized (A, G) for GPU/TPU AI/ML.", vi: "General purpose (E, N) cho web/dev cân bằng; Memory optimized (M, X) cho in-memory DB/analytics; Compute optimized (C, H) cho batch/mô phỏng nặng CPU; Storage optimized (Z) cho disk I/O cao; Accelerator optimized (A, G) cho GPU/TPU AI/ML." } },
    { topic: { en: "Three IP address types", vi: "Ba loại địa chỉ IP" }, detail: { en: "Internal IP is permanent within the VPC and free. External ephemeral IP is internet-reachable but can change on stop/restart. External static IP is permanent and reservable — but if reserved and NOT attached to a resource, it is charged at a HIGHER rate than when in use.", vi: "Internal IP cố định trong VPC và miễn phí. External ephemeral IP truy cập được từ internet nhưng có thể đổi khi stop/restart. External static IP cố định và đặt trước được — nhưng nếu đặt trước mà KHÔNG gắn vào tài nguyên thì bị tính phí CAO HƠN khi đang dùng." } },
    { topic: { en: "Startup script vs Custom Image vs Instance Template", vi: "Startup script vs Custom Image vs Instance Template" }, detail: { en: "Startup script bootstraps software each boot (but adds boot time). Custom Image pre-installs everything to cut launch time and harden security (best practice: prefer it over startup scripts). Instance Template stores a full reusable VM config (machine type, image, labels, scripts) and is immutable — copy to change it.", vi: "Startup script cài phần mềm mỗi lần boot (nhưng tăng thời gian boot). Custom Image cài sẵn mọi thứ để giảm thời gian khởi động và tăng bảo mật (best practice: ưu tiên hơn startup script). Instance Template lưu cấu hình VM tái dùng đầy đủ (machine type, image, label, script) và bất biến — phải copy để sửa." } },
    { topic: { en: "Three discount models for VMs", vi: "Ba mô hình giảm giá cho VM" }, detail: { en: "Sustained Use Discounts apply automatically (no commitment) when a VM runs >25% of a billing month. Committed Use Discounts need a 1- or 3-year commitment for predictable workloads. Spot VMs use spare capacity at up to 80%+ off but can be reclaimed with a 30-second warning — only for fault-tolerant, non-urgent jobs.", vi: "Sustained Use Discount tự áp dụng (không cam kết) khi VM chạy >25% tháng tính phí. Committed Use Discount cần cam kết 1 hoặc 3 năm cho workload dự đoán được. Spot VM dùng dung lượng dư với giảm tới 80%+ nhưng có thể bị thu hồi với cảnh báo 30 giây — chỉ cho job chịu lỗi, không gấp." } },
    { topic: { en: "Spot VM restrictions", vi: "Hạn chế của Spot VM" }, detail: { en: "Spot VMs have dynamic pricing, no SLA, are not always available, cannot migrate to regular VMs, and free-tier credits do not apply. Charged per-second after the first minute. Never use for time-sensitive or critical backend APIs.", vi: "Spot VM có giá động, không SLA, không phải lúc nào cũng sẵn sàng, không thể chuyển thành VM thường và không áp dụng credit free-tier. Tính phí theo giây sau phút đầu. Đừng bao giờ dùng cho API backend quan trọng hoặc nhạy cảm về thời gian." } },
    { topic: { en: "Billing for stopped VMs", vi: "Tính phí khi VM đã stop" }, detail: { en: "A stopped VM incurs NO compute charges, but you still pay for attached storage (disks, etc.). To change a machine type you must stop the VM first — it cannot be changed while running.", vi: "VM đã stop KHÔNG bị tính phí compute, nhưng vẫn phải trả tiền storage gắn kèm (disk, v.v.). Để đổi machine type phải stop VM trước — không thể đổi khi đang chạy." } },
    { topic: { en: "Resource scope of Compute Engine objects", vi: "Phạm vi tài nguyên của đối tượng Compute Engine" }, detail: { en: "VM instances are ZONAL (and project-scoped); instance templates are regional or global; images are regional or multi-regional. Machine type availability and pricing vary by region.", vi: "VM instance ở cấp ZONE (và thuộc project); instance template ở cấp region hoặc global; image ở cấp region hoặc multi-region. Sẵn có và giá của machine type khác nhau theo region." } },
    { topic: { en: "Internal DNS names for VM-to-VM communication", vi: "Tên Internal DNS để VM giao tiếp" }, detail: { en: "VMs in the same VPC can talk via internal DNS names instead of IPs. Zonal DNS format is VM_NAME.ZONE.c.PROJECT_ID.internal (e.g. my-first-vm.us-central1-a.c.my-project-id.internal), assigned automatically at creation.", vi: "VM trong cùng VPC có thể giao tiếp qua tên internal DNS thay vì IP. Dạng zonal DNS là VM_NAME.ZONE.c.PROJECT_ID.internal (vd my-first-vm.us-central1-a.c.my-project-id.internal), cấp tự động khi tạo." } },
    { topic: { en: "Custom Machine Types & Sole-Tenant Nodes", vi: "Custom Machine Type & Sole-Tenant Node" }, detail: { en: "When predefined types don't fit, Custom Machine Types let you tune vCPUs/memory/GPUs (only in E, N, G series). For host-level isolation (PCI-DSS/HIPAA/FedRAMP compliance or per-core BYOL licensing), use Sole-Tenant Nodes — a whole physical host dedicated to one customer, placed via affinity labels.", vi: "Khi loại định sẵn không phù hợp, Custom Machine Type cho phép tinh chỉnh vCPU/bộ nhớ/GPU (chỉ trong dòng E, N, G). Để cô lập cấp host (tuân thủ PCI-DSS/HIPAA/FedRAMP hoặc license BYOL theo core), dùng Sole-Tenant Node — cả host vật lý dành riêng một khách hàng, đặt qua affinity label." } },
    { topic: { en: "Live Migration & Availability Policy", vi: "Live Migration & Availability Policy" }, detail: { en: "Live Migration moves a running VM to another host in the same zone during planned maintenance without changing its properties — but it is NOT supported for GPU-attached or Spot VMs. The Availability Policy controls 'on host maintenance' (Migrate default, or Terminate) and 'automatic restart' after non-user-initiated failures.", vi: "Live Migration di chuyển VM đang chạy sang host khác trong cùng zone khi bảo trì theo lịch mà không đổi thuộc tính — nhưng KHÔNG hỗ trợ VM gắn GPU hoặc Spot VM. Availability Policy điều khiển 'on host maintenance' (Migrate mặc định, hoặc Terminate) và 'automatic restart' sau lỗi không do người dùng." } },
    { topic: { en: "Managing disks/images via gcloud", vi: "Quản lý disk/image qua gcloud" }, detail: { en: "Use 'gcloud compute disks create/resize/snapshot' (disks can only be resized larger, never smaller). Custom images are created from a disk, snapshot, or another image; deprecate old ones with 'gcloud compute images deprecate' and specify replacements. Machine Images capture a whole VM via 'gcloud compute machine-images create --source-instance'.", vi: "Dùng 'gcloud compute disks create/resize/snapshot' (disk chỉ tăng kích thước, không giảm). Custom image tạo từ disk, snapshot hoặc image khác; deprecate image cũ bằng 'gcloud compute images deprecate' và chỉ định bản thay thế. Machine Image chụp cả VM qua 'gcloud compute machine-images create --source-instance'." } },
    { topic: { en: "OS licensing models", vi: "Mô hình license OS" }, detail: { en: "OS licenses come as Free, On-demand/PAYG (Google charges by usage, varies by OS), or BYOL/BYOS (reuse a prior vendor agreement, with many constraints). Recommendation: use an existing valid license, then shift to PAYG afterward.", vi: "License OS gồm Free, On-demand/PAYG (Google tính theo dùng, khác nhau theo OS), hoặc BYOL/BYOS (tái dùng thoả thuận trước với vendor, nhiều ràng buộc). Khuyến nghị: dùng license hợp lệ hiện có, sau đó chuyển sang PAYG." } },
  ],
  scenarios: [
    { situation: { en: "How does authentication for Windows VMs differ from Linux VMs?", vi: "Xác thực cho VM Windows khác VM Linux thế nào?" }, answer: { en: "Windows = username/password; Linux = SSH keys", vi: "Windows = username/password; Linux = SSH key" }, why: { en: "Windows VMs authenticate with a username/password combination, while Linux VMs typically use SSH keys for secure access.", vi: "VM Windows xác thực bằng cặp username/password, còn VM Linux thường dùng SSH key để truy cập an toàn." } },
    { situation: { en: "What is the problem with metadata-managed SSH keys, and who should use them?", vi: "Vấn đề của SSH key quản lý bằng metadata là gì, và ai nên dùng?" }, answer: { en: "Manual key upload, messy at scale — only for very small teams", vi: "Phải tự upload key, rối khi quy mô lớn — chỉ cho đội rất nhỏ" }, why: { en: "Each user must manually upload their public key to project/instance metadata, which becomes messy for large teams. It is recommended only for very small teams with simple needs.", vi: "Mỗi người phải tự upload public key vào metadata project/instance, rất rối với đội lớn. Chỉ nên dùng cho đội rất nhỏ với nhu cầu đơn giản." } },
    { situation: { en: "Which SSH approach gives automatic lifecycle management as members join or leave?", vi: "Cách SSH nào tự quản vòng đời khi thành viên vào/ra?" }, answer: { en: "OS Login", vi: "OS Login" }, why: { en: "With OS Login your Google/enterprise identity is linked to Linux access, so revoking IAM immediately revokes SSH — no stale keys to clean up.", vi: "Với OS Login, định danh Google/doanh nghiệp gắn với truy cập Linux, nên thu hồi IAM là thu hồi SSH ngay — không còn key cũ phải dọn." } },
    { situation: { en: "Recommended way to manage SSH access across a large organization?", vi: "Cách khuyến nghị để quản truy cập SSH trên một tổ chức lớn?" }, answer: { en: "OS Login with IAM groups", vi: "OS Login cùng nhóm IAM" }, why: { en: "Use OS Login (no keys in metadata) and grant access via IAM groups, so you only add/remove users from a group to manage SSH at scale.", vi: "Dùng OS Login (không để key trong metadata) và cấp quyền qua nhóm IAM, nên chỉ cần thêm/bớt người trong nhóm là quản được SSH ở quy mô lớn." } },
  ],
  slideLink: SLIDE,
  title: {
    en: "Going Advanced with Google Compute Engine",
    vi: "Đi sâu với Google Compute Engine",
  },
  summary: {
    en: "Advanced Compute Engine topics. Metadata = additional key-value pairs attached to VMs, set at project level (applies to all VMs) or instance level. Startup script, shutdown script and SSH keys are all stored as metadata on the metadata server. A shutdown script runs (best effort, as root) before a VM is stopped/terminated/restarted, useful for cleanup or exporting logs. To troubleshoot a failed VM startup: check quota errors, a full boot disk, the serial port output (system-level logs from BIOS/bootloader/kernel), and whether the disk has a valid file system (attach it to another VM). SSH access for Linux VMs comes in four options — console SSH (quick browser troubleshooting), gcloud SSH (frequent CLI access), metadata-managed keys (small teams), and OS Login (large organizations, ties Google/enterprise identity to Linux access with central IAM control). Windows VMs use username/password. Other features: VM Manager (patch/OS/package management for fleets), VM Instance Insights / Recommender, Delete Protection, and Confidential VM (encryption in use).",
    vi: "Các chủ đề Compute Engine nâng cao. Metadata = các cặp key-value gắn thêm vào VM, đặt ở cấp project (áp dụng mọi VM) hoặc cấp instance. Startup script, shutdown script và SSH key đều lưu dưới dạng metadata trên metadata server. Shutdown script chạy (best effort, dưới quyền root) trước khi VM bị stop/terminate/restart, dùng để dọn dẹp hoặc export log. Để khắc phục VM không khởi động được: kiểm tra lỗi quota, boot disk đầy, serial port output (log cấp hệ thống từ BIOS/bootloader/kernel), và xem disk có file system hợp lệ không (gắn nó vào VM khác). Truy cập SSH cho VM Linux có bốn lựa chọn — console SSH (khắc phục nhanh qua trình duyệt), gcloud SSH (truy cập CLI thường xuyên), metadata-managed keys (đội nhỏ) và OS Login (tổ chức lớn, gắn định danh Google/doanh nghiệp với truy cập Linux, quản lý tập trung bằng IAM). VM Windows dùng username/password. Tính năng khác: VM Manager (quản lý patch/OS/gói cho fleet), VM Instance Insights / Recommender, Delete Protection và Confidential VM (mã hoá khi đang dùng).",
  },
  simpleExplain: {
    en: `A virtual machine (VM) is like a rented computer in Google's data center. This lesson is about the extra tricks for running it well.
Metadata is like a sticky note attached to the machine that tells it things, such as a startup script (do this when you turn on) or a shutdown script (clean up before you turn off).
If a machine won't boot up, you check a few things first: did you run out of allowance (quota), is the disk full, what do the early boot logs (serial port) say, and is the disk even readable.
The biggest idea is how people log in to a Linux machine. For a tiny team, each person can paste their own key. But for a big company, OS Login is best: it links logging in to your work account, so the moment someone leaves the company and their account is turned off, they instantly lose access too, with no leftover keys to chase down.
Windows machines are different, they just use a username and password.`,
    vi: `Một máy ảo (VM) giống như một chiếc máy tính thuê trong trung tâm dữ liệu của Google. Bài này nói về các mẹo nâng cao để chạy nó cho tốt.
Metadata giống tờ giấy nhớ dán lên máy để báo cho nó vài thứ, ví dụ startup script (bật lên thì làm việc này) hay shutdown script (dọn dẹp trước khi tắt).
Nếu máy không khởi động được, bạn kiểm tra vài thứ trước: có hết hạn mức (quota) không, ổ đĩa có đầy không, log lúc mới bật (serial port) nói gì, và ổ đĩa có còn đọc được không.
Ý quan trọng nhất là cách mọi người đăng nhập vào máy Linux. Đội nhỏ thì mỗi người tự dán chìa khoá của mình. Nhưng công ty lớn thì OS Login là tốt nhất: nó gắn việc đăng nhập với tài khoản công ty, nên ngay khi ai đó nghỉ việc và tài khoản bị khoá, họ mất quyền vào máy ngay lập tức, không còn chìa khoá thừa nào phải đi dọn.
Máy Windows thì khác, chỉ cần tên đăng nhập và mật khẩu.`,
  },
  deepDive: {
    what: {
      en: "This lesson covers advanced Compute Engine operations: VM metadata (key-value pairs on the metadata server holding startup/shutdown scripts and SSH keys), shutdown scripts, how to troubleshoot a VM that will not boot, and the four ways to give SSH access to Linux VMs (console SSH, gcloud SSH, metadata-managed keys, OS Login). It also touches VM Manager, Instance Insights, Delete Protection and Confidential VM.",
      vi: "Bài này nói về vận hành Compute Engine nâng cao: metadata VM (cặp key-value trên metadata server chứa startup/shutdown script và SSH key), shutdown script, cách khắc phục VM không khởi động được, và bốn cách cấp quyền SSH cho VM Linux (console SSH, gcloud SSH, metadata-managed keys, OS Login). Cũng đề cập VM Manager, Instance Insights, Delete Protection và Confidential VM.",
    },
    why: {
      en: "Running VMs at scale needs more than just creating them: you must configure them on boot, clean up before shutdown, diagnose failures, and control who can log in securely. Metadata gives a uniform place for scripts and config; OS Login solves the painful problem of managing SSH keys for many people; serial port output is often the only way to see why a VM never finished booting.",
      vi: "Chạy VM ở quy mô lớn cần hơn là chỉ tạo chúng: bạn phải cấu hình lúc boot, dọn dẹp trước khi tắt, chẩn đoán lỗi, và kiểm soát ai được đăng nhập một cách an toàn. Metadata cho một nơi thống nhất để chứa script và cấu hình; OS Login giải quyết bài toán khó là quản lý SSH key cho nhiều người; serial port output thường là cách duy nhất để thấy vì sao VM không boot xong.",
    },
    when: {
      en: "Use a startup script for per-boot setup and a shutdown script (best-effort, runs as root) for cleanup before stop. When a VM fails to start, check quota, a full boot disk, serial port output, and whether the disk has a valid file system. For SSH: console SSH for quick browser fixes, gcloud SSH for frequent CLI use, metadata keys only for tiny teams, and OS Login for large organizations. Windows VMs do not use SSH keys at all — they use username/password.",
      vi: "Dùng startup script cho cấu hình mỗi lần boot và shutdown script (best-effort, chạy bằng root) để dọn dẹp trước khi stop. Khi VM không khởi động, kiểm tra quota, boot disk đầy, serial port output, và xem disk có file system hợp lệ không. Với SSH: console SSH để sửa nhanh qua trình duyệt, gcloud SSH cho dùng CLI thường xuyên, metadata key chỉ cho đội rất nhỏ, và OS Login cho tổ chức lớn. VM Windows không dùng SSH key — chúng dùng username/password.",
    },
    how: {
      en: "Set metadata at project or instance level (gcloud compute project-info add-metadata / instances add-metadata). Enable OS Login with enable-oslogin=true and grant roles/compute.osLogin (or osAdminLogin); revoking the IAM role immediately revokes SSH. Turn on serial port logging with serial-port-logging-enable=true and read it with gcloud compute instances get-serial-port-output. For Windows use gcloud compute reset-windows-password.",
      vi: "Đặt metadata ở cấp project hoặc instance (gcloud compute project-info add-metadata / instances add-metadata). Bật OS Login với enable-oslogin=true và cấp roles/compute.osLogin (hoặc osAdminLogin); thu hồi role IAM là thu hồi SSH ngay. Bật ghi serial port với serial-port-logging-enable=true và đọc bằng gcloud compute instances get-serial-port-output. Với Windows dùng gcloud compute reset-windows-password.",
    },
    examples: [
      { en: "A startup script installs nginx on every boot, while a shutdown script flushes the app's logs to Cloud Storage before the VM stops.", vi: "Một startup script cài nginx mỗi lần boot, còn một shutdown script đẩy log của app lên Cloud Storage trước khi VM stop." },
      { en: "A VM hangs at boot; the team reads its serial port output and finds the boot disk is 100% full.", vi: "Một VM treo lúc boot; đội đọc serial port output và phát hiện boot disk đầy 100%." },
      { en: "A 500-person company enables OS Login and grants SSH via an IAM group, so a departing employee loses access the moment their account is disabled.", vi: "Một công ty 500 người bật OS Login và cấp SSH qua một nhóm IAM, nên nhân viên nghỉ mất quyền ngay khi tài khoản bị khoá." },
      { en: "A two-person side project uses metadata-managed keys because each person can just paste their own public key.", vi: "Một dự án phụ hai người dùng metadata-managed keys vì mỗi người chỉ cần dán public key của mình." },
      { en: "An admin uses gcloud compute reset-windows-password to get the login for a Windows VM, which does not accept SSH keys.", vi: "Một admin dùng gcloud compute reset-windows-password để lấy thông tin đăng nhập cho một VM Windows, vốn không nhận SSH key." },
    ],
  },
  objectives: [
    { en: "Explain VM metadata, project vs instance level, and the metadata server.", vi: "Giải thích metadata VM, cấp project vs instance, và metadata server." },
    { en: "Describe what a shutdown script does and its best-effort, root-run nature.", vi: "Mô tả shutdown script làm gì và tính chất best-effort, chạy bằng root." },
    { en: "List the four checks to troubleshoot a VM that fails to start.", vi: "Liệt kê bốn việc cần kiểm tra khi VM không khởi động được." },
    { en: "Compare the four Linux SSH access options and when to use each.", vi: "So sánh bốn lựa chọn truy cập SSH cho Linux và khi nào dùng." },
    { en: "Justify OS Login for large organizations (identity-based, central IAM, auto lifecycle).", vi: "Lý giải vì sao OS Login phù hợp tổ chức lớn (theo định danh, IAM tập trung, tự quản vòng đời)." },
    { en: "Recognize other GCE features: VM Manager, VM Instance Insights, Delete Protection, Confidential VM.", vi: "Nhận diện các tính năng GCE khác: VM Manager, VM Instance Insights, Delete Protection, Confidential VM." },
  ],
  keyConcepts: [
    { term: "Metadata", en: "Key-value pairs attached to VMs, stored on the metadata server. Holds startup script, shutdown script, SSH keys, and app config. Set at project level (all VMs) or instance level.", vi: "Cặp key-value gắn vào VM, lưu trên metadata server. Chứa startup script, shutdown script, SSH key và cấu hình app. Đặt ở cấp project (mọi VM) hoặc cấp instance." },
    { term: "Shutdown script", en: "Runs before a VM is stopped/terminated/restarted, as root (Linux) / system (Windows). For cleanup or exporting logs. Stored as metadata. Best-effort only — may not run on a crash.", vi: "Chạy trước khi VM bị stop/terminate/restart, dưới root (Linux) / system (Windows). Để dọn dẹp hoặc export log. Lưu dạng metadata. Chỉ best-effort — có thể không chạy khi crash." },
    { term: "Serial port output", en: "Each VM has 4 virtual serial ports capturing system-level logs (BIOS, bootloader, kernel). Enable via metadata serial-port-logging-enable=true to send to Cloud Logging; great for startup/crash troubleshooting.", vi: "Mỗi VM có 4 serial port ảo ghi log cấp hệ thống (BIOS, bootloader, kernel). Bật qua metadata serial-port-logging-enable=true để gửi vào Cloud Logging; rất hữu ích để chẩn đoán lỗi khởi động/crash." },
    { term: "VM startup troubleshooting", en: "Check: (1) quota errors, (2) boot disk full, (3) serial port output, (4) valid file system (attach boot disk as data disk to another VM).", vi: "Kiểm tra: (1) lỗi quota, (2) boot disk đầy, (3) serial port output, (4) file system hợp lệ (gắn boot disk làm data disk vào VM khác)." },
    { term: "Console SSH", en: "Click SSH in the Cloud Console; Compute Engine creates a TEMPORARY key pair added to instance metadata. Best for quick browser troubleshooting.", vi: "Bấm SSH trong Cloud Console; Compute Engine tạo cặp khoá TẠM thêm vào instance metadata. Hợp khắc phục nhanh qua trình duyệt." },
    { term: "gcloud SSH", en: "gcloud compute ssh creates a PERSISTENT key pair stored locally; public key goes to project metadata and is reused. Best for frequent CLI access.", vi: "gcloud compute ssh tạo cặp khoá LÂU DÀI lưu cục bộ; public key đưa vào project metadata và dùng lại. Hợp truy cập CLI thường xuyên." },
    { term: "Metadata-managed keys", en: "Users upload their OWN public SSH key to project/instance metadata. Recommended only for small teams — gets messy at scale.", vi: "Người dùng tự upload public SSH key vào project/instance metadata. Chỉ nên dùng cho đội nhỏ — rối khi quy mô lớn." },
    { term: "OS Login", en: "Enable via metadata enable-oslogin=true. Your Google/enterprise identity becomes your Linux identity; access controlled centrally by IAM. Revoke IAM = revoke SSH. Needs roles compute.osLogin / compute.osAdminLogin. Best for large orgs; no per-user key management.", vi: "Bật qua metadata enable-oslogin=true. Định danh Google/doanh nghiệp trở thành định danh Linux; quản lý tập trung bằng IAM. Thu hồi IAM = thu hồi SSH. Cần role compute.osLogin / compute.osAdminLogin. Hợp tổ chức lớn; không phải quản khoá theo từng người." },
    { term: "VM Manager", en: "Suite of tools to manage OS/software for large VM fleets (Windows & Linux): on-demand/scheduled patching, OS inventory, install/remove/auto-update packages.", vi: "Bộ công cụ quản lý OS/phần mềm cho fleet VM lớn (Windows & Linux): patch theo yêu cầu/lịch, kiểm kê OS, cài/gỡ/tự cập nhật gói." },
    { term: "VM Instance Insights & other features", en: "VM Instance Insights (part of Recommender) gives CPU/memory/network usage insights, machine-type sizing & idle-VM recommendations. Delete Protection prevents accidental deletion. Confidential VM encrypts data IN USE (encryption in use).", vi: "VM Instance Insights (thuộc Recommender) cho insight về CPU/bộ nhớ/mạng, gợi ý machine type/kích thước & VM nhàn rỗi. Delete Protection chống xoá nhầm. Confidential VM mã hoá dữ liệu KHI ĐANG DÙNG (encryption in use)." },
  ],
  handsOn: [
    { en: "Add custom metadata at the project level (applies to all VMs).", vi: "Thêm metadata tuỳ chỉnh ở cấp project (áp dụng mọi VM).", cmd: "gcloud compute project-info add-metadata --metadata=external-service-url=https://api.example.com" },
    { en: "Attach a shutdown script to a single instance from a file.", vi: "Gắn shutdown script cho một instance từ file.", cmd: "gcloud compute instances add-metadata my-vm --zone=us-central1-a --metadata-from-file shutdown-script=script.sh" },
    { en: "Enable serial port logging to Cloud Logging for the whole project (startup troubleshooting).", vi: "Bật ghi serial port vào Cloud Logging cho cả project (chẩn đoán khởi động).", cmd: "gcloud compute project-info add-metadata --metadata=serial-port-logging-enable=true\ngcloud compute instances get-serial-port-output my-vm --zone=us-central1-a" },
    { en: "Enable OS Login at the project level and grant the required IAM role.", vi: "Bật OS Login ở cấp project và cấp role IAM cần thiết.", cmd: "gcloud compute project-info add-metadata --metadata=enable-oslogin=true\ngcloud projects add-iam-policy-binding PROJECT_ID --member='user:dev@example.com' --role='roles/compute.osLogin'" },
    { en: "Generate a Windows VM password (Windows uses username/password, not SSH keys).", vi: "Tạo mật khẩu cho VM Windows (Windows dùng username/password, không dùng SSH key).", cmd: "gcloud compute reset-windows-password my-win-vm --zone=us-central1-a --user=admin" },
  ],
  examTips: [
    { en: "Startup script, shutdown script and SSH keys are all stored as METADATA. Project-level metadata applies to ALL VMs; instance-level to one VM.", vi: "Startup script, shutdown script và SSH key đều lưu dưới dạng METADATA. Metadata cấp project áp dụng MỌI VM; cấp instance chỉ một VM." },
    { en: "Shutdown script is BEST-EFFORT (may not run on a crash) and runs as root/system. Use it for cleanup / log export before stop.", vi: "Shutdown script là BEST-EFFORT (có thể không chạy khi crash) và chạy bằng root/system. Dùng để dọn dẹp / export log trước khi stop." },
    { en: "'Large organization, central control, revoke access when a user leaves' → OS Login (needs compute.osLogin / compute.osAdminLogin). Small team → metadata-managed keys.", vi: "'Tổ chức lớn, quản tập trung, thu hồi khi người dùng rời đi' → OS Login (cần compute.osLogin / compute.osAdminLogin). Đội nhỏ → metadata-managed keys." },
    { en: "VM won't start → check quota, full boot disk, SERIAL PORT OUTPUT, and valid file system (attach disk to another VM).", vi: "VM không khởi động → kiểm tra quota, boot disk đầy, SERIAL PORT OUTPUT, và file system hợp lệ (gắn disk vào VM khác)." },
    { en: "Keyword → feature: 'patch/manage OS for many VMs'=VM Manager; 'CPU/idle/sizing recommendations'=VM Instance Insights; 'prevent accidental delete'=Delete Protection; 'encryption in use'=Confidential VM.", vi: "Từ khoá → tính năng: 'patch/quản OS nhiều VM'=VM Manager; 'gợi ý CPU/idle/kích thước'=VM Instance Insights; 'chống xoá nhầm'=Delete Protection; 'mã hoá khi đang dùng'=Confidential VM." },
  ],
  mindmap: {
    en: `# Advanced Compute Engine
## Metadata
- Key-value pairs on metadata server
- Project level (all VMs) / Instance level
- Stores: startup + shutdown script, SSH keys, app config
## Shutdown script
- Runs before stop/terminate/restart
- Root / system, best-effort
- Cleanup / export logs
## Troubleshoot startup
- Quota errors
- Boot disk full
- Serial port output (BIOS/boot/kernel)
- Valid file system (attach to another VM)
## SSH access (Linux)
- Console SSH: temp key, quick troubleshoot
- gcloud SSH: persistent key, frequent CLI
- Metadata-managed keys: small teams
- OS Login: large orgs, IAM identity
  - enable-oslogin=true
  - roles: osLogin / osAdminLogin
- Windows: username/password
## Other features
- VM Manager (patch/OS/packages, fleets)
- VM Instance Insights (Recommender)
- Delete Protection
- Confidential VM (encryption in use)`,
    vi: `# Compute Engine nâng cao
## Metadata
- Cặp key-value trên metadata server
- Cấp project (mọi VM) / Cấp instance
- Lưu: startup + shutdown script, SSH key, cấu hình app
## Shutdown script
- Chạy trước stop/terminate/restart
- Root / system, best-effort
- Dọn dẹp / export log
## Chẩn đoán khởi động
- Lỗi quota
- Boot disk đầy
- Serial port output (BIOS/boot/kernel)
- File system hợp lệ (gắn vào VM khác)
## Truy cập SSH (Linux)
- Console SSH: khoá tạm, khắc phục nhanh
- gcloud SSH: khoá lâu dài, CLI thường xuyên
- Metadata-managed keys: đội nhỏ
- OS Login: tổ chức lớn, định danh IAM
  - enable-oslogin=true
  - role: osLogin / osAdminLogin
- Windows: username/password
## Tính năng khác
- VM Manager (patch/OS/gói, fleet)
- VM Instance Insights (Recommender)
- Delete Protection
- Confidential VM (mã hoá khi đang dùng)`,
  },
  quiz: [
    {
      q: { en: "A large enterprise wants Linux SSH access tied to Google identities, with access auto-revoked when a user leaves. Which option?", vi: "Doanh nghiệp lớn muốn truy cập SSH Linux gắn với định danh Google, tự thu hồi khi người dùng rời đi. Lựa chọn nào?" },
      options: [
        { en: "Console SSH", vi: "Console SSH" },
        { en: "Metadata-managed keys", vi: "Metadata-managed keys" },
        { en: "OS Login", vi: "OS Login" },
        { en: "Windows password", vi: "Mật khẩu Windows" },
      ],
      answer: 2,
      explain: { en: "OS Login ties Linux access to Google/enterprise identity via IAM; revoking IAM revokes SSH. Best for large orgs.", vi: "OS Login gắn truy cập Linux với định danh Google/doanh nghiệp qua IAM; thu hồi IAM là thu hồi SSH. Hợp tổ chức lớn." },
    },
    {
      q: { en: "Where are a VM's startup script, shutdown script and SSH keys stored?", vi: "Startup script, shutdown script và SSH key của VM được lưu ở đâu?" },
      options: [
        { en: "In Cloud Storage by default", vi: "Trong Cloud Storage mặc định" },
        { en: "As metadata on the metadata server", vi: "Dưới dạng metadata trên metadata server" },
        { en: "In the boot disk's BIOS", vi: "Trong BIOS của boot disk" },
        { en: "In IAM policies", vi: "Trong policy IAM" },
      ],
      answer: 1,
      explain: { en: "All three are stored as VM metadata (project or instance level) on the metadata server.", vi: "Cả ba được lưu dạng metadata VM (cấp project hoặc instance) trên metadata server." },
    },
    {
      q: { en: "A VM fails to start. Which is the best source of system-level boot logs (BIOS/bootloader/kernel)?", vi: "Một VM không khởi động được. Nguồn log khởi động cấp hệ thống tốt nhất (BIOS/bootloader/kernel) là gì?" },
      options: [
        { en: "Serial port output", vi: "Serial port output" },
        { en: "Delete Protection", vi: "Delete Protection" },
        { en: "VM Instance Insights", vi: "VM Instance Insights" },
        { en: "The shutdown script", vi: "Shutdown script" },
      ],
      answer: 0,
      explain: { en: "Serial ports capture BIOS/bootloader/kernel logs; enable serial-port-logging to send them to Cloud Logging.", vi: "Serial port ghi log BIOS/bootloader/kernel; bật serial-port-logging để gửi vào Cloud Logging." },
    },
    {
      q: { en: "Which statement about a shutdown script is TRUE?", vi: "Phát biểu nào về shutdown script là ĐÚNG?" },
      options: [
        { en: "It is guaranteed to always run", vi: "Luôn được đảm bảo chạy" },
        { en: "It runs on a best-effort basis and may not run on a crash", vi: "Chạy theo best-effort và có thể không chạy khi crash" },
        { en: "It runs as a non-privileged user", vi: "Chạy bằng người dùng không đặc quyền" },
        { en: "It only works on Windows VMs", vi: "Chỉ chạy trên VM Windows" },
      ],
      answer: 1,
      explain: { en: "A shutdown script runs as root/system but only best-effort — a crash may skip it.", vi: "Shutdown script chạy bằng root/system nhưng chỉ best-effort — crash có thể bỏ qua nó." },
    },
    {
      q: { en: "You must patch the OS and update software across hundreds of VMs. Which feature?", vi: "Bạn phải patch OS và cập nhật phần mềm trên hàng trăm VM. Tính năng nào?" },
      options: [
        { en: "Confidential VM", vi: "Confidential VM" },
        { en: "VM Manager", vi: "VM Manager" },
        { en: "Delete Protection", vi: "Delete Protection" },
        { en: "Console SSH", vi: "Console SSH" },
      ],
      answer: 1,
      explain: { en: "VM Manager manages OS patching, inventory and packages across large VM fleets.", vi: "VM Manager quản lý patch OS, kiểm kê và gói cho fleet VM lớn." },
    },
  ],
  flashcards: [
    { front: { en: "What is VM metadata?", vi: "Metadata VM là gì?" }, back: { en: "Key-value pairs on the metadata server (project or instance level); holds startup/shutdown scripts, SSH keys, app config.", vi: "Cặp key-value trên metadata server (cấp project hoặc instance); chứa startup/shutdown script, SSH key, cấu hình app." } },
    { front: { en: "Shutdown script key facts", vi: "Đặc điểm shutdown script" }, back: { en: "Runs before stop/terminate/restart, as root/system, best-effort (may skip on crash).", vi: "Chạy trước stop/terminate/restart, bằng root/system, best-effort (có thể bỏ qua khi crash)." } },
    { front: { en: "4 VM startup troubleshooting checks", vi: "4 việc chẩn đoán khởi động VM" }, back: { en: "Quota errors, full boot disk, serial port output, valid file system (attach disk to another VM).", vi: "Lỗi quota, boot disk đầy, serial port output, file system hợp lệ (gắn disk vào VM khác)." } },
    { front: { en: "OS Login vs metadata-managed keys", vi: "OS Login vs metadata-managed keys" }, back: { en: "OS Login = identity-based, central IAM, large orgs. Metadata keys = users upload own keys, small teams only.", vi: "OS Login = theo định danh, IAM tập trung, tổ chức lớn. Metadata keys = người dùng tự upload, chỉ đội nhỏ." } },
    { front: { en: "Roles needed for OS Login", vi: "Role cần cho OS Login" }, back: { en: "compute.osLogin and/or compute.osAdminLogin (plus enable-oslogin=true metadata).", vi: "compute.osLogin và/hoặc compute.osAdminLogin (cùng metadata enable-oslogin=true)." } },
    { front: { en: "Windows VM authentication", vi: "Xác thực VM Windows" }, back: { en: "Username/password (gcloud compute reset-windows-password), not SSH keys.", vi: "Username/password (gcloud compute reset-windows-password), không dùng SSH key." } },
    { front: { en: "Confidential VM", vi: "Confidential VM" }, back: { en: "Encrypts data even IN USE (in memory) — encryption in use.", vi: "Mã hoá dữ liệu kể cả KHI ĐANG DÙNG (trong bộ nhớ) — encryption in use." } },
  ],
  comparison: {
    title: { en: "Linux VM SSH Access Options", vi: "Các lựa chọn truy cập SSH cho VM Linux" },
    columns: [
      { en: "Option", vi: "Lựa chọn" },
      { en: "How it works", vi: "Cách hoạt động" },
      { en: "Best for", vi: "Hợp nhất cho" },
    ],
    rows: [
      { cells: [{ en: "Console SSH", vi: "Console SSH" }, { en: "Temporary key pair added to instance metadata", vi: "Cặp khoá tạm thêm vào instance metadata" }, { en: "Quick browser-based troubleshooting", vi: "Khắc phục nhanh qua trình duyệt" }] },
      { cells: [{ en: "gcloud SSH", vi: "gcloud SSH" }, { en: "Persistent local key; public key in project metadata", vi: "Khoá lâu dài cục bộ; public key trong project metadata" }, { en: "Frequent CLI access", vi: "Truy cập CLI thường xuyên" }] },
      { cells: [{ en: "Metadata-managed keys", vi: "Metadata-managed keys" }, { en: "Users upload own public key to project/instance metadata", vi: "Người dùng tự upload public key vào project/instance metadata" }, { en: "Small teams, simple needs", vi: "Đội nhỏ, nhu cầu đơn giản" }] },
      { cells: [{ en: "OS Login", vi: "OS Login" }, { en: "Google/enterprise identity = Linux identity, central IAM control", vi: "Định danh Google/doanh nghiệp = định danh Linux, IAM quản tập trung" }, { en: "Large organizations (auto lifecycle)", vi: "Tổ chức lớn (tự quản vòng đời)" }] },
      { cells: [{ en: "Windows (not SSH)", vi: "Windows (không SSH)" }, { en: "Username/password via reset-windows-password", vi: "Username/password qua reset-windows-password" }, { en: "Windows VMs", vi: "VM Windows" }] },
    ],
  },
};
