import type { Section } from "../../types";

const SLIDE =
  "https://github.com/in28minutes/course-material/raw/main/14-google-certified-professional-cloud-developer/Course-Presentation-GoogleCloudProfessionalCloudDeveloper-v2.pdf";

export const s36: Section = {
  id: "36-creating-private-networks-with-google-cloud-vpc",
  number: "36",
  group: "networking",
  videoCount: 9,
  estMinutes: 63,
  slideNotes: [
    { topic: { en: "Create a managed DNS zone via gcloud", vi: "Tạo managed DNS zone bằng gcloud" }, detail: { en: "`gcloud dns managed-zones create ZONE_NAME` creates a Cloud DNS hosting zone. Key flags: `--dns-name` (the domain), `--description`, and `--visibility` set to `public` (resolvable on the internet) or `private`. A private zone also needs `--networks` to list the VPC(s) it serves.", vi: "`gcloud dns managed-zones create ZONE_NAME` tạo một zone host DNS trong Cloud DNS. Cờ chính: `--dns-name` (tên miền), `--description`, và `--visibility` đặt là `public` (phân giải trên internet) hoặc `private`. Zone private còn cần `--networks` để liệt kê VPC mà nó phục vụ." } },
    { topic: { en: "DNS records are changed inside a transaction", vi: "Thay đổi DNS record trong một transaction" }, detail: { en: "Cloud DNS edits are applied atomically as a 3-step transaction, not one-off commands. This guarantees all record changes succeed or fail together, avoiding a half-applied zone.", vi: "Cloud DNS áp dụng chỉnh sửa theo cơ chế atomic qua một transaction 3 bước, không phải từng lệnh riêng lẻ. Điều này đảm bảo mọi thay đổi record cùng thành công hoặc cùng thất bại, tránh tình trạng zone bị áp dụng nửa vời." } },
    { topic: { en: "Step 1 — start the transaction", vi: "Bước 1 — bắt đầu transaction" }, detail: { en: "`gcloud dns record-sets transaction start --zone=ZONE_NAME` opens a local transaction file capturing the current zone state, ready for edits.", vi: "`gcloud dns record-sets transaction start --zone=ZONE_NAME` mở một file transaction cục bộ ghi lại trạng thái hiện tại của zone, sẵn sàng để chỉnh sửa." } },
    { topic: { en: "Step 2 — add the record change", vi: "Bước 2 — thêm thay đổi record" }, detail: { en: "`gcloud dns record-sets transaction add --name=REC_NAME --ttl=TTL_VALUE --type=A/CNAME --zone=ZONE_NAME` stages a record. `--type` is the DNS record type (A maps to an IP, CNAME to another name) and `--ttl` is how long resolvers may cache it.", vi: "`gcloud dns record-sets transaction add --name=REC_NAME --ttl=TTL_VALUE --type=A/CNAME --zone=ZONE_NAME` đưa một record vào hàng chờ. `--type` là loại record DNS (A trỏ tới IP, CNAME trỏ tới tên khác) và `--ttl` là thời gian resolver được phép cache." } },
    { topic: { en: "Step 3 — execute the transaction", vi: "Bước 3 — thực thi transaction" }, detail: { en: "`gcloud dns record-sets transaction execute --zone=ZONE_NAME` commits all staged changes to Cloud DNS at once. Until you execute, nothing is published.", vi: "`gcloud dns record-sets transaction execute --zone=ZONE_NAME` commit toàn bộ thay đổi đang chờ lên Cloud DNS cùng lúc. Trước khi execute, chưa có gì được publish." } },
  ],
  scenarios: [
    { situation: { en: "Your organization has many projects in the SAME org and wants resources in different projects to talk over internal IPs, with network admins managing the network separately.", vi: "Tổ chức của bạn có nhiều project trong CÙNG org và muốn tài nguyên ở các project khác nhau giao tiếp qua IP nội bộ, với network admin quản lý mạng riêng." }, answer: { en: "Shared VPC", vi: "Shared VPC" }, why: { en: "Created at org/shared-folder level by a Shared VPC Admin: one host project holds the network, service projects attach to it — giving separation of concerns.", vi: "Tạo ở cấp org/shared-folder bởi Shared VPC Admin: một host project chứa mạng, các service project gắn vào — đạt tách trách nhiệm." } },
    { situation: { en: "You need to connect VPC networks that may be in different projects or even DIFFERENT organizations.", vi: "Bạn cần kết nối các VPC network có thể ở project khác nhau hoặc thậm chí KHÁC tổ chức." }, answer: { en: "VPC Peering", vi: "VPC Peering" }, why: { en: "Peered networks communicate over internal IPs inside Google's network — efficient, secure, no egress charge; admin roles are NOT shared across peers.", vi: "Mạng peer giao tiếp qua IP nội bộ trong mạng Google — hiệu quả, an toàn, không phí egress; quyền admin KHÔNG chia sẻ giữa các peer." } },
    { situation: { en: "You want to connect an on-prem network to GCP over the internet, cheaply, with encrypted traffic.", vi: "Bạn muốn kết nối mạng on-prem tới GCP qua internet, rẻ, với lưu lượng được mã hoá." }, answer: { en: "Cloud VPN (IPsec tunnel)", vi: "Cloud VPN (IPsec tunnel)" }, why: { en: "VPN traffic goes over the public internet encrypted via IKE. HA-VPN = 99.99% SLA, dynamic routing only; Classic = 99.9%, static + dynamic.", vi: "Lưu lượng VPN đi qua internet công cộng, mã hoá bằng IKE. HA-VPN = SLA 99.99%, chỉ định tuyến dynamic; Classic = 99.9%, static + dynamic." } },
    { situation: { en: "You need a private, very high-bandwidth (e.g. 100 Gbps) physical link between on-prem and your VPC.", vi: "Bạn cần kết nối vật lý riêng, băng thông rất cao (vd 100 Gbps) giữa on-prem và VPC." }, answer: { en: "Dedicated Cloud Interconnect", vi: "Dedicated Cloud Interconnect" }, why: { en: "Interconnect is a private high-speed physical link (Dedicated 10/100 Gbps; Partner 50 Mbps–10 Gbps), traffic stays private and egress cost is lower.", vi: "Interconnect là kết nối vật lý tốc độ cao riêng (Dedicated 10/100 Gbps; Partner 50 Mbps–10 Gbps), lưu lượng giữ riêng tư và phí egress thấp hơn." } },
    { situation: { en: "You created a VPC and external users still can't SSH into a VM, even though nothing seems blocked explicitly.", vi: "Bạn tạo một VPC và người dùng bên ngoài vẫn không SSH được vào VM, dù có vẻ không có gì chặn rõ ràng." }, answer: { en: "Add an ingress firewall rule (priority < 65535) allowing TCP:22", vi: "Thêm firewall rule ingress (priority < 65535) cho phép TCP:22" }, why: { en: "The implied rule (priority 65535) denies all ingress; you must add a higher-priority allow rule. The default VPC already includes allow-ssh.", vi: "Rule ngầm định (priority 65535) chặn mọi ingress; phải thêm rule allow ưu tiên cao hơn. Mạng default đã có sẵn allow-ssh." } },
    { situation: { en: "You're designing a production VPC and don't want subnets auto-created in every region with default ranges.", vi: "Bạn thiết kế VPC production và không muốn subnet tự tạo ở mọi region với dải mặc định." }, answer: { en: "Custom-mode VPC", vi: "VPC custom-mode" }, why: { en: "Custom-mode lets you create subnets manually with chosen CIDR ranges — recommended for production; auto-mode (the default network) creates one per region.", vi: "Custom-mode cho bạn tự tạo subnet với dải CIDR tự chọn — khuyến nghị cho production; auto-mode (mạng default) tạo một subnet mỗi region." } },
  ],
  slideLink: SLIDE,
  title: {
    en: "Creating Private Networks with Google Cloud VPC",
    vi: "Tạo mạng riêng với Google Cloud VPC",
  },
  summary: {
    en: "A VPC (Virtual Private Cloud) is your own isolated private network in Google Cloud; best practice is to put all resources inside a VPC. Crucially, in GCP a VPC is a GLOBAL resource (unlike AWS where it is regional), while SUBNETS are regional. Subnets separate public resources (load balancers, internet-facing) from private resources (databases, VMs) and spread resources across regions for HA. VPCs are auto-mode (a subnet auto-created in every region — the default network) or custom-mode (you create subnets manually; recommended for production). Subnet IP ranges are expressed as CIDR blocks (e.g. /28 = 16 addresses; /32 = one IP; 0.0.0.0/0 = all IPv4). Firewall rules are STATEFUL and have a priority 0–65535 (lower = higher). An implied rule (priority 65535) allows all egress and denies all ingress; the default VPC adds rules for internal traffic, SSH (22), RDP (3389) and ICMP. Connect networks/projects with Shared VPC (one host + service projects, within one org) and VPC Peering (across projects/orgs, internal IPs). Hybrid cloud: Cloud VPN (IPsec over internet, HA-VPN 99.99% / Classic 99.9%), Cloud Interconnect (private physical link — Dedicated 10/100 Gbps or Partner 50 Mbps–10 Gbps), and Direct Peering (low-level, not a GCP service, not recommended).",
    vi: "VPC (Virtual Private Cloud) là mạng riêng cô lập của bạn trong Google Cloud; best practice là đặt mọi tài nguyên trong VPC. Quan trọng: trên GCP, VPC là tài nguyên TOÀN CẦU (khác AWS nơi VPC theo region), còn SUBNET thì theo region. Subnet tách tài nguyên public (load balancer, hướng internet) khỏi tài nguyên private (database, VM) và phân bổ tài nguyên qua nhiều region để HA. VPC có chế độ auto-mode (tự tạo subnet ở mọi region — mạng default) hoặc custom-mode (tự tạo subnet thủ công; khuyến nghị cho production). Dải IP subnet biểu diễn bằng CIDR block (vd /28 = 16 địa chỉ; /32 = một IP; 0.0.0.0/0 = toàn bộ IPv4). Firewall rule có TRẠNG THÁI (stateful) và có priority 0–65535 (nhỏ hơn = ưu tiên cao hơn). Một rule ngầm định (priority 65535) cho phép mọi egress và chặn mọi ingress; mạng default thêm rule cho lưu lượng nội bộ, SSH (22), RDP (3389) và ICMP. Kết nối mạng/project bằng Shared VPC (một host + service project, trong cùng tổ chức) và VPC Peering (qua project/tổ chức, dùng IP nội bộ). Hybrid cloud: Cloud VPN (IPsec qua internet, HA-VPN 99.99% / Classic 99.9%), Cloud Interconnect (kết nối vật lý riêng — Dedicated 10/100 Gbps hoặc Partner 50 Mbps–10 Gbps), và Direct Peering (mức thấp, không phải dịch vụ GCP, không khuyến nghị).",
  },
  simpleExplain: {
    en: `A VPC is your own private, gated neighborhood inside Google Cloud where all your machines live, fenced off from everyone else's. One surprising thing: in Google Cloud this neighborhood stretches across the WHOLE world at once (it is "global"), while the individual streets inside it - the subnets - each belong to one region (one city). You use different streets to keep the shops facing the public separate from the houses you want hidden away.

Firewall rules are the security gate guards. They are "stateful", meaning if you let someone in, their reply is automatically allowed back out. Each guard has a priority number, and the smaller number wins. By default there is a hidden rule that lets everything OUT but blocks everything coming IN - so if nobody can reach your machine, you usually just need to add an "allow" rule.

To connect neighborhoods together you have choices: Shared VPC lets several teams in the same company share one neighborhood. VPC Peering builds a private bridge between two neighborhoods, even if they belong to different companies. And to link your old office building (on-premises) to the cloud, you either use a cheap encrypted tunnel over the public internet (Cloud VPN) or pay for a dedicated private cable for huge, fast traffic (Cloud Interconnect).`,
    vi: `VPC là khu phố riêng có cổng của riêng bạn bên trong Google Cloud, nơi tất cả máy móc của bạn sống, được rào kín tách khỏi của người khác. Một điều bất ngờ: trong Google Cloud, khu phố này trải khắp TOÀN THẾ GIỚI cùng lúc (nó "toàn cầu"), còn từng con đường bên trong - các subnet - mỗi cái thuộc về một region (một thành phố). Bạn dùng các con đường khác nhau để tách những cửa hàng hướng ra công chúng khỏi những ngôi nhà bạn muốn giấu kín.

Firewall rule là mấy bác bảo vệ ở cổng. Chúng "stateful", nghĩa là nếu bạn cho ai vào, câu trả lời của họ tự động được phép đi ra. Mỗi bác có một số ưu tiên, và số nhỏ hơn thì thắng. Mặc định có một luật ẩn cho phép mọi thứ đi RA nhưng chặn mọi thứ đi VÀO - nên nếu không ai vào được máy của bạn, thường chỉ cần thêm một luật "cho phép".

Để nối các khu phố lại với nhau bạn có nhiều lựa chọn: Shared VPC cho nhiều đội trong cùng công ty dùng chung một khu phố. VPC Peering xây một cây cầu riêng giữa hai khu phố, kể cả khi chúng thuộc các công ty khác nhau. Còn để nối tòa nhà văn phòng cũ (on-premises) với cloud, bạn dùng một đường hầm mã hóa giá rẻ qua internet công cộng (Cloud VPN) hoặc trả tiền cho một sợi cáp riêng chuyên dụng để chạy lưu lượng cực lớn, cực nhanh (Cloud Interconnect).`,
  },
  deepDive: {
    what: {
      en: "A VPC (Virtual Private Cloud) is your own isolated private network inside Google Cloud where your resources live. A surprising key fact: in GCP a VPC is a GLOBAL resource spanning all regions, while subnets are REGIONAL sub-ranges within it. Firewall rules (stateful, with a priority), Shared VPC, VPC Peering, Cloud VPN and Cloud Interconnect are the building blocks for securing and connecting these networks.",
      vi: "VPC (Virtual Private Cloud) là mạng riêng cô lập của bạn bên trong Google Cloud, nơi tài nguyên của bạn sống. Một điểm bất ngờ quan trọng: trên GCP, VPC là tài nguyên TOÀN CẦU trải mọi region, còn subnet là dải con THEO REGION bên trong nó. Firewall rule (có trạng thái, có priority), Shared VPC, VPC Peering, Cloud VPN và Cloud Interconnect là các khối để bảo mật và kết nối các mạng này.",
    },
    why: {
      en: "A VPC isolates your traffic from everyone else and lets you separate public resources (load balancers) from private ones (databases, VMs). Subnets place resources across regions for high availability, and firewall rules control exactly what can talk to what. Connecting options matter because real systems span multiple projects, organizations, and on-premises data centers.",
      vi: "Một VPC cô lập lưu lượng của bạn khỏi người khác và cho phép tách tài nguyên public (load balancer) khỏi tài nguyên private (database, VM). Subnet đặt tài nguyên qua nhiều region để tính sẵn sàng cao, và firewall rule kiểm soát chính xác cái gì được nói chuyện với cái gì. Các lựa chọn kết nối quan trọng vì hệ thống thực trải nhiều project, tổ chức, và data center on-premises.",
    },
    when: {
      en: "Use custom-mode VPCs for production (you pick CIDR ranges) and avoid the auto-mode default network. Use Shared VPC to share one network across projects in the SAME organization; use VPC Peering to connect VPCs across projects or even different organizations. For hybrid cloud, pick Cloud VPN when traffic over the internet is fine and cheap; pick Cloud Interconnect when you need a private, high-bandwidth physical link.",
      vi: "Dùng VPC custom-mode cho production (bạn chọn dải CIDR) và tránh mạng default auto-mode. Dùng Shared VPC để chia sẻ một mạng qua các project trong CÙNG tổ chức; dùng VPC Peering để kết nối VPC qua project hoặc thậm chí khác tổ chức. Với hybrid cloud, chọn Cloud VPN khi lưu lượng qua internet là ổn và rẻ; chọn Cloud Interconnect khi cần kết nối vật lý riêng, băng thông cao.",
    },
    how: {
      en: "Create a custom VPC with gcloud compute networks create my-vpc --subnet-mode=custom, then add subnets per region with chosen CIDR ranges. Remember the implied rule (priority 65535) denies all ingress, so add an allow rule (priority < 65535) for ports like TCP:22. CIDR sizing: /28 = 16 addresses, /32 = one IP, 0.0.0.0/0 = all IPv4. Peer networks with gcloud compute networks peerings create, and choose HA-VPN (99.99%) vs Classic VPN (99.9%) for VPN.",
      vi: "Tạo VPC custom bằng gcloud compute networks create my-vpc --subnet-mode=custom, rồi thêm subnet theo từng region với dải CIDR tự chọn. Nhớ rằng rule ngầm định (priority 65535) chặn mọi ingress, nên thêm rule allow (priority < 65535) cho cổng như TCP:22. Kích thước CIDR: /28 = 16 địa chỉ, /32 = một IP, 0.0.0.0/0 = toàn bộ IPv4. Peer mạng bằng gcloud compute networks peerings create, và chọn HA-VPN (99.99%) vs Classic VPN (99.9%) cho VPN.",
    },
    examples: [
      { en: "A production VPC is custom-mode with separate subnets for web servers (public) and databases (private).", vi: "Một VPC production ở chế độ custom-mode với subnet riêng cho web server (public) và database (private)." },
      { en: "External SSH fails until you add an ingress firewall rule allowing TCP:22 with priority below 65535.", vi: "SSH bên ngoài thất bại cho tới khi bạn thêm firewall rule ingress cho phép TCP:22 với priority dưới 65535." },
      { en: "A company shares one host-project network across many service projects using Shared VPC.", vi: "Một công ty chia sẻ một mạng host-project qua nhiều service project bằng Shared VPC." },
      { en: "Two VPCs in different organizations talk over internal IPs via VPC Peering with no egress charge.", vi: "Hai VPC ở các tổ chức khác nhau nói chuyện qua IP nội bộ bằng VPC Peering mà không tốn phí egress." },
      { en: "An on-prem data center connects to the VPC with a 100 Gbps Dedicated Cloud Interconnect for high-bandwidth, private traffic.", vi: "Một data center on-prem kết nối tới VPC bằng Dedicated Cloud Interconnect 100 Gbps cho lưu lượng riêng tư, băng thông cao." },
    ],
  },
  objectives: [
    { en: "Explain what a VPC is and that it is GLOBAL while subnets are regional.", vi: "Giải thích VPC là gì và rằng VPC TOÀN CẦU còn subnet theo region." },
    { en: "Use subnets to separate public vs private resources and span regions for HA.", vi: "Dùng subnet để tách tài nguyên public vs private và trải nhiều region để HA." },
    { en: "Distinguish auto-mode vs custom-mode VPCs and read CIDR notation.", vi: "Phân biệt VPC auto-mode vs custom-mode và đọc ký hiệu CIDR." },
    { en: "Describe firewall rules: stateful, priority, implied rule, and default VPC rules.", vi: "Mô tả firewall rule: stateful, priority, rule ngầm định, và rule của VPC default." },
    { en: "Choose Shared VPC vs VPC Peering for connecting projects/networks.", vi: "Chọn Shared VPC vs VPC Peering để kết nối project/mạng." },
    { en: "Compare hybrid-cloud options: Cloud VPN, Cloud Interconnect, Direct Peering.", vi: "So sánh các lựa chọn hybrid-cloud: Cloud VPN, Cloud Interconnect, Direct Peering." },
  ],
  keyConcepts: [
    { term: "VPC (Virtual Private Cloud)", en: "Your own isolated private network in GCP. GLOBAL resource — spans all regions (unlike AWS). Traffic is isolated from other VPCs. Best practice: put all resources in a VPC.", vi: "Mạng riêng cô lập của bạn trong GCP. Tài nguyên TOÀN CẦU — trải mọi region (khác AWS). Lưu lượng cô lập với VPC khác. Best practice: đặt mọi tài nguyên trong VPC." },
    { term: "Subnet", en: "REGIONAL sub-range of a VPC. Used to separate public resources (LBs) from private (DBs/VMs) and to place resources in multiple regions for HA. A VM's region must match its subnet's region.", vi: "Dải con của VPC, theo REGION. Dùng để tách tài nguyên public (LB) khỏi private (DB/VM) và đặt tài nguyên ở nhiều region để HA. Region của VM phải khớp region của subnet." },
    { term: "Auto-mode vs custom-mode VPC", en: "Auto-mode: a subnet auto-created in every region (this is the default network). Custom-mode: you create subnets manually with chosen IP ranges — recommended for production.", vi: "Auto-mode: tự tạo subnet ở mọi region (chính là mạng default). Custom-mode: tự tạo subnet thủ công với dải IP tự chọn — khuyến nghị cho production." },
    { term: "CIDR block", en: "Range = starting IP + /prefix. The first prefix bits are fixed; the rest vary. /28 = 16 addresses, /30 = 4, /32 = exactly one IP, 0.0.0.0/0 = ALL IPv4. Resources use contiguous IPs.", vi: "Dải = IP bắt đầu + /tiền tố. Số bit tiền tố đầu cố định; còn lại thay đổi. /28 = 16 địa chỉ, /30 = 4, /32 = đúng một IP, 0.0.0.0/0 = TẤT CẢ IPv4. Tài nguyên dùng IP liên tiếp." },
    { term: "Private Google Access / Flow logs", en: "Per-subnet options. Private Google Access: VMs reach Google APIs over private IPs (traffic stays internal). Flow logs: capture traffic in/out of the subnet for troubleshooting.", vi: "Tuỳ chọn theo subnet. Private Google Access: VM gọi Google API qua IP nội bộ (lưu lượng giữ nội bộ). Flow logs: ghi lưu lượng ra/vào subnet để troubleshoot." },
    { term: "Firewall rules", en: "STATEFUL (allowed request → response auto-allowed). Priority 0–65535 (lower = higher). Define ingress (source) or egress (destination) by IP range/tag/service account; action allow/deny; protocol/port.", vi: "Có TRẠNG THÁI (request được phép → response tự cho phép). Priority 0–65535 (nhỏ hơn = cao hơn). Định nghĩa ingress (nguồn) hoặc egress (đích) theo dải IP/tag/service account; action allow/deny; protocol/port." },
    { term: "Implied + default rules", en: "Implied rule (priority 65535, cannot delete): allow all egress, deny all ingress. The default VPC adds 4 rules (priority 65534): allow-internal, allow-ssh (22), allow-rdp (3389), allow-icmp.", vi: "Rule ngầm định (priority 65535, không xoá được): cho phép mọi egress, chặn mọi ingress. Mạng default thêm 4 rule (priority 65534): allow-internal, allow-ssh (22), allow-rdp (3389), allow-icmp." },
    { term: "Shared VPC", en: "Share ONE VPC across projects in the SAME organization. One host project (holds the network) + service projects attached. Needs Shared VPC Admin. Separation of concerns: network admins vs resource users.", vi: "Chia sẻ MỘT VPC qua các project trong CÙNG tổ chức. Một host project (chứa mạng) + service project gắn vào. Cần role Shared VPC Admin. Tách trách nhiệm: network admin vs người dùng tài nguyên." },
    { term: "VPC Peering", en: "Connect VPCs in same/different projects or DIFFERENT organizations. Communication via internal IPs — efficient, secure, no egress data-transfer charge. Admin roles are NOT shared across peers.", vi: "Kết nối VPC trong cùng/khác project hoặc KHÁC tổ chức. Giao tiếp qua IP nội bộ — hiệu quả, an toàn, không phí chuyển dữ liệu egress. Quyền admin KHÔNG chia sẻ giữa các peer." },
    { term: "Hybrid cloud links", en: "Cloud VPN: IPsec over internet (HA-VPN 99.99%, dynamic only; Classic 99.9%, static+dynamic). Cloud Interconnect: private physical link (Dedicated 10/100 Gbps, Partner 50 Mbps–10 Gbps) — high bandwidth. Direct Peering: low-level, NOT a GCP service, not recommended.", vi: "Cloud VPN: IPsec qua internet (HA-VPN 99.99%, chỉ dynamic; Classic 99.9%, static+dynamic). Cloud Interconnect: kết nối vật lý riêng (Dedicated 10/100 Gbps, Partner 50 Mbps–10 Gbps) — băng thông cao. Direct Peering: mức thấp, KHÔNG phải dịch vụ GCP, không khuyến nghị." },
  ],
  handsOn: [
    { en: "Create a custom-mode VPC (no auto subnets).", vi: "Tạo VPC custom-mode (không tự tạo subnet).", cmd: "gcloud compute networks create my-vpc --subnet-mode=custom" },
    { en: "Add a regional subnet with a CIDR range and enable Private Google Access.", vi: "Thêm subnet theo region với dải CIDR và bật Private Google Access.", cmd: "gcloud compute networks subnets create my-subnet --network=my-vpc --region=us-central1 --range=10.0.0.0/24 --enable-private-ip-google-access" },
    { en: "Allow incoming SSH and ICMP into the VPC with a firewall rule.", vi: "Cho phép SSH và ICMP đi vào VPC bằng firewall rule.", cmd: "gcloud compute firewall-rules create allow-ssh-icmp --network=my-vpc --direction=INGRESS --action=ALLOW --rules=tcp:22,icmp --source-ranges=0.0.0.0/0" },
    { en: "Peer two VPCs so they talk over internal IPs.", vi: "Peer hai VPC để chúng nói chuyện qua IP nội bộ.", cmd: "gcloud compute networks peerings create peer-a-to-b --network=vpc-a --peer-network=vpc-b" },
  ],
  examTips: [
    { en: "Trap: in GCP a VPC is GLOBAL; subnets are REGIONAL. (AWS VPCs are regional — don't carry that assumption over.)", vi: "Bẫy: trên GCP, VPC TOÀN CẦU; subnet theo REGION. (VPC của AWS theo region — đừng mang giả định đó sang.)" },
    { en: "Firewall rules are stateful; lower priority number wins. Implied rule = allow all egress, deny all ingress. To allow ingress, add a rule with priority < 65535.", vi: "Firewall rule có trạng thái; số priority nhỏ hơn thắng. Rule ngầm định = cho phép mọi egress, chặn mọi ingress. Muốn cho ingress, thêm rule priority < 65535." },
    { en: "Shared VPC = within ONE organization (host + service projects). VPC Peering = across projects or even DIFFERENT organizations. Peering does not share admin roles.", vi: "Shared VPC = trong MỘT tổ chức (host + service project). VPC Peering = qua project hoặc thậm chí KHÁC tổ chức. Peering không chia sẻ quyền admin." },
    { en: "Hybrid: VPN = over internet (cheap, lower bandwidth); Interconnect = private link, high bandwidth (Dedicated 10/100 Gbps, Partner 50 Mbps–10 Gbps). HA-VPN = 99.99% & dynamic-only; Classic VPN = 99.9% & static+dynamic.", vi: "Hybrid: VPN = qua internet (rẻ, băng thông thấp hơn); Interconnect = kết nối riêng, băng thông cao (Dedicated 10/100 Gbps, Partner 50 Mbps–10 Gbps). HA-VPN = 99.99% & chỉ dynamic; Classic VPN = 99.9% & static+dynamic." },
  ],
  mindmap: {
    en: `# Google Cloud VPC
## VPC
- Isolated private network
- GLOBAL resource (vs AWS regional)
- Best practice: all resources in a VPC
## Subnet
- REGIONAL
- Public vs private separation
- Span regions for HA
- VM region = subnet region
## Modes
- Auto-mode: subnet in every region (= default network)
- Custom-mode: manual subnets (prod)
## Subnet options
- Private Google Access (private IPs to APIs)
- Flow logs (troubleshoot)
## CIDR
- start IP + /prefix
- /28 = 16, /30 = 4, /32 = 1 IP
- 0.0.0.0/0 = all IPv4
## Firewall rules
- Stateful
- Priority 0–65535 (lower = higher)
- Implied: allow egress, deny ingress
- Default VPC: internal, SSH 22, RDP 3389, ICMP
- Ingress (source) / Egress (destination)
## Connect
- Shared VPC: one org, host + service projects
- VPC Peering: any projects/orgs, internal IPs
## Hybrid cloud
- Cloud VPN: IPsec over internet
  - HA-VPN 99.99% (dynamic only)
  - Classic 99.9% (static+dynamic)
- Cloud Interconnect: private link
  - Dedicated 10/100 Gbps
  - Partner 50 Mbps–10 Gbps
- Direct Peering: low-level, not GCP, avoid`,
    vi: `# Google Cloud VPC
## VPC / Mạng
- Mạng riêng cô lập
- Tài nguyên TOÀN CẦU (khác AWS theo region)
- Best practice: mọi tài nguyên trong VPC
## Subnet
- THEO REGION
- Tách public vs private
- Trải nhiều region để HA
- Region VM = region subnet
## Chế độ
- Auto-mode: subnet ở mọi region (= mạng default)
- Custom-mode: subnet thủ công (prod)
## Tuỳ chọn subnet
- Private Google Access (IP nội bộ tới API)
- Flow logs (troubleshoot)
## CIDR
- IP bắt đầu + /tiền tố
- /28 = 16, /30 = 4, /32 = 1 IP
- 0.0.0.0/0 = toàn bộ IPv4
## Firewall rule / Tường lửa
- Stateful
- Priority 0–65535 (nhỏ hơn = cao hơn)
- Ngầm định: cho phép egress, chặn ingress
- VPC default: internal, SSH 22, RDP 3389, ICMP
- Ingress (nguồn) / Egress (đích)
## Kết nối
- Shared VPC: một org, host + service project
- VPC Peering: project/org bất kỳ, IP nội bộ
## Hybrid cloud
- Cloud VPN: IPsec qua internet
  - HA-VPN 99.99% (chỉ dynamic)
  - Classic 99.9% (static+dynamic)
- Cloud Interconnect: kết nối riêng
  - Dedicated 10/100 Gbps
  - Partner 50 Mbps–10 Gbps
- Direct Peering: mức thấp, không phải GCP, tránh dùng`,
  },
  quiz: [
    {
      q: { en: "Which statement about GCP networking scope is correct?", vi: "Phát biểu nào về phạm vi mạng GCP là đúng?" },
      options: [
        { en: "VPC is regional, subnets are global", vi: "VPC theo region, subnet toàn cầu" },
        { en: "VPC is global, subnets are regional", vi: "VPC toàn cầu, subnet theo region" },
        { en: "Both VPC and subnets are zonal", vi: "Cả VPC và subnet đều theo zone" },
        { en: "Both VPC and subnets are global", vi: "Cả VPC và subnet đều toàn cầu" },
      ],
      answer: 1,
      explain: { en: "In GCP a VPC is a global resource spanning all regions; subnets are regional. (AWS is different — VPCs are regional there.)", vi: "Trên GCP, VPC là tài nguyên toàn cầu trải mọi region; subnet theo region. (AWS khác — VPC ở đó theo region.)" },
    },
    {
      q: { en: "You created a VPC and want external users to reach a VM over SSH, but nothing connects. Why, by default?", vi: "Bạn tạo một VPC và muốn người dùng bên ngoài SSH tới VM, nhưng không kết nối được. Vì sao, theo mặc định?" },
      options: [
        { en: "The implied rule denies all ingress; you must add an allow-ingress rule", vi: "Rule ngầm định chặn mọi ingress; phải thêm rule cho phép ingress" },
        { en: "VPCs block SSH permanently", vi: "VPC chặn SSH vĩnh viễn" },
        { en: "Firewall rules are stateless", vi: "Firewall rule không có trạng thái" },
        { en: "Subnets cannot allow inbound traffic", vi: "Subnet không thể cho lưu lượng vào" },
      ],
      answer: 0,
      explain: { en: "The implied rule (priority 65535) denies all ingress. Add a rule (priority < 65535) allowing TCP:22. The default VPC already has allow-ssh.", vi: "Rule ngầm định (priority 65535) chặn mọi ingress. Thêm rule (priority < 65535) cho phép TCP:22. Mạng default đã có allow-ssh sẵn." },
    },
    {
      q: { en: "How many usable addresses does a /28 CIDR block represent?", vi: "Một CIDR block /28 biểu diễn bao nhiêu địa chỉ?" },
      options: [
        { en: "4", vi: "4" },
        { en: "8", vi: "8" },
        { en: "16", vi: "16" },
        { en: "32", vi: "32" },
      ],
      answer: 2,
      explain: { en: "32 − 28 = 4 variable bits → 2^4 = 16 addresses.", vi: "32 − 28 = 4 bit thay đổi → 2^4 = 16 địa chỉ." },
    },
    {
      q: { en: "An organization wants several projects to share ONE central network, with network admins managing it separately from resource teams. Best option?", vi: "Một tổ chức muốn nhiều project chia sẻ MỘT mạng trung tâm, với network admin quản lý tách khỏi đội tài nguyên. Lựa chọn tốt nhất?" },
      options: [
        { en: "VPC Peering", vi: "VPC Peering" },
        { en: "Shared VPC", vi: "Shared VPC" },
        { en: "Cloud VPN", vi: "Cloud VPN" },
        { en: "Cloud Interconnect", vi: "Cloud Interconnect" },
      ],
      answer: 1,
      explain: { en: "Shared VPC shares one VPC (host project) across service projects in the same org and gives separation of concerns. Peering is for connecting separate VPCs/orgs.", vi: "Shared VPC chia sẻ một VPC (host project) qua các service project trong cùng tổ chức và cho tách trách nhiệm. Peering để kết nối các VPC/tổ chức riêng biệt." },
    },
    {
      q: { en: "You need a private, high-bandwidth (100 Gbps) physical link between on-prem and your VPC. Which option?", vi: "Bạn cần kết nối vật lý riêng, băng thông cao (100 Gbps) giữa on-prem và VPC. Lựa chọn nào?" },
      options: [
        { en: "Classic Cloud VPN", vi: "Classic Cloud VPN" },
        { en: "HA Cloud VPN", vi: "HA Cloud VPN" },
        { en: "Dedicated Cloud Interconnect", vi: "Dedicated Cloud Interconnect" },
        { en: "Direct Peering", vi: "Direct Peering" },
      ],
      answer: 2,
      explain: { en: "Dedicated Interconnect gives a private 10/100 Gbps physical link. VPN runs over the internet; Direct Peering is low-level and not recommended.", vi: "Dedicated Interconnect cho kết nối vật lý riêng 10/100 Gbps. VPN chạy qua internet; Direct Peering ở mức thấp và không khuyến nghị." },
    },
  ],
  comparison: {
    title: { en: "Connecting Networks: Options Compared", vi: "Kết nối mạng: So sánh lựa chọn" },
    columns: [
      { en: "Option", vi: "Lựa chọn" },
      { en: "Connects", vi: "Kết nối" },
      { en: "Path / Bandwidth", vi: "Đường đi / Băng thông" },
      { en: "Notes", vi: "Lưu ý" },
    ],
    rows: [
      { cells: [{ en: "Shared VPC", vi: "Shared VPC" }, { en: "Projects in SAME org", vi: "Project trong CÙNG tổ chức" }, { en: "Internal (one shared network)", vi: "Nội bộ (một mạng chia sẻ)" }, { en: "Host + service projects; needs Shared VPC Admin", vi: "Host + service project; cần Shared VPC Admin" }] },
      { cells: [{ en: "VPC Peering", vi: "VPC Peering" }, { en: "VPCs across projects / orgs", vi: "VPC qua project / tổ chức" }, { en: "Internal IPs, no egress charge", vi: "IP nội bộ, không phí egress" }, { en: "Admin roles NOT shared", vi: "Quyền admin KHÔNG chia sẻ" }] },
      { cells: [{ en: "Cloud VPN (HA)", vi: "Cloud VPN (HA)" }, { en: "On-prem ↔ VPC", vi: "On-prem ↔ VPC" }, { en: "IPsec over internet", vi: "IPsec qua internet" }, { en: "99.99%, dynamic routing only", vi: "99.99%, chỉ định tuyến dynamic" }] },
      { cells: [{ en: "Cloud VPN (Classic)", vi: "Cloud VPN (Classic)" }, { en: "On-prem ↔ VPC", vi: "On-prem ↔ VPC" }, { en: "IPsec over internet", vi: "IPsec qua internet" }, { en: "99.9%, static + dynamic routing", vi: "99.9%, định tuyến static + dynamic" }] },
      { cells: [{ en: "Dedicated Interconnect", vi: "Dedicated Interconnect" }, { en: "On-prem ↔ VPC", vi: "On-prem ↔ VPC" }, { en: "Private link, 10 / 100 Gbps", vi: "Kết nối riêng, 10 / 100 Gbps" }, { en: "High bandwidth, private, low egress cost", vi: "Băng thông cao, riêng tư, phí egress thấp" }] },
      { cells: [{ en: "Partner Interconnect", vi: "Partner Interconnect" }, { en: "On-prem ↔ VPC", vi: "On-prem ↔ VPC" }, { en: "Shared link, 50 Mbps–10 Gbps", vi: "Kết nối chia sẻ, 50 Mbps–10 Gbps" }, { en: "Via a service provider", vi: "Qua nhà cung cấp dịch vụ" }] },
      { cells: [{ en: "Direct Peering", vi: "Direct Peering" }, { en: "Customer net ↔ Google", vi: "Mạng khách ↔ Google" }, { en: "Low-level network peering", vi: "Peering mạng mức thấp" }, { en: "NOT a GCP service; not recommended", vi: "KHÔNG phải dịch vụ GCP; không khuyến nghị" }] },
    ],
  },
  flashcards: [
    { front: { en: "VPC vs subnet scope", vi: "Phạm vi VPC vs subnet" }, back: { en: "VPC = global; subnet = regional. (AWS VPC is regional.)", vi: "VPC = toàn cầu; subnet = theo region. (VPC của AWS theo region.)" } },
    { front: { en: "Auto-mode vs custom-mode VPC", vi: "VPC auto-mode vs custom-mode" }, back: { en: "Auto = subnet in every region (default network). Custom = manual subnets, recommended for prod.", vi: "Auto = subnet ở mọi region (mạng default). Custom = subnet thủ công, khuyến nghị cho prod." } },
    { front: { en: "Implied firewall rule", vi: "Firewall rule ngầm định" }, back: { en: "Priority 65535, cannot delete: allow all egress, deny all ingress.", vi: "Priority 65535, không xoá được: cho phép mọi egress, chặn mọi ingress." } },
    { front: { en: "Default VPC firewall rules", vi: "Firewall rule của VPC default" }, back: { en: "allow-internal, allow-ssh (22), allow-rdp (3389), allow-icmp — priority 65534.", vi: "allow-internal, allow-ssh (22), allow-rdp (3389), allow-icmp — priority 65534." } },
    { front: { en: "Shared VPC vs VPC Peering", vi: "Shared VPC vs VPC Peering" }, back: { en: "Shared = one org, host+service projects. Peering = across projects/orgs over internal IPs.", vi: "Shared = một tổ chức, host+service project. Peering = qua project/tổ chức bằng IP nội bộ." } },
    { front: { en: "Cloud VPN vs Cloud Interconnect", vi: "Cloud VPN vs Cloud Interconnect" }, back: { en: "VPN = IPsec over internet (cheap). Interconnect = private physical link, high bandwidth.", vi: "VPN = IPsec qua internet (rẻ). Interconnect = kết nối vật lý riêng, băng thông cao." } },
    { front: { en: "What is 0.0.0.0/0?", vi: "0.0.0.0/0 là gì?" }, back: { en: "The entire IPv4 range (0 bits fixed). 0.0.0.0/32 = exactly one IP.", vi: "Toàn bộ dải IPv4 (0 bit cố định). 0.0.0.0/32 = đúng một IP." } },
  ],
};
