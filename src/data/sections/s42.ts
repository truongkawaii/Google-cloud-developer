import type { Section } from "../../types";

const SLIDE =
  "https://github.com/in28minutes/course-material/raw/main/14-google-certified-professional-cloud-developer/Course-Presentation-GoogleCloudProfessionalCloudDeveloper-v2.pdf";

export const s42: Section = {
  id: "42-getting-started-with-cloud-spanner",
  number: "42",
  group: "databases",
  videoCount: 7,
  estMinutes: 49,
  scenarios: [
    {
      situation: { en: "A to-do app always reads a user together with all their to-dos; by default the rows land on different nodes. How do you store them for best performance?", vi: "App to-do luôn đọc một user cùng tất cả to-dos của họ; mặc định các hàng nằm ở các node khác nhau. Lưu thế nào để hiệu năng tốt nhất?" },
      answer: { en: "Interleaved tables (child interleaved in parent).", vi: "Bảng interleaved (con interleave trong cha)." },
      why: { en: "Interleaving co-locates a user's row and their child to-do rows on the SAME node, giving the best performance when you access both at once.", vi: "Interleaving đặt hàng của user và các hàng to-do con trên CÙNG node, cho hiệu năng tốt nhất khi truy cập cả hai cùng lúc." },
    },
    {
      situation: { en: "You read one row, do a calculation, then write one or more rows that must all succeed or all fail. Which transaction mode?", vi: "Bạn đọc một hàng, tính toán, rồi ghi một hoặc nhiều hàng phải cùng thành công hoặc cùng thất bại. Chế độ giao dịch nào?" },
      answer: { en: "Locking read-write transaction.", vi: "Giao dịch locking read-write." },
      why: { en: "Locking read-write gives full ACID properties; the recommendation is to do the reads and the writes together in one such transaction.", vi: "Locking read-write cho đầy đủ tính ACID; khuyến nghị là gom đọc và ghi vào cùng một transaction loại này." },
    },
    {
      situation: { en: "You run several SELECT queries and need the data to be consistent across all of them, with no writes. Which mode?", vi: "Bạn chạy nhiều câu SELECT và cần dữ liệu nhất quán qua tất cả chúng, không ghi. Chế độ nào?" },
      answer: { en: "Read-only transaction.", vi: "Giao dịch read-only." },
      why: { en: "Read-only mode provides consistency across multiple reads and does not allow writes.", vi: "Chế độ read-only cho nhất quán qua nhiều lần đọc và không cho phép ghi." },
    },
    {
      situation: { en: "You must fill a default value into a table with millions of rows without locking the whole table. Which mode?", vi: "Bạn phải điền giá trị mặc định vào bảng có hàng triệu hàng mà không khoá cả bảng. Chế độ nào?" },
      answer: { en: "Partitioned DML.", vi: "Partitioned DML." },
      why: { en: "Partitioned DML partitions the key space into multiple independent read-write transactions for bulk updates/backfills, avoiding a full-table lock.", vi: "Partitioned DML chia key space thành nhiều transaction read-write độc lập cho cập nhật/backfill hàng loạt, tránh khoá cả bảng." },
    },
    {
      situation: { en: "An app needs a relational database spanning regions worldwide with strong consistency, 99.999% availability, and horizontal scaling for writes.", vi: "App cần database quan hệ trải nhiều region toàn cầu, nhất quán mạnh, 99.999% availability, mở rộng ngang cho ghi." },
      answer: { en: "Cloud Spanner.", vi: "Cloud Spanner." },
      why: { en: "Only Spanner is globally distributed, relational, strongly consistent and scales writes horizontally; Cloud SQL is regional and can't scale writes.", vi: "Chỉ Spanner phân tán toàn cầu, quan hệ, nhất quán mạnh và mở rộng ghi theo chiều ngang; Cloud SQL theo region và không mở rộng ghi." },
    },
  ],
  slideLink: SLIDE,
  title: {
    en: "Getting Started with Cloud Spanner",
    vi: "Bắt đầu với Cloud Spanner",
  },
  summary: {
    en: "Cloud Spanner is a fully managed, mission-critical, RELATIONAL, GLOBALLY DISTRIBUTED database with very high availability (99.999%) and strong transactional consistency at global scale. Unlike Cloud SQL it scales HORIZONTALLY for BOTH reads and writes — you just set the number of nodes (1 node = 1000 processing units; minimum 100 processing units = 1/10 node). It scales to petabytes with automatic sharding, supports regional and multi-region configurations, and is VERY expensive (you pay for nodes + storage). Export only via Cloud console or Dataflow — there is NO gcloud export. Schema design matters: use INTERLEAVED tables to co-locate parent+child rows on the same node for fast joined access; design primary keys to avoid monotonically increasing values (e.g. timestamps) as the first segment to prevent hotspots. Querying: arrays + UNNEST flatten arrays into rows for bulk DML. Build apps with Cloud Client Libraries (Java/Node/Python). Three transaction modes: locking read-write (ACID, for writes), read-only (consistent multi-read), partitioned DML (bulk updates without locking the whole table). Best practices: multi-region for global users (higher write latency), keep node CPU under 65%, co-locate compute + Spanner, use batch DML and stale reads.",
    vi: "Cloud Spanner là database QUAN HỆ, PHÂN TÁN TOÀN CẦU, được quản lý hoàn toàn, dành cho workload trọng yếu, với availability rất cao (99.999%) và nhất quán giao dịch mạnh ở quy mô toàn cầu. Khác Cloud SQL, nó mở rộng THEO CHIỀU NGANG cho CẢ đọc lẫn ghi — bạn chỉ đặt số node (1 node = 1000 processing unit; tối thiểu 100 processing unit = 1/10 node). Mở rộng tới petabyte với tự động sharding, hỗ trợ cấu hình regional và multi-region, và RẤT đắt (trả tiền cho node + lưu trữ). Export chỉ qua Cloud console hoặc Dataflow — KHÔNG có export bằng gcloud. Thiết kế schema quan trọng: dùng bảng INTERLEAVED để đặt hàng cha+con cùng node, truy cập kết hợp nhanh; thiết kế primary key tránh giá trị tăng đơn điệu (vd timestamp) làm phần đầu để tránh hotspot. Truy vấn: array + UNNEST làm phẳng array thành hàng cho bulk DML. Xây ứng dụng bằng Cloud Client Libraries (Java/Node/Python). Ba chế độ giao dịch: locking read-write (ACID, cho ghi), read-only (đọc nhiều nhất quán), partitioned DML (cập nhật hàng loạt không khoá cả bảng). Best practice: multi-region cho người dùng toàn cầu (độ trễ ghi cao hơn), giữ CPU node dưới 65%, đặt compute + Spanner cùng region, dùng batch DML và stale reads.",
  },
  simpleExplain: {
    en: `Think of a normal database like one big notebook kept in one office. If too many people want to write in it, they line up and it gets slow.
Cloud Spanner is like a magic notebook that exists in many offices around the world at once, and they all stay perfectly in sync. Whether one person writes or a million people write, you just add more helpers (nodes) and it keeps up. That's why it's used for huge, important apps like banking, but it's also pretty expensive.
A neat trick is to keep things that are read together stored together. If you always read a student and their homework at the same time, you put the homework right next to the student (interleaved tables) so it's grabbed in one go.
One warning: don't use the primary key in a way where every new row is bigger than the last (like using the clock time at the start). That makes everyone pile onto the same helper at once and slows it down (a hotspot).
There are also three ways to make changes: one that locks rows while reading and writing safely, one that only reads many things consistently, and one for updating tons of rows at once without freezing the whole table.`,
    vi: `Hãy nghĩ một database thường giống một cuốn sổ to để trong một văn phòng. Nếu quá nhiều người muốn viết vào, họ phải xếp hàng và nó bị chậm.
Cloud Spanner giống một cuốn sổ thần kỳ tồn tại cùng lúc ở nhiều văn phòng khắp thế giới, và tất cả luôn đồng bộ hoàn hảo. Dù một người viết hay một triệu người viết, bạn chỉ cần thêm người phụ giúp (node) là nó theo kịp. Vì thế nó dùng cho các app khổng lồ và quan trọng như ngân hàng, nhưng cũng khá đắt.
Một mẹo hay là để những thứ hay đọc cùng nhau nằm cạnh nhau. Nếu bạn luôn đọc một học sinh và bài tập của bạn ấy cùng lúc, hãy đặt bài tập ngay cạnh học sinh đó (bảng interleaved) để lấy một lần là xong.
Một lưu ý: đừng thiết kế primary key kiểu mỗi hàng mới luôn lớn hơn hàng trước (như lấy giờ đồng hồ làm phần đầu). Như thế mọi người dồn hết vào cùng một người phụ giúp một lúc và làm chậm lại (gọi là hotspot).
Cũng có ba cách để thay đổi dữ liệu: một cách khoá các hàng lại để đọc và ghi an toàn, một cách chỉ đọc nhiều thứ một cách nhất quán, và một cách để cập nhật cực nhiều hàng cùng lúc mà không làm đông cứng cả bảng.`,
  },
  deepDive: {
    what: {
      en: "Cloud Spanner is a fully managed relational database that is also globally distributed. It combines the SQL and ACID transactions of a traditional database with the horizontal scaling and high availability of a NoSQL system. Unlike Cloud SQL, it can scale out both reads and writes across many nodes and even across regions worldwide, while staying strongly consistent.",
      vi: "Cloud Spanner là database quan hệ được quản lý hoàn toàn và đồng thời phân tán toàn cầu. Nó kết hợp SQL và transaction ACID của database truyền thống với khả năng mở rộng ngang và availability cao của hệ NoSQL. Khác Cloud SQL, nó mở rộng được cả đọc lẫn ghi qua nhiều node và thậm chí qua nhiều region trên thế giới, mà vẫn nhất quán mạnh.",
    },
    why: {
      en: "Some mission-critical applications, like global banking or inventory systems, need a relational database that never goes down (99.999%) and can grow without sharding it yourself. Regular databases force you to choose between consistency and global scale; Spanner gives you both. The trade-off is cost, so you only reach for it when you genuinely need that combination.",
      vi: "Một số ứng dụng trọng yếu, như hệ thống ngân hàng hay tồn kho toàn cầu, cần một database quan hệ gần như không bao giờ sập (99.999%) và lớn lên được mà bạn không phải tự sharding. Database thường buộc bạn chọn giữa nhất quán và quy mô toàn cầu; Spanner cho cả hai. Đánh đổi là chi phí, nên chỉ dùng khi bạn thực sự cần sự kết hợp đó.",
    },
    when: {
      en: "Choose Spanner when you need a relational database that spans multiple regions, with strong consistency, very high availability and write scaling. Do NOT choose it for small regional apps where Cloud SQL is enough, or for non-relational workloads (use Firestore/Bigtable), because Spanner is significantly more expensive and overkill at small scale.",
      vi: "Chọn Spanner khi bạn cần database quan hệ trải nhiều region, nhất quán mạnh, availability rất cao và mở rộng ghi. KHÔNG chọn nó cho app regional nhỏ mà Cloud SQL đã đủ, hoặc cho workload phi quan hệ (dùng Firestore/Bigtable), vì Spanner đắt hơn nhiều và là thừa thãi ở quy mô nhỏ.",
    },
    how: {
      en: "Create an instance with a config (regional or multi-region) and a size in nodes or processing units (1 node = 1000 PU, minimum 100 PU). Design the schema carefully: use INTERLEAVED tables to co-locate parent and child rows, and avoid monotonically increasing primary keys to prevent hotspots. Build apps with Cloud Client Libraries, and pick a transaction mode: locking read-write for writes, read-only for consistent reads, or partitioned DML for bulk updates. Export only via Console or Dataflow.",
      vi: "Tạo instance với một config (regional hoặc multi-region) và kích thước theo node hoặc processing unit (1 node = 1000 PU, tối thiểu 100 PU). Thiết kế schema cẩn thận: dùng bảng INTERLEAVED để đặt hàng cha và con cùng nhau, và tránh primary key tăng đơn điệu để khỏi hotspot. Xây app bằng Cloud Client Libraries, và chọn chế độ giao dịch: locking read-write cho ghi, read-only cho đọc nhất quán, hoặc partitioned DML cho cập nhật hàng loạt. Export chỉ qua Console hoặc Dataflow.",
    },
    examples: [
      { en: "A global payment platform stores accounts in a multi-region Spanner config to get 99.999% availability and strong consistency everywhere.", vi: "Một nền tảng thanh toán toàn cầu lưu tài khoản trong config Spanner multi-region để có 99.999% availability và nhất quán mạnh ở mọi nơi." },
      { en: "A to-do app interleaves the Todos table in the Users table so each user and their todos sit on the same node for fast reads.", vi: "Một app to-do interleave bảng Todos trong bảng Users để mỗi user và todos của họ nằm cùng node, đọc nhanh." },
      { en: "An engineer avoids using a timestamp as the first key segment, instead leading with a UserId, to spread writes evenly.", vi: "Một kỹ sư tránh dùng timestamp làm phần đầu của key, thay vào đó dẫn đầu bằng UserId, để rải ghi đều." },
      { en: "A nightly job backfills a default value into millions of rows using Partitioned DML so the table is not fully locked.", vi: "Một job ban đêm backfill giá trị mặc định vào hàng triệu hàng bằng Partitioned DML để bảng không bị khoá hoàn toàn." },
      { en: "A reporting feature runs several SELECTs inside a read-only transaction to see a consistent snapshot of the data.", vi: "Một tính năng báo cáo chạy nhiều câu SELECT trong một read-only transaction để thấy một ảnh chụp dữ liệu nhất quán." },
    ],
  },
  objectives: [
    { en: "Describe Cloud Spanner: managed relational, globally distributed, 99.999%, strong consistency.", vi: "Mô tả Cloud Spanner: quan hệ có quản lý, phân tán toàn cầu, 99.999%, nhất quán mạnh." },
    { en: "Explain horizontal scaling for reads AND writes via nodes / processing units.", vi: "Giải thích mở rộng ngang cho cả đọc VÀ ghi qua node / processing unit." },
    { en: "Use interleaved tables to co-locate parent + child data for performance.", vi: "Dùng bảng interleaved để đặt dữ liệu cha + con cùng nhau cho hiệu năng." },
    { en: "Design primary keys to avoid hotspots (no monotonically increasing first segment).", vi: "Thiết kế primary key tránh hotspot (không để giá trị tăng đơn điệu ở đầu)." },
    { en: "Know UNNEST, client libraries and the three transaction modes.", vi: "Biết UNNEST, client libraries và ba chế độ giao dịch." },
    { en: "Recall best practices: multi-region trade-offs, CPU < 65%, export options.", vi: "Nhớ best practice: đánh đổi multi-region, CPU < 65%, các cách export." },
  ],
  keyConcepts: [
    { term: "Cloud Spanner", en: "Fully managed, mission-critical, RELATIONAL, GLOBALLY distributed DB. 99.999% availability, strong transactional consistency at global scale. Scales to petabytes with automatic sharding. Very expensive.", vi: "DB QUAN HỆ phân tán TOÀN CẦU, được quản lý, cho workload trọng yếu. 99.999% availability, nhất quán giao dịch mạnh toàn cầu. Mở rộng tới petabyte với tự động sharding. Rất đắt." },
    { term: "Horizontal scaling (reads + writes)", en: "Unlike Cloud SQL (read replicas only), Spanner scales horizontally for BOTH reads and writes — just configure the node count.", vi: "Khác Cloud SQL (chỉ có read replica), Spanner mở rộng ngang cho CẢ đọc lẫn ghi — chỉ cần cấu hình số node." },
    { term: "Nodes vs processing units", en: "Compute capacity = nodes or processing units. 1 node = 1000 processing units. Minimum 100 PU (= 1/10 node); increment by 100 up to 1000, then by 1000. Auto-scaling exists but not in Standard edition.", vi: "Năng lực tính toán = node hoặc processing unit. 1 node = 1000 PU. Tối thiểu 100 PU (= 1/10 node); tăng theo 100 tới 1000, rồi theo 1000. Có auto-scaling nhưng không có ở bản Standard." },
    { term: "Regional vs multi-region", en: "Regional (e.g. 3 read-write replicas in 3 zones = 99.99%); multi-region gives 99.999% and lower-latency reads for global users but slightly higher WRITE latency. Editions: Standard/Enterprise/Enterprise Plus.", vi: "Regional (vd 3 replica read-write trong 3 zone = 99.99%); multi-region cho 99.999% và đọc thấp trễ cho người dùng toàn cầu nhưng độ trễ GHI cao hơn chút. Bản: Standard/Enterprise/Enterprise Plus." },
    { term: "Interleaved tables", en: "Best practice to co-locate a child table's rows with their parent row on the SAME node. If you always access user + their todos together, interleaving gives best join performance.", vi: "Best practice đặt hàng của bảng con cùng hàng cha trên CÙNG node. Nếu luôn truy cập user + todos của họ cùng lúc, interleaving cho hiệu năng kết hợp tốt nhất." },
    { term: "Primary key design", en: "Spanner uses the primary key to distribute data. AVOID monotonically increasing values (timestamps, sequential IDs) as the FIRST segment — they cause hotspots. Put random/high-cardinality first (e.g. UserId#LastAccess).", vi: "Spanner dùng primary key để phân tán dữ liệu. TRÁNH giá trị tăng đơn điệu (timestamp, ID tuần tự) làm phần ĐẦU — gây hotspot. Đặt giá trị ngẫu nhiên/độ phân tán cao trước (vd UserId#LastAccess)." },
    { term: "Arrays & UNNEST", en: "Spanner supports the ARRAY type. UNNEST flattens an array into rows — lets one DML statement insert/delete many rows, reducing multiple statements.", vi: "Spanner hỗ trợ kiểu ARRAY. UNNEST làm phẳng array thành các hàng — một câu DML chèn/xoá nhiều hàng, giảm số câu lệnh." },
    { term: "Transaction modes", en: "1) Locking read-write — ACID, use for writes (do reads + writes in one tx). 2) Read-only — consistency across multiple reads, no writes. 3) Partitioned DML — bulk updates/backfills without locking the whole table.", vi: "1) Locking read-write — ACID, dùng cho ghi (đọc + ghi trong một tx). 2) Read-only — nhất quán qua nhiều lần đọc, không ghi. 3) Partitioned DML — cập nhật/backfill hàng loạt không khoá cả bảng." },
    { term: "Client libraries & export", en: "Use Cloud Client Libraries (Java/Node/Python); they auto-retry failed transactions and support partitioned queries for large reads. Access via service account. Export ONLY via Cloud console or Dataflow — NO gcloud export.", vi: "Dùng Cloud Client Libraries (Java/Node/Python); tự retry transaction lỗi, hỗ trợ partitioned query khi đọc lớn. Truy cập bằng service account. Export CHỈ qua Cloud console hoặc Dataflow — KHÔNG có gcloud export." },
  ],
  handsOn: [
    { en: "Create a Spanner instance (Standard, regional) with a node count.", vi: "Tạo instance Spanner (Standard, regional) với số node.", cmd: "gcloud spanner instances create my-first-spanner --config=regional-us-central1 --description=Demo --nodes=1" },
    { en: "Or size with processing units instead of whole nodes.", vi: "Hoặc cấp theo processing unit thay vì cả node.", cmd: "gcloud spanner instances create my-pu-spanner --config=regional-us-central1 --description=Demo --processing-units=100" },
    { en: "Create a database (Google Standard SQL or PostgreSQL dialect).", vi: "Tạo database (dialect Google Standard SQL hoặc PostgreSQL).", cmd: "gcloud spanner databases create todos --instance=my-first-spanner" },
    { en: "Create an interleaved child table co-located with its parent.", vi: "Tạo bảng con interleaved đặt cùng bảng cha.", cmd: "# CREATE TABLE Todos (UserId INT64, TodoId INT64, ...) PRIMARY KEY(UserId, TodoId),\n#   INTERLEAVE IN PARENT Users ON DELETE CASCADE;" },
    { en: "Delete the instance when done (it is expensive).", vi: "Xoá instance khi xong (rất đắt).", cmd: "gcloud spanner instances delete my-first-spanner" },
  ],
  examTips: [
    { en: "'Global + relational + strong consistency + 99.999% + scale reads AND writes' → Cloud Spanner. Regional MySQL/Postgres = Cloud SQL.", vi: "'Toàn cầu + quan hệ + nhất quán mạnh + 99.999% + mở rộng đọc VÀ ghi' → Cloud Spanner. MySQL/Postgres theo region = Cloud SQL." },
    { en: "Compute: 1 node = 1000 processing units; minimum 100 PU. Spanner is expensive (pay for nodes + storage). Keep node CPU < 65% or add nodes.", vi: "Tính toán: 1 node = 1000 processing unit; tối thiểu 100 PU. Spanner đắt (trả node + lưu trữ). Giữ CPU node < 65% hoặc thêm node." },
    { en: "Schema traps: use INTERLEAVED tables to co-locate parent+child; NEVER put a monotonically increasing value (timestamp/sequential) as the FIRST key segment → hotspots.", vi: "Bẫy schema: dùng bảng INTERLEAVED để đặt cha+con cùng nhau; KHÔNG đặt giá trị tăng đơn điệu (timestamp/tuần tự) làm phần ĐẦU của key → hotspot." },
    { en: "Transactions: writes → locking read-write; consistent reads → read-only; bulk update/backfill → partitioned DML. Export only via Console or Dataflow (no gcloud).", vi: "Giao dịch: ghi → locking read-write; đọc nhất quán → read-only; cập nhật hàng loạt/backfill → partitioned DML. Export chỉ qua Console hoặc Dataflow (không gcloud)." },
  ],
  mindmap: {
    en: `# Cloud Spanner
## What
- Managed relational + GLOBAL
- 99.999% availability
- Strong consistency at scale
- Petabytes, automatic sharding
- Horizontal scale: reads AND writes
- Very expensive (nodes + storage)
## Compute
- Nodes or processing units
- 1 node = 1000 PU, min 100 PU
- Auto-scaling (not Standard)
- CPU < 65% → else add nodes
## Config
- Regional (99.99%)
- Multi-region (99.999%)
  - Lower read latency globally
  - Higher write latency
## Schema design
- Interleaved tables (co-locate parent+child)
- Primary key: avoid monotonic first segment
- Avoid timestamps/sequential first → hotspots
## Querying
- ARRAY type
- UNNEST → flatten to rows (bulk DML)
## Transactions
- Locking read-write (ACID, writes)
- Read-only (consistent reads)
- Partitioned DML (bulk, no full lock)
## Client libs & export
- Cloud Client Libraries (Java/Node/Python)
- Auto-retry tx, partitioned queries
- Export: Console or Dataflow (NO gcloud)`,
    vi: `# Cloud Spanner
## Là gì
- Quan hệ có quản lý + TOÀN CẦU
- 99.999% availability
- Nhất quán mạnh ở quy mô lớn
- Petabyte, tự động sharding
- Mở rộng ngang: đọc VÀ ghi
- Rất đắt (node + lưu trữ)
## Năng lực tính toán
- Node hoặc processing unit
- 1 node = 1000 PU, tối thiểu 100 PU
- Auto-scaling (không có ở Standard)
- CPU < 65% → nếu không thì thêm node
## Cấu hình
- Regional (99.99%)
- Multi-region (99.999%)
  - Độ trễ đọc thấp hơn trên toàn cầu
  - Độ trễ ghi cao hơn
## Thiết kế schema
- Bảng interleaved (đặt cha+con cùng nhau)
- Primary key: tránh phần đầu tăng đơn điệu
- Tránh timestamp/tuần tự ở đầu → hotspot
## Truy vấn
- Kiểu ARRAY
- UNNEST → làm phẳng thành hàng (bulk DML)
## Giao dịch
- Locking read-write (ACID, cho ghi)
- Read-only (đọc nhất quán)
- Partitioned DML (hàng loạt, không khoá cả bảng)
## Client libs & export
- Cloud Client Libraries (Java/Node/Python)
- Tự retry transaction, partitioned query
- Export: Console hoặc Dataflow (KHÔNG gcloud)`,
  },
  quiz: [
    {
      q: { en: "An app needs a relational DB spanning multiple regions worldwide, strong consistency, 99.999% availability, and horizontal scaling for writes. Which service?", vi: "Ứng dụng cần DB quan hệ trải nhiều region toàn cầu, nhất quán mạnh, 99.999%, mở rộng ngang cho ghi. Dịch vụ nào?" },
      options: [
        { en: "Cloud SQL", vi: "Cloud SQL" },
        { en: "Cloud Spanner", vi: "Cloud Spanner" },
        { en: "Firestore", vi: "Firestore" },
        { en: "Cloud Bigtable", vi: "Cloud Bigtable" },
      ],
      answer: 1,
      explain: { en: "Global + relational + strong consistency + 99.999% + write scaling = Cloud Spanner. Cloud SQL is regional and can't scale writes horizontally.", vi: "Toàn cầu + quan hệ + nhất quán mạnh + 99.999% + mở rộng ghi = Cloud Spanner. Cloud SQL theo region và không mở rộng ghi ngang." },
    },
    {
      q: { en: "You always read a user together with their todos. How do you store them for best performance in Spanner?", vi: "Bạn luôn đọc user cùng todos của họ. Lưu thế nào để hiệu năng tốt nhất trong Spanner?" },
      options: [
        { en: "Two unrelated tables", vi: "Hai bảng không liên quan" },
        { en: "Interleaved tables (child interleaved in parent)", vi: "Bảng interleaved (con interleave trong cha)" },
        { en: "A single denormalized JSON column", vi: "Một cột JSON phi chuẩn hoá" },
        { en: "Bigtable column families", vi: "Column family của Bigtable" },
      ],
      answer: 1,
      explain: { en: "Interleaved tables co-locate a user's rows and their children on the same node, giving the fastest joined access.", vi: "Bảng interleaved đặt hàng của user và hàng con cùng node, cho truy cập kết hợp nhanh nhất." },
    },
    {
      q: { en: "How much compute is one Cloud Spanner node, and what is the minimum allocation?", vi: "Một node Cloud Spanner bằng bao nhiêu compute, và tối thiểu cấp được là bao nhiêu?" },
      options: [
        { en: "1 node = 100 PU; minimum 10 PU", vi: "1 node = 100 PU; tối thiểu 10 PU" },
        { en: "1 node = 1000 PU; minimum 100 PU", vi: "1 node = 1000 PU; tối thiểu 100 PU" },
        { en: "1 node = 500 PU; minimum 50 PU", vi: "1 node = 500 PU; tối thiểu 50 PU" },
        { en: "Nodes can't be split into PU", vi: "Node không chia được thành PU" },
      ],
      answer: 1,
      explain: { en: "1 node = 1000 processing units; minimum 100 PU (= 1/10 of a node).", vi: "1 node = 1000 processing unit; tối thiểu 100 PU (= 1/10 node)." },
    },
    {
      q: { en: "You must backfill a default value into millions of rows without locking the whole table. Which transaction mode?", vi: "Bạn phải backfill giá trị mặc định vào hàng triệu hàng mà không khoá cả bảng. Chế độ giao dịch nào?" },
      options: [
        { en: "Locking read-write", vi: "Locking read-write" },
        { en: "Read-only", vi: "Read-only" },
        { en: "Partitioned DML", vi: "Partitioned DML" },
        { en: "Stale read", vi: "Stale read" },
      ],
      answer: 2,
      explain: { en: "Partitioned DML splits the key space into independent read-write transactions for bulk updates/backfills without locking the whole table.", vi: "Partitioned DML chia key space thành các transaction read-write độc lập cho cập nhật/backfill hàng loạt mà không khoá cả bảng." },
    },
  ],
  flashcards: [
    { front: { en: "Cloud Spanner in one line", vi: "Cloud Spanner trong một câu" }, back: { en: "Managed, global, relational DB; strong consistency; 99.999%; scales reads AND writes horizontally.", vi: "DB quan hệ toàn cầu có quản lý; nhất quán mạnh; 99.999%; mở rộng ngang cả đọc lẫn ghi." } },
    { front: { en: "Node vs processing unit", vi: "Node vs processing unit" }, back: { en: "1 node = 1000 processing units; minimum 100 PU.", vi: "1 node = 1000 processing unit; tối thiểu 100 PU." } },
    { front: { en: "Interleaved tables", vi: "Bảng interleaved" }, back: { en: "Co-locate parent + child rows on the same node for fast joined access.", vi: "Đặt hàng cha + con cùng node để truy cập kết hợp nhanh." } },
    { front: { en: "Primary key rule (hotspots)", vi: "Quy tắc primary key (hotspot)" }, back: { en: "Avoid monotonically increasing first segment (timestamps/sequential) → causes hotspots.", vi: "Tránh phần đầu tăng đơn điệu (timestamp/tuần tự) → gây hotspot." } },
    { front: { en: "UNNEST", vi: "UNNEST" }, back: { en: "Flattens an array into rows; lets one DML statement insert/delete many rows.", vi: "Làm phẳng array thành hàng; một câu DML chèn/xoá nhiều hàng." } },
    { front: { en: "Three Spanner transaction modes", vi: "Ba chế độ giao dịch Spanner" }, back: { en: "Locking read-write (writes), read-only (consistent reads), partitioned DML (bulk).", vi: "Locking read-write (ghi), read-only (đọc nhất quán), partitioned DML (hàng loạt)." } },
    { front: { en: "How to export from Spanner", vi: "Cách export từ Spanner" }, back: { en: "Cloud console or Dataflow only — there is NO gcloud export.", vi: "Chỉ Cloud console hoặc Dataflow — KHÔNG có gcloud export." } },
  ],
};
