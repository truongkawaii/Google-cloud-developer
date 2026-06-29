import type { Section } from "../../types";

const SLIDE =
  "https://github.com/in28minutes/course-material/raw/main/14-google-certified-professional-cloud-developer/Course-Presentation-GoogleCloudProfessionalCloudDeveloper-v2.pdf";

export const s43: Section = {
  id: "43-nosql-in-google-cloud-cloud-datastore-cloud-firestore-and-cl",
  number: "43",
  group: "databases",
  videoCount: 11,
  estMinutes: 77,
  scenarios: [
    {
      situation: { en: "A NoSQL document store for a backend with flexible schema and transactions, only a few TB of data, no joins/aggregates needed.", vi: "Kho document NoSQL cho backend với schema linh hoạt và transaction, dữ liệu chỉ vài TB, không cần join/aggregate." },
      answer: { en: "Cloud Datastore (Firestore in Datastore mode).", vi: "Cloud Datastore (Firestore chế độ Datastore)." },
      why: { en: "Datastore is serverless, document-based, supports transactions/GQL up to a few TB, but has NO joins or aggregates.", vi: "Datastore serverless, dạng document, hỗ trợ transaction/GQL tới vài TB, nhưng KHÔNG join hay aggregate." },
    },
    {
      situation: { en: "A brand-new mobile and web app needs a NoSQL database with real-time sync and offline support.", vi: "App mobile và web hoàn toàn mới cần database NoSQL có đồng bộ realtime và hỗ trợ offline." },
      answer: { en: "Firestore in Native mode.", vi: "Firestore chế độ Native." },
      why: { en: "Native mode targets mobile/web apps with mobile+web SDKs, real-time updates and offline features.", vi: "Native mode dành cho app mobile/web với SDK mobile+web, cập nhật realtime và tính năng offline." },
    },
    {
      situation: { en: "A new server-side API backend needs a document database with strong consistency, but no real-time or offline features.", vi: "Backend API phía server mới cần database document với nhất quán mạnh, nhưng không cần realtime hay offline." },
      answer: { en: "Firestore in Datastore mode.", vi: "Firestore chế độ Datastore." },
      why: { en: "Datastore mode gives Datastore behavior on Firestore storage with strong consistency for server apps and drops real-time/offline.", vi: "Datastore mode cho hành vi Datastore trên storage Firestore với nhất quán mạnh cho app server và bỏ realtime/offline." },
    },
    {
      situation: { en: "Storing huge volumes of IoT/time-series streams for analytics, needing millions of low-latency reads/writes per second at petabyte scale.", vi: "Lưu lượng lớn stream IoT/time-series để phân tích, cần hàng triệu read/write thấp trễ mỗi giây ở quy mô petabyte." },
      answer: { en: "Cloud Bigtable.", vi: "Cloud Bigtable." },
      why: { en: "Bigtable is the wide-column, PB-scale store for streaming/IoT/time-series with millions of low-latency ops; only single-row transactions though.", vi: "Bigtable là kho wide-column quy mô PB cho streaming/IoT/time-series với hàng triệu op thấp trễ; chỉ transaction một hàng." },
    },
    {
      situation: { en: "Designing a Bigtable row key, you plan to query by continent, then country, then city. How do you order the segments?", vi: "Thiết kế row key Bigtable, bạn định truy vấn theo châu lục, rồi quốc gia, rồi thành phố. Sắp xếp các đoạn thế nào?" },
      answer: { en: "Generic to granular: continent#country#city.", vi: "Từ chung tới chi tiết: continent#country#city." },
      why: { en: "Starting with the most generic value and ending with the granular one lets the single row-key index serve queries at every level efficiently.", vi: "Bắt đầu bằng giá trị chung nhất và kết thúc bằng giá trị chi tiết giúp index row-key duy nhất phục vụ hiệu quả truy vấn ở mọi cấp." },
    },
    {
      situation: { en: "A Firestore document stores a very large string field that you will never query on. What should you do about indexing?", vi: "Một document Firestore lưu một trường chuỗi rất lớn mà bạn sẽ không bao giờ truy vấn. Bạn nên làm gì về index?" },
      answer: { en: "Create a single-field index exemption.", vi: "Tạo single-field index exemption." },
      why: { en: "Firestore auto-indexes every field; exempting the large field avoids wasted storage and write latency since it's never queried.", vi: "Firestore tự index mọi trường; exempt trường lớn tránh lãng phí lưu trữ và độ trễ ghi vì nó không bao giờ được truy vấn." },
    },
  ],
  slideLink: SLIDE,
  title: {
    en: "NoSQL in Google Cloud: Datastore, Firestore and Bigtable",
    vi: "NoSQL trong Google Cloud: Datastore, Firestore và Bigtable",
  },
  summary: {
    en: "Google Cloud's NoSQL options split into DOCUMENT databases (Datastore / Firestore) and a WIDE-COLUMN database (Bigtable). Datastore is a highly scalable, serverless NoSQL DOCUMENT DB (up to a few TB; bigger → Bigtable) supporting transactions, indexes and GQL (SQL-like) but NO joins or aggregates. Its structure: kind → entity, grouped by namespaces. Firestore is 'Datastore++': adds multi-device access, offline mode, real-time sync and rich client SDKs (web/iOS/Android). Its structure: collection → document, and documents can nest sub-collections (hierarchical). Firestore runs in NATIVE mode (new mobile/web apps, real-time + offline) or DATASTORE mode (new server apps, strong consistency, but NO real-time/offline). Regional (99.99%) vs multi-region (99.999%, higher write latency). Firestore auto-creates single-field indexes (use exemptions to skip; composite indexes for multi-field queries; indexes cost storage + write latency). Transactions: read-write & read-only, max 50 entities written per tx. Best practices: avoid monotonic keys (use allocateIds), batch ops, soft limits (1 write/sec/document, 1M connections), 500/50/5 ramp-up rule. Cloud Bigtable is a petabyte-scale WIDE-COLUMN NoSQL DB, HBase-API compatible, NOT serverless (provision an instance/cluster of nodes), for huge streaming/IoT/time-series/analytical & operational data, millions of low-latency reads/writes, but SINGLE-ROW transactions only (not for transactional apps). Use the cbt CLI (not gcloud); export via Dataflow/Java/HBase. Row-key design is critical (one index only): avoid full scans, distribute load, no monotonic first segment, generic→granular segments.",
    vi: "Lựa chọn NoSQL của Google Cloud chia thành database DOCUMENT (Datastore / Firestore) và database WIDE-COLUMN (Bigtable). Datastore là DB DOCUMENT NoSQL serverless, mở rộng tốt (tới vài TB; lớn hơn → Bigtable), hỗ trợ transaction, index và GQL (giống SQL) nhưng KHÔNG join hay aggregate. Cấu trúc: kind → entity, gom theo namespace. Firestore là 'Datastore++': thêm truy cập đa thiết bị, chế độ offline, đồng bộ realtime và SDK client phong phú (web/iOS/Android). Cấu trúc: collection → document, và document có thể lồng sub-collection (phân cấp). Firestore chạy chế độ NATIVE (app mobile/web mới, realtime + offline) hoặc DATASTORE (app server mới, nhất quán mạnh, nhưng KHÔNG realtime/offline). Regional (99.99%) vs multi-region (99.999%, độ trễ ghi cao hơn). Firestore tự tạo single-field index (dùng exemption để bỏ; composite index cho truy vấn nhiều trường; index tốn lưu trữ + độ trễ ghi). Transaction: read-write & read-only, tối đa 50 entity ghi mỗi tx. Best practice: tránh key đơn điệu (dùng allocateIds), batch op, soft limit (1 ghi/giây/document, 1 triệu kết nối), quy tắc 500/50/5. Cloud Bigtable là DB WIDE-COLUMN NoSQL quy mô petabyte, tương thích HBase API, KHÔNG serverless (phải cấp instance/cluster node), cho dữ liệu streaming/IoT/time-series/phân tích & vận hành khổng lồ, hàng triệu read/write thấp trễ, nhưng CHỈ transaction một hàng (không hợp app giao dịch). Dùng CLI cbt (không gcloud); export qua Dataflow/Java/HBase. Thiết kế row key cực kỳ quan trọng (chỉ một index): tránh full scan, phân tán tải, không để phần đầu đơn điệu, đi từ chung→chi tiết.",
  },
  simpleExplain: {
    en: `NoSQL just means a database that doesn't store things in neat rows and columns like a spreadsheet. Google Cloud has three friends here, and each is good at a different job.
Datastore is like a flexible folder of cards (documents). Great for things like user profiles, handles a few terabytes, but it can't do fancy math like adding up totals (no joins or sums).
Firestore is Datastore's cooler sibling. It does everything Datastore does, plus it syncs to phones and laptops in real time and even works when you're offline, like a chat app showing new messages instantly. It has two outfits: Native mode for new mobile and web apps that want live updates, and Datastore mode for plain server apps that just need solid, consistent data.
Bigtable is the giant warehouse. It's built for absolutely massive amounts of data, like sensor readings from millions of devices every second. It's super fast but you must rent the machines yourself (not automatic), and it can only do simple one-row changes at a time.
The most important Bigtable lesson is the row key (its only way to find data). Don't start the key with something that always counts up (like time), or everything jams into one spot. Instead go from broad to narrow, like continent, then country, then city.`,
    vi: `NoSQL chỉ có nghĩa là database không lưu mọi thứ thành hàng và cột gọn gàng như bảng tính. Google Cloud có ba người bạn ở đây, mỗi người giỏi một việc khác nhau.
Datastore giống một tập thẻ ghi (document) linh hoạt. Hợp cho những thứ như hồ sơ người dùng, chứa được vài terabyte, nhưng không làm được toán phức tạp như cộng tổng (không join hay sum).
Firestore là người em ngầu hơn của Datastore. Nó làm được mọi thứ Datastore làm, cộng thêm đồng bộ tới điện thoại và laptop theo thời gian thực, thậm chí chạy được cả khi offline, giống app chat hiện tin nhắn mới ngay lập tức. Nó có hai bộ đồ: chế độ Native cho app mobile và web mới muốn cập nhật trực tiếp, và chế độ Datastore cho app server thường chỉ cần dữ liệu chắc chắn và nhất quán.
Bigtable là cái nhà kho khổng lồ. Nó dành cho lượng dữ liệu cực lớn, như số đo từ hàng triệu thiết bị mỗi giây. Nó cực nhanh nhưng bạn phải tự thuê máy (không tự động), và mỗi lần chỉ thay đổi được đơn giản trên một hàng.
Bài học quan trọng nhất của Bigtable là row key (cách duy nhất để tìm dữ liệu). Đừng bắt đầu key bằng thứ luôn tăng dần (như thời gian), nếu không mọi thứ sẽ kẹt vào một chỗ. Thay vào đó hãy đi từ rộng tới hẹp, như châu lục, rồi quốc gia, rồi thành phố.`,
  },
  deepDive: {
    what: {
      en: "This topic covers Google Cloud's main NoSQL databases. Datastore and Firestore are DOCUMENT databases that store flexible, schema-less records; Firestore is essentially Datastore plus real-time sync, offline support and mobile/web SDKs. Bigtable is a WIDE-COLUMN database built for enormous volumes of data, like sensor or time-series streams, accessed by a single row key.",
      vi: "Chủ đề này nói về các database NoSQL chính của Google Cloud. Datastore và Firestore là database DOCUMENT lưu các bản ghi linh hoạt, không cứng schema; Firestore về cơ bản là Datastore cộng thêm đồng bộ realtime, hỗ trợ offline và SDK mobile/web. Bigtable là database WIDE-COLUMN dành cho lượng dữ liệu cực lớn, như stream cảm biến hay time-series, truy cập bằng một row key duy nhất.",
    },
    why: {
      en: "Not every app fits a relational database. NoSQL gives flexible schemas, massive scale and (for Firestore) real-time features that relational systems struggle with. Choosing the right one matters: documents are great for profiles and app data, while a wide-column store like Bigtable is the only option that handles millions of low-latency reads and writes per second at petabyte scale.",
      vi: "Không phải app nào cũng hợp database quan hệ. NoSQL cho schema linh hoạt, quy mô khổng lồ và (với Firestore) tính năng realtime mà hệ quan hệ khó làm. Chọn đúng loại rất quan trọng: document hợp cho profile và dữ liệu app, còn kho wide-column như Bigtable là lựa chọn duy nhất xử lý hàng triệu read/write thấp trễ mỗi giây ở quy mô petabyte.",
    },
    when: {
      en: "Use Firestore Native mode for new mobile/web apps needing real-time and offline; Firestore Datastore mode for new server backends needing strong consistency without real-time. Use Datastore-style document DBs up to a few TB; beyond that, or for streaming/IoT/time-series, use Bigtable. Avoid Bigtable for apps needing multi-row transactions or joins, and avoid Datastore when you need aggregates like sum/count.",
      vi: "Dùng Firestore Native mode cho app mobile/web mới cần realtime và offline; Firestore Datastore mode cho backend server mới cần nhất quán mạnh nhưng không cần realtime. Dùng DB document kiểu Datastore tới vài TB; lớn hơn, hoặc cho streaming/IoT/time-series, dùng Bigtable. Tránh Bigtable cho app cần transaction nhiều hàng hay join, và tránh Datastore khi cần aggregate như sum/count.",
    },
    how: {
      en: "Create Firestore via gcloud and pick a mode at project creation (one project = one mode); manage indexes (single-field auto, exemptions for large fields, composite for multi-field queries) and keep transactions under 50 written entities. Bigtable is NOT serverless: provision an instance and a cluster of nodes, manage it with the cbt CLI (not gcloud), and design the row key from generic to granular while avoiding monotonic first segments.",
      vi: "Tạo Firestore bằng gcloud và chọn mode khi tạo project (một project = một mode); quản lý index (single-field tự tạo, exemption cho trường lớn, composite cho truy vấn nhiều trường) và giữ transaction dưới 50 entity ghi. Bigtable KHÔNG serverless: phải cấp một instance và một cluster node, quản lý bằng CLI cbt (không gcloud), và thiết kế row key từ chung tới chi tiết đồng thời tránh phần đầu đơn điệu.",
    },
    examples: [
      { en: "A chat app uses Firestore Native mode so messages sync to phones in real time and still work offline.", vi: "Một app chat dùng Firestore Native mode để tin nhắn đồng bộ tới điện thoại theo realtime và vẫn chạy được khi offline." },
      { en: "A server-side REST API stores entities in Firestore Datastore mode for strong consistency without needing real-time updates.", vi: "Một REST API phía server lưu entity trong Firestore Datastore mode để nhất quán mạnh mà không cần cập nhật realtime." },
      { en: "An IoT platform ingests millions of sensor readings per second into Bigtable at petabyte scale.", vi: "Một nền tảng IoT nạp hàng triệu số đo cảm biến mỗi giây vào Bigtable ở quy mô petabyte." },
      { en: "A team designs a Bigtable row key as continent#country#city so one index serves queries at every level.", vi: "Một team thiết kế row key Bigtable là continent#country#city để một index phục vụ truy vấn ở mọi cấp." },
      { en: "A Firestore document has a huge text field that is never queried, so the team adds a single-field index exemption to save storage.", vi: "Một document Firestore có trường text rất lớn không bao giờ được truy vấn, nên team thêm single-field index exemption để tiết kiệm lưu trữ." },
    ],
  },
  objectives: [
    { en: "Distinguish document DBs (Datastore/Firestore) from the wide-column DB (Bigtable).", vi: "Phân biệt DB document (Datastore/Firestore) với DB wide-column (Bigtable)." },
    { en: "Describe Datastore (kind/entity/namespace, GQL, no joins/aggregates, few TB).", vi: "Mô tả Datastore (kind/entity/namespace, GQL, không join/aggregate, vài TB)." },
    { en: "Describe Firestore (collection/document/sub-collection) and Native vs Datastore mode.", vi: "Mô tả Firestore (collection/document/sub-collection) và chế độ Native vs Datastore." },
    { en: "Explain Firestore indexes, transactions (max 50 entities) and best practices (allocateIds, 500/50/5).", vi: "Giải thích index, transaction (tối đa 50 entity) và best practice của Firestore (allocateIds, 500/50/5)." },
    { en: "Describe Bigtable: wide-column, HBase-compatible, NOT serverless, single-row tx, cbt CLI.", vi: "Mô tả Bigtable: wide-column, tương thích HBase, KHÔNG serverless, tx một hàng, CLI cbt." },
    { en: "Design Bigtable row keys (one index, avoid full scans/hotspots, generic→granular).", vi: "Thiết kế row key Bigtable (một index, tránh full scan/hotspot, chung→chi tiết)." },
  ],
  keyConcepts: [
    { term: "Cloud Datastore", en: "Highly scalable serverless NoSQL DOCUMENT DB. Up to a few TB (bigger → Bigtable). Supports transactions, indexes, GQL (SQL-like). NO joins, NO aggregates (no sum/count). Structure: kind → entity, grouped by namespaces. Export from gcloud only (not Console).", vi: "DB DOCUMENT NoSQL serverless, mở rộng tốt. Tới vài TB (lớn hơn → Bigtable). Hỗ trợ transaction, index, GQL (giống SQL). KHÔNG join, KHÔNG aggregate (không sum/count). Cấu trúc: kind → entity, gom theo namespace. Export chỉ từ gcloud (không từ Console)." },
    { term: "Cloud Firestore", en: "'Datastore++': adds multi-device access, offline mode, real-time data sync and rich client SDKs (web/iOS/Android). Serverless, 99.999% SLA (multi-region), single-digit-ms reads. Structure: collection → document → (sub-collection). Export/import to Cloud Storage.", vi: "'Datastore++': thêm truy cập đa thiết bị, offline, đồng bộ dữ liệu realtime và SDK client (web/iOS/Android). Serverless, 99.999% SLA (multi-region), đọc vài ms. Cấu trúc: collection → document → (sub-collection). Export/import ra Cloud Storage." },
    { term: "Native vs Datastore mode", en: "NATIVE mode: new mobile/web apps — mobile+web SDKs, REAL-TIME updates, OFFLINE features. DATASTORE mode: new SERVER apps — Datastore API/behavior on Firestore storage, strong consistency by default, but NO real-time/offline. One project = one mode.", vi: "Chế độ NATIVE: app mobile/web mới — SDK mobile+web, cập nhật REALTIME, tính năng OFFLINE. Chế độ DATASTORE: app SERVER mới — API/hành vi Datastore trên storage Firestore, nhất quán mạnh mặc định, nhưng KHÔNG realtime/offline. Một project = một chế độ." },
    { term: "Regional vs multi-region (Firestore)", en: "Regional: replicated across zones in one region, lower cost + lower write latency, 99.99%. Multi-region (e.g. eur3, nam5): replicated across regions, max availability/durability, 99.999%, but higher write latency.", vi: "Regional: sao chép qua zone trong một region, chi phí + độ trễ ghi thấp hơn, 99.99%. Multi-region (vd eur3, nam5): sao chép qua nhiều region, availability/durability tối đa, 99.999%, nhưng độ trễ ghi cao hơn." },
    { term: "Firestore indexes", en: "A single-field index is auto-created for EVERY field. Use a single-field index EXEMPTION to skip (e.g. large strings). Use COMPOSITE indexes for multi-field queries. Indexes cost storage + add write latency — use judiciously.", vi: "Single-field index TỰ tạo cho MỌI trường. Dùng EXEMPTION single-field để bỏ (vd chuỗi lớn). Dùng COMPOSITE index cho truy vấn nhiều trường. Index tốn lưu trữ + tăng độ trễ ghi — dùng hợp lý." },
    { term: "Firestore transactions", en: "Read-write (read then write in one tx) and read-only (consistent multi-read, no writes). Limit: query/look up any number of entities, but MAX 50 entities created/updated/deleted per transaction.", vi: "Read-write (đọc rồi ghi trong một tx) và read-only (đọc nhiều nhất quán, không ghi). Giới hạn: truy vấn/tra cứu bao nhiêu entity cũng được, nhưng TỐI ĐA 50 entity tạo/cập nhật/xoá mỗi transaction." },
    { term: "Firestore best practices", en: "Avoid monotonically increasing keys (use allocateIds for well-distributed numeric IDs); batch operations; TTL policies for auto-expiry (~24h). Soft limits: 1 write/sec/document, 1M concurrent connections. 500/50/5 rule: start 500 ops/sec, +50% every 5 min.", vi: "Tránh key tăng đơn điệu (dùng allocateIds cho numeric ID phân tán tốt); batch operation; chính sách TTL tự hết hạn (~24h). Soft limit: 1 ghi/giây/document, 1 triệu kết nối đồng thời. Quy tắc 500/50/5: bắt đầu 500 op/giây, +50% mỗi 5 phút." },
    { term: "Cloud Bigtable", en: "Petabyte-scale WIDE-COLUMN NoSQL DB, HBase-API compatible. NOT serverless — provision an instance + cluster of nodes (SSD/HDD), auto-resize without downtime. For huge streaming/IoT/time-series/analytical & operational data; millions of low-latency reads/writes. SINGLE-ROW transactions only.", vi: "DB WIDE-COLUMN NoSQL quy mô petabyte, tương thích HBase API. KHÔNG serverless — phải cấp instance + cluster node (SSD/HDD), tự resize không downtime. Cho dữ liệu streaming/IoT/time-series/phân tích & vận hành khổng lồ; hàng triệu read/write thấp trễ. CHỈ transaction một hàng." },
    { term: "Bigtable structure & tools", en: "Table = sorted key/value map; row key is the ONLY index; related columns grouped into column families (column_family:column_qualifier). Use the cbt CLI (NOT gcloud). Export via Dataflow, a Java JAR, or HBase commands. Replicate via multiple clusters in one instance.", vi: "Bảng = map key/value đã sắp xếp; row key là index DUY NHẤT; cột liên quan gom thành column family (column_family:column_qualifier). Dùng CLI cbt (KHÔNG gcloud). Export qua Dataflow, Java JAR, hoặc lệnh HBase. Sao chép bằng nhiều cluster trong một instance." },
    { term: "Bigtable row-key design", en: "Only one index (the row key) → design it for frequent queries. Goals: avoid full table scans, distribute reads/writes evenly. Avoid monotonic first segment (no timestamp/sequential first); use reverse timestamp for recent-first; order segments generic→granular (continent#country#city). Pretest with heavy load to balance tablets.", vi: "Chỉ một index (row key) → thiết kế theo truy vấn hay dùng. Mục tiêu: tránh full table scan, phân tán đọc/ghi đều. Tránh phần đầu đơn điệu (không timestamp/tuần tự ở đầu); dùng reverse timestamp để lấy mới nhất trước; sắp xếp đoạn chung→chi tiết (continent#country#city). Pretest tải nặng để cân bằng tablet." },
  ],
  handsOn: [
    { en: "Create a Firestore database in Native mode (multi-region).", vi: "Tạo Firestore ở chế độ Native (multi-region).", cmd: "gcloud firestore databases create --location=nam5" },
    { en: "Add a collection + document via the console (collection 'todos', document with description + target_date).", vi: "Thêm collection + document qua console (collection 'todos', document có description + target_date).", cmd: "# Console: Start collection 'todos' → add document → fields description (string), target_date (timestamp)" },
    { en: "Create a composite index for multi-field queries; exempt large fields.", vi: "Tạo composite index cho truy vấn nhiều trường; exempt trường lớn.", cmd: "gcloud firestore indexes composite create --collection-group=todos --field-config=field-path=description,order=ascending --field-config=field-path=target_date,order=ascending" },
    { en: "Create a Bigtable instance (NOT serverless — provision nodes).", vi: "Tạo instance Bigtable (KHÔNG serverless — phải cấp node).", cmd: "gcloud bigtable instances create my-bt --display-name=Demo --cluster-config=id=c1,zone=us-central1-b,nodes=3" },
    { en: "Create a Bigtable table with the cbt CLI (not gcloud).", vi: "Tạo bảng Bigtable bằng CLI cbt (không gcloud).", cmd: "cbt -instance=my-bt createtable my-table" },
  ],
  examTips: [
    { en: "Keyword → service: 'serverless NoSQL document, mobile/web, real-time + offline' = Firestore Native; 'server-side, strong consistency, no real-time' = Firestore Datastore mode; 'huge streaming/IoT/time-series, PB' = Bigtable.", vi: "Từ khoá → dịch vụ: 'NoSQL document serverless, mobile/web, realtime + offline' = Firestore Native; 'phía server, nhất quán mạnh, không realtime' = Firestore Datastore mode; 'streaming/IoT/time-series khổng lồ, PB' = Bigtable." },
    { en: "Bigtable traps: NOT serverless (provision nodes), SINGLE-ROW transactions only (not for transactional apps), use cbt (not gcloud), one index = the row key, HBase-compatible.", vi: "Bẫy Bigtable: KHÔNG serverless (phải cấp node), CHỈ transaction một hàng (không cho app giao dịch), dùng cbt (không gcloud), một index = row key, tương thích HBase." },
    { en: "Datastore traps: NO joins, NO aggregates (no sum/count); uses GQL; up to a few TB (bigger → Bigtable). Firestore = Datastore plus real-time/offline/SDKs.", vi: "Bẫy Datastore: KHÔNG join, KHÔNG aggregate (không sum/count); dùng GQL; tới vài TB (lớn hơn → Bigtable). Firestore = Datastore cộng realtime/offline/SDK." },
    { en: "Numbers to remember: Firestore tx = max 50 entities written; soft limits 1 write/sec/document & 1M connections; 500/50/5 ramp-up; Bigtable HDD only when >10 TB, non-latency-sensitive, few reads.", vi: "Con số cần nhớ: tx Firestore = tối đa 50 entity ghi; soft limit 1 ghi/giây/document & 1 triệu kết nối; tăng tải 500/50/5; Bigtable dùng HDD chỉ khi >10 TB, không nhạy độ trễ, ít đọc." },
  ],
  mindmap: {
    en: `# NoSQL in Google Cloud
## Document DBs
- Datastore
  - Serverless, up to few TB
  - Transactions, indexes, GQL
  - NO joins / NO aggregates
  - kind → entity, namespaces
- Firestore = Datastore++
  - Multi-device, offline, real-time sync
  - collection → document → sub-collection
  - Native mode (mobile/web, real-time+offline)
  - Datastore mode (server, strong consistency, no real-time)
  - Regional 99.99% / Multi-region 99.999%
## Firestore details
- Indexes: single-field auto; exemptions; composite
- Indexes cost storage + write latency
- Transactions: read-write / read-only
- Max 50 entities written / tx
- allocateIds (avoid monotonic keys)
- Soft limits: 1 write/s/doc, 1M conns
- 500/50/5 ramp-up rule
- TTL auto-expiry (~24h)
## Wide-column
- Cloud Bigtable
  - Petabyte, HBase-compatible
  - NOT serverless (provision nodes)
  - SSD/HDD, auto-resize no downtime
  - Streaming/IoT/time-series/analytics
  - Millions tx/sec, low latency
  - SINGLE-ROW transactions only
  - CLI = cbt (not gcloud)
  - Export: Dataflow / Java / HBase
- Row key (ONLY index!)
  - Avoid full scans + hotspots
  - No monotonic first segment
  - Reverse timestamp for recent
  - generic → granular (continent#country#city)
  - Pretest heavy load to balance tablets
- Replication: multiple clusters / instance`,
    vi: `# NoSQL trong Google Cloud
## DB document
- Datastore
  - Serverless, tới vài TB
  - Transaction, index, GQL
  - KHÔNG join / KHÔNG aggregate
  - kind → entity, namespace
- Firestore = Datastore++
  - Đa thiết bị, offline, đồng bộ realtime
  - collection → document → sub-collection
  - Chế độ Native (mobile/web, realtime+offline)
  - Chế độ Datastore (server, nhất quán mạnh, không realtime)
  - Regional 99.99% / Multi-region 99.999%
## Chi tiết Firestore
- Index: single-field tự tạo; exemption; composite
- Index tốn lưu trữ + độ trễ ghi
- Transaction: read-write / read-only
- Tối đa 50 entity ghi / tx
- allocateIds (tránh key đơn điệu)
- Soft limit: 1 ghi/giây/document, 1 triệu kết nối
- Quy tắc tăng tải 500/50/5
- TTL tự hết hạn (~24h)
## Wide-column (cột rộng)
- Cloud Bigtable
  - Petabyte, tương thích HBase
  - KHÔNG serverless (phải cấp node)
  - SSD/HDD, tự resize không downtime
  - Streaming/IoT/time-series/phân tích
  - Hàng triệu tx/giây, thấp trễ
  - CHỈ transaction một hàng
  - CLI = cbt (không gcloud)
  - Export: Dataflow / Java / HBase
- Row key (index DUY NHẤT!)
  - Tránh full scan + hotspot
  - Không để phần đầu đơn điệu
  - Reverse timestamp cho mới nhất
  - chung → chi tiết (continent#country#city)
  - Pretest tải nặng để cân bằng tablet
- Replication: nhiều cluster / instance`,
  },
  comparison: {
    title: { en: "GCP NoSQL Decision Table", vi: "Bảng quyết định NoSQL GCP" },
    columns: [
      { en: "Service", vi: "Dịch vụ" },
      { en: "Type", vi: "Loại" },
      { en: "Best for", vi: "Hợp nhất cho" },
      { en: "Scale & key facts", vi: "Quy mô & điểm chính" },
    ],
    rows: [
      { cells: [{ en: "Cloud Datastore", vi: "Cloud Datastore" }, { en: "NoSQL document", vi: "NoSQL document" }, { en: "Flexible schema + transactions (profiles, catalogs)", vi: "Schema linh hoạt + transaction (profile, catalog)" }, { en: "Serverless, up to few TB, GQL, NO joins/aggregates", vi: "Serverless, tới vài TB, GQL, KHÔNG join/aggregate" }] },
      { cells: [{ en: "Firestore (Native)", vi: "Firestore (Native)" }, { en: "NoSQL document", vi: "NoSQL document" }, { en: "New mobile/web apps: real-time + offline", vi: "App mobile/web mới: realtime + offline" }, { en: "Serverless, 99.999%, ms reads, client SDKs", vi: "Serverless, 99.999%, đọc ms, SDK client" }] },
      { cells: [{ en: "Firestore (Datastore mode)", vi: "Firestore (chế độ Datastore)" }, { en: "NoSQL document", vi: "NoSQL document" }, { en: "New server apps / API backends", vi: "App server / backend API mới" }, { en: "Strong consistency; NO real-time/offline", vi: "Nhất quán mạnh; KHÔNG realtime/offline" }] },
      { cells: [{ en: "Cloud Bigtable", vi: "Cloud Bigtable" }, { en: "NoSQL wide-column", vi: "NoSQL wide-column" }, { en: "Huge streaming/IoT/time-series, analytical & operational", vi: "Streaming/IoT/time-series khổng lồ, phân tích & vận hành" }, { en: "PB, NOT serverless, HBase-compat, single-row tx, cbt CLI", vi: "PB, KHÔNG serverless, tương thích HBase, tx một hàng, CLI cbt" }] },
    ],
  },
  quiz: [
    {
      q: { en: "A new mobile app needs a NoSQL DB with real-time sync and offline support. Which choice?", vi: "App mobile mới cần DB NoSQL có đồng bộ realtime và hỗ trợ offline. Chọn gì?" },
      options: [
        { en: "Firestore in Native mode", vi: "Firestore chế độ Native" },
        { en: "Firestore in Datastore mode", vi: "Firestore chế độ Datastore" },
        { en: "Cloud Bigtable", vi: "Cloud Bigtable" },
        { en: "Cloud SQL", vi: "Cloud SQL" },
      ],
      answer: 0,
      explain: { en: "Native mode targets new mobile/web apps with real-time updates and offline features; Datastore mode lacks real-time/offline.", vi: "Native mode dành cho app mobile/web mới với realtime và offline; Datastore mode không có realtime/offline." },
    },
    {
      q: { en: "Storing huge volumes of IoT time-series streams for analytics, needing millions of low-latency writes/sec. Which service?", vi: "Lưu lượng lớn time-series IoT để phân tích, cần hàng triệu ghi/giây thấp trễ. Dịch vụ nào?" },
      options: [
        { en: "Firestore", vi: "Firestore" },
        { en: "Cloud Datastore", vi: "Cloud Datastore" },
        { en: "Cloud Bigtable", vi: "Cloud Bigtable" },
        { en: "Cloud SQL", vi: "Cloud SQL" },
      ],
      answer: 2,
      explain: { en: "Wide-column, PB-scale, streaming/IoT/time-series with millions of low-latency ops = Cloud Bigtable.", vi: "Wide-column, quy mô PB, streaming/IoT/time-series với hàng triệu op thấp trễ = Cloud Bigtable." },
    },
    {
      q: { en: "Which statement about Cloud Bigtable is TRUE?", vi: "Phát biểu nào về Cloud Bigtable là ĐÚNG?" },
      options: [
        { en: "It is serverless and supports multi-row transactions", vi: "Serverless và hỗ trợ transaction nhiều hàng" },
        { en: "It is NOT serverless and supports only single-row transactions; managed via the cbt CLI", vi: "KHÔNG serverless và chỉ transaction một hàng; quản lý qua CLI cbt" },
        { en: "It supports multiple secondary indexes", vi: "Hỗ trợ nhiều secondary index" },
        { en: "It is best for mobile apps with offline sync", vi: "Tốt nhất cho app mobile có đồng bộ offline" },
      ],
      answer: 1,
      explain: { en: "Bigtable requires provisioning (not serverless), only single-row transactions, one index (the row key), and uses cbt, not gcloud.", vi: "Bigtable phải cấp phát (không serverless), chỉ transaction một hàng, một index (row key), dùng cbt chứ không gcloud." },
    },
    {
      q: { en: "Which is a valid limitation of Cloud Datastore?", vi: "Đâu là giới hạn đúng của Cloud Datastore?" },
      options: [
        { en: "It supports SQL joins and aggregates", vi: "Hỗ trợ join và aggregate SQL" },
        { en: "It does NOT support joins or aggregates (no sum/count)", vi: "KHÔNG hỗ trợ join hay aggregate (không sum/count)" },
        { en: "It scales to petabytes natively", vi: "Tự mở rộng tới petabyte" },
        { en: "It requires provisioning a node cluster", vi: "Phải cấp cluster node" },
      ],
      answer: 1,
      explain: { en: "Datastore is serverless (no cluster), recommended up to a few TB, supports GQL but NO joins or aggregates.", vi: "Datastore serverless (không cluster), khuyến nghị tới vài TB, hỗ trợ GQL nhưng KHÔNG join/aggregate." },
    },
    {
      q: { en: "When designing a Bigtable row key, what should you avoid as the FIRST segment?", vi: "Khi thiết kế row key Bigtable, nên tránh gì ở phần ĐẦU?" },
      options: [
        { en: "A high-cardinality user ID", vi: "User ID độ phân tán cao" },
        { en: "A monotonically increasing value (timestamp / sequential)", vi: "Giá trị tăng đơn điệu (timestamp / tuần tự)" },
        { en: "A continent name in a generic→granular key", vi: "Tên châu lục trong key chung→chi tiết" },
        { en: "A hash delimiter (#)", vi: "Dấu phân tách hash (#)" },
      ],
      answer: 1,
      explain: { en: "Monotonic first segments (timestamps/sequential) send all writes to one node, causing hotspots. Put timestamps later or use reverse timestamps.", vi: "Phần đầu đơn điệu (timestamp/tuần tự) dồn mọi ghi vào một node, gây hotspot. Đặt timestamp ở sau hoặc dùng reverse timestamp." },
    },
  ],
  flashcards: [
    { front: { en: "Datastore in one line", vi: "Datastore trong một câu" }, back: { en: "Serverless NoSQL document DB, up to few TB, GQL, NO joins/aggregates; kind→entity.", vi: "DB document NoSQL serverless, tới vài TB, GQL, KHÔNG join/aggregate; kind→entity." } },
    { front: { en: "Firestore vs Datastore", vi: "Firestore vs Datastore" }, back: { en: "Firestore = Datastore++: multi-device, offline, real-time sync, client SDKs; collection→document.", vi: "Firestore = Datastore++: đa thiết bị, offline, đồng bộ realtime, SDK client; collection→document." } },
    { front: { en: "Native vs Datastore mode", vi: "Chế độ Native vs Datastore" }, back: { en: "Native = mobile/web, real-time+offline. Datastore mode = server apps, strong consistency, NO real-time/offline.", vi: "Native = mobile/web, realtime+offline. Datastore mode = app server, nhất quán mạnh, KHÔNG realtime/offline." } },
    { front: { en: "Firestore indexes", vi: "Index Firestore" }, back: { en: "Single-field auto on every field (use exemptions to skip); composite for multi-field; indexes cost storage + write latency.", vi: "Single-field tự tạo mọi trường (dùng exemption để bỏ); composite cho nhiều trường; index tốn lưu trữ + độ trễ ghi." } },
    { front: { en: "Firestore transaction limit", vi: "Giới hạn transaction Firestore" }, back: { en: "Max 50 entities created/updated/deleted per transaction.", vi: "Tối đa 50 entity tạo/cập nhật/xoá mỗi transaction." } },
    { front: { en: "Bigtable key facts", vi: "Điểm chính Bigtable" }, back: { en: "Wide-column, PB, HBase-compatible, NOT serverless, single-row tx, cbt CLI, one index (row key).", vi: "Wide-column, PB, tương thích HBase, KHÔNG serverless, tx một hàng, CLI cbt, một index (row key)." } },
    { front: { en: "Bigtable row-key design", vi: "Thiết kế row key Bigtable" }, back: { en: "Avoid full scans + monotonic first segment; reverse timestamp for recent; generic→granular.", vi: "Tránh full scan + phần đầu đơn điệu; reverse timestamp cho mới nhất; chung→chi tiết." } },
  ],
};
