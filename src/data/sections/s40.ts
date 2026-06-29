import type { Section } from "../../types";

const SLIDE =
  "https://github.com/in28minutes/course-material/raw/main/14-google-certified-professional-cloud-developer/Course-Presentation-GoogleCloudProfessionalCloudDeveloper-v2.pdf";

export const s40: Section = {
  id: "40-getting-started-with-cloud-sql",
  number: "40",
  group: "databases",
  videoCount: 4,
  estMinutes: 28,
  slideNotes: [
    { topic: { en: "Cloud SQL instance & database CLI", vi: "CLI cho instance & database Cloud SQL" }, detail: { en: "`gcloud sql instances create INSTANCE` provisions a Cloud SQL instance; other verbs are clone/delete/describe/export/import. A database lives INSIDE an instance: `gcloud sql databases create DATABASE --instance=INSTANCE`, managed with `gcloud sql databases delete/describe/list/patch`.", vi: "`gcloud sql instances create INSTANCE` cấp phát một instance Cloud SQL; các verb khác là clone/delete/describe/export/import. Database nằm BÊN TRONG instance: `gcloud sql databases create DATABASE --instance=INSTANCE`, quản lý bằng `gcloud sql databases delete/describe/list/patch`." } },
    { topic: { en: "Connecting and backing up Cloud SQL", vi: "Kết nối và backup Cloud SQL" }, detail: { en: "`gcloud sql connect INSTANCE [--database=DATABASE --user=root]` opens an interactive SQL session. `gcloud sql backups create --async --instance INSTANCE` triggers a one-time backup (`--async` returns immediately without waiting); list/inspect with `gcloud sql backups describe/list/delete`.", vi: "`gcloud sql connect INSTANCE [--database=DATABASE --user=root]` mở phiên SQL tương tác. `gcloud sql backups create --async --instance INSTANCE` tạo backup một lần (`--async` trả về ngay, không chờ); xem/quản lý bằng `gcloud sql backups describe/list/delete`." } },
    { topic: { en: "AlloyDB uses clusters and instances", vi: "AlloyDB dùng cluster và instance" }, detail: { en: "AlloyDB is created cluster-first: `gcloud alloydb clusters create CLUSTER --region=REGION --password=VALUE`, then `gcloud alloydb instances create INSTANCE --cluster=CLUSTER`. Cluster actions include create-secondary/describe/delete/export/import; instances add a `failover` action — note the cluster→instance hierarchy differs from Cloud SQL's single instance.", vi: "AlloyDB tạo cluster trước: `gcloud alloydb clusters create CLUSTER --region=REGION --password=VALUE`, rồi `gcloud alloydb instances create INSTANCE --cluster=CLUSTER`. Hành động cluster gồm create-secondary/describe/delete/export/import; instance có thêm `failover` — lưu ý phân cấp cluster→instance khác với một instance đơn của Cloud SQL." } },
    { topic: { en: "BigQuery uses the bq tool, not gcloud", vi: "BigQuery dùng công cụ bq, không phải gcloud" }, detail: { en: "BigQuery has its own CLI: `bq show DATASET.TABLE` views metadata, `bq query 'QUERY-STRING'` runs SQL, and `bq query --dry-run 'QUERY-STRING'` estimates bytes scanned WITHOUT running the query (useful for cost control). `bq extract`/`bq load` export/import data. Still set the project the standard way: `gcloud config set project my-project`.", vi: "BigQuery có CLI riêng: `bq show DATASET.TABLE` xem metadata, `bq query 'QUERY-STRING'` chạy SQL, và `bq query --dry-run 'QUERY-STRING'` ước tính số byte quét MÀ KHÔNG chạy truy vấn (hữu ích để kiểm soát chi phí). `bq extract`/`bq load` export/import dữ liệu. Vẫn đặt project theo cách chuẩn: `gcloud config set project my-project`." } },
    { topic: { en: "Bigtable uses cbt, configured via .cbtrc", vi: "Bigtable dùng cbt, cấu hình qua .cbtrc" }, detail: { en: "Cloud Bigtable uses the dedicated `cbt` CLI (NOT gcloud). Install with `gcloud components install cbt`, then create a `~/.cbtrc` config file (`echo project = project-id > ~/.cbtrc`) so you don't repeat project/instance flags; verify with `cbt listinstances`. Commands: `cbt createinstance/createcluster/createtable/deletetable`, `cbt ls` lists tables and column families.", vi: "Cloud Bigtable dùng CLI riêng `cbt` (KHÔNG phải gcloud). Cài bằng `gcloud components install cbt`, rồi tạo file cấu hình `~/.cbtrc` (`echo project = project-id > ~/.cbtrc`) để khỏi lặp cờ project/instance; kiểm tra bằng `cbt listinstances`. Lệnh: `cbt createinstance/createcluster/createtable/deletetable`, `cbt ls` liệt kê table và column family." } },
  ],
  scenarios: [
    { situation: { en: "Migrate a local MySQL / PostgreSQL / SQL Server database to the cloud with minimal maintenance, single region.", vi: "Di chuyển database MySQL / PostgreSQL / SQL Server local lên cloud với bảo trì tối thiểu, một region." }, answer: { en: "Cloud SQL", vi: "Cloud SQL" }, why: { en: "Cloud SQL is a fully managed regional relational DB ideal for simple lift-and-shift use cases and reducing maintenance.", vi: "Cloud SQL là DB quan hệ theo region được quản lý hoàn toàn, lý tưởng cho lift-and-shift đơn giản và giảm bảo trì." } },
    { situation: { en: "Huge volumes of relational data running into hundreds of terabytes, or you need infinite scaling.", vi: "Khối lượng dữ liệu quan hệ khổng lồ tới hàng trăm terabyte, hoặc cần mở rộng vô hạn." }, answer: { en: "Cloud Spanner (not Cloud SQL)", vi: "Cloud Spanner (không phải Cloud SQL)" }, why: { en: "Cloud SQL tops out around 30 TB and can't scale infinitely; hundreds of TB / infinite scaling require Spanner (much pricier).", vi: "Cloud SQL tối đa khoảng 30 TB và không mở rộng vô hạn; hàng trăm TB / mở rộng vô hạn cần Spanner (đắt hơn nhiều)." } },
    { situation: { en: "You need a global relational database distributed across multiple regions, or 99.999% availability.", vi: "Cần database quan hệ toàn cầu phân tán đa region, hoặc availability 99.999%." }, answer: { en: "Cloud Spanner (not Cloud SQL)", vi: "Cloud Spanner (không phải Cloud SQL)" }, why: { en: "Cloud SQL is regional only (max ~99.95%); global multi-region and 99.999% availability are Spanner features.", vi: "Cloud SQL chỉ theo region (tối đa ~99.95%); toàn cầu đa region và availability 99.999% là tính năng của Spanner." } },
    { situation: { en: "Reporting/analytics queries are slowing down the Cloud SQL primary; offload the read workload.", vi: "Truy vấn báo cáo/phân tích làm chậm primary Cloud SQL; cần gánh tải đọc." }, answer: { en: "Create a read replica", vi: "Tạo read replica" }, why: { en: "Read replicas offload reads (reporting/analytics) and add scalability — but not availability. You can't connect to the HA standby.", vi: "Read replica gánh tải đọc (báo cáo/phân tích) và tăng khả năng mở rộng — nhưng không tăng availability. Không kết nối được standby HA." } },
    { situation: { en: "A single zone failure must not take the database down within the region.", vi: "Lỗi một zone không được làm sập database trong region." }, answer: { en: "Enable High Availability (regional standby + automatic failover)", vi: "Bật High Availability (standby theo region + tự động failover)" }, why: { en: "HA keeps a synchronous standby in a second zone of the same region with automatic failover (needs automated backups + binary logging).", vi: "HA giữ standby đồng bộ ở zone thứ hai cùng region với tự động failover (cần automated backups + binary logging)." } },
  ],
  slideLink: SLIDE,
  title: {
    en: "Getting Started with Cloud SQL",
    vi: "Bắt đầu với Cloud SQL",
  },
  summary: {
    en: "Cloud SQL is a fully managed relational database service supporting MySQL, PostgreSQL and SQL Server. You configure your needs and Google handles availability, standby, backups and archives for you. CRUCIAL: it is a REGIONAL service (not global), with up to 99.95% availability (vs Spanner's 99.999%), up to 416 GB RAM and 30 TB of data, SSD or HDD storage. Use it for simple relational use cases, lift-and-shift migrations and reducing maintenance. Switch to the (much more expensive) Cloud Spanner only when you need hundreds of TB, infinite scaling, a global multi-region database, or 99.999% availability. Key features: automatic encryption, automated maintenance windows, High Availability with a synchronous standby + automatic failover (needs automated backups + binary logging), read replicas (cross-zone / cross-region / external) to offload reads, automatic storage increase, point-in-time recovery (needs binary logging) and scheduled/on-demand backups.",
    vi: "Cloud SQL là dịch vụ cơ sở dữ liệu quan hệ được quản lý hoàn toàn, hỗ trợ MySQL, PostgreSQL và SQL Server. Bạn chỉ cấu hình nhu cầu, Google lo availability, standby, backup và lưu trữ. QUAN TRỌNG: đây là dịch vụ THEO REGION (không phải toàn cầu), availability tới 99.95% (so với 99.999% của Spanner), tối đa 416 GB RAM và 30 TB dữ liệu, lưu trên SSD hoặc HDD. Dùng cho các use case quan hệ đơn giản, di chuyển (lift-and-shift) và giảm chi phí bảo trì. Chỉ chuyển sang Cloud Spanner (đắt hơn nhiều) khi cần hàng trăm TB, mở rộng vô hạn, database toàn cầu đa region, hoặc availability 99.999%. Tính năng chính: mã hoá tự động, lịch bảo trì tự động, High Availability với standby đồng bộ + tự động failover (cần bật automated backups + binary logging), read replica (cross-zone / cross-region / external) để gánh tải đọc, tự tăng dung lượng lưu trữ, point-in-time recovery (cần binary logging) và backup theo lịch/theo yêu cầu.",
  },
  simpleExplain: {
    en: `Cloud SQL is like renting an apartment where the landlord handles everything — the cleaning, repairs, and keeping a spare set of keys (backups). You just live there and use it; Google takes care of the boring maintenance.

But this apartment lives in ONE city (one region). It can hold up to about 30 TB and stay up 99.95% of the time. If you need a place that's everywhere in the world at once, or insanely huge, you move to the fancier (and pricier) Cloud Spanner instead.

High Availability is like having an identical backup apartment next door (another zone in the same city): if your building loses power, you instantly switch to the twin without losing anything. It doesn't automatically move you back later, and you can't actually live in both at the same time.

A read replica is a photocopy of your files that visitors can read from, so they don't crowd your real desk while you work — it helps with reading load, not with staying online.`,
    vi: `Cloud SQL giống như thuê một căn hộ mà chủ nhà lo hết — dọn dẹp, sửa chữa, giữ giúp bộ chìa khoá dự phòng (backup). Bạn chỉ việc ở và dùng; Google lo phần bảo trì nhàm chán.

Nhưng căn hộ này nằm ở MỘT thành phố (một region). Nó chứa được tới khoảng 30 TB và hoạt động 99.95% thời gian. Nếu bạn cần một chỗ có mặt khắp thế giới cùng lúc, hoặc cực kỳ to, thì hãy chuyển sang Cloud Spanner xịn hơn (và đắt hơn).

High Availability giống như có một căn hộ y hệt ngay bên cạnh (một zone khác cùng thành phố): nếu toà nhà mất điện, bạn lập tức chuyển sang căn song sinh mà không mất gì. Nó không tự chuyển bạn về lại sau đó, và bạn không thể ở cả hai cùng lúc.

Read replica là bản photocopy hồ sơ của bạn để khách đọc từ đó, khỏi chen vào bàn làm việc thật của bạn — nó giúp gánh việc đọc, chứ không giúp luôn online.`,
  },
  deepDive: {
    what: {
      en: "Cloud SQL is a fully managed relational database service that runs MySQL, PostgreSQL, or SQL Server for you. You just configure your needs and Google handles availability, standby, backups, patching, and archives. Crucially it is a REGIONAL service (never global), with up to 99.95% availability, up to 416 GB RAM and 30 TB of data, on SSD or HDD storage. It is the default choice for simple, regional relational workloads.",
      vi: "Cloud SQL là dịch vụ cơ sở dữ liệu quan hệ được quản lý hoàn toàn, chạy MySQL, PostgreSQL, hoặc SQL Server giúp bạn. Bạn chỉ cấu hình nhu cầu, Google lo availability, standby, backup, vá lỗi, và lưu trữ. Quan trọng là nó THEO REGION (không bao giờ toàn cầu), availability tới 99.95%, RAM tới 416 GB và dữ liệu tới 30 TB, lưu trên SSD hoặc HDD. Đây là lựa chọn mặc định cho workload quan hệ theo region đơn giản.",
    },
    why: {
      en: "Running your own database server means handling backups, failover, patching, and scaling yourself — error-prone and time-consuming. Cloud SQL removes that maintenance burden while keeping standard MySQL/PostgreSQL/SQL Server compatibility, so lift-and-shift migrations are easy. High Availability protects you from a single zone failure, and read replicas let you offload heavy reporting reads without slowing your primary.",
      vi: "Tự chạy database server nghĩa là tự lo backup, failover, vá lỗi, và mở rộng — dễ sai và tốn thời gian. Cloud SQL bỏ gánh nặng bảo trì đó mà vẫn giữ tương thích MySQL/PostgreSQL/SQL Server chuẩn, nên di chuyển lift-and-shift dễ dàng. High Availability bảo vệ bạn khỏi lỗi một zone, và read replica giúp gánh tải đọc báo cáo nặng mà không làm chậm primary.",
    },
    when: {
      en: "Use Cloud SQL for simple regional relational use cases, lift-and-shift migrations, and reducing maintenance, at thousands of tx/sec and up to ~30 TB. Switch to the much pricier Cloud Spanner ONLY when you need hundreds of TB, infinite scaling, a global multi-region database, or 99.999% availability. Remember there is no multi-region Cloud SQL, the HA standby is not a read replica, and read replicas add scalability — not availability.",
      vi: "Dùng Cloud SQL cho use case quan hệ theo region đơn giản, di chuyển lift-and-shift, và giảm bảo trì, ở mức nghìn tx/giây và tới ~30 TB. Chỉ chuyển sang Cloud Spanner (đắt hơn nhiều) khi cần hàng trăm TB, mở rộng vô hạn, database toàn cầu đa region, hoặc availability 99.999%. Nhớ rằng không có Cloud SQL đa region, standby HA không phải read replica, và read replica tăng khả năng mở rộng — không tăng availability.",
    },
    how: {
      en: "Create an instance with gcloud sql instances create, then create databases and users inside it. Enable High Availability by patching the instance to --availability-type=REGIONAL with binary logging and automated backups, which keeps a synchronous standby in a second zone with automatic failover. Add read replicas with --master-instance-name to offload reads. Backups are on-demand or scheduled (incremental); point-in-time recovery needs binary logging; delete protection is on by default so disable it before deleting.",
      vi: "Tạo instance bằng gcloud sql instances create, rồi tạo database và user bên trong. Bật High Availability bằng cách patch instance sang --availability-type=REGIONAL với binary logging và automated backups, để giữ một standby đồng bộ ở zone thứ hai với tự động failover. Thêm read replica bằng --master-instance-name để gánh tải đọc. Backup theo yêu cầu hoặc theo lịch (incremental); point-in-time recovery cần binary logging; delete protection bật mặc định nên tắt nó trước khi xoá.",
    },
    examples: [
      { en: "Migrate a local MySQL/PostgreSQL/SQL Server DB to the cloud in one region with minimal maintenance: Cloud SQL.", vi: "Di chuyển DB MySQL/PostgreSQL/SQL Server local lên cloud trong một region với bảo trì tối thiểu: Cloud SQL." },
      { en: "Hundreds of terabytes of relational data or infinite scaling: Cloud Spanner, not Cloud SQL.", vi: "Hàng trăm terabyte dữ liệu quan hệ hoặc mở rộng vô hạn: Cloud Spanner, không phải Cloud SQL." },
      { en: "A single zone failure must not take the database down within the region: enable High Availability (regional standby + automatic failover).", vi: "Lỗi một zone không được làm sập database trong region: bật High Availability (standby theo region + tự động failover)." },
      { en: "Reporting queries are slowing the primary: create a read replica and point reports at it (you cannot connect to the HA standby).", vi: "Truy vấn báo cáo làm chậm primary: tạo read replica và trỏ báo cáo vào đó (không kết nối được standby HA)." },
      { en: "After a failover, the primary zone recovers: the DB does NOT auto-revert; you stay on the standby.", vi: "Sau failover, primary zone hồi phục: DB KHÔNG tự quay lại; vẫn ở standby." },
    ],
  },
  objectives: [
    { en: "Describe Cloud SQL: fully managed relational DB for MySQL / PostgreSQL / SQL Server.", vi: "Mô tả Cloud SQL: DB quan hệ được quản lý cho MySQL / PostgreSQL / SQL Server." },
    { en: "Remember its limits: REGIONAL only, up to 99.95% availability, 416 GB RAM, 30 TB data.", vi: "Nhớ giới hạn: chỉ THEO REGION, availability tới 99.95%, 416 GB RAM, 30 TB dữ liệu." },
    { en: "Know when to use Cloud Spanner instead (huge TB, infinite scale, global, 99.999%).", vi: "Biết khi nào dùng Cloud Spanner thay thế (TB khổng lồ, mở rộng vô hạn, toàn cầu, 99.999%)." },
    { en: "Explain High Availability: synchronous standby in a second zone + automatic failover.", vi: "Giải thích High Availability: standby đồng bộ ở zone thứ hai + tự động failover." },
    { en: "Explain read replicas (cross-zone / cross-region / external) for offloading reads.", vi: "Giải thích read replica (cross-zone / cross-region / external) để gánh tải đọc." },
    { en: "List backup / PITR / encryption / maintenance features and their prerequisites.", vi: "Liệt kê tính năng backup / PITR / mã hoá / bảo trì và điều kiện tiên quyết." },
  ],
  keyConcepts: [
    { term: "Cloud SQL", en: "Fully managed relational DB service: MySQL, PostgreSQL, SQL Server. Google manages availability, backups, archives. REGIONAL (not global).", vi: "Dịch vụ DB quan hệ được quản lý hoàn toàn: MySQL, PostgreSQL, SQL Server. Google lo availability, backup, lưu trữ. THEO REGION (không toàn cầu)." },
    { term: "Limits / specs", en: "Up to 99.95% availability, up to 416 GB RAM, up to 30 TB data. SSD (best performance) or HDD storage.", vi: "Availability tới 99.95%, RAM tới 416 GB, dữ liệu tới 30 TB. Lưu SSD (hiệu năng tốt nhất) hoặc HDD." },
    { term: "Cloud SQL vs Spanner", en: "Pick Spanner (much pricier) ONLY if you need hundreds of TB, infinite scaling, a global/multi-region DB, or 99.999%. Otherwise Cloud SQL for simple regional relational + thousands tx/sec.", vi: "Chọn Spanner (đắt hơn nhiều) CHỈ khi cần hàng trăm TB, mở rộng vô hạn, DB toàn cầu/đa region, hoặc 99.999%. Còn lại dùng Cloud SQL cho quan hệ theo region đơn giản + hàng nghìn tx/giây." },
    { term: "High Availability (HA)", en: "Primary + standby in two zones of the SAME region. Changes replicated SYNCHRONOUSLY. Zonal failure → automatic failover. Needs automated backups + binary logging.", vi: "Primary + standby ở hai zone trong CÙNG region. Thay đổi sao chép ĐỒNG BỘ. Zone lỗi → tự động failover. Cần bật automated backups + binary logging." },
    { term: "Failover behavior", en: "After a failover the DB does NOT automatically revert when the primary zone recovers. The standby CANNOT be used as a read replica and you can't connect to both at once.", vi: "Sau failover, DB KHÔNG tự quay lại khi primary zone hồi phục. Standby KHÔNG dùng được như read replica và không kết nối đồng thời cả hai." },
    { term: "Read replicas", en: "Offload READ workloads (reporting/analytics). Types: cross-zone, cross-region (Enterprise Plus), external (e.g. on-prem). Needs automated backups + binary logging. Increase scalability, NOT availability.", vi: "Gánh tải ĐỌC (báo cáo/phân tích). Loại: cross-zone, cross-region (Enterprise Plus), external (vd on-prem). Cần automated backups + binary logging. Tăng khả năng mở rộng, KHÔNG tăng availability." },
    { term: "Backups & PITR", en: "On-demand + scheduled automated backups (incremental — each stores only changes). Point-in-time recovery requires binary logging. Delete protection is ON by default.", vi: "Backup theo yêu cầu + theo lịch (incremental — mỗi bản chỉ lưu thay đổi). Point-in-time recovery cần bật binary logging. Delete protection bật mặc định." },
    { term: "Other features", en: "Automatic encryption (tables + backups), automated maintenance windows, automatic storage increase (no downtime), migration via Database Migration Service, export to SQL/CSV (SQL for other relational DBs).", vi: "Mã hoá tự động (bảng + backup), lịch bảo trì tự động, tự tăng dung lượng (không downtime), di chuyển bằng Database Migration Service, export ra SQL/CSV (SQL khi nhập vào DB quan hệ khác)." },
  ],
  handsOn: [
    { en: "Create a MySQL Cloud SQL instance (Enterprise, single region).", vi: "Tạo instance Cloud SQL MySQL (Enterprise, một region).", cmd: "gcloud sql instances create my-first-mysql --database-version=MYSQL_8_0 --tier=db-f1-micro --region=us-central1 --root-password=Strong#Pass123" },
    { en: "Create a database and a user inside the instance.", vi: "Tạo database và user bên trong instance.", cmd: "gcloud sql databases create todos --instance=my-first-mysql\ngcloud sql users create mysql_user --instance=my-first-mysql --password=Strong#Pass123" },
    { en: "Enable High Availability (regional, synchronous standby + failover).", vi: "Bật High Availability (theo region, standby đồng bộ + failover).", cmd: "gcloud sql instances patch my-first-mysql --availability-type=REGIONAL --enable-bin-log --backup-start-time=03:00" },
    { en: "Create a read replica to offload reads.", vi: "Tạo read replica để gánh tải đọc.", cmd: "gcloud sql instances create my-read-replica --master-instance-name=my-first-mysql --region=us-central1" },
    { en: "Delete: disable delete protection first, then delete.", vi: "Xoá: tắt delete protection trước, rồi xoá.", cmd: "gcloud sql instances patch my-first-mysql --no-deletion-protection\ngcloud sql instances delete my-first-mysql" },
  ],
  examTips: [
    { en: "'Managed MySQL/PostgreSQL/SQL Server, regional, simple relational' → Cloud SQL. 'Global / hundreds of TB / infinite scale / 99.999%' → Cloud Spanner.", vi: "'MySQL/PostgreSQL/SQL Server có quản lý, theo region, quan hệ đơn giản' → Cloud SQL. 'Toàn cầu / hàng trăm TB / mở rộng vô hạn / 99.999%' → Cloud Spanner." },
    { en: "Trap: Cloud SQL is REGIONAL — there is no multi-regional Cloud SQL. HA primary + standby are in different zones of the SAME region.", vi: "Bẫy: Cloud SQL THEO REGION — không có Cloud SQL đa region. Primary + standby HA ở các zone khác nhau trong CÙNG region." },
    { en: "Trap: HA standby is NOT a read replica and failover does NOT auto-revert. Read replicas increase scalability, NOT availability.", vi: "Bẫy: standby HA KHÔNG phải read replica và failover KHÔNG tự quay lại. Read replica tăng khả năng mở rộng, KHÔNG tăng availability." },
    { en: "Remember prerequisites: HA & read replicas need automated backups + binary logging; PITR needs binary logging.", vi: "Nhớ điều kiện: HA & read replica cần automated backups + binary logging; PITR cần binary logging." },
  ],
  mindmap: {
    en: `# Cloud SQL
## What
- Managed relational DB
- MySQL / PostgreSQL / SQL Server
- REGIONAL (not global!)
- Up to 99.95% availability
- 416 GB RAM, 30 TB, SSD/HDD
## When
- Simple relational, lift-and-shift
- Reduce maintenance
- thousands tx/sec OK
- Spanner if: 100s TB / infinite / global / 99.999%
## High Availability
- Primary + standby, 2 zones, same region
- Synchronous replication
- Auto failover on zonal failure
- No auto-revert; standby != read replica
- Needs backups + binary logging
## Read replicas
- Offload reads (reporting/analytics)
- cross-zone / cross-region / external
- Scalability NOT availability
## Features
- Auto encryption (tables + backups)
- Auto maintenance windows
- Auto storage increase
- Backups: on-demand + scheduled (incremental)
- PITR (needs binary logging)
- Migrate via Database Migration Service
- Export SQL / CSV`,
    vi: `# Cloud SQL
## Là gì
- DB quan hệ có quản lý
- MySQL / PostgreSQL / SQL Server
- REGIONAL (không toàn cầu!)
- Availability tới 99.95%
- 416 GB RAM, 30 TB, SSD/HDD
## Khi nào
- Quan hệ đơn giản, lift-and-shift
- Giảm bảo trì
- Hàng nghìn tx/giây OK
- Spanner nếu: 100s TB / vô hạn / toàn cầu / 99.999%
## High Availability
- Primary + standby, 2 zone, cùng region
- Sao chép đồng bộ
- Tự failover khi zone lỗi
- Không tự quay lại; standby != read replica
- Cần backup + binary logging
## Read replica
- Gánh tải đọc (báo cáo/phân tích)
- cross-zone / cross-region / external
- Tăng mở rộng KHÔNG tăng availability
## Tính năng
- Mã hoá tự động (bảng + backup)
- Lịch bảo trì tự động
- Tự tăng dung lượng
- Backup: theo yêu cầu + theo lịch (incremental)
- PITR (cần binary logging)
- Di chuyển qua Database Migration Service
- Export SQL / CSV`,
  },
  quiz: [
    {
      q: { en: "An app needs a managed MySQL database in a single region with minimal maintenance. Which service?", vi: "Một ứng dụng cần MySQL có quản lý trong một region với bảo trì tối thiểu. Dịch vụ nào?" },
      options: [
        { en: "Cloud Spanner", vi: "Cloud Spanner" },
        { en: "Cloud SQL", vi: "Cloud SQL" },
        { en: "Cloud Bigtable", vi: "Cloud Bigtable" },
        { en: "Firestore", vi: "Firestore" },
      ],
      answer: 1,
      explain: { en: "Managed MySQL/PostgreSQL/SQL Server in a region = Cloud SQL. Spanner is for global/huge scale and is much pricier.", vi: "MySQL/PostgreSQL/SQL Server có quản lý theo region = Cloud SQL. Spanner cho toàn cầu/quy mô lớn và đắt hơn nhiều." },
    },
    {
      q: { en: "You configured Cloud SQL High Availability. After a zonal failure and failover, what happens when the primary zone recovers?", vi: "Bạn cấu hình HA cho Cloud SQL. Sau khi zone lỗi và failover, điều gì xảy ra khi primary zone hồi phục?" },
      options: [
        { en: "It automatically reverts back to the primary zone", vi: "Tự động quay lại primary zone" },
        { en: "It does NOT auto-revert; you stay on the standby", vi: "KHÔNG tự quay lại; vẫn ở standby" },
        { en: "Both zones serve writes simultaneously", vi: "Cả hai zone cùng phục vụ ghi" },
        { en: "The standby becomes a read replica", vi: "Standby trở thành read replica" },
      ],
      answer: 1,
      explain: { en: "Failover does not automatically revert when the primary recovers, and the standby is never a read replica.", vi: "Failover không tự quay lại khi primary hồi phục, và standby không bao giờ là read replica." },
    },
    {
      q: { en: "Reporting queries are slowing down your Cloud SQL primary. Best way to offload them?", vi: "Các truy vấn báo cáo làm chậm primary Cloud SQL. Cách tốt nhất để gánh tải?" },
      options: [
        { en: "Connect to the HA standby instance", vi: "Kết nối tới standby HA" },
        { en: "Create a read replica and point reports to it", vi: "Tạo read replica và trỏ báo cáo vào đó" },
        { en: "Switch to Bigtable", vi: "Chuyển sang Bigtable" },
        { en: "Enable point-in-time recovery", vi: "Bật point-in-time recovery" },
      ],
      answer: 1,
      explain: { en: "Read replicas offload read/reporting workloads. You can't connect to the HA standby. Replicas add scalability, not availability.", vi: "Read replica gánh tải đọc/báo cáo. Không kết nối được standby HA. Replica tăng mở rộng, không tăng availability." },
    },
    {
      q: { en: "Which is NOT a valid Cloud SQL fact?", vi: "Phát biểu nào KHÔNG đúng về Cloud SQL?" },
      options: [
        { en: "It is a regional service", vi: "Là dịch vụ theo region" },
        { en: "It can scale to multi-region globally like Spanner", vi: "Có thể mở rộng đa region toàn cầu như Spanner" },
        { en: "It supports up to 30 TB of data", vi: "Hỗ trợ tới 30 TB dữ liệu" },
        { en: "It provides up to 99.95% availability", vi: "Cung cấp availability tới 99.95%" },
      ],
      answer: 1,
      explain: { en: "Cloud SQL is regional only; global multi-region scale is Cloud Spanner.", vi: "Cloud SQL chỉ theo region; mở rộng đa region toàn cầu là Cloud Spanner." },
    },
  ],
  flashcards: [
    { front: { en: "Cloud SQL in one line", vi: "Cloud SQL trong một câu" }, back: { en: "Fully managed REGIONAL relational DB: MySQL, PostgreSQL, SQL Server.", vi: "DB quan hệ THEO REGION được quản lý: MySQL, PostgreSQL, SQL Server." } },
    { front: { en: "Cloud SQL limits", vi: "Giới hạn Cloud SQL" }, back: { en: "Up to 99.95% availability, 416 GB RAM, 30 TB data, SSD/HDD.", vi: "Tới 99.95% availability, 416 GB RAM, 30 TB, SSD/HDD." } },
    { front: { en: "When to use Spanner over Cloud SQL", vi: "Khi nào dùng Spanner thay Cloud SQL" }, back: { en: "Hundreds of TB, infinite scale, global/multi-region, or 99.999% availability.", vi: "Hàng trăm TB, mở rộng vô hạn, toàn cầu/đa region, hoặc 99.999%." } },
    { front: { en: "Cloud SQL High Availability", vi: "HA của Cloud SQL" }, back: { en: "Primary + synchronous standby in 2 zones of SAME region; auto failover; no auto-revert.", vi: "Primary + standby đồng bộ ở 2 zone CÙNG region; tự failover; không tự quay lại." } },
    { front: { en: "Is the HA standby a read replica?", vi: "Standby HA có phải read replica?" }, back: { en: "No. Can't connect to it directly. Make a separate read replica for reads.", vi: "Không. Không kết nối trực tiếp. Tạo read replica riêng cho đọc." } },
    { front: { en: "Read replicas increase…", vi: "Read replica tăng…" }, back: { en: "Scalability (offload reads), NOT availability.", vi: "Khả năng mở rộng (gánh tải đọc), KHÔNG phải availability." } },
    { front: { en: "PITR prerequisite", vi: "Điều kiện PITR" }, back: { en: "Binary logging must be enabled (HA/replicas also need automated backups).", vi: "Phải bật binary logging (HA/replica còn cần automated backups)." } },
  ],
};
