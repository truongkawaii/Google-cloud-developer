import type { Section } from "../../types";

const SLIDE =
  "https://github.com/in28minutes/course-material/raw/main/14-google-certified-professional-cloud-developer/Course-Presentation-GoogleCloudProfessionalCloudDeveloper-v2.pdf";

export const s05: Section = {
  id: "05-google-cloud-managing-vm-groups-with-instance-groups",
  number: "05",
  group: "compute",
  videoCount: 4,
  estMinutes: 28,
  slideNotes: [
    { topic: { en: "The dedicated-server problem virtualization solves", vi: "Vấn đề server riêng mà ảo hóa giải quyết" }, detail: { en: "One app on one physical server typically uses only ~20% CPU (resource waste), and provisioning a new physical server per app is slow and expensive. Virtualization lets you run ~10 apps on 1 server safely.", vi: "Một app trên một server vật lý thường chỉ dùng ~20% CPU (lãng phí tài nguyên), và cấp một server vật lý mới cho mỗi app thì chậm và đắt. Ảo hóa cho phép chạy ~10 app trên 1 server một cách an toàn." } },
    { topic: { en: "Hypervisor = the magic software layer", vi: "Hypervisor = lớp phần mềm 'phép màu'" }, detail: { en: "A hypervisor sits on top of the physical server to create and manage VMs, sharing the host's resources between them while keeping each VM isolated so one VM's failure doesn't affect others. VMware popularized this in data centers.", vi: "Hypervisor nằm trên server vật lý để tạo và quản lý VM, chia sẻ tài nguyên của host giữa các VM nhưng vẫn cô lập từng VM để lỗi của một VM không ảnh hưởng VM khác. VMware phổ biến hóa điều này trong data center." } },
    { topic: { en: "Shared-responsibility split for cloud VMs", vi: "Phân chia trách nhiệm với VM cloud" }, detail: { en: "On Compute Engine/EC2/Azure VMs YOU manage the VM configuration, OS, runtime and app; the CLOUD PROVIDER manages the hardware, power, cooling, maintenance and the hypervisor.", vi: "Trên Compute Engine/EC2/Azure VM, BẠN quản lý cấu hình VM, OS, runtime và app; NHÀ CUNG CẤP CLOUD lo phần cứng, điện, làm mát, bảo trì và hypervisor." } },
    { topic: { en: "Creating a cloud VM — the choices", vi: "Tạo VM cloud — các lựa chọn" }, detail: { en: "Pick the service (GCE/EC2/Azure VMs), then choose region, OS (Linux/Windows/...), and hardware (CPU, memory, storage). You can create a VM in London from Hyderabad in minutes and pay only for usage.", vi: "Chọn dịch vụ (GCE/EC2/Azure VM), rồi chọn region, OS (Linux/Windows/...), và phần cứng (CPU, bộ nhớ, lưu trữ). Có thể tạo VM ở London ngay từ Hyderabad trong vài phút và chỉ trả theo mức dùng." } },
    { topic: { en: "MIG maintains a constant instance count", vi: "MIG giữ số instance không đổi" }, detail: { en: "A core MIG feature is keeping a constant number of VMs running at all times: if a VM fails, the MIG automatically replaces it — distinct from auto scaling, which changes the count based on load.", vi: "Tính năng cốt lõi của MIG là luôn giữ một số VM chạy cố định: nếu một VM lỗi, MIG tự thay thế — khác với auto scaling, vốn thay đổi số lượng theo tải." } },
    { topic: { en: "Rolling update vs canary — number of steps", vi: "Rolling update vs canary — số bước" }, detail: { en: "Rolling updates release the new version gradually, updating a percentage of instances at a time (MULTIPLE intermediate steps). Canary tests the new version on one group of instances first (TYPICALLY ONE intermediate step) before releasing to all.", vi: "Rolling update phát hành phiên bản mới dần dần, cập nhật một phần trăm instance mỗi lần (NHIỀU bước trung gian). Canary thử phiên bản mới trên một nhóm instance trước (THƯỜNG MỘT bước trung gian) rồi mới tung ra tất cả." } },
    { topic: { en: "Unmanaged group = simple grouping only", vi: "Unmanaged group = chỉ gom đơn giản" }, detail: { en: "The slide's scenario for an unmanaged group is explicit: \"simple grouping of already existing VMs without autoscaling.\" Don't reach for it just because the VMs already exist if you need auto features.", vi: "Kịch bản của slide cho unmanaged group rất rõ: \"gom đơn giản các VM đã tồn tại mà không cần autoscaling.\" Đừng chọn nó chỉ vì VM đã có sẵn nếu bạn cần tính năng tự động." } },
  ],
  scenarios: [
    { situation: { en: "You want to create and manage a group of identical VMs in an easy way.", vi: "Bạn muốn tạo và quản lý một nhóm VM giống hệt nhau một cách dễ dàng." }, answer: { en: "Managed Instance Group (MIG) with an instance template", vi: "Managed Instance Group (MIG) với instance template" }, why: { en: "A MIG creates every VM from a single instance template, so all VMs are identical and managed as one entity (plus auto scaling/healing).", vi: "MIG tạo mọi VM từ một instance template duy nhất, nên các VM giống hệt nhau và được quản lý như một thực thể (kèm auto scaling/healing)." } },
    { situation: { en: "You need simple grouping of already existing VMs, without autoscaling.", vi: "Bạn chỉ cần gom đơn giản các VM đã tồn tại, không cần autoscaling." }, answer: { en: "Unmanaged Instance Group", vi: "Unmanaged Instance Group" }, why: { en: "An unmanaged group just groups pre-existing VMs (possibly different configs) with no auto features — exactly the 'simple grouping' case.", vi: "Unmanaged group chỉ gom các VM có sẵn (có thể khác cấu hình) mà không có tính năng tự động — đúng trường hợp 'gom đơn giản'." } },
    { situation: { en: "Your application must remain available even if an entire zone goes down. Which instance group type — regional or zonal?", vi: "App phải sẵn sàng kể cả khi mất nguyên một zone. Chọn loại instance group nào — regional hay zonal?" }, answer: { en: "Regional (multi-zone) MIG", vi: "MIG regional (đa zone)" }, why: { en: "A regional MIG distributes instances across multiple zones in the region, so it survives a full zone failure — higher availability than zonal.", vi: "MIG regional phân phối instance trên nhiều zone trong region, nên sống sót khi mất nguyên một zone — sẵn sàng cao hơn zonal." } },
    { situation: { en: "You want failed or unhealthy VMs to be automatically detected and replaced.", vi: "Bạn muốn VM lỗi/không khoẻ được tự động phát hiện và thay thế." }, answer: { en: "Configure a health check on the MIG (auto healing)", vi: "Cấu hình health check trên MIG (auto healing)" }, why: { en: "Auto healing relies on a health check; the MIG probes VMs and automatically replaces an unhealthy one with a healthy instance.", vi: "Auto healing dựa trên health check; MIG thăm dò VM và tự thay VM không khoẻ bằng một instance khoẻ." } },
  ],
  slideLink: SLIDE,
  title: {
    en: "Managing VM Groups with Instance Groups",
    vi: "Quản lý nhóm VM với Instance Groups",
  },
  summary: {
    en: "An instance group is a collection of VM instances managed as a single entity. There are two kinds. A Managed Instance Group (MIG) holds identical VMs created from one instance template, and gives you auto scaling, auto healing (self-healing via health checks), load balancing and release strategies. An Unmanaged Instance Group is just a grouping of pre-existing VMs that can have different configurations — no auto scaling or auto healing. Most groups you create are MIGs. Every instance group is either zonal (all VMs in one zone) or regional (VMs spread across multiple zones in one region); regional is preferred for higher availability. MIGs also support rolling updates and canary deployments to release new versions with zero downtime.",
    vi: "Instance group là tập hợp các VM được quản lý như một thực thể duy nhất. Có hai loại. Managed Instance Group (MIG) chứa các VM giống hệt nhau được tạo từ một instance template, và cho bạn auto scaling, auto healing (tự phục hồi qua health check), cân bằng tải và các chiến lược phát hành. Unmanaged Instance Group chỉ là gom các VM có sẵn lại (có thể khác cấu hình) — không có auto scaling hay auto healing. Phần lớn group bạn tạo là MIG. Mỗi instance group là zonal (mọi VM trong một zone) hoặc regional (VM trải trên nhiều zone trong một region); regional được ưu tiên vì sẵn sàng cao hơn. MIG còn hỗ trợ rolling update và canary deployment để phát hành phiên bản mới không downtime.",
  },
  simpleExplain: {
    en: `Imagine you run a delivery service with a fleet of motorbikes (each motorbike is one virtual machine - a rented computer). Managing them one by one is exhausting, so you manage the whole fleet as a single team. That team is an "instance group".

There are two kinds. A Managed group is like buying identical motorbikes all built from the same blueprint. The system babysits them for you: if one breaks down it automatically swaps in a new one (auto healing), and on a busy day it adds more bikes, on a quiet day it removes some (auto scaling). This is what you use most of the time.

An Unmanaged group is just gathering a few random old bikes you already own into one pile. No automatic help - just a grouping.

You can also park your fleet in one garage (zonal) or split it across several garages in the city (regional). Splitting is safer: if one garage burns down, the rest still deliver. And when you upgrade the bikes, you can swap them a few at a time (rolling update) or test the new model on one bike first before changing all of them (canary).`,
    vi: `Hãy tưởng tượng bạn điều hành dịch vụ giao hàng với một đội xe máy (mỗi chiếc xe là một máy ảo — một máy tính thuê). Quản lý từng chiếc một thì mệt, nên bạn quản lý cả đội như một nhóm. Nhóm đó chính là "instance group".

Có hai loại. Nhóm Managed giống như mua những chiếc xe giống hệt nhau, đều làm từ cùng một bản thiết kế. Hệ thống tự trông coi giúp bạn: nếu một chiếc hỏng nó tự động thay chiếc mới (auto healing), ngày đông khách thì thêm xe, ngày vắng thì bớt xe (auto scaling). Đây là loại bạn dùng nhiều nhất.

Nhóm Unmanaged chỉ là gom mấy chiếc xe cũ bạn đã có sẵn lại thành một đống. Không có trợ giúp tự động — chỉ là gom lại.

Bạn cũng có thể để cả đội trong một nhà xe (zonal) hoặc chia ra nhiều nhà xe trong thành phố (regional). Chia ra an toàn hơn: nếu một nhà xe cháy, số còn lại vẫn giao hàng. Và khi nâng cấp xe, bạn có thể đổi vài chiếc một (rolling update) hoặc thử mẫu mới trên một chiếc trước rồi mới đổi tất cả (canary).`,
  },
  deepDive: {
    what: {
      en: `An instance group is a collection of VM instances managed as a single entity. There are two kinds. A Managed Instance Group (MIG) holds identical VMs created from one instance template and gives you auto scaling, auto healing, load balancing and release strategies. An Unmanaged Instance Group is just a grouping of pre-existing VMs that can have different configurations, with no auto features. Every group is also either zonal (all VMs in one zone) or regional (VMs spread across zones in one region).`,
      vi: `Instance group là một tập hợp các VM được quản lý như một thực thể duy nhất. Có hai loại. Managed Instance Group (MIG) chứa các VM giống hệt nhau tạo từ một instance template và cho bạn auto scaling, auto healing, cân bằng tải và các chiến lược phát hành. Unmanaged Instance Group chỉ là gom các VM có sẵn lại (có thể khác cấu hình), không có tính năng tự động. Mỗi group cũng là zonal (mọi VM trong một zone) hoặc regional (VM trải qua nhiều zone trong một region).`,
    },
    why: {
      en: `Managing dozens of VMs one by one is slow and error-prone. A MIG lets the platform do the heavy lifting: it keeps a constant instance count, replaces failed VMs automatically (auto healing via health checks), adds/removes VMs with load (auto scaling), and rolls out new versions with zero downtime. This gives you resilience, elasticity and safe releases without manual operations work.`,
      vi: `Quản lý hàng chục VM từng cái một thì chậm và dễ sai. MIG để nền tảng làm việc nặng: nó giữ số instance cố định, tự thay VM lỗi (auto healing qua health check), thêm/bớt VM theo tải (auto scaling), và tung phiên bản mới không downtime. Điều này cho bạn khả năng chịu lỗi, co giãn và phát hành an toàn mà không cần thao tác vận hành thủ công.`,
    },
    when: {
      en: `Use a MIG for almost everything — scalable, stateless web/app tiers that need identical VMs, auto scaling and auto healing. Use a regional MIG when the app must survive a whole-zone failure (higher availability than zonal). Use a stateful MIG when VMs hold persistent data/identity like a database. Use an Unmanaged group ONLY for simple grouping of already-existing, mixed-config VMs — do not pick it just because the VMs already exist if you actually need auto features.`,
      vi: `Dùng MIG cho hầu hết mọi thứ — tầng web/app stateless cần scale, cần VM giống hệt nhau, auto scaling và auto healing. Dùng MIG regional khi app phải sống sót khi mất nguyên một zone (sẵn sàng cao hơn zonal). Dùng MIG stateful khi VM giữ dữ liệu/định danh lâu dài như database. Chỉ dùng Unmanaged group cho việc gom đơn giản các VM đã tồn tại, khác cấu hình — đừng chọn nó chỉ vì VM đã có sẵn nếu bạn thật sự cần tính năng tự động.`,
    },
    how: {
      en: `First create an instance template (the blueprint), then create the MIG from it, choosing regional for higher availability. Enable auto scaling by setting min/max replicas and a target metric like CPU utilization, and enable auto healing by attaching a health check. Release new versions with a rolling update (group by group) or a canary deployment (test on a small group first). Commands: gcloud compute instance-templates create, gcloud compute instance-groups managed create, set-autoscaling, and update --health-check.`,
      vi: `Trước tiên tạo instance template (bản thiết kế), rồi tạo MIG từ nó, chọn regional để sẵn sàng cao hơn. Bật auto scaling bằng cách đặt min/max replicas và một chỉ số mục tiêu như CPU utilization, và bật auto healing bằng cách gắn một health check. Phát hành phiên bản mới bằng rolling update (từng nhóm) hoặc canary deployment (thử trên nhóm nhỏ trước). Lệnh: gcloud compute instance-templates create, gcloud compute instance-groups managed create, set-autoscaling, và update --health-check.`,
    },
    examples: [
      { en: `You need many identical VMs that auto scale and self-heal — create a MIG from an instance template.`, vi: `Bạn cần nhiều VM giống hệt nhau, tự scale và tự phục hồi — tạo MIG từ một instance template.` },
      { en: `The app must stay available even if an entire zone goes down — deploy on a regional (multi-zone) MIG.`, vi: `App phải sẵn sàng kể cả khi mất nguyên một zone — triển khai trên MIG regional (nhiều zone).` },
      { en: `You want failed VMs detected and replaced automatically — attach a health check to the MIG (auto healing).`, vi: `Bạn muốn VM lỗi được tự phát hiện và thay — gắn health check vào MIG (auto healing).` },
      { en: `You want to test a new version on a small subset before all VMs — use a canary deployment.`, vi: `Bạn muốn thử phiên bản mới trên một nhóm nhỏ trước khi tung cho mọi VM — dùng canary deployment.` },
      { en: `You just need to group a few pre-existing, differently-configured legacy VMs with no autoscaling — use an unmanaged instance group.`, vi: `Bạn chỉ cần gom vài VM cũ có sẵn, khác cấu hình, không cần autoscaling — dùng unmanaged instance group.` },
    ],
  },
  objectives: [
    { en: "Define an instance group and explain why you'd use one (manage many VMs as one).", vi: "Định nghĩa instance group và vì sao dùng (quản lý nhiều VM như một)." },
    { en: "Distinguish Managed (MIG, identical via template) from Unmanaged (existing, mixed config) instance groups.", vi: "Phân biệt Managed (MIG, giống nhau từ template) với Unmanaged (VM có sẵn, cấu hình lẫn lộn)." },
    { en: "List MIG features: maintain instance count, self-healing, auto scaling, load balancing, release strategies.", vi: "Liệt kê tính năng MIG: giữ số lượng VM, tự phục hồi, auto scaling, cân bằng tải, chiến lược phát hành." },
    { en: "Choose zonal vs regional instance groups and know regional = higher availability.", vi: "Chọn instance group zonal vs regional và biết regional = sẵn sàng cao hơn." },
    { en: "Explain rolling updates vs canary deployment for zero-downtime releases.", vi: "Giải thích rolling update vs canary deployment để phát hành không downtime." },
  ],
  keyConcepts: [
    { term: "Instance group", en: "Collection of VM instances managed as a single entity. Two kinds: managed and unmanaged.", vi: "Tập hợp VM được quản lý như một thực thể. Hai loại: managed và unmanaged." },
    { term: "Managed Instance Group (MIG)", en: "Identical VMs created from one instance template. Gives auto scaling, auto healing, load balancing, release strategies. Most groups are MIGs.", vi: "Các VM giống hệt nhau tạo từ một instance template. Cho auto scaling, auto healing, cân bằng tải, chiến lược phát hành. Phần lớn group là MIG." },
    { term: "Unmanaged Instance Group", en: "Grouping of existing VMs that may have DIFFERENT configurations. No auto scaling, no auto healing — just grouping.", vi: "Gom các VM có sẵn, có thể KHÁC cấu hình. Không auto scaling, không auto healing — chỉ gom lại." },
    { term: "Instance template", en: "Blueprint of VM configuration. Mandatory for a MIG; all VMs in the MIG are created from it, so they are identical.", vi: "Bản thiết kế cấu hình VM. Bắt buộc cho MIG; mọi VM trong MIG tạo từ nó nên giống hệt nhau." },
    { term: "Auto healing (self-healing)", en: "Configure a health check; the MIG checks VMs and automatically replaces an unhealthy VM with a healthy one.", vi: "Cấu hình health check; MIG kiểm tra VM và tự thay VM lỗi bằng VM khoẻ." },
    { term: "Auto scaling", en: "Automatically increase/decrease the number of VMs based on load (e.g. CPU utilization). Modes: off, on (scale in+out), scale-out only.", vi: "Tự tăng/giảm số VM theo tải (vd CPU utilization). Chế độ: off, on (scale in+out), chỉ scale-out." },
    { term: "Zonal vs Regional MIG", en: "Zonal = all VMs in one zone. Regional = VMs spread across multiple zones in one region → survives a zone failure → higher availability (preferred).", vi: "Zonal = mọi VM một zone. Regional = VM trải nhiều zone trong một region → sống sót khi mất zone → sẵn sàng cao hơn (ưu tiên)." },
    { term: "Stateful vs Stateless MIG", en: "Stateful preserves data/identity (disk + names), e.g. databases. Stateless for apps with no persistent state.", vi: "Stateful giữ dữ liệu/định danh (disk + tên), vd database. Stateless cho app không có state lưu lại." },
    { term: "Rolling update vs Canary", en: "Rolling update = upgrade VMs group by group, many intermediate steps. Canary = test new version on a small group first, then update all at once (one intermediate step).", vi: "Rolling update = nâng cấp theo từng nhóm, nhiều bước trung gian. Canary = thử phiên bản mới trên nhóm nhỏ trước rồi cập nhật phần còn lại một lần (một bước trung gian)." },
  ],
  handsOn: [
    { en: "Create an instance template (blueprint for the MIG's VMs).", vi: "Tạo instance template (bản thiết kế cho VM của MIG).", cmd: "gcloud compute instance-templates create web-tmpl --machine-type=e2-small --image-family=debian-12 --image-project=debian-cloud" },
    { en: "Create a REGIONAL managed instance group (spread across zones) with a base size.", vi: "Tạo managed instance group REGIONAL (trải trên các zone) với kích thước cơ bản.", cmd: "gcloud compute instance-groups managed create web-mig --template=web-tmpl --size=2 --region=us-central1" },
    { en: "Enable auto scaling based on CPU utilization (min/max instances + target).", vi: "Bật auto scaling theo CPU utilization (min/max + ngưỡng).", cmd: "gcloud compute instance-groups managed set-autoscaling web-mig --region=us-central1 --min-num-replicas=1 --max-num-replicas=5 --target-cpu-utilization=0.6" },
    { en: "Configure auto healing with a health check (with an initial delay).", vi: "Cấu hình auto healing với health check (có thời gian chờ ban đầu).", cmd: "gcloud compute instance-groups managed update web-mig --region=us-central1 --health-check=web-hc --initial-delay=60" },
    { en: "Create an UNMANAGED group and add existing VMs to it.", vi: "Tạo group UNMANAGED và thêm các VM có sẵn vào.", cmd: "gcloud compute instance-groups unmanaged create legacy-grp --zone=us-central1-a\ngcloud compute instance-groups unmanaged add-instances legacy-grp --instances=vm1,vm2 --zone=us-central1-a" },
  ],
  examTips: [
    { en: "'Identical VMs + auto scaling + auto healing' → Managed Instance Group (uses an instance template).", vi: "'VM giống hệt + auto scaling + auto healing' → Managed Instance Group (dùng instance template)." },
    { en: "'Group existing VMs, possibly different configs, no auto scaling' → Unmanaged Instance Group.", vi: "'Gom VM có sẵn, có thể khác cấu hình, không auto scaling' → Unmanaged Instance Group." },
    { en: "'Must survive a whole zone failure' → REGIONAL MIG (spread across zones), not zonal.", vi: "'Phải sống sót khi mất nguyên một zone' → MIG REGIONAL (trải nhiều zone), không phải zonal." },
    { en: "Auto healing requires a HEALTH CHECK. 'Detect & replace unhealthy VMs automatically' = configure a health check on a MIG.", vi: "Auto healing cần HEALTH CHECK. 'Tự phát hiện & thay VM lỗi' = cấu hình health check trên MIG." },
    { en: "Database / persistent disk + identity must be retained → STATEFUL MIG. Trap: don't pick unmanaged just because VMs exist.", vi: "Database / cần giữ disk + định danh → MIG STATEFUL. Bẫy: đừng chọn unmanaged chỉ vì VM đã tồn tại." },
  ],
  mindmap: {
    en: `# Instance Groups
## What
- Manage many VMs as one entity
- Two kinds
## Managed (MIG)
- Identical VMs from instance template
- Maintain instance count
- Self-healing (health check)
- Auto scaling (by load)
- Load balancing
- Release: rolling update + canary
- Stateful vs Stateless
## Unmanaged
- Group EXISTING VMs
- Can have different configs
- No auto scaling / auto healing
## Location
- Zonal: one zone
- Regional: many zones, 1 region
  - Higher availability (preferred)
## Release strategies
- Rolling update: group by group
- Canary: small group first, then all`,
    vi: `# Nhóm VM (Instance Groups)
## Là gì
- Quản lý nhiều VM như một thực thể
- Hai loại
## Managed (MIG)
- VM giống hệt nhau từ instance template
- Giữ số lượng instance không đổi
- Tự phục hồi (health check)
- Auto scaling (theo tải)
- Load balancing
- Phát hành: rolling update + canary
- Stateful vs Stateless
## Unmanaged
- Gom các VM ĐÃ TỒN TẠI
- Có thể khác cấu hình
- Không auto scaling / auto healing
## Vị trí
- Zonal: một zone
- Regional: nhiều zone, 1 region
  - Sẵn sàng cao hơn (ưu tiên)
## Chiến lược phát hành
- Rolling update: từng nhóm một
- Canary: nhóm nhỏ trước, rồi tất cả`,
  },
  quiz: [
    {
      q: { en: "You need many identical VMs that auto scale and self-heal. Which do you create?", vi: "Bạn cần nhiều VM giống hệt nhau, tự scale và tự phục hồi. Bạn tạo gì?" },
      options: [
        { en: "Unmanaged instance group", vi: "Unmanaged instance group" },
        { en: "Managed instance group with an instance template", vi: "Managed instance group với instance template" },
        { en: "A single large VM", vi: "Một VM lớn duy nhất" },
        { en: "A zonal disk snapshot", vi: "Snapshot disk theo zone" },
      ],
      answer: 1,
      explain: { en: "MIG = identical VMs from a template + auto scaling + auto healing. Unmanaged has neither.", vi: "MIG = VM giống nhau từ template + auto scaling + auto healing. Unmanaged không có hai thứ đó." },
    },
    {
      q: { en: "Your app must stay available even if an entire zone goes down. What do you deploy on?", vi: "App phải sẵn sàng kể cả khi mất nguyên một zone. Bạn triển khai trên gì?" },
      options: [
        { en: "A zonal MIG", vi: "MIG zonal" },
        { en: "A regional (multi-zone) MIG", vi: "MIG regional (nhiều zone)" },
        { en: "An unmanaged group in one zone", vi: "Unmanaged group trong một zone" },
        { en: "A single VM with a static IP", vi: "Một VM với IP tĩnh" },
      ],
      answer: 1,
      explain: { en: "A regional MIG spreads VMs across zones in the region, surviving a zone failure.", vi: "MIG regional trải VM trên các zone, sống sót khi mất một zone." },
    },
    {
      q: { en: "What enables a MIG to detect and replace unhealthy VMs (auto healing)?", vi: "Điều gì giúp MIG phát hiện và thay VM lỗi (auto healing)?" },
      options: [
        { en: "A configured health check", vi: "Một health check đã cấu hình" },
        { en: "A bigger machine type", vi: "Machine type lớn hơn" },
        { en: "An unmanaged group", vi: "Một unmanaged group" },
        { en: "A static external IP", vi: "Một IP ngoài tĩnh" },
      ],
      answer: 0,
      explain: { en: "Auto healing relies on a health check; failed checks trigger replacement with a healthy VM.", vi: "Auto healing dựa trên health check; check thất bại sẽ kích hoạt thay bằng VM khoẻ." },
    },
    {
      q: { en: "You want to test a new version on a small subset before rolling to all VMs. Which release strategy?", vi: "Bạn muốn thử phiên bản mới trên một nhóm nhỏ trước khi tung ra mọi VM. Chiến lược nào?" },
      options: [
        { en: "Rolling update", vi: "Rolling update" },
        { en: "Canary deployment", vi: "Canary deployment" },
        { en: "Blue/green DNS swap", vi: "Đổi DNS blue/green" },
        { en: "Stateful migration", vi: "Di chuyển stateful" },
      ],
      answer: 1,
      explain: { en: "Canary tests on a small group first (one intermediate step), then updates the rest at once.", vi: "Canary thử trên nhóm nhỏ trước (một bước trung gian), rồi cập nhật phần còn lại một lần." },
    },
  ],
  flashcards: [
    { front: { en: "Managed vs Unmanaged instance group", vi: "Managed vs Unmanaged instance group" }, back: { en: "Managed = identical VMs from a template + auto scaling/healing. Unmanaged = group existing, mixed-config VMs, no auto features.", vi: "Managed = VM giống nhau từ template + auto scaling/healing. Unmanaged = gom VM có sẵn, khác cấu hình, không tự động." } },
    { front: { en: "Why prefer a regional MIG?", vi: "Vì sao ưu tiên MIG regional?" }, back: { en: "VMs spread across zones in one region → higher availability, survives a zone failure.", vi: "VM trải nhiều zone trong một region → sẵn sàng cao hơn, sống sót khi mất zone." } },
    { front: { en: "Requirement for auto healing", vi: "Điều kiện để auto healing" }, back: { en: "A health check configured on the MIG.", vi: "Một health check cấu hình trên MIG." } },
    { front: { en: "Rolling update vs Canary", vi: "Rolling update vs Canary" }, back: { en: "Rolling = group by group (many steps). Canary = small test group first, then all at once.", vi: "Rolling = từng nhóm (nhiều bước). Canary = nhóm thử nhỏ trước rồi tất cả một lần." } },
    { front: { en: "Stateful MIG use case", vi: "Khi nào dùng MIG stateful" }, back: { en: "When VMs hold persistent data/identity (e.g. a database) — preserves disk and names.", vi: "Khi VM giữ dữ liệu/định danh (vd database) — giữ disk và tên." } },
    { front: { en: "Instance template role", vi: "Vai trò instance template" }, back: { en: "Mandatory blueprint for a MIG; all VMs are created identical from it.", vi: "Bản thiết kế bắt buộc cho MIG; mọi VM tạo giống nhau từ nó." } },
  ],
  comparison: {
    title: { en: "Managed vs Unmanaged Instance Group", vi: "Managed vs Unmanaged Instance Group" },
    columns: [
      { en: "Aspect", vi: "Khía cạnh" },
      { en: "Managed (MIG)", vi: "Managed (MIG)" },
      { en: "Unmanaged", vi: "Unmanaged" },
    ],
    rows: [
      { cells: [{ en: "VM source", vi: "Nguồn VM" }, { en: "Created from an instance template", vi: "Tạo từ instance template" }, { en: "Existing VMs you group", vi: "Gom các VM có sẵn" }] },
      { cells: [{ en: "Configuration", vi: "Cấu hình" }, { en: "Identical", vi: "Giống hệt nhau" }, { en: "May differ", vi: "Có thể khác nhau" }] },
      { cells: [{ en: "Auto scaling", vi: "Auto scaling" }, { en: "Yes", vi: "Có" }, { en: "No", vi: "Không" }] },
      { cells: [{ en: "Auto healing", vi: "Auto healing" }, { en: "Yes (with health check)", vi: "Có (với health check)" }, { en: "No", vi: "Không" }] },
      { cells: [{ en: "Release strategies", vi: "Chiến lược phát hành" }, { en: "Rolling update + canary", vi: "Rolling update + canary" }, { en: "None", vi: "Không" }] },
      { cells: [{ en: "Typical use", vi: "Dùng điển hình" }, { en: "Most cases (scalable apps)", vi: "Đa số (app cần scale)" }, { en: "Quickly group legacy VMs", vi: "Gom nhanh VM cũ" }] },
    ],
  },
};
