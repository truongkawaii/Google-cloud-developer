import type { Section } from "../../types";

const SLIDE =
  "https://github.com/in28minutes/course-material/raw/main/14-google-certified-professional-cloud-developer/Course-Presentation-GoogleCloudProfessionalCloudDeveloper-v2.pdf";

export const s06: Section = {
  id: "06-going-deeper-with-instance-groups",
  number: "06",
  group: "compute",
  videoCount: 3,
  estMinutes: 21,
  slideNotes: [
    { topic: { en: "Scale-in controls concrete limit", vi: "Giới hạn cụ thể của scale-in controls" }, detail: { en: "The slide gives a worked example: limit scale-in to 10% OR 3 instances in 5 minutes. This caps how aggressively the autoscaler removes VMs so a brief dip in load doesn't tear down capacity you'll need again moments later.", vi: "Slide cho ví dụ cụ thể: giới hạn scale-in tối đa 10% HOẶC 3 instance trong 5 phút. Điều này chặn việc autoscaler gỡ VM quá mạnh, để một cú tụt tải ngắn không phá đi capacity mà bạn sẽ cần lại ngay sau đó." } },
    { topic: { en: "Three valid scaling metrics", vi: "Ba metric scale hợp lệ" }, detail: { en: "Autoscaling can key off CPU utilization, load balancing utilization, OR any Cloud Monitoring metric. The last option means you can scale on custom/app-level signals (e.g. queue depth), not just CPU.", vi: "Autoscaling có thể dựa vào CPU utilization, load balancing utilization, HOẶC bất kỳ metric nào của Cloud Monitoring. Lựa chọn cuối nghĩa là bạn có thể scale theo tín hiệu tuỳ chỉnh/cấp ứng dụng (vd độ sâu hàng đợi), không chỉ CPU." } },
    { topic: { en: "maxSurge only applies where new VMs are created", vi: "maxSurge chỉ áp dụng khi tạo VM mới" }, detail: { en: "The slide notes maxSurge is configurable for rolling update and rolling REPLACE (both spin up new VMs), but NOT for rolling restart — restart reuses the existing VMs so there is nothing to surge.", vi: "Slide ghi maxSurge cấu hình được cho rolling update và rolling REPLACE (cả hai tạo VM mới), nhưng KHÔNG cho rolling restart — restart dùng lại VM hiện có nên không có gì để surge." } },
    { topic: { en: "Selective = opportunistic timing", vi: "Selective = áp dụng theo cơ hội" }, detail: { en: "A selective (opportunistic) rolling update is NOT applied immediately; it only takes effect when the group is later resized, so new VMs created at that point use the new template. Automatic (proactive) applies right away.", vi: "Rolling update selective (opportunistic) KHÔNG áp dụng ngay; nó chỉ có hiệu lực khi group được resize sau đó, nên VM mới tạo lúc ấy dùng template mới. Automatic (proactive) áp dụng ngay lập tức." } },
    { topic: { en: "Stateful MIG for databases/identity", vi: "Stateful MIG cho database/định danh" }, detail: { en: "When a workload must retain its disk and identity (e.g. a database), the slide says to use a Stateful MIG — it preserves instance names, disks and other per-instance state across recreations instead of treating VMs as disposable.", vi: "Khi workload phải giữ disk và định danh (vd database), slide chỉ dùng Stateful MIG — nó bảo toàn tên instance, disk và state riêng từng instance qua các lần tạo lại thay vì coi VM là dùng-một-lần." } },
    { topic: { en: "Fast spike response = two knobs together", vi: "Phản ứng spike nhanh = hai núm cùng lúc" }, detail: { en: "To react quickly to sudden traffic spikes the slide says to BOTH reduce the initialization period AND lower the autoscaling CPU target, so scaling triggers sooner and new VMs come online faster.", vi: "Để phản ứng nhanh với spike đột ngột, slide nói phải VỪA giảm initialization period VỪA hạ ngưỡng CPU autoscaling, để scaling kích hoạt sớm hơn và VM mới sẵn sàng nhanh hơn." } },
  ],
  scenarios: [
    { situation: { en: "You are running a database and need to retain the disk and instance identity.", vi: "Bạn chạy một database và cần giữ lại disk cùng định danh instance." }, answer: { en: "Stateful MIG", vi: "MIG Stateful" }, why: { en: "A stateful MIG preserves instance names, disks and per-instance state across recreations, instead of treating VMs as disposable.", vi: "MIG stateful bảo toàn tên instance, disk và state riêng từng instance qua các lần tạo lại, thay vì coi VM là dùng-một-lần." } },
    { situation: { en: "You want to gradually roll out a new version without updating all VMs immediately.", vi: "Bạn muốn tung phiên bản mới từ từ mà không cập nhật tất cả VM ngay lập tức." }, answer: { en: "Rolling update with Selective (opportunistic) update type", vi: "Rolling update với kiểu cập nhật Selective (opportunistic)" }, why: { en: "Selective/opportunistic updates aren't applied immediately — they take effect only when the group is later resized, so new VMs get the new template gradually.", vi: "Cập nhật Selective/opportunistic không áp dụng ngay — chỉ có hiệu lực khi group được resize sau, nên VM mới dần dùng template mới." } },
    { situation: { en: "You want VM instances to automatically scale based on traffic or load.", vi: "Bạn muốn instance VM tự co giãn theo lưu lượng hoặc tải." }, answer: { en: "Configure autoscaling on the MIG (CPU or other metric)", vi: "Cấu hình autoscaling trên MIG (CPU hoặc metric khác)" }, why: { en: "Autoscaling adds/removes VMs between min and max based on a metric — CPU utilization, load balancing utilization, or any Cloud Monitoring metric.", vi: "Autoscaling thêm/bớt VM giữa min và max dựa trên một metric — CPU utilization, load balancing utilization, hoặc metric bất kỳ từ Cloud Monitoring." } },
    { situation: { en: "Your application takes time to start up and is incorrectly marked unhealthy.", vi: "App của bạn cần thời gian khởi động và bị đánh dấu không khoẻ một cách nhầm lẫn." }, answer: { en: "Increase the initialization (cool-down) period", vi: "Tăng thời gian initialization (cool-down)" }, why: { en: "The health check is running before the app finishes starting; a longer initialization period lets the app come up before checks begin.", vi: "Health check chạy trước khi app khởi động xong; thời gian initialization dài hơn cho app khởi động trước khi check bắt đầu." } },
    { situation: { en: "You want exactly one VM instance running at all times, with no scaling.", vi: "Bạn muốn luôn đúng một VM instance chạy, không scale." }, answer: { en: "Set minimum and maximum instances both to 1", vi: "Đặt số instance min và max đều bằng 1" }, why: { en: "Min = max = 1 pins the count at one; a health check still gives self-healing if that single VM fails.", vi: "Min = max = 1 ghim số lượng ở một; health check vẫn cho tự phục hồi nếu VM duy nhất đó lỗi." } },
    { situation: { en: "Your application must respond quickly to sudden traffic spikes.", vi: "App phải phản ứng nhanh với các cú spike lưu lượng đột ngột." }, answer: { en: "Reduce the initialization period AND lower the autoscaling CPU target", vi: "Giảm thời gian initialization VÀ hạ ngưỡng CPU autoscaling" }, why: { en: "A lower CPU target triggers scaling sooner and a shorter initialization period brings new VMs online faster — both knobs together speed up the response.", vi: "Ngưỡng CPU thấp hơn kích hoạt scaling sớm hơn và initialization ngắn hơn đưa VM mới online nhanh hơn — cả hai núm cùng lúc tăng tốc phản ứng." } },
    { situation: { en: "During a new deployment there must be no reduction in capacity at any point, using one new instance.", vi: "Khi deploy phiên bản mới, không được giảm capacity ở bất kỳ thời điểm nào, dùng một instance mới." }, answer: { en: "Rolling update with maxSurge = 1 and maxUnavailable = 0", vi: "Rolling update với maxSurge = 1 và maxUnavailable = 0" }, why: { en: "maxSurge=1 spins up one extra VM first; maxUnavailable=0 means no existing VM is taken down, so capacity never drops.", vi: "maxSurge=1 tạo một VM thêm trước; maxUnavailable=0 nghĩa không VM nào bị gỡ, nên capacity không bao giờ tụt." } },
    { situation: { en: "During deployment you want to avoid using extra capacity, updating instances one at a time.", vi: "Khi deploy bạn muốn tránh dùng thêm capacity, cập nhật từng instance một." }, answer: { en: "Rolling update with maxSurge = 0 and maxUnavailable = 1", vi: "Rolling update với maxSurge = 0 và maxUnavailable = 1" }, why: { en: "maxSurge=0 adds no extra VMs; maxUnavailable=1 lets exactly one VM be down at a time, so updates proceed one-by-one without extra capacity.", vi: "maxSurge=0 không thêm VM nào; maxUnavailable=1 cho đúng một VM down mỗi lúc, nên cập nhật tuần tự mà không cần thêm capacity." } },
  ],
  slideLink: SLIDE,
  title: {
    en: "Going Deeper with Instance Groups",
    vi: "Đi sâu hơn vào Instance Groups",
  },
  summary: {
    en: "This section reviews the key configuration when creating and managing a Managed Instance Group (MIG). Creating a MIG centers on two things: the instance template (mandatory blueprint for identical VMs) and autoscaling. Autoscaling lets you set min/max instances, the metric to scale on (CPU utilization, load balancing utilization, or any Cloud Monitoring metric), an initialization (cool-down) period so health checks don't fire before the app is ready, and scale-in controls to avoid sudden drops. Managing a MIG centers on three rolling operations: rolling update (move all VMs to a NEW instance template), rolling restart (restart VMs, same template) and rolling replace (replace VMs with new ones, same template). For updates you control maxSurge (extra temporary instances) and maxUnavailable (how many may be down). maxSurge does not apply to rolling restart.",
    vi: "Section này ôn lại các cấu hình quan trọng khi tạo và quản lý Managed Instance Group (MIG). Tạo MIG xoay quanh hai thứ: instance template (bản thiết kế bắt buộc cho các VM giống nhau) và autoscaling. Autoscaling cho phép đặt min/max instance, metric để scale (CPU utilization, load balancing utilization, hoặc metric bất kỳ từ Cloud Monitoring), thời gian khởi tạo (cool-down) để health check không chạy trước khi app sẵn sàng, và scale-in controls để tránh giảm đột ngột. Quản lý MIG xoay quanh ba thao tác rolling: rolling update (đưa mọi VM sang instance template MỚI), rolling restart (khởi động lại VM, cùng template) và rolling replace (thay VM bằng VM mới, cùng template). Khi update bạn điều khiển maxSurge (instance tạm thêm) và maxUnavailable (số VM được phép down). maxSurge không áp dụng cho rolling restart.",
  },
  simpleExplain: {
    en: `Imagine you run a milk-tea shop and you need a "team" of identical workers.

First you write a job description so every new worker is set up exactly the same way (that is the instance template). Then you tell the system: keep at least 2 workers, but if customers flood in, hire up to 10 automatically, and when it's quiet, send some home. That auto hire-and-fire is autoscaling.

A few smart rules: don't fire workers too fast just because the shop went quiet for one minute, give a new worker a little time to settle in before you judge if they're doing okay, and during busy spikes hire sooner.

When you want to upgrade your team to a new recipe, you swap workers one batch at a time so the shop never closes. You can add a temporary extra worker first (so service never drops), or just rotate them one by one (so you never pay for extra). Restarting workers is different: you're just telling the same people to take a break and come back, so there's nobody new to add.`,
    vi: `Hãy tưởng tượng bạn mở một quán trà sữa và cần một "đội" nhân viên giống hệt nhau.

Đầu tiên bạn viết bản mô tả công việc để mọi nhân viên mới đều được set up y như nhau (đó là instance template). Rồi bạn dặn hệ thống: luôn giữ ít nhất 2 người, nhưng nếu khách đông thì tự thuê thêm tới 10 người, lúc vắng thì cho bớt về. Việc tự thuê và cho nghỉ đó gọi là autoscaling.

Vài quy tắc thông minh: đừng cho nghỉ quá nhanh chỉ vì quán vắng đúng một phút, hãy cho nhân viên mới chút thời gian làm quen trước khi đánh giá họ ổn hay chưa, và khi khách ùa vào đột ngột thì thuê thêm sớm hơn.

Khi muốn nâng cấp đội theo công thức mới, bạn thay người theo từng tốp nhỏ để quán không bao giờ phải đóng cửa. Bạn có thể thêm một người tạm trước (để chất lượng phục vụ không tụt), hoặc đổi từng người một (để khỏi tốn thêm). Còn restart thì khác: bạn chỉ bảo chính những người cũ nghỉ một chút rồi quay lại, nên chẳng có ai mới để thêm vào cả.`,
  },
  deepDive: {
    what: {
      en: "A Managed Instance Group (MIG) is a collection of identical VMs created from a single instance template, managed by Google Cloud as one unit. Its two creation pillars are the instance template (the mandatory blueprint that makes every VM identical) and autoscaling. Day-to-day management is built around three rolling operations: rolling update, rolling restart and rolling replace.",
      vi: "Managed Instance Group (MIG) là một tập hợp các VM giống hệt nhau được tạo từ một instance template duy nhất, được Google Cloud quản lý như một khối thống nhất. Hai trụ cột khi tạo là instance template (bản thiết kế bắt buộc khiến mọi VM giống nhau) và autoscaling. Việc quản lý hằng ngày xoay quanh ba thao tác rolling: rolling update, rolling restart và rolling replace.",
    },
    why: {
      en: "A single VM is a single point of failure and cannot grow with traffic. A MIG gives you self-healing (a failed VM is recreated automatically) and autoscaling (VMs are added or removed to match load) without any manual intervention. The rolling operations let you ship new versions or restart fleets with zero or controlled downtime, which is essential for production services.",
      vi: "Một VM đơn lẻ là điểm chết duy nhất và không thể tự lớn lên theo lưu lượng. MIG cho bạn self-healing (VM hỏng được tạo lại tự động) và autoscaling (thêm/bớt VM theo tải) mà không cần can thiệp thủ công. Các thao tác rolling cho phép tung phiên bản mới hoặc khởi động lại cả đội với downtime bằng không hoặc được kiểm soát, điều rất quan trọng với dịch vụ production.",
    },
    when: {
      en: "Use a MIG when you run stateless, horizontally-scalable workloads such as web or API servers behind a load balancer, or any fleet that must self-heal and scale. Use a Stateful MIG when each VM must retain its disk and identity, like a database. Do NOT use a MIG when you need a single special-purpose server that should never be recreated, or for workloads better served by Cloud Run or GKE.",
      vi: "Dùng MIG khi bạn chạy workload stateless, scale ngang được như web/API server sau một load balancer, hoặc bất kỳ đội nào cần tự phục hồi và co giãn. Dùng Stateful MIG khi mỗi VM phải giữ disk và định danh, vd database. KHÔNG dùng MIG khi bạn cần một server đặc thù duy nhất không bao giờ nên bị tạo lại, hoặc cho workload hợp với Cloud Run hay GKE hơn.",
    },
    how: {
      en: "First create an instance template, then create the MIG from it and turn on autoscaling with set-autoscaling (set min/max replicas, a target metric like CPU, a cool-down period and scale-in controls). To ship a new version run rolling-action start-update with a new template plus maxSurge and maxUnavailable. To restart in place run rolling-action restart (no maxSurge there). Pick automatic (proactive, applies now) or selective (opportunistic, applies only on the next resize).",
      vi: "Trước hết tạo một instance template, rồi tạo MIG từ nó và bật autoscaling bằng set-autoscaling (đặt min/max replicas, một target metric như CPU, cool-down period và scale-in controls). Để tung phiên bản mới chạy rolling-action start-update với template mới kèm maxSurge và maxUnavailable. Để khởi động lại tại chỗ chạy rolling-action restart (không có maxSurge ở đây). Chọn automatic (proactive, áp dụng ngay) hoặc selective (opportunistic, chỉ áp dụng ở lần resize sau).",
    },
    examples: [
      { en: "A web fleet keeps min 2, max 10 VMs and scales on a 60% CPU target so it grows during the day and shrinks at night.", vi: "Một đội web giữ min 2, max 10 VM và scale theo ngưỡng CPU 60% nên nó lớn lên ban ngày và co lại ban đêm." },
      { en: "Deploying v2 with maxSurge=1 and maxUnavailable=0 adds one extra VM first so capacity never drops during the rollout.", vi: "Deploy v2 với maxSurge=1 và maxUnavailable=0 thêm một VM trước nên capacity không bao giờ tụt trong lúc rollout." },
      { en: "An app that needs 120s to boot gets a longer initialization period so health checks don't kill it before it starts.", vi: "Một app cần 120s để khởi động được tăng initialization period nên health check không giết nó trước khi nó chạy." },
      { en: "A database fleet uses a Stateful MIG so each VM keeps the same name and disk even after recreation.", vi: "Một đội database dùng Stateful MIG nên mỗi VM giữ nguyên tên và disk kể cả sau khi bị tạo lại." },
      { en: "A selective update on a new template only takes effect when the group is later resized, so new VMs come up on v2 gradually.", vi: "Một selective update trên template mới chỉ có hiệu lực khi group được resize sau, nên VM mới dần lên v2." },
    ],
  },
  objectives: [
    { en: "Identify the two pillars of MIG creation: instance template + autoscaling.", vi: "Nhận diện hai trụ cột khi tạo MIG: instance template + autoscaling." },
    { en: "Configure autoscaling: min/max instances, metric, initialization period, scale-in controls.", vi: "Cấu hình autoscaling: min/max instance, metric, thời gian khởi tạo, scale-in controls." },
    { en: "Distinguish rolling update vs rolling restart vs rolling replace.", vi: "Phân biệt rolling update vs rolling restart vs rolling replace." },
    { en: "Use maxSurge and maxUnavailable to control update behaviour (and know maxSurge isn't for restart).", vi: "Dùng maxSurge và maxUnavailable để điều khiển update (và biết maxSurge không dùng cho restart)." },
    { en: "Choose automatic (proactive) vs selective (opportunistic) update type.", vi: "Chọn kiểu cập nhật automatic (proactive) vs selective (opportunistic)." },
    { en: "Solve advanced scenarios (zero capacity reduction, no extra capacity, single-instance, fast spikes).", vi: "Giải các tình huống nâng cao (không giảm capacity, không dùng thêm capacity, một instance, scale nhanh)." },
  ],
  keyConcepts: [
    { term: "Instance template (mandatory)", en: "Blueprint for VM configuration. Required for every MIG; all VMs are identical and created from it.", vi: "Bản thiết kế cấu hình VM. Bắt buộc cho mọi MIG; mọi VM giống nhau và tạo từ nó." },
    { term: "Min / Max instances", en: "Floor and ceiling for the autoscaler. Setting min = max keeps a fixed count (e.g. exactly 1 or 3 always running).", vi: "Sàn và trần cho autoscaler. Đặt min = max giữ số cố định (vd luôn đúng 1 hoặc 3 VM)." },
    { term: "Scaling metric", en: "Signal that drives scaling: CPU utilization (default), load balancing utilization, or any Cloud Monitoring metric.", vi: "Tín hiệu điều khiển scale: CPU utilization (mặc định), load balancing utilization, hoặc metric bất kỳ từ Cloud Monitoring." },
    { term: "Initialization (cool-down) period", en: "Time given to a new VM/app to start up before health checks run. Prevents apps being wrongly marked unhealthy at startup.", vi: "Thời gian cho VM/app mới khởi động trước khi chạy health check. Tránh app bị đánh dấu unhealthy oan lúc khởi động." },
    { term: "Scale-in controls", en: "Limit how fast instances are removed (e.g. max 10% or 3 instances every 5 min) to avoid sudden drops on a temporary load dip.", vi: "Giới hạn tốc độ gỡ instance (vd tối đa 10% hoặc 3 instance mỗi 5 phút) để tránh giảm đột ngột khi tải tụt tạm thời." },
    { term: "Rolling update", en: "Gradually move ALL VMs to a NEW instance template (e.g. v1 → v2). Specify the new template + when to apply.", vi: "Dần đưa MỌI VM sang instance template MỚI (vd v1 → v2). Chỉ định template mới + khi nào áp dụng." },
    { term: "Rolling restart", en: "Restart VMs group by group. NO template change, no new VMs created (so maxSurge does not apply).", vi: "Khởi động lại VM theo từng nhóm. KHÔNG đổi template, không tạo VM mới (nên maxSurge không áp dụng)." },
    { term: "Rolling replace", en: "Replace existing VMs with new ones, still using the SAME (old) instance template.", vi: "Thay VM hiện có bằng VM mới, vẫn dùng instance template CŨ (như nhau)." },
    { term: "maxSurge / maxUnavailable", en: "maxSurge = extra temporary instances created during an update. maxUnavailable = how many may be down at once. Both as number or %.", vi: "maxSurge = số instance tạm thêm khi update. maxUnavailable = số được phép down cùng lúc. Cả hai dạng số hoặc %." },
    { term: "Automatic vs Selective update", en: "Automatic = proactive (apply now). Selective = opportunistic (apply only when the group is resized later, so new VMs get the new template).", vi: "Automatic = proactive (áp dụng ngay). Selective = opportunistic (chỉ áp dụng khi group được resize sau, VM mới sẽ dùng template mới)." },
  ],
  handsOn: [
    { en: "Set autoscaling with min/max, CPU target and an initialization (cool-down) period.", vi: "Đặt autoscaling với min/max, ngưỡng CPU và thời gian khởi tạo (cool-down).", cmd: "gcloud compute instance-groups managed set-autoscaling web-mig --region=us-central1 --min-num-replicas=1 --max-num-replicas=10 --target-cpu-utilization=0.6 --cool-down-period=60" },
    { en: "Roll out a NEW template with zero capacity reduction (maxSurge=1, maxUnavailable=0).", vi: "Triển khai template MỚI không giảm capacity (maxSurge=1, maxUnavailable=0).", cmd: "gcloud compute instance-groups managed rolling-action start-update web-mig --region=us-central1 --version=template=web-tmpl-v2 --max-surge=1 --max-unavailable=0" },
    { en: "Update one at a time WITHOUT extra capacity (maxSurge=0, maxUnavailable=1).", vi: "Cập nhật từng cái MỘT mà KHÔNG dùng thêm capacity (maxSurge=0, maxUnavailable=1).", cmd: "gcloud compute instance-groups managed rolling-action start-update web-mig --region=us-central1 --version=template=web-tmpl-v2 --max-surge=0 --max-unavailable=1" },
    { en: "Rolling restart all VMs without changing the template (no maxSurge).", vi: "Rolling restart toàn bộ VM mà không đổi template (không có maxSurge).", cmd: "gcloud compute instance-groups managed rolling-action restart web-mig --region=us-central1 --max-unavailable=1" },
  ],
  examTips: [
    { en: "'Update to a NEW version/template' → rolling UPDATE. 'Just restart, same template' → rolling RESTART. 'Replace VMs, same template' → rolling REPLACE.", vi: "'Cập nhật sang phiên bản/template MỚI' → rolling UPDATE. 'Chỉ restart, cùng template' → rolling RESTART. 'Thay VM, cùng template' → rolling REPLACE." },
    { en: "'No reduction in capacity during deploy' → maxSurge≥1 and maxUnavailable=0. 'No extra capacity, one at a time' → maxSurge=0 and maxUnavailable=1.", vi: "'Không giảm capacity khi deploy' → maxSurge≥1 và maxUnavailable=0. 'Không dùng thêm capacity, từng cái một' → maxSurge=0 và maxUnavailable=1." },
    { en: "App marked unhealthy at startup → increase the initialization / cool-down period (health check runs too early).", vi: "App bị đánh unhealthy lúc khởi động → tăng initialization / cool-down (health check chạy quá sớm)." },
    { en: "Respond faster to traffic spikes → lower the cool-down period and lower the autoscaling CPU target.", vi: "Phản ứng nhanh hơn với spike → giảm cool-down và hạ ngưỡng CPU autoscaling." },
    { en: "Exactly one VM always running with no scaling → set min = max = 1 (add a health check for self-healing).", vi: "Luôn đúng một VM, không scale → đặt min = max = 1 (thêm health check để tự phục hồi)." },
  ],
  mindmap: {
    en: `# Going Deeper: MIG Config
## Creating a MIG
- Instance template (mandatory)
  - Blueprint, identical VMs
- Autoscaling
  - Min / Max instances
  - Metric: CPU / LB util / Cloud Monitoring
  - Initialization (cool-down) period
  - Scale-in controls (no sudden drop)
## Managing a MIG
- Rolling UPDATE → new template
  - Specify new template + when
  - Automatic (proactive) / Selective (opportunistic)
  - maxSurge + maxUnavailable
- Rolling RESTART → same template
  - No new VMs → no maxSurge
- Rolling REPLACE → same template
  - New VMs, maxSurge applies
## Scenarios
- No capacity drop: surge=1, unavail=0
- No extra capacity: surge=0, unavail=1
- One VM always: min=max=1
- Fast spikes: lower cool-down + CPU target`,
    vi: `# Đi sâu hơn: Cấu hình MIG
## Tạo MIG
- Instance template (bắt buộc)
  - Bản thiết kế, các VM giống nhau
- Autoscaling
  - Min / Max instance
  - Metric: CPU / LB util / Cloud Monitoring
  - Thời gian initialization (cool-down)
  - Scale-in controls (không tụt đột ngột)
## Quản lý MIG
- Rolling UPDATE → template mới
  - Chỉ định template mới + khi nào
  - Automatic (proactive) / Selective (opportunistic)
  - maxSurge + maxUnavailable
- Rolling RESTART → cùng template
  - Không VM mới → không maxSurge
- Rolling REPLACE → cùng template
  - VM mới, maxSurge áp dụng
## Tình huống
- Không tụt capacity: surge=1, unavail=0
- Không thêm capacity: surge=0, unavail=1
- Luôn một VM: min=max=1
- Spike nhanh: giảm cool-down + ngưỡng CPU`,
  },
  quiz: [
    {
      q: { en: "During a deploy you must NEVER drop below current capacity, using one extra instance. How do you set surge/unavailable?", vi: "Khi deploy bạn KHÔNG được tụt dưới capacity hiện tại, dùng một instance thêm. Đặt surge/unavailable thế nào?" },
      options: [
        { en: "maxSurge=0, maxUnavailable=1", vi: "maxSurge=0, maxUnavailable=1" },
        { en: "maxSurge=1, maxUnavailable=0", vi: "maxSurge=1, maxUnavailable=0" },
        { en: "maxSurge=0, maxUnavailable=0", vi: "maxSurge=0, maxUnavailable=0" },
        { en: "maxSurge=1, maxUnavailable=1", vi: "maxSurge=1, maxUnavailable=1" },
      ],
      answer: 1,
      explain: { en: "maxSurge=1 adds one new VM first; maxUnavailable=0 means no existing VM goes down → capacity never drops.", vi: "maxSurge=1 thêm một VM mới trước; maxUnavailable=0 nghĩa không VM nào down → capacity không bao giờ tụt." },
    },
    {
      q: { en: "You want to upgrade all VMs to a v2 instance template gradually. Which operation?", vi: "Bạn muốn nâng cấp toàn bộ VM sang instance template v2 từ từ. Thao tác nào?" },
      options: [
        { en: "Rolling restart", vi: "Rolling restart" },
        { en: "Rolling replace", vi: "Rolling replace" },
        { en: "Rolling update", vi: "Rolling update" },
        { en: "Scale-in control", vi: "Scale-in control" },
      ],
      answer: 2,
      explain: { en: "Changing to a NEW template = rolling update. Restart/replace keep the same template.", vi: "Đổi sang template MỚI = rolling update. Restart/replace giữ cùng template." },
    },
    {
      q: { en: "Your app takes 120s to start and is wrongly marked unhealthy right after launch. Best fix?", vi: "App mất 120s khởi động và bị đánh unhealthy ngay sau khi chạy. Cách sửa tốt nhất?" },
      options: [
        { en: "Lower the CPU target", vi: "Hạ ngưỡng CPU" },
        { en: "Increase the initialization / cool-down period", vi: "Tăng thời gian initialization / cool-down" },
        { en: "Use an unmanaged group", vi: "Dùng unmanaged group" },
        { en: "Set maxSurge to 0", vi: "Đặt maxSurge = 0" },
      ],
      answer: 1,
      explain: { en: "The health check runs before the app is ready; give it time via the initialization/cool-down period.", vi: "Health check chạy trước khi app sẵn sàng; cho thời gian qua initialization/cool-down." },
    },
    {
      q: { en: "Which is TRUE about rolling restart?", vi: "Điều nào ĐÚNG về rolling restart?" },
      options: [
        { en: "It changes the instance template", vi: "Nó đổi instance template" },
        { en: "maxSurge applies because it creates new VMs", vi: "maxSurge áp dụng vì nó tạo VM mới" },
        { en: "It restarts existing VMs with no template change, so maxSurge does not apply", vi: "Nó khởi động lại VM hiện có, không đổi template, nên maxSurge không áp dụng" },
        { en: "It only works on unmanaged groups", vi: "Chỉ chạy trên unmanaged group" },
      ],
      answer: 2,
      explain: { en: "Rolling restart just restarts existing VMs (no new VMs, same template) so maxSurge has no meaning.", vi: "Rolling restart chỉ khởi động lại VM hiện có (không VM mới, cùng template) nên maxSurge vô nghĩa." },
    },
  ],
  flashcards: [
    { front: { en: "Two pillars of MIG creation", vi: "Hai trụ cột khi tạo MIG" }, back: { en: "Instance template (mandatory) + autoscaling configuration.", vi: "Instance template (bắt buộc) + cấu hình autoscaling." } },
    { front: { en: "Initialization / cool-down period", vi: "Thời gian initialization / cool-down" }, back: { en: "Time before health checks run on a new VM, so the app can start (avoids false unhealthy).", vi: "Thời gian trước khi health check chạy trên VM mới, để app khởi động (tránh unhealthy oan)." } },
    { front: { en: "maxSurge vs maxUnavailable", vi: "maxSurge vs maxUnavailable" }, back: { en: "maxSurge = extra temp VMs during update; maxUnavailable = how many may be down. maxSurge not used by rolling restart.", vi: "maxSurge = VM tạm thêm khi update; maxUnavailable = số được phép down. maxSurge không dùng cho rolling restart." } },
    { front: { en: "Automatic vs Selective update", vi: "Update Automatic vs Selective" }, back: { en: "Automatic = proactive (now). Selective = opportunistic (only when resized later).", vi: "Automatic = proactive (ngay). Selective = opportunistic (chỉ khi resize sau)." } },
    { front: { en: "No capacity reduction during deploy", vi: "Không giảm capacity khi deploy" }, back: { en: "maxSurge≥1, maxUnavailable=0.", vi: "maxSurge≥1, maxUnavailable=0." } },
    { front: { en: "Respond faster to spikes", vi: "Phản ứng spike nhanh hơn" }, back: { en: "Lower cool-down period + lower autoscaling CPU target.", vi: "Giảm cool-down + hạ ngưỡng CPU autoscaling." } },
  ],
  comparison: {
    title: { en: "Rolling Update vs Restart vs Replace", vi: "Rolling Update vs Restart vs Replace" },
    columns: [
      { en: "Operation", vi: "Thao tác" },
      { en: "Template change?", vi: "Đổi template?" },
      { en: "Creates new VMs?", vi: "Tạo VM mới?" },
      { en: "maxSurge applies?", vi: "maxSurge áp dụng?" },
    ],
    rows: [
      { cells: [{ en: "Rolling update", vi: "Rolling update" }, { en: "Yes (to new template)", vi: "Có (sang template mới)" }, { en: "Yes", vi: "Có" }, { en: "Yes", vi: "Có" }] },
      { cells: [{ en: "Rolling restart", vi: "Rolling restart" }, { en: "No (same template)", vi: "Không (cùng template)" }, { en: "No (restart existing)", vi: "Không (restart cái cũ)" }, { en: "No", vi: "Không" }] },
      { cells: [{ en: "Rolling replace", vi: "Rolling replace" }, { en: "No (same template)", vi: "Không (cùng template)" }, { en: "Yes (new VMs, old template)", vi: "Có (VM mới, template cũ)" }, { en: "Yes", vi: "Có" }] },
    ],
  },
};
