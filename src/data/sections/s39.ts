import type { Section } from "../../types";

const SLIDE =
  "https://github.com/in28minutes/course-material/raw/main/14-google-certified-professional-cloud-developer/Course-Presentation-GoogleCloudProfessionalCloudDeveloper.pdf";

export const s39: Section = {
  id: "39-choosing-databases-in-google-cloud",
  number: "39",
  group: "databases",
  videoCount: 8,
  estMinutes: 50,
  scenarios: [
    { situation: { en: "A startup with a quickly evolving schema (table structure changing often); non-relational, modest storage.", vi: "Startup có schema thay đổi nhanh (cấu trúc bảng đổi liên tục); phi quan hệ, dung lượng vừa phải." }, answer: { en: "Cloud Datastore / Firestore", vi: "Cloud Datastore / Firestore" }, why: { en: "A flexible (schemaless) NoSQL document DB fits an evolving schema; Datastore/Firestore are more than enough to start. Only consider Bigtable if data grows extremely fast.", vi: "DB NoSQL document linh hoạt (không schema cố định) hợp với schema thay đổi; Datastore/Firestore là quá đủ để bắt đầu. Chỉ tính Bigtable nếu dữ liệu tăng cực nhanh." } },
    { situation: { en: "A transactional, GLOBAL database with predefined schema processing millions of transactions per second.", vi: "Database giao dịch, TOÀN CẦU, schema định trước, xử lý hàng triệu giao dịch mỗi giây." }, answer: { en: "Cloud Spanner", vi: "Cloud Spanner" }, why: { en: "Cloud SQL can't do a global database or millions of tx/sec; global + relational + that scale = Cloud Spanner.", vi: "Cloud SQL không làm được database toàn cầu hay triệu tx/giây; toàn cầu + quan hệ + quy mô đó = Cloud Spanner." } },
    { situation: { en: "A transactional LOCAL (single-region) database processing thousands of transactions per second.", vi: "Database giao dịch CỤC BỘ (một region) xử lý hàng nghìn giao dịch mỗi giây." }, answer: { en: "Cloud SQL", vi: "Cloud SQL" }, why: { en: "A regional relational workload at thousands of tx/sec is squarely Cloud SQL — no need for the pricier Spanner.", vi: "Tải quan hệ theo region ở mức nghìn tx/giây đúng tầm Cloud SQL — không cần Spanner đắt hơn." } },
    { situation: { en: "Cache data coming from a database for a web application to speed up reads.", vi: "Cache dữ liệu từ database cho ứng dụng web để tăng tốc đọc." }, answer: { en: "Memorystore", vi: "Memorystore" }, why: { en: "In-memory store (Redis/Memcached) delivers microsecond latency for caching, sessions, leaderboards in front of a DB.", vi: "Kho trong bộ nhớ (Redis/Memcached) cho độ trễ micro giây để cache, session, bảng xếp hạng đặt trước DB." } },
    { situation: { en: "Analytics processing over petabytes of data in a data warehouse.", vi: "Xử lý phân tích trên petabyte dữ liệu trong data warehouse." }, answer: { en: "BigQuery", vi: "BigQuery" }, why: { en: "OLAP/analytics over petabytes in a warehouse is BigQuery — serverless, columnar, distributed queries.", vi: "OLAP/phân tích trên petabyte trong warehouse là BigQuery — serverless, theo cột, truy vấn phân tán." } },
    { situation: { en: "Store huge volumes of streaming data coming from IoT devices for analysis.", vi: "Lưu khối lượng lớn dữ liệu streaming từ thiết bị IoT để phân tích." }, answer: { en: "Cloud Bigtable", vi: "Cloud Bigtable" }, why: { en: "Large analytical/streaming data → wide-column Cloud Bigtable, built for high-throughput ingest at PB scale.", vi: "Dữ liệu phân tích/streaming lớn → Cloud Bigtable wide-column, sinh ra cho nạp thông lượng cao quy mô PB." } },
    { situation: { en: "Store huge streams of time-series data (logs, user-action tracking, each row timestamped).", vi: "Lưu luồng lớn dữ liệu time-series (log, theo dõi hành vi người dùng, mỗi hàng có timestamp)." }, answer: { en: "Cloud Bigtable", vi: "Cloud Bigtable" }, why: { en: "Timestamped data at huge volume is the classic time-series case for Bigtable.", vi: "Dữ liệu gắn timestamp với khối lượng lớn là ca time-series kinh điển của Bigtable." } },
  ],
  slideLink: SLIDE,
  title: {
    en: "Choosing Databases in Google Cloud",
    vi: "Chọn cơ sở dữ liệu trong Google Cloud",
  },
  summary: {
    en: "Choosing the right database is one of the most important decisions on the exam. Decide by: schema (fixed vs flexible), transaction needs (atomicity/consistency), latency (seconds/ms/µs), throughput (transactions/sec) and data size (TB/PB/EB). Relational/OLTP → Cloud SQL (MySQL/PostgreSQL/SQL Server, regional, up to a few TB) or Cloud Spanner (global, unlimited horizontal scale, 99.999% availability). Relational/OLAP (analytics, columnar) → BigQuery (petabyte-scale data warehouse). NoSQL document → Firestore/Datastore (serverless, transactions, small-to-medium, mobile/web). NoSQL wide-column → Cloud Bigtable (NOT serverless, 10TB→PB, streaming/analytical/operational, single-row transactions only). In-memory cache → Memorystore (Redis/Memcached, microsecond latency).",
    vi: "Chọn đúng database là một trong những quyết định quan trọng nhất trong đề thi. Quyết định dựa trên: schema (cố định vs linh hoạt), nhu cầu giao dịch (atomicity/consistency), độ trễ (giây/ms/µs), thông lượng (giao dịch/giây) và kích thước dữ liệu (TB/PB/EB). Quan hệ/OLTP → Cloud SQL (MySQL/PostgreSQL/SQL Server, theo region, tới vài TB) hoặc Cloud Spanner (toàn cầu, mở rộng ngang vô hạn, 99.999% sẵn sàng). Quan hệ/OLAP (phân tích, lưu theo cột) → BigQuery (data warehouse quy mô petabyte). NoSQL document → Firestore/Datastore (serverless, có giao dịch, nhỏ-trung bình, mobile/web). NoSQL wide-column → Cloud Bigtable (KHÔNG serverless, 10TB→PB, streaming/phân tích/vận hành, chỉ giao dịch một hàng). Cache trong bộ nhớ → Memorystore (Redis/Memcached, độ trễ micro giây).",
  },
  simpleExplain: {
    en: `Choosing a database is like choosing the right container to store your stuff — it depends on what you have and how you'll use it.

Cloud SQL is a normal filing cabinet with neat labeled folders (rows and columns) — great for one office (one region), up to a few terabytes. Cloud Spanner is the same neat style but stretched worldwide and basically endless — use it when your app is global and handles millions of actions per second.

BigQuery is a giant warehouse for asking big questions over mountains of data — perfect for reports and analysis, not for everyday saving.

Firestore/Datastore is a flexible box where each item can have a different shape — handy for apps whose data keeps changing, like a startup or a mobile app. Bigtable is a colossal warehouse built for endless streams (think sensors, logs with timestamps), but it can only handle one item at a time, not group deals.

Memorystore is like sticky notes on your monitor — super fast to grab, used to remember things for a moment so you don't keep digging in the cabinet.`,
    vi: `Chọn database giống như chọn đúng hộp để cất đồ — tuỳ vào bạn có gì và dùng thế nào.

Cloud SQL là tủ hồ sơ bình thường với các ngăn dán nhãn gọn gàng (hàng và cột) — hợp cho một văn phòng (một region), tối đa vài terabyte. Cloud Spanner cũng gọn như vậy nhưng trải khắp thế giới và gần như vô tận — dùng khi app của bạn toàn cầu và xử lý hàng triệu thao tác mỗi giây.

BigQuery là một nhà kho khổng lồ để đặt câu hỏi lớn trên núi dữ liệu — tuyệt cho báo cáo và phân tích, không phải để lưu hằng ngày.

Firestore/Datastore là cái hộp linh hoạt mà mỗi món có thể có hình dạng khác nhau — tiện cho app mà dữ liệu thay đổi liên tục, như startup hay app điện thoại. Bigtable là nhà kho cực lớn xây cho các dòng dữ liệu bất tận (như cảm biến, log có dấu thời gian), nhưng chỉ xử lý từng món một, không làm gói nhiều món.

Memorystore giống tờ giấy nhớ dán trên màn hình — lấy ra cực nhanh, dùng để nhớ tạm vài thứ cho khỏi phải lục tủ liên tục.`,
  },
  deepDive: {
    what: {
      en: "GCP offers many databases, and this topic is about picking the right one for a given workload. The main options are: Cloud SQL (managed regional relational), Cloud Spanner (global relational), BigQuery (serverless petabyte analytics warehouse), Firestore/Datastore (serverless NoSQL document), Cloud Bigtable (NoSQL wide-column for huge streaming/time-series data), and Memorystore (in-memory cache). Each is optimized for a different mix of schema, transactions, latency, throughput, and data size.",
      vi: "GCP có nhiều database, và chủ đề này là về chọn đúng loại cho một workload. Các lựa chọn chính: Cloud SQL (quan hệ theo region có quản lý), Cloud Spanner (quan hệ toàn cầu), BigQuery (warehouse phân tích serverless quy mô petabyte), Firestore/Datastore (NoSQL document serverless), Cloud Bigtable (NoSQL wide-column cho dữ liệu streaming/time-series khổng lồ), và Memorystore (cache trong bộ nhớ). Mỗi loại được tối ưu cho một tổ hợp khác nhau về schema, giao dịch, độ trễ, thông lượng, và kích thước dữ liệu.",
    },
    why: {
      en: "Choosing the wrong database leads to poor performance, runaway cost, or hitting hard limits you can't escape later. Relational databases give you fixed schema and ACID transactions for business data; NoSQL gives flexibility and massive scale; analytics warehouses answer big questions cheaply over huge datasets; caches give microsecond reads. Picking by the workload's true needs (not habit) is one of the most heavily tested decisions on the exam.",
      vi: "Chọn sai database dẫn tới hiệu năng kém, chi phí leo thang, hoặc chạm giới hạn cứng không thoát ra được sau này. Database quan hệ cho schema cố định và giao dịch ACID cho dữ liệu nghiệp vụ; NoSQL cho linh hoạt và mở rộng cực lớn; warehouse phân tích trả lời câu hỏi lớn rẻ trên tập dữ liệu khổng lồ; cache cho đọc micro giây. Chọn theo nhu cầu thật của workload (không theo thói quen) là một trong những quyết định được kiểm tra nhiều nhất trong đề thi.",
    },
    when: {
      en: "Use Cloud SQL for regional relational at thousands of tx/sec and a few TB; switch to Cloud Spanner only for global + relational + millions of tx/sec or unlimited scale. Use BigQuery for OLAP analytics over petabytes, Firestore/Datastore for mobile/web transactional NoSQL with an evolving schema, and Bigtable for huge streaming/IoT/time-series data. Do NOT pick Bigtable for multi-row transactional apps (it is not serverless and supports only single-row transactions), and do not pick Cloud SQL for global scale.",
      vi: "Dùng Cloud SQL cho quan hệ theo region ở mức nghìn tx/giây và vài TB; chỉ chuyển sang Cloud Spanner khi toàn cầu + quan hệ + triệu tx/giây hoặc mở rộng vô hạn. Dùng BigQuery cho phân tích OLAP trên petabyte, Firestore/Datastore cho NoSQL giao dịch mobile/web với schema thay đổi, và Bigtable cho dữ liệu streaming/IoT/time-series khổng lồ. ĐỪNG chọn Bigtable cho app giao dịch nhiều hàng (không serverless và chỉ hỗ trợ giao dịch một hàng), và đừng chọn Cloud SQL cho quy mô toàn cầu.",
    },
    how: {
      en: "Walk a decision checklist: is the data relational (fixed schema) or NoSQL (flexible)? Is the workload transactional (OLTP, row storage) or analytical (OLAP, columnar)? How big is it (TB vs PB) and how fast (tx/sec)? Is it global or regional? Then map to a service: relational+regional = Cloud SQL, relational+global = Spanner, analytics = BigQuery, document NoSQL = Firestore, wide-column huge = Bigtable, cache = Memorystore. Create them with gcloud (sql/firestore/bigtable) or the bq tool for BigQuery.",
      vi: "Đi theo checklist quyết định: dữ liệu quan hệ (schema cố định) hay NoSQL (linh hoạt)? Workload giao dịch (OLTP, lưu theo hàng) hay phân tích (OLAP, theo cột)? Lớn cỡ nào (TB vs PB) và nhanh cỡ nào (tx/giây)? Toàn cầu hay theo region? Rồi ánh xạ sang dịch vụ: quan hệ+region = Cloud SQL, quan hệ+toàn cầu = Spanner, phân tích = BigQuery, NoSQL document = Firestore, wide-column khổng lồ = Bigtable, cache = Memorystore. Tạo bằng gcloud (sql/firestore/bigtable) hoặc công cụ bq cho BigQuery.",
    },
    examples: [
      { en: "A startup with a quickly evolving schema, non-relational, modest storage: Firestore/Datastore.", vi: "Startup có schema thay đổi nhanh, phi quan hệ, dung lượng vừa phải: Firestore/Datastore." },
      { en: "A transactional, global database processing millions of tx/sec with a predefined schema: Cloud Spanner.", vi: "Database giao dịch, toàn cầu, xử lý triệu tx/giây với schema định trước: Cloud Spanner." },
      { en: "A regional relational database doing thousands of tx/sec: Cloud SQL.", vi: "Database quan hệ theo region làm hàng nghìn tx/giây: Cloud SQL." },
      { en: "Huge streams of time-series/IoT data for later analysis: Cloud Bigtable.", vi: "Luồng lớn dữ liệu time-series/IoT để phân tích sau: Cloud Bigtable." },
      { en: "Caching DB results to speed up a web app's reads: Memorystore (Redis/Memcached).", vi: "Cache kết quả DB để tăng tốc đọc cho web app: Memorystore (Redis/Memcached)." },
      { en: "Analytics over petabytes in a data warehouse: BigQuery.", vi: "Phân tích trên petabyte trong data warehouse: BigQuery." },
    ],
  },
  objectives: [
    { en: "List the factors for choosing a database (schema, transactions, latency, throughput, data size).", vi: "Liệt kê các yếu tố chọn database (schema, giao dịch, độ trễ, thông lượng, kích thước dữ liệu)." },
    { en: "Distinguish OLTP (row storage, small transactions) from OLAP (columnar storage, complex queries).", vi: "Phân biệt OLTP (lưu theo hàng, giao dịch nhỏ) với OLAP (lưu theo cột, truy vấn phức tạp)." },
    { en: "Pick Cloud SQL vs Cloud Spanner correctly (regional+few TB vs global+unlimited scale).", vi: "Chọn đúng Cloud SQL vs Cloud Spanner (regional+vài TB vs toàn cầu+mở rộng vô hạn)." },
    { en: "Pick Firestore/Datastore vs Bigtable (serverless transactional small-medium vs huge analytical/streaming).", vi: "Chọn Firestore/Datastore vs Bigtable (serverless giao dịch nhỏ-trung bình vs phân tích/streaming khổng lồ)." },
    { en: "Know BigQuery is OLAP and Memorystore is the in-memory cache.", vi: "Biết BigQuery là OLAP và Memorystore là cache trong bộ nhớ." },
  ],
  keyConcepts: [
    { term: "OLTP", en: "Online Transaction Processing — many users, many small transactions (banking, e-commerce, CRM). Row storage. → Cloud SQL / Cloud Spanner.", vi: "Xử lý giao dịch trực tuyến — nhiều người dùng, nhiều giao dịch nhỏ (ngân hàng, TMĐT, CRM). Lưu theo hàng. → Cloud SQL / Cloud Spanner." },
    { term: "OLAP", en: "Online Analytical Processing — complex queries over huge data (data warehouse, BI). Columnar storage, high compression, distributed. → BigQuery.", vi: "Xử lý phân tích trực tuyến — truy vấn phức tạp trên dữ liệu lớn (data warehouse, BI). Lưu theo cột, nén cao, phân tán. → BigQuery." },
    { term: "Cloud SQL", en: "Managed regional relational DB: MySQL, PostgreSQL, SQL Server. Up to a few TB. Default OLTP choice.", vi: "DB quan hệ có quản lý theo region: MySQL, PostgreSQL, SQL Server. Tới vài TB. Lựa chọn OLTP mặc định." },
    { term: "Cloud Spanner", en: "Globally distributed relational DB. Unlimited horizontal scale (petabytes), 99.999% availability, strong consistency. For global apps + huge scale.", vi: "DB quan hệ phân tán toàn cầu. Mở rộng ngang vô hạn (petabyte), 99.999% sẵn sàng, nhất quán mạnh. Cho app toàn cầu + quy mô lớn." },
    { term: "BigQuery", en: "Serverless, petabyte-scale data warehouse for analytics (OLAP). Columnar.", vi: "Data warehouse serverless quy mô petabyte cho phân tích (OLAP). Lưu theo cột." },
    { term: "Firestore / Datastore", en: "Serverless NoSQL document DB with ACID transactions, indexes, SQL-like queries. Firestore adds strong consistency + mobile/web SDKs. Small-to-medium (0–few TB).", vi: "DB NoSQL document serverless, có giao dịch ACID, index, truy vấn kiểu SQL. Firestore thêm nhất quán mạnh + SDK mobile/web. Nhỏ-trung bình (0–vài TB)." },
    { term: "Cloud Bigtable", en: "Managed NoSQL wide-column DB. NOT serverless (provision an instance). 10TB→PB. Streaming, analytical, operational, time-series, IoT. Single-row transactions only — not for multi-row transactional apps.", vi: "DB NoSQL wide-column có quản lý. KHÔNG serverless (phải cấp instance). 10TB→PB. Streaming, phân tích, vận hành, time-series, IoT. Chỉ giao dịch một hàng — không hợp app giao dịch nhiều hàng." },
    { term: "Memorystore", en: "Managed in-memory store (Redis / Memcached). Microsecond latency. Caching, sessions, leaderboards, geospatial. Put in front of any DB.", vi: "Kho trong bộ nhớ có quản lý (Redis / Memcached). Độ trễ micro giây. Cache, session, bảng xếp hạng, geospatial. Đặt trước bất kỳ DB nào." },
  ],
  handsOn: [
    { en: "Create a Cloud SQL (PostgreSQL) instance and connect with the gcloud client.", vi: "Tạo instance Cloud SQL (PostgreSQL) và kết nối bằng gcloud client.", cmd: "gcloud sql instances create demo-pg --database-version=POSTGRES_15 --tier=db-f1-micro --region=us-central1\ngcloud sql connect demo-pg --user=postgres" },
    { en: "Run a BigQuery query on a public dataset to feel OLAP scale.", vi: "Chạy truy vấn BigQuery trên dataset công khai để cảm nhận quy mô OLAP.", cmd: "bq query --use_legacy_sql=false 'SELECT name, SUM(number) total FROM `bigquery-public-data.usa_names.usa_1910_2013` GROUP BY name ORDER BY total DESC LIMIT 5'" },
    { en: "Create a Firestore database in Native mode and add a document.", vi: "Tạo Firestore ở chế độ Native và thêm một document.", cmd: "gcloud firestore databases create --location=nam5" },
    { en: "Create a Bigtable instance (remember: you must provision it — not serverless).", vi: "Tạo instance Bigtable (nhớ: phải cấp phát — không serverless).", cmd: "gcloud bigtable instances create demo-bt --display-name=Demo --cluster-config=id=c1,zone=us-central1-b,nodes=1" },
  ],
  examTips: [
    { en: "Keyword → service: 'global + relational + millions tx/sec' = Spanner; 'regional relational, MySQL/Postgres' = Cloud SQL; 'analytics on petabytes' = BigQuery; 'time-series/IoT/streaming huge' = Bigtable; 'mobile/web transactional NoSQL' = Firestore; 'cache/microsecond' = Memorystore.", vi: "Từ khoá → dịch vụ: 'toàn cầu + quan hệ + triệu tx/giây' = Spanner; 'quan hệ theo region, MySQL/Postgres' = Cloud SQL; 'phân tích petabyte' = BigQuery; 'time-series/IoT/streaming lớn' = Bigtable; 'NoSQL giao dịch mobile/web' = Firestore; 'cache/micro giây' = Memorystore." },
    { en: "Trap: Bigtable is NOT serverless and supports only single-row transactions — never pick it for multi-row transactional apps.", vi: "Bẫy: Bigtable KHÔNG serverless và chỉ hỗ trợ giao dịch một hàng — đừng chọn cho app giao dịch nhiều hàng." },
    { en: "Trap: Cloud SQL can't do global/millions-tx-per-second writes → that's Spanner.", vi: "Bẫy: Cloud SQL không làm ghi toàn cầu/triệu-tx-mỗi-giây → đó là Spanner." },
    { en: "OLTP = row storage; OLAP = columnar storage (high compression + distributed queries).", vi: "OLTP = lưu theo hàng; OLAP = lưu theo cột (nén cao + truy vấn phân tán)." },
  ],
  mindmap: {
    en: `# Choosing Databases
## Factors
- Schema: fixed vs flexible
- Transactions / consistency
- Latency: s / ms / µs
- Throughput: tx/sec
- Data size: TB / PB / EB
## Relational
- OLTP (row storage)
  - Cloud SQL: MySQL/PG/SQLServer, regional, few TB
  - Cloud Spanner: global, unlimited, 99.999%
- OLAP (columnar)
  - BigQuery: petabyte data warehouse
## NoSQL
- Document → Firestore/Datastore
  - Serverless, ACID, mobile/web
  - Small-medium (0–few TB)
- Wide-column → Bigtable
  - NOT serverless
  - 10TB→PB, streaming/IoT/time-series
  - Single-row tx only
## In-memory
- Memorystore: Redis/Memcached
- Microsecond latency, caching`,
    vi: `# Chọn Database
## Yếu tố
- Schema: cố định vs linh hoạt
- Transactions / consistency
- Độ trễ: s / ms / µs
- Throughput: tx/giây
- Kích thước dữ liệu: TB / PB / EB
## Quan hệ
- OLTP (lưu theo hàng)
  - Cloud SQL: MySQL/PG/SQLServer, regional, vài TB
  - Cloud Spanner: toàn cầu, vô hạn, 99.999%
- OLAP (theo cột)
  - BigQuery: data warehouse petabyte
## NoSQL
- Document → Firestore/Datastore
  - Serverless, ACID, mobile/web
  - Nhỏ-trung bình (0–vài TB)
- Wide-column → Bigtable
  - KHÔNG serverless
  - 10TB→PB, streaming/IoT/time-series
  - Chỉ giao dịch một hàng
## Trong bộ nhớ
- Memorystore: Redis/Memcached
- Độ trễ micro giây, caching`,
  },
  comparison: {
    title: { en: "GCP Database Decision Table", vi: "Bảng quyết định Database GCP" },
    columns: [
      { en: "Service", vi: "Dịch vụ" },
      { en: "Type", vi: "Loại" },
      { en: "Best for", vi: "Hợp nhất cho" },
      { en: "Scale / Notes", vi: "Quy mô / Lưu ý" },
    ],
    rows: [
      { cells: [{ en: "Cloud SQL", vi: "Cloud SQL" }, { en: "Relational OLTP", vi: "Quan hệ OLTP" }, { en: "MySQL/PostgreSQL/SQL Server, regional apps", vi: "MySQL/PostgreSQL/SQL Server, app theo region" }, { en: "Up to a few TB, managed", vi: "Tới vài TB, có quản lý" }] },
      { cells: [{ en: "Cloud Spanner", vi: "Cloud Spanner" }, { en: "Relational OLTP", vi: "Quan hệ OLTP" }, { en: "Global apps, horizontal scale, millions tx/s", vi: "App toàn cầu, mở rộng ngang, triệu tx/giây" }, { en: "Unlimited (PB), 99.999%", vi: "Vô hạn (PB), 99.999%" }] },
      { cells: [{ en: "BigQuery", vi: "BigQuery" }, { en: "Relational OLAP", vi: "Quan hệ OLAP" }, { en: "Analytics, data warehouse, BI", vi: "Phân tích, data warehouse, BI" }, { en: "Petabyte, serverless, columnar", vi: "Petabyte, serverless, theo cột" }] },
      { cells: [{ en: "Firestore / Datastore", vi: "Firestore / Datastore" }, { en: "NoSQL document", vi: "NoSQL document" }, { en: "Mobile/web transactional, evolving schema", vi: "Giao dịch mobile/web, schema thay đổi" }, { en: "Serverless, small–medium (TB)", vi: "Serverless, nhỏ–trung bình (TB)" }] },
      { cells: [{ en: "Cloud Bigtable", vi: "Cloud Bigtable" }, { en: "NoSQL wide-column", vi: "NoSQL wide-column" }, { en: "Streaming, IoT, time-series, analytical/operational", vi: "Streaming, IoT, time-series, phân tích/vận hành" }, { en: "NOT serverless, 10TB→PB, single-row tx", vi: "KHÔNG serverless, 10TB→PB, tx một hàng" }] },
      { cells: [{ en: "Memorystore", vi: "Memorystore" }, { en: "In-memory cache", vi: "Cache bộ nhớ" }, { en: "Caching, sessions, leaderboards", vi: "Cache, session, bảng xếp hạng" }, { en: "Redis/Memcached, µs latency", vi: "Redis/Memcached, độ trễ µs" }] },
    ],
  },
  quiz: [
    {
      q: { en: "A transactional, GLOBAL database with predefined schema must process millions of transactions/sec. Which service?", vi: "Một database giao dịch, TOÀN CẦU, schema định trước, cần xử lý hàng triệu giao dịch/giây. Dịch vụ nào?" },
      options: [
        { en: "Cloud SQL", vi: "Cloud SQL" },
        { en: "Cloud Spanner", vi: "Cloud Spanner" },
        { en: "Cloud Bigtable", vi: "Cloud Bigtable" },
        { en: "BigQuery", vi: "BigQuery" },
      ],
      answer: 1,
      explain: { en: "Global + relational + unlimited horizontal scale = Cloud Spanner. Cloud SQL is regional and can't reach that scale.", vi: "Toàn cầu + quan hệ + mở rộng ngang vô hạn = Cloud Spanner. Cloud SQL chỉ theo region và không đạt quy mô đó." },
    },
    {
      q: { en: "Storing huge streams of time-series data from IoT devices for analytics. Best service?", vi: "Lưu luồng dữ liệu time-series khổng lồ từ thiết bị IoT để phân tích. Dịch vụ tốt nhất?" },
      options: [
        { en: "Firestore", vi: "Firestore" },
        { en: "Cloud SQL", vi: "Cloud SQL" },
        { en: "Cloud Bigtable", vi: "Cloud Bigtable" },
        { en: "Memorystore", vi: "Memorystore" },
      ],
      answer: 2,
      explain: { en: "Huge streaming/time-series/IoT data → Cloud Bigtable (wide-column, PB-scale).", vi: "Dữ liệu streaming/time-series/IoT khổng lồ → Cloud Bigtable (wide-column, quy mô PB)." },
    },
    {
      q: { en: "Which statement about Cloud Bigtable is TRUE?", vi: "Phát biểu nào về Cloud Bigtable là ĐÚNG?" },
      options: [
        { en: "It is serverless", vi: "Nó là serverless" },
        { en: "It supports multi-row transactions", vi: "Hỗ trợ giao dịch nhiều hàng" },
        { en: "It is NOT serverless and supports only single-row transactions", vi: "KHÔNG serverless và chỉ hỗ trợ giao dịch một hàng" },
        { en: "It is best for OLAP/BI reporting", vi: "Tốt nhất cho OLAP/BI" },
      ],
      answer: 2,
      explain: { en: "You must provision a Bigtable instance, and it only supports single-row transactions.", vi: "Phải cấp phát instance Bigtable, và nó chỉ hỗ trợ giao dịch một hàng." },
    },
    {
      q: { en: "Analytics over petabytes of data in a data warehouse. Which service?", vi: "Phân tích trên petabyte dữ liệu trong data warehouse. Dịch vụ nào?" },
      options: [
        { en: "BigQuery", vi: "BigQuery" },
        { en: "Cloud SQL", vi: "Cloud SQL" },
        { en: "Cloud Spanner", vi: "Cloud Spanner" },
        { en: "Firestore", vi: "Firestore" },
      ],
      answer: 0,
      explain: { en: "OLAP / data warehouse / petabyte analytics = BigQuery.", vi: "OLAP / data warehouse / phân tích petabyte = BigQuery." },
    },
  ],
  flashcards: [
    { front: { en: "Regional relational DB (MySQL/PG/SQL Server)", vi: "DB quan hệ theo region (MySQL/PG/SQL Server)" }, back: { en: "Cloud SQL (up to a few TB)", vi: "Cloud SQL (tới vài TB)" } },
    { front: { en: "Global relational, unlimited scale, 99.999%", vi: "Quan hệ toàn cầu, mở rộng vô hạn, 99.999%" }, back: { en: "Cloud Spanner", vi: "Cloud Spanner" } },
    { front: { en: "Petabyte analytics / data warehouse (OLAP)", vi: "Phân tích petabyte / data warehouse (OLAP)" }, back: { en: "BigQuery (columnar, serverless)", vi: "BigQuery (theo cột, serverless)" } },
    { front: { en: "Serverless NoSQL document, mobile/web", vi: "NoSQL document serverless, mobile/web" }, back: { en: "Firestore / Datastore", vi: "Firestore / Datastore" } },
    { front: { en: "NoSQL wide-column, IoT/time-series, NOT serverless", vi: "NoSQL wide-column, IoT/time-series, KHÔNG serverless" }, back: { en: "Cloud Bigtable (single-row tx)", vi: "Cloud Bigtable (tx một hàng)" } },
    { front: { en: "Microsecond in-memory cache", vi: "Cache bộ nhớ micro giây" }, back: { en: "Memorystore (Redis/Memcached)", vi: "Memorystore (Redis/Memcached)" } },
    { front: { en: "OLTP storage vs OLAP storage", vi: "Lưu trữ OLTP vs OLAP" }, back: { en: "OLTP = row storage; OLAP = columnar storage", vi: "OLTP = theo hàng; OLAP = theo cột" } },
  ],
};
