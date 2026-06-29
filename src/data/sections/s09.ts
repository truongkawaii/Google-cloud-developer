import type { Section } from "../../types";

const SLIDE =
  "https://github.com/in28minutes/course-material/raw/main/14-google-certified-professional-cloud-developer/Course-Presentation-GoogleCloudProfessionalCloudDeveloper-v2.pdf";

export const s09: Section = {
  id: "09-google-cloud-platform-gcp-getting-started-with-gcloud",
  number: "09",
  group: "tooling",
  videoCount: 6,
  estMinutes: 42,
  slideNotes: [
    { topic: { en: "core is the default (and optional) section", vi: "core là section mặc định (và tuỳ chọn)" }, detail: { en: "The slide stresses that core is the default SECTION, so specifying it is optional: 'gcloud config set project VALUE' and 'gcloud config set core/project VALUE' are equivalent. region/zone, however, sit under the compute section.", vi: "Slide nhấn mạnh core là SECTION mặc định, nên chỉ định nó là tuỳ chọn: 'gcloud config set project VALUE' và 'gcloud config set core/project VALUE' tương đương. Tuy nhiên region/zone nằm dưới section compute." } },
    { topic: { en: "set vs unset, and finding properties", vi: "set vs unset, và tìm property" }, detail: { en: "gcloud config set writes a property; the opposite is gcloud config unset. To discover what you can set, run 'gcloud config set --help' and look for the AVAILABLE PROPERTIES section.", vi: "gcloud config set ghi một property; ngược lại là gcloud config unset. Để biết những gì có thể đặt, chạy 'gcloud config set --help' và xem mục AVAILABLE PROPERTIES." } },
    { topic: { en: "Verbosity is a settable property", vi: "Verbosity là property đặt được" }, detail: { en: "Beyond project/region/zone, the slide shows you can set log verbosity, e.g. 'gcloud config set verbosity debug' (or core/verbosity), useful for troubleshooting command output.", vi: "Ngoài project/region/zone, slide cho thấy có thể đặt mức log verbosity, vd 'gcloud config set verbosity debug' (hoặc core/verbosity), hữu ích khi gỡ lỗi output lệnh." } },
    { topic: { en: "Creating a configuration does not auto-activate switching", vi: "Tạo và kích hoạt configuration là hai bước" }, detail: { en: "The slide lists create AND activate as separate verbs: 'configurations create dev' then 'configurations activate dev'. To juggle environments you explicitly activate the named config you want.", vi: "Slide liệt kê create VÀ activate là hai động từ riêng: 'configurations create dev' rồi 'configurations activate dev'. Để xoay giữa các môi trường bạn phải activate rõ ràng config có tên muốn dùng." } },
    { topic: { en: "Filters accept a list syntax", vi: "Filter chấp nhận cú pháp danh sách" }, detail: { en: "The slide shows --filter taking either one value or a parenthesised list, e.g. --filter=\"region:(us-central1 us-east1)\" to list zones in several regions at once.", vi: "Slide cho thấy --filter nhận một giá trị hoặc một danh sách trong ngoặc, vd --filter=\"region:(us-central1 us-east1)\" để liệt kê zone của nhiều region cùng lúc." } },
    { topic: { en: "Cloud Shell: 20-min timeout but $HOME survives", vi: "Cloud Shell: timeout 20 phút nhưng $HOME còn lại" }, detail: { en: "The session terminates after 20 inactive minutes and anything OUTSIDE $HOME is lost; the 5 GB $HOME (with files like .bashrc/.vimrc) persists between sessions but is deleted after 120 days of inactivity.", vi: "Phiên kết thúc sau 20 phút không hoạt động và mọi thứ NGOÀI $HOME bị mất; $HOME 5 GB (với file như .bashrc/.vimrc) lưu giữa các phiên nhưng bị xoá sau 120 ngày không hoạt động." } },
    { topic: { en: "Private SSH into VMs from Cloud Shell", vi: "SSH riêng vào VM từ Cloud Shell" }, detail: { en: "The slide notes Cloud Shell can securely SSH into VM instances over their private IPs using 'gcloud compute ssh', without exposing a public SSH endpoint.", vi: "Slide ghi Cloud Shell có thể SSH an toàn vào VM qua private IP của chúng bằng 'gcloud compute ssh', mà không cần lộ endpoint SSH public." } },
  ],
  scenarios: [
    { situation: { en: "What is the typical structure of a gcloud command?", vi: "Cấu trúc điển hình của một lệnh gcloud là gì?" }, answer: { en: "gcloud GROUP SUBGROUP ACTION ...", vi: "gcloud GROUP SUBGROUP ACTION ..." }, why: { en: "Every gcloud command follows GROUP (service, e.g. compute) → SUBGROUP (e.g. instances) → ACTION (create/list/...), optionally with flags.", vi: "Mọi lệnh gcloud theo GROUP (dịch vụ, vd compute) → SUBGROUP (vd instances) → ACTION (create/list/...), kèm tuỳ chọn nếu cần." } },
    { situation: { en: "How do you set a default region for Compute Engine without repeating it in every command?", vi: "Làm sao đặt region mặc định cho Compute Engine mà không lặp lại trong mỗi lệnh?" }, answer: { en: "gcloud config set compute/region us-central1", vi: "gcloud config set compute/region us-central1" }, why: { en: "region lives under the compute section, so you must qualify it as compute/region (unlike project which is in the default core section).", vi: "region nằm dưới section compute nên phải ghi compute/region (khác project vốn ở section core mặc định)." } },
    { situation: { en: "How do you set a default zone for Compute Engine without repeating it in every command?", vi: "Làm sao đặt zone mặc định cho Compute Engine mà không lặp lại trong mỗi lệnh?" }, answer: { en: "gcloud config set compute/zone us-central1-a", vi: "gcloud config set compute/zone us-central1-a" }, why: { en: "zone is also under the compute section; once set, commands use it implicitly so you skip --zone.", vi: "zone cũng nằm dưới section compute; sau khi đặt, các lệnh dùng ngầm nên khỏi cần --zone." } },
    { situation: { en: "You work on multiple environments/projects from the same machine and want to switch between them easily.", vi: "Bạn làm việc trên nhiều môi trường/project từ cùng một máy và muốn chuyển giữa chúng dễ dàng." }, answer: { en: "gcloud config configurations create / activate / list / describe / delete", vi: "gcloud config configurations create / activate / list / describe / delete" }, why: { en: "Named configurations hold separate sets of properties per environment; create then activate the one you want (name them dev, qa, project1-dev...).", vi: "Configuration có tên giữ các tập thuộc tính riêng cho mỗi môi trường; create rồi activate cái cần dùng (đặt tên dev, qa, project1-dev...)." } },
    { situation: { en: "How do you see the details of the gcloud active project (and other active properties)?", vi: "Làm sao xem chi tiết project đang active của gcloud (và các thuộc tính active khác)?" }, answer: { en: "gcloud config list", vi: "gcloud config list" }, why: { en: "config list prints all properties of the ACTIVE configuration, including the current project — not all configurations (that's configurations list).", vi: "config list in mọi thuộc tính của configuration đang ACTIVE, gồm project hiện tại — không phải mọi configuration (đó là configurations list)." } },
    { situation: { en: "From Cloud Shell you need to connect to a VM instance securely without exposing a public SSH endpoint.", vi: "Từ Cloud Shell bạn cần kết nối tới một VM một cách an toàn mà không lộ endpoint SSH public." }, answer: { en: "gcloud compute ssh (over the VM's private IP)", vi: "gcloud compute ssh (qua private IP của VM)" }, why: { en: "Cloud Shell can SSH into instances over their private IPs via gcloud compute ssh, avoiding a public SSH surface.", vi: "Cloud Shell có thể SSH vào instance qua private IP bằng gcloud compute ssh, tránh phải mở SSH ra public." } },
  ],
  slideLink: SLIDE,
  title: {
    en: "Getting Started with gcloud",
    vi: "Bắt đầu với gcloud",
  },
  summary: {
    en: "gcloud is the primary command line interface for Google Cloud, giving full resource control (create/delete/update/view) over 90%+ of services; specialized tools exist for a few services (bq for BigQuery, cbt for Bigtable, kubectl for Kubernetes). gcloud ships in the Cloud SDK (which needs Python) and is pre-installed in Cloud Shell. Use gcloud init to authorize an account and set a default project; gcloud config list shows the active configuration's properties. gcloud config set/unset writes/removes properties in the form section/property value (core is the default section, so core/project = project; region and zone live under compute). For multiple environments use gcloud config configurations create/list/activate/describe to switch between named configurations. Every gcloud command follows gcloud GROUP SUBGROUP ACTION (e.g. gcloud compute instances create/list/describe/delete), and you can append options like --machine-type or --filter. Cloud Shell runs on a temporary VM with 5 GB persistent $HOME, times out after 20 idle minutes (config from earlier sessions is lost), and $HOME is deleted after 120 days of inactivity.",
    vi: "gcloud là giao diện dòng lệnh chính cho Google Cloud, cho phép kiểm soát đầy đủ tài nguyên (tạo/xoá/cập nhật/xem) trên 90%+ dịch vụ; vài dịch vụ có công cụ chuyên biệt (bq cho BigQuery, cbt cho Bigtable, kubectl cho Kubernetes). gcloud nằm trong Cloud SDK (cần Python) và được cài sẵn trong Cloud Shell. Dùng gcloud init để uỷ quyền tài khoản và đặt project mặc định; gcloud config list hiển thị thuộc tính của configuration đang active. gcloud config set/unset ghi/xoá thuộc tính theo dạng section/property value (core là section mặc định, nên core/project = project; region và zone nằm dưới compute). Với nhiều môi trường dùng gcloud config configurations create/list/activate/describe để chuyển giữa các configuration có tên. Mọi lệnh gcloud theo cấu trúc gcloud GROUP SUBGROUP ACTION (vd gcloud compute instances create/list/describe/delete), và có thể thêm option như --machine-type hay --filter. Cloud Shell chạy trên một VM tạm với $HOME 5 GB lưu lâu dài, hết phiên sau 20 phút không hoạt động (cấu hình từ phiên trước bị mất), và $HOME bị xoá sau 120 ngày không hoạt động.",
  },
  simpleExplain: {
    en: `Instead of clicking buttons on a website to manage your cloud stuff, you can just type commands, like texting orders to a very obedient assistant. That assistant is called gcloud, and it can do almost everything for you. A few special jobs have their own dedicated assistants (one for the data-warehouse, one for the big database, one for the container clusters), but gcloud handles the rest.

The commands follow an easy pattern, like ordering food: first the restaurant, then the dish, then what to do, for example "compute instances create" means "in the compute area, with virtual machines, make a new one."

To save typing, you can set defaults once, like telling the assistant "by default, my city is this and my neighborhood is that," so you don't repeat it every time. And if you juggle several projects (work, personal, a client's), you keep a separate "profile" for each and switch between them with one command.

Finally, there's a free ready-made computer in your browser called Cloud Shell, where this assistant is already installed. Just remember: it takes a nap if you leave it idle for 20 minutes, and only your personal home folder (about 5 GB) is saved for next time.`,
    vi: `Thay vì bấm nút trên website để quản lý đồ trên cloud, bạn có thể chỉ cần gõ lệnh, giống như nhắn tin sai việc cho một trợ lý cực kỳ nghe lời. Trợ lý đó tên là gcloud, và nó làm được gần như mọi thứ cho bạn. Vài việc đặc biệt có trợ lý riêng (một cái cho kho dữ liệu, một cái cho database lớn, một cái cho cụm container), còn lại gcloud lo hết.

Câu lệnh theo một khuôn dễ nhớ, giống như gọi món: đầu tiên là nhà hàng, rồi tới món, rồi làm gì với nó, ví dụ "compute instances create" nghĩa là "trong khu compute, với các máy ảo, tạo một cái mới."

Để đỡ phải gõ nhiều, bạn có thể đặt sẵn mặc định một lần, kiểu dặn trợ lý "mặc định thành phố của tôi là cái này, khu phố là cái kia," để khỏi lặp lại mỗi lần. Và nếu bạn cùng lúc lo nhiều dự án (việc công ty, việc cá nhân, việc cho khách), bạn giữ một "hồ sơ" riêng cho mỗi cái rồi chuyển qua lại bằng một lệnh.

Cuối cùng, có một cái máy tính làm sẵn miễn phí ngay trong trình duyệt tên là Cloud Shell, nơi trợ lý này đã được cài sẵn. Chỉ cần nhớ: nó sẽ "ngủ" nếu bạn để yên 20 phút, và chỉ thư mục nhà riêng của bạn (khoảng 5 GB) được giữ lại cho lần sau.`,
  },
  deepDive: {
    what: {
      en: "gcloud is the primary command line interface for Google Cloud, letting you create, delete, update and view resources across 90%+ of services. It ships inside the Cloud SDK (which needs Python) and is pre-installed in Cloud Shell. A few services have their own specialized CLIs: bq for BigQuery, cbt for Bigtable and kubectl for Kubernetes. Every command follows the pattern gcloud GROUP SUBGROUP ACTION with optional flags.",
      vi: "gcloud là giao diện dòng lệnh chính cho Google Cloud, cho bạn tạo, xoá, cập nhật và xem tài nguyên trên 90%+ dịch vụ. Nó nằm trong Cloud SDK (cần Python) và được cài sẵn trong Cloud Shell. Vài dịch vụ có CLI chuyên biệt riêng: bq cho BigQuery, cbt cho Bigtable và kubectl cho Kubernetes. Mọi lệnh theo khuôn gcloud GROUP SUBGROUP ACTION kèm flag tuỳ chọn.",
    },
    why: {
      en: "Clicking through the web console is slow, hard to repeat and impossible to script. gcloud lets you automate, version-control and reproduce infrastructure work exactly, which is essential for real projects and for the certification exam. Setting default properties (project, region, zone) once means you stop retyping them in every command, and named configurations let you switch between work, personal and client environments instantly.",
      vi: "Bấm chuột qua web console thì chậm, khó lặp lại và không thể script. gcloud cho bạn tự động hoá, đưa vào version control và tái tạo công việc hạ tầng chính xác, điều rất quan trọng cho dự án thật và cho kỳ thi chứng chỉ. Đặt các property mặc định (project, region, zone) một lần nghĩa là bạn khỏi gõ lại trong mỗi lệnh, và các named configuration cho bạn chuyển giữa môi trường công việc, cá nhân và khách hàng tức thì.",
    },
    when: {
      en: "Use gcloud for almost any Google Cloud task from the terminal, especially scripting and automation. Use the specialized CLI when the service has one: bq for BigQuery queries, cbt for Bigtable, kubectl for Kubernetes objects. Use named configurations when you juggle multiple projects or environments. Reach for the web console instead when you're exploring a brand-new service visually or doing a one-off click-through.",
      vi: "Dùng gcloud cho gần như mọi tác vụ Google Cloud từ terminal, đặc biệt là scripting và tự động hoá. Dùng CLI chuyên biệt khi dịch vụ có sẵn: bq cho truy vấn BigQuery, cbt cho Bigtable, kubectl cho object Kubernetes. Dùng named configuration khi bạn xoay nhiều project hoặc môi trường. Hãy dùng web console khi bạn đang khám phá một dịch vụ mới một cách trực quan hoặc làm một thao tác bấm một lần.",
    },
    how: {
      en: "Start with gcloud init to authorize an account and set a default project, then gcloud config list to inspect the active configuration. Set defaults with gcloud config set, using section/property syntax: project is in the default core section (so 'set project' is enough), while region and zone live under compute (compute/region, compute/zone). Manage environments with gcloud config configurations create/activate/list. Run real commands as gcloud GROUP SUBGROUP ACTION and refine output with flags like --filter or --machine-type.",
      vi: "Bắt đầu với gcloud init để uỷ quyền tài khoản và đặt project mặc định, rồi gcloud config list để kiểm tra configuration đang active. Đặt mặc định bằng gcloud config set, dùng cú pháp section/property: project thuộc section core mặc định (nên 'set project' là đủ), còn region và zone nằm dưới compute (compute/region, compute/zone). Quản lý môi trường bằng gcloud config configurations create/activate/list. Chạy lệnh thật theo gcloud GROUP SUBGROUP ACTION và tinh chỉnh output bằng flag như --filter hay --machine-type.",
    },
    examples: [
      { en: "gcloud config set compute/region us-central1 sets a default region so you never type --region again.", vi: "gcloud config set compute/region us-central1 đặt region mặc định nên bạn không bao giờ phải gõ --region nữa." },
      { en: "gcloud compute instances create my-vm --machine-type=n2-standard-2 shows the GROUP SUBGROUP ACTION pattern.", vi: "gcloud compute instances create my-vm --machine-type=n2-standard-2 thể hiện khuôn GROUP SUBGROUP ACTION." },
      { en: "Creating dev and prod configurations and running configurations activate prod switches every default at once.", vi: "Tạo configuration dev và prod rồi chạy configurations activate prod chuyển mọi mặc định cùng lúc." },
      { en: "config list shows only the active config, while configurations list shows all of them with their values.", vi: "config list chỉ hiện config active, còn configurations list hiện tất cả cùng giá trị của chúng." },
      { en: "In Cloud Shell, leaving the tab idle for 20 minutes ends the session but your 5 GB $HOME survives for next time.", vi: "Trong Cloud Shell, để tab rảnh 20 phút sẽ kết thúc phiên nhưng $HOME 5 GB của bạn còn lại cho lần sau." },
    ],
  },
  objectives: [
    { en: "Explain what gcloud is and how it relates to the Cloud SDK and specialized CLIs (bq, cbt, kubectl).", vi: "Giải thích gcloud là gì và quan hệ với Cloud SDK cùng các CLI chuyên biệt (bq, cbt, kubectl)." },
    { en: "Use gcloud init and gcloud config list to set up and inspect the active configuration.", vi: "Dùng gcloud init và gcloud config list để thiết lập và kiểm tra configuration đang active." },
    { en: "Use gcloud config set/unset with the section/property syntax (core default; region/zone under compute).", vi: "Dùng gcloud config set/unset với cú pháp section/property (core mặc định; region/zone dưới compute)." },
    { en: "Manage multiple named configurations with gcloud config configurations create/list/activate/describe.", vi: "Quản lý nhiều configuration có tên bằng gcloud config configurations create/list/activate/describe." },
    { en: "Recognize the gcloud GROUP SUBGROUP ACTION structure and add options/filters.", vi: "Nhận biết cấu trúc gcloud GROUP SUBGROUP ACTION và thêm option/filter." },
    { en: "Recall Cloud Shell facts: temp VM, 5 GB $HOME, 20-min idle timeout, 120-day $HOME deletion.", vi: "Nhớ các điểm về Cloud Shell: VM tạm, $HOME 5 GB, timeout 20 phút, xoá $HOME sau 120 ngày." },
  ],
  keyConcepts: [
    { term: "gcloud", en: "The primary CLI for Google Cloud. Full resource control over 90%+ of services. Part of the Cloud SDK (requires Python).", vi: "CLI chính cho Google Cloud. Kiểm soát đầy đủ tài nguyên trên 90%+ dịch vụ. Thuộc Cloud SDK (cần Python)." },
    { term: "Specialized CLIs", en: "bq = BigQuery; cbt = Cloud Bigtable; kubectl = Kubernetes clusters. gcloud handles everything else.", vi: "bq = BigQuery; cbt = Cloud Bigtable; kubectl = cluster Kubernetes. gcloud lo mọi thứ còn lại." },
    { term: "gcloud init", en: "Initialize/re-initialize gcloud: authorize a Google account and set the default project for a configuration.", vi: "Khởi tạo/khởi tạo lại gcloud: uỷ quyền tài khoản Google và đặt project mặc định cho một configuration." },
    { term: "gcloud config list", en: "Lists the properties (account, project, region, zone) of the ACTIVE configuration only.", vi: "Liệt kê thuộc tính (account, project, region, zone) CHỈ của configuration đang ACTIVE." },
    { term: "gcloud config set / unset", en: "Set or remove a property in the active config. Syntax: section/property value. core is default (core/project = project); region & zone are under compute.", vi: "Đặt hoặc xoá một thuộc tính trong config active. Cú pháp: section/property value. core là mặc định (core/project = project); region & zone nằm dưới compute." },
    { term: "Configurations", en: "Named sets of properties for different environments/projects. Manage with gcloud config configurations create/list/activate/describe/delete; creating one auto-activates it.", vi: "Tập thuộc tính có tên cho các môi trường/project khác nhau. Quản lý bằng gcloud config configurations create/list/activate/describe/delete; tạo mới sẽ tự kích hoạt." },
    { term: "gcloud command structure", en: "gcloud GROUP SUBGROUP ACTION [options]. e.g. gcloud compute instances create. Groups: config, compute, container, dataflow, functions, iam...", vi: "gcloud GROUP SUBGROUP ACTION [option]. vd gcloud compute instances create. Group: config, compute, container, dataflow, functions, iam..." },
    { term: "Cloud Shell", en: "Browser CLI on a temporary VM with gcloud/SDK, kubectl, git, code editor pre-installed. 5 GB persistent $HOME; ends after 20 idle min; $HOME deleted after 120 days idle.", vi: "CLI trên trình duyệt chạy trên VM tạm, cài sẵn gcloud/SDK, kubectl, git, code editor. $HOME 5 GB lưu lâu dài; hết phiên sau 20 phút rảnh; $HOME bị xoá sau 120 ngày rảnh." },
    { term: "API enablement", en: "Services aren't enabled by default per project. The first time you use a service (e.g. set compute/region) gcloud prompts to enable its API.", vi: "Dịch vụ không bật mặc định cho mỗi project. Lần đầu dùng một dịch vụ (vd set compute/region) gcloud nhắc bật API của nó." },
  ],
  handsOn: [
    { en: "Initialize gcloud, authorize your account and set a default project; then view the active config.", vi: "Khởi tạo gcloud, uỷ quyền tài khoản và đặt project mặc định; rồi xem config active.", cmd: "gcloud init\ngcloud config list" },
    { en: "Set default region and zone (under the compute section) so you don't repeat them in every command.", vi: "Đặt region và zone mặc định (dưới section compute) để khỏi lặp lại trong mỗi lệnh.", cmd: "gcloud config set compute/region us-central1\ngcloud config set compute/zone us-central1-a\ngcloud config set project MY_PROJECT_ID" },
    { en: "Manage multiple environments with named configurations and switch between them.", vi: "Quản lý nhiều môi trường bằng configuration có tên và chuyển giữa chúng.", cmd: "gcloud config configurations create project1-dev\ngcloud config configurations list\ngcloud config configurations activate project1-dev" },
    { en: "Use the GROUP SUBGROUP ACTION structure: create, list, describe, delete a VM (pass options).", vi: "Dùng cấu trúc GROUP SUBGROUP ACTION: create, list, describe, delete một VM (truyền option).", cmd: "gcloud compute instances create my-first-vm-from-gcloud --machine-type=n2-standard-2\ngcloud compute instances list\ngcloud compute instances describe my-first-vm-from-gcloud\ngcloud compute instances delete my-first-vm-from-gcloud" },
    { en: "Filter list output, e.g. zones by region; use --help on any command.", vi: "Lọc kết quả list, vd zone theo region; dùng --help cho bất kỳ lệnh nào.", cmd: "gcloud compute zones list --filter=\"region:( us-central1 us-east1 )\"\ngcloud config --help" },
  ],
  examTips: [
    { en: "Keyword → tool: most services = gcloud; BigQuery = bq; Bigtable = cbt; Kubernetes = kubectl. gcloud is part of the Cloud SDK (needs Python).", vi: "Từ khoá → công cụ: hầu hết dịch vụ = gcloud; BigQuery = bq; Bigtable = cbt; Kubernetes = kubectl. gcloud thuộc Cloud SDK (cần Python)." },
    { en: "config list = active configuration only; configurations list = ALL configurations and their values. Don't confuse the two.", vi: "config list = chỉ configuration active; configurations list = TẤT CẢ configuration và giá trị. Đừng nhầm hai lệnh này." },
    { en: "Set region/zone under compute (compute/region, compute/zone). project is under the default core section, so 'set project' is enough (no 'core/').", vi: "Đặt region/zone dưới compute (compute/region, compute/zone). project thuộc section core mặc định, nên 'set project' là đủ (không cần 'core/')." },
    { en: "Cloud Shell: temporary VM, 5 GB persistent $HOME, 20-min idle timeout (non-$HOME state lost), $HOME deleted after 120 days idle. SSH to VMs over private IPs via gcloud compute ssh.", vi: "Cloud Shell: VM tạm, $HOME 5 GB lưu lâu dài, timeout 20 phút (state ngoài $HOME mất), $HOME bị xoá sau 120 ngày rảnh. SSH tới VM qua private IP bằng gcloud compute ssh." },
  ],
  mindmap: {
    en: `# gcloud
## What
- Primary CLI for Google Cloud (90%+ services)
- Part of Cloud SDK (needs Python)
- Pre-installed in Cloud Shell
- Specialized: bq, cbt, kubectl
## Config commands
- gcloud init: authorize + set project
- gcloud config list: active config props
- gcloud config set section/property value
  - core default (core/project = project)
  - compute/region, compute/zone
- gcloud config unset: remove property
## Configurations
- configurations create / list / activate / describe / delete
- For multiple envs/projects
- Create auto-activates
- Name them well (project1-dev, qa...)
## Command structure
- gcloud GROUP SUBGROUP ACTION [options]
- e.g. compute instances create/list/describe/delete
- Options: --machine-type, --filter, --help
## Cloud Shell
- Temporary VM
- 5 GB persistent $HOME
- 20-min idle timeout
- $HOME deleted after 120 days idle
- gcloud, kubectl, git, code editor preinstalled
- SSH to VMs via private IP`,
    vi: `# gcloud
## Là gì
- CLI chính cho Google Cloud (90%+ dịch vụ)
- Thuộc Cloud SDK (cần Python)
- Cài sẵn trong Cloud Shell
- Chuyên biệt: bq, cbt, kubectl
## Lệnh config
- gcloud init: uỷ quyền + đặt project
- gcloud config list: thuộc tính config active
- gcloud config set section/property value
  - core mặc định (core/project = project)
  - compute/region, compute/zone
- gcloud config unset: xoá thuộc tính
## Configurations
- configurations create / list / activate / describe / delete
- Cho nhiều môi trường/project
- Tạo mới tự kích hoạt
- Đặt tên rõ ràng (project1-dev, qa...)
## Cấu trúc lệnh
- gcloud GROUP SUBGROUP ACTION [options]
- vd compute instances create/list/describe/delete
- Option: --machine-type, --filter, --help
## Cloud Shell
- VM tạm
- $HOME 5 GB lưu lâu dài
- Timeout 20 phút không hoạt động
- $HOME xoá sau 120 ngày rảnh
- Cài sẵn gcloud, kubectl, git, code editor
- SSH tới VM qua private IP`,
  },
  quiz: [
    {
      q: { en: "What is the difference between 'gcloud config list' and 'gcloud config configurations list'?", vi: "Khác nhau giữa 'gcloud config list' và 'gcloud config configurations list' là gì?" },
      options: [
        { en: "They are identical", vi: "Chúng giống hệt nhau" },
        { en: "config list shows the active configuration's values; configurations list shows ALL configurations and their values", vi: "config list hiển thị giá trị của configuration active; configurations list hiển thị TẤT CẢ configuration và giá trị" },
        { en: "config list shows all configs; configurations list shows only the active one", vi: "config list hiển thị tất cả config; configurations list chỉ hiển thị cái active" },
        { en: "configurations list only works in Cloud Shell", vi: "configurations list chỉ chạy trong Cloud Shell" },
      ],
      answer: 1,
      explain: { en: "config list = active config only; configurations list = every configuration with its set values.", vi: "config list = chỉ config active; configurations list = mọi configuration cùng giá trị đã đặt." },
    },
    {
      q: { en: "Which command sets the default Compute Engine region so you don't repeat --region in every command?", vi: "Lệnh nào đặt region mặc định cho Compute Engine để khỏi lặp --region trong mỗi lệnh?" },
      options: [
        { en: "gcloud config set region us-central1", vi: "gcloud config set region us-central1" },
        { en: "gcloud config set compute/region us-central1", vi: "gcloud config set compute/region us-central1" },
        { en: "gcloud config set core/region us-central1", vi: "gcloud config set core/region us-central1" },
        { en: "gcloud compute region set us-central1", vi: "gcloud compute region set us-central1" },
      ],
      answer: 1,
      explain: { en: "Region and zone live under the compute section: compute/region (and compute/zone).", vi: "Region và zone nằm dưới section compute: compute/region (và compute/zone)." },
    },
    {
      q: { en: "What is the general structure of a gcloud command?", vi: "Cấu trúc chung của một lệnh gcloud là gì?" },
      options: [
        { en: "gcloud ACTION GROUP SUBGROUP", vi: "gcloud ACTION GROUP SUBGROUP" },
        { en: "gcloud GROUP SUBGROUP ACTION", vi: "gcloud GROUP SUBGROUP ACTION" },
        { en: "gcloud SUBGROUP GROUP ACTION", vi: "gcloud SUBGROUP GROUP ACTION" },
        { en: "gcloud ACTION SUBGROUP GROUP", vi: "gcloud ACTION SUBGROUP GROUP" },
      ],
      answer: 1,
      explain: { en: "gcloud GROUP SUBGROUP ACTION, e.g. gcloud compute instances create.", vi: "gcloud GROUP SUBGROUP ACTION, vd gcloud compute instances create." },
    },
    {
      q: { en: "After 25 minutes of inactivity your Cloud Shell session ended. What persists?", vi: "Sau 25 phút không hoạt động, phiên Cloud Shell kết thúc. Cái gì còn lại?" },
      options: [
        { en: "Nothing — everything is wiped immediately", vi: "Không gì cả — mọi thứ bị xoá ngay" },
        { en: "The 5 GB $HOME directory persists; non-$HOME state and gcloud session config are lost", vi: "Thư mục $HOME 5 GB còn lại; state ngoài $HOME và config phiên gcloud bị mất" },
        { en: "All gcloud configurations persist forever", vi: "Mọi configuration gcloud tồn tại mãi mãi" },
        { en: "Only installed tools are removed", vi: "Chỉ các công cụ đã cài bị gỡ" },
      ],
      answer: 1,
      explain: { en: "Session ends after 20 idle minutes; only the 5 GB $HOME persists (and is itself deleted after 120 days idle).", vi: "Phiên kết thúc sau 20 phút rảnh; chỉ $HOME 5 GB còn lại (và chính nó bị xoá sau 120 ngày rảnh)." },
    },
    {
      q: { en: "Which specialized CLI tool is used for BigQuery?", vi: "Công cụ CLI chuyên biệt nào dùng cho BigQuery?" },
      options: [
        { en: "cbt", vi: "cbt" },
        { en: "kubectl", vi: "kubectl" },
        { en: "bq", vi: "bq" },
        { en: "gsutil", vi: "gsutil" },
      ],
      answer: 2,
      explain: { en: "bq is the BigQuery CLI; cbt is for Bigtable; kubectl is for Kubernetes; gcloud covers most else.", vi: "bq là CLI của BigQuery; cbt cho Bigtable; kubectl cho Kubernetes; gcloud lo phần lớn còn lại." },
    },
  ],
  flashcards: [
    { front: { en: "What is gcloud?", vi: "gcloud là gì?" }, back: { en: "Primary CLI for Google Cloud (90%+ services), part of the Cloud SDK (needs Python)", vi: "CLI chính cho Google Cloud (90%+ dịch vụ), thuộc Cloud SDK (cần Python)" } },
    { front: { en: "CLIs: BigQuery / Bigtable / Kubernetes", vi: "CLI: BigQuery / Bigtable / Kubernetes" }, back: { en: "bq / cbt / kubectl", vi: "bq / cbt / kubectl" } },
    { front: { en: "gcloud init does what?", vi: "gcloud init làm gì?" }, back: { en: "Initializes/authorizes gcloud: sets account + default project", vi: "Khởi tạo/uỷ quyền gcloud: đặt account + project mặc định" } },
    { front: { en: "config list vs configurations list", vi: "config list vs configurations list" }, back: { en: "config list = active config only; configurations list = all configs", vi: "config list = chỉ config active; configurations list = tất cả config" } },
    { front: { en: "Set region & zone", vi: "Đặt region & zone" }, back: { en: "gcloud config set compute/region ...  /  compute/zone ... (under compute)", vi: "gcloud config set compute/region ...  /  compute/zone ... (dưới compute)" } },
    { front: { en: "gcloud command structure", vi: "Cấu trúc lệnh gcloud" }, back: { en: "gcloud GROUP SUBGROUP ACTION [options], e.g. compute instances create", vi: "gcloud GROUP SUBGROUP ACTION [option], vd compute instances create" } },
    { front: { en: "Cloud Shell key facts", vi: "Điểm chính về Cloud Shell" }, back: { en: "Temp VM, 5 GB persistent $HOME, 20-min idle timeout, $HOME deleted after 120 days idle", vi: "VM tạm, $HOME 5 GB lưu lâu, timeout 20 phút, $HOME xoá sau 120 ngày rảnh" } },
  ],
};
