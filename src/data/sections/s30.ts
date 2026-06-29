import type { Section } from "../../types";

const SLIDE =
  "https://github.com/in28minutes/course-material/raw/main/14-google-certified-professional-cloud-developer/Course-Presentation-GoogleCloudProfessionalCloudDeveloper-v2.pdf";

export const s30: Section = {
  id: "30-object-storage-in-google-cloud-platform-cloud-storage",
  number: "30",
  group: "storage",
  videoCount: 7,
  estMinutes: 49,
  slideNotes: [
    { topic: { en: "gcloud storage is now the recommended CLI (not gsutil)", vi: "gcloud storage giờ là CLI khuyến nghị (không phải gsutil)" }, detail: { en: "The slides show a shift: gsutil was the old interface; gcloud storage is now recommended because of faster performance (better parallelism, lower latency) and smarter defaults that auto-pick the best transfer method. Subcommands: buckets, objects, ls, cp, rm.", vi: "Slide cho thấy sự dịch chuyển: gsutil là giao diện cũ; gcloud storage giờ được khuyến nghị nhờ hiệu năng nhanh hơn (parallelism tốt hơn, độ trễ thấp hơn) và default thông minh tự chọn phương thức truyền tối ưu. Subcommand: buckets, objects, ls, cp, rm." } },
    { topic: { en: "gcloud storage buckets relocate / update key options", vi: "gcloud storage buckets relocate / các option update quan trọng" }, detail: { en: "You can relocate a bucket to another location (--location) and update bucket-wide settings via update: --[no-]uniform-bucket-level-access, --[no-]versioning, --default-encryption-key, --retention-period, --default-storage-class.", vi: "Có thể relocate bucket sang location khác (--location) và update các cài đặt cấp bucket: --[no-]uniform-bucket-level-access, --[no-]versioning, --default-encryption-key, --retention-period, --default-storage-class." } },
    { topic: { en: "objects compose concatenates objects server-side", vi: "objects compose nối object phía server" }, detail: { en: "gcloud storage objects compose creates a new object by concatenating existing objects (e.g. a.txt + b.txt → target.txt) entirely on Google's side, with no local download/upload. Useful for merging multipart uploads.", vi: "gcloud storage objects compose tạo object mới bằng cách nối các object có sẵn (vd a.txt + b.txt → target.txt) hoàn toàn ở phía Google, không cần tải xuống/lên cục bộ. Hữu ích để ghép upload nhiều phần." } },
    { topic: { en: "rm wildcard semantics: * vs ** vs --recursive", vi: "Ngữ nghĩa wildcard của rm: * vs ** vs --recursive" }, detail: { en: "rm gs://BUCKET/dir/* deletes objects in a directory but NOT subdirectories; rm gs://BUCKET/dir/** deletes all objects and subdirectories (live versions only); rm --recursive gs://BUCKET/ deletes ALL versions of everything then the bucket itself.", vi: "rm gs://BUCKET/dir/* xoá object trong thư mục nhưng KHÔNG xoá thư mục con; rm gs://BUCKET/dir/** xoá mọi object và thư mục con (chỉ version live); rm --recursive gs://BUCKET/ xoá MỌI version của mọi thứ rồi xoá luôn bucket." } },
    { topic: { en: "cp can transfer directly to/from AWS S3", vi: "cp có thể truyền trực tiếp tới/từ AWS S3" }, detail: { en: "gcloud storage cp supports cross-cloud transfer, e.g. gcloud storage cp gs://BUCKET/*.txt s3://BUCKET — moving objects between Cloud Storage and S3 without staging locally.", vi: "gcloud storage cp hỗ trợ truyền liên cloud, vd gcloud storage cp gs://BUCKET/*.txt s3://BUCKET — chuyển object giữa Cloud Storage và S3 mà không cần trung chuyển cục bộ." } },
    { topic: { en: "sign-url supports HTTP verb, duration and headers", vi: "sign-url hỗ trợ HTTP verb, thời hạn và headers" }, detail: { en: "gcloud storage sign-url uses --impersonate-service-account (no key file needed) and can build upload URLs: --http-verb=PUT, --duration=1h, --headers=content-type=text/plain. This is more flexible than the old gsutil signurl which needed a key file.", vi: "gcloud storage sign-url dùng --impersonate-service-account (không cần file khoá) và tạo được URL upload: --http-verb=PUT, --duration=1h, --headers=content-type=text/plain. Linh hoạt hơn gsutil signurl cũ vốn cần file khoá." } },
    { topic: { en: "gsutil shim keeps old scripts working", vi: "gsutil shim giữ script cũ chạy được" }, detail: { en: "Teams that cannot rewrite legacy gsutil automation can set use_gcloud_storage=True under the [GSUtil] section of their boto config. gsutil then internally routes through gcloud storage — gaining its performance while keeping the old gsutil syntax.", vi: "Đội không thể viết lại automation gsutil cũ có thể đặt use_gcloud_storage=True trong mục [GSUtil] của boto config. gsutil khi đó định tuyến nội bộ qua gcloud storage — được hiệu năng mới mà vẫn giữ cú pháp gsutil cũ." } },
  ],
  scenarios: [
    { situation: { en: "Data you expect to read or modify about once a month on average, kept cheaper than Standard.", vi: "Dữ liệu bạn dự kiến đọc hoặc sửa trung bình khoảng 1 lần/tháng, lưu rẻ hơn Standard." }, answer: { en: "Nearline (30-day min)", vi: "Nearline (tối thiểu 30 ngày)" }, why: { en: "Nearline is designed for data accessed about once a month with a 30-day minimum storage duration.", vi: "Nearline được thiết kế cho dữ liệu truy cập khoảng 1 lần/tháng với thời gian lưu tối thiểu 30 ngày." } },
    { situation: { en: "Data you expect to read or modify at most once a quarter.", vi: "Dữ liệu bạn dự kiến đọc hoặc sửa nhiều nhất 1 lần/quý." }, answer: { en: "Coldline (90-day min)", vi: "Coldline (tối thiểu 90 ngày)" }, why: { en: "Coldline is the ideal class for data accessed at most once a quarter, with a 90-day minimum storage duration.", vi: "Coldline là class lý tưởng cho dữ liệu truy cập nhiều nhất 1 lần/quý, với thời gian lưu tối thiểu 90 ngày." } },
    { situation: { en: "Long-term archives you expect to access less than once a year.", vi: "Dữ liệu lưu trữ dài hạn bạn dự kiến truy cập ít hơn 1 lần/năm." }, answer: { en: "Archive (365-day min, no committed SLA)", vi: "Archive (tối thiểu 365 ngày, không có SLA cam kết)" }, why: { en: "Archive is for data accessed less than once a year (365-day minimum); it shares 11-nines durability and low latency but has NO committed SLA.", vi: "Archive dành cho dữ liệu truy cập ít hơn 1 lần/năm (tối thiểu 365 ngày); vẫn có độ bền 11 số 9 và độ trễ thấp nhưng KHÔNG có SLA cam kết." } },
    { situation: { en: "Records that must not be modified or deleted for a fixed number of years for regulatory compliance.", vi: "Hồ sơ không được sửa hay xoá trong một số năm cố định để tuân thủ quy định pháp lý." }, answer: { en: "Retention policy (locked)", vi: "Retention policy (đã lock)" }, why: { en: "A retention policy locks objects against modification/deletion for a set period; locking it enforces the rule for compliance.", vi: "Retention policy khoá object khỏi sửa/xoá trong khoảng thời gian định trước; lock lại để bắt buộc tuân thủ." } },
    { situation: { en: "You need to operate Cloud Storage from the command line.", vi: "Bạn cần thao tác Cloud Storage từ dòng lệnh." }, answer: { en: "gsutil (gs:// prefix), not gcloud", vi: "gsutil (tiền tố gs://), không phải gcloud" }, why: { en: "The Cloud Storage CLI is gsutil, using the gs:// prefix for buckets and objects (the newer gcloud storage interface also exists, but gsutil is the classic answer).", vi: "CLI của Cloud Storage là gsutil, dùng tiền tố gs:// cho bucket và object (giao diện gcloud storage mới hơn cũng có, nhưng gsutil là đáp án kinh điển)." } },
  ],
  slideLink: SLIDE,
  title: {
    en: "Object Storage in Google Cloud - Cloud Storage",
    vi: "Lưu trữ đối tượng trong Google Cloud - Cloud Storage",
  },
  summary: {
    en: "Cloud Storage is the popular, flexible, inexpensive, serverless object storage service with autoscaling and (practically) infinite scale. You store data as objects (key + value) inside buckets; the whole object is treated as a unit (no partial updates). Bucket names are GLOBALLY unique; max object size is 5 TB but you can store unlimited objects. Pick a storage class by access pattern: Standard (frequent / short-lived), Nearline (~once a month, 30-day min), Coldline (~once a quarter, 90-day min), Archive (<once a year, 365-day min) — all share 11 nines durability and low latency. Object Lifecycle Management automatically changes storage class or deletes objects by conditions. Versioning protects against accidental deletion. Data is always encrypted server-side (Google-managed by default, or CMEK via Cloud KMS, or customer-supplied keys); client-side is optional. The CLI is gsutil (NOT gcloud).",
    vi: "Cloud Storage là dịch vụ lưu trữ đối tượng phổ biến, linh hoạt, rẻ, serverless, tự mở rộng và quy mô (gần như) vô hạn. Bạn lưu dữ liệu dưới dạng object (key + value) trong bucket; cả object được coi là một đơn vị (không cập nhật một phần). Tên bucket là DUY NHẤT TOÀN CẦU; object tối đa 5 TB nhưng số lượng object không giới hạn. Chọn storage class theo mẫu truy cập: Standard (truy cập thường xuyên / ngắn hạn), Nearline (~1 lần/tháng, tối thiểu 30 ngày), Coldline (~1 lần/quý, tối thiểu 90 ngày), Archive (<1 lần/năm, tối thiểu 365 ngày) — tất cả đều có độ bền 11 số 9 và độ trễ thấp. Object Lifecycle Management tự đổi storage class hoặc xoá object theo điều kiện. Versioning chống xoá nhầm. Dữ liệu luôn được mã hoá phía server (mặc định Google-managed, hoặc CMEK qua Cloud KMS, hoặc customer-supplied key); mã hoá phía client là tuỳ chọn. CLI là gsutil (KHÔNG phải gcloud).",
  },
  simpleExplain: {
    en: `Think of Cloud Storage as a giant rental warehouse where you can store unlimited boxes (objects) inside rooms called buckets. Each box has a name tag, and you can store almost anything up to a huge size, but you cannot open a box and edit one item inside — you take the whole box out, change it, and put a new one back.
The clever part is choosing how cheap a shelf to rent based on how often you visit. A shelf by the front door (Standard) is for boxes you grab every day. A shelf in the back (Nearline) is for boxes you touch about once a month and is cheaper. Further back (Coldline) is for once-a-quarter boxes, and the deep basement (Archive) is the cheapest for boxes you almost never open. Every shelf keeps your boxes equally safe — only the rent and the minimum stay differ.
You can set an automatic robot rule (lifecycle) that says "after 30 days move this box to the cheap basement, after 4 years throw it away." Versioning is like keeping old photocopies so you can recover a box you deleted by mistake. A signed URL is a paper ticket that lets a stranger grab one specific box for ten minutes without needing a warehouse membership card.`,
    vi: `Hãy hình dung Cloud Storage là một nhà kho cho thuê khổng lồ, nơi bạn cất vô số thùng (object) trong các phòng gọi là bucket. Mỗi thùng có nhãn tên, và bạn cất được gần như mọi thứ tới kích thước rất lớn, nhưng không thể mở thùng ra sửa một món bên trong — bạn lấy cả thùng ra, đổi, rồi đặt thùng mới vào.
Điểm hay là chọn giá kệ rẻ hay đắt tuỳ theo bạn ghé thường xuyên cỡ nào. Kệ ngay cửa (Standard) cho thùng bạn lấy mỗi ngày. Kệ phía trong (Nearline) cho thùng khoảng 1 lần/tháng và rẻ hơn. Sâu hơn (Coldline) cho thùng 1 lần/quý, còn tầng hầm sâu nhất (Archive) rẻ nhất cho thùng gần như không bao giờ mở. Mọi kệ đều giữ thùng an toàn như nhau — chỉ khác tiền thuê và thời gian gửi tối thiểu.
Bạn có thể đặt một robot tự động (lifecycle) bảo "sau 30 ngày chuyển thùng này xuống hầm rẻ, sau 4 năm thì vứt đi." Versioning giống như giữ các bản photo cũ để cứu lại thùng lỡ xoá nhầm. Signed URL là một tấm vé giấy cho người lạ lấy đúng một thùng trong mười phút mà không cần thẻ thành viên nhà kho.`,
  },
  deepDive: {
    what: {
      en: "Cloud Storage is Google Cloud's serverless object storage: you keep files as objects (a key plus its value plus metadata) inside containers called buckets. There are no servers to manage and capacity is practically infinite — unlimited objects, up to 5 TB per object. Each object is treated as a whole unit (no partial edits), and you pick a storage class (Standard, Nearline, Coldline, Archive) based on how often you access the data. All classes share the same 11-nines durability and low latency.",
      vi: "Cloud Storage la object storage serverless cua Google Cloud: ban giu file duoi dang object (mot key cong voi value va metadata) trong cac container goi la bucket. Khong co server phai quan ly va dung luong gan nhu vo han — so object khong gioi han, toi da 5 TB moi object. Moi object duoc coi la mot don vi nguyen khoi (khong sua mot phan), va ban chon storage class (Standard, Nearline, Coldline, Archive) theo tan suat truy cap. Moi class deu co cung do ben 11 so 9 va do tre thap.",
    },
    why: {
      en: "Storing files on your own servers means managing disks, backups, scaling and durability yourself. Cloud Storage removes all of that: it autoscales, replicates for durability, and lets you cut costs by matching the storage class to the access pattern. Lifecycle rules then move or delete data automatically, versioning protects against accidental deletion, and signed URLs let outsiders fetch a file without a Google account — so you get cheap, safe, flexible storage with minimal operations.",
      vi: "Luu file tren server cua minh nghia la tu lo dia, backup, scaling va do ben. Cloud Storage bo het: no tu mo rong, nhan ban de dam bao do ben, va giup giam chi phi bang cach khop storage class voi mau truy cap. Lifecycle rule sau do tu chuyen hoac xoa du lieu, versioning chong xoa nham, va signed URL cho nguoi ngoai tai file ma khong can tai khoan Google — nen ban co luu tru re, an toan, linh hoat ma it van hanh.",
    },
    when: {
      en: "Use Cloud Storage for unstructured files: images, videos, backups, logs, static website assets, data-lake files. Pick Standard for frequently or briefly accessed data, Nearline for about monthly, Coldline for about quarterly, Archive for less than yearly. Do not use it for data you need to query or update in place — that belongs in a database (SQL, Firestore, Bigtable); objects are read/replaced whole, not edited field by field.",
      vi: "Dung Cloud Storage cho file phi cau truc: anh, video, backup, log, asset website tinh, file data-lake. Chon Standard cho du lieu truy cap thuong xuyen hoac ngan han, Nearline cho ~hang thang, Coldline cho ~hang quy, Archive cho <hang nam. Dung dung no cho du lieu can query hay cap nhat tai cho — viec do thuoc ve database (SQL, Firestore, Bigtable); object duoc doc/thay ca cuc, khong sua tung truong.",
    },
    how: {
      en: "The CLI is gsutil (not gcloud), using the gs:// prefix: gsutil mb gs://my-bucket to make a bucket, gsutil cp to upload, gsutil ls to list. Set a lifecycle rule with gsutil lifecycle set lifecycle.json to auto-transition or delete by age. Create time-limited access with gsutil signurl -d 10m key.json gs://bucket/object. Bucket names are globally unique, and server-side encryption is always on (Google-managed by default, or CMEK / customer-supplied).",
      vi: "CLI la gsutil (khong phai gcloud), dung tien to gs://: gsutil mb gs://my-bucket de tao bucket, gsutil cp de upload, gsutil ls de liet ke. Dat lifecycle rule bang gsutil lifecycle set lifecycle.json de tu chuyen hoac xoa theo tuoi. Tao truy cap co han bang gsutil signurl -d 10m key.json gs://bucket/object. Ten bucket duy nhat toan cau, va ma hoa phia server luon bat (mac dinh Google-managed, hoac CMEK / customer-supplied).",
    },
    examples: [
      { en: "Data read about once a month, cheaper than Standard — use Nearline (30-day minimum storage duration).", vi: "Du lieu doc khoang 1 lan/thang, re hon Standard — dung Nearline (luu toi thieu 30 ngay)." },
      { en: "Frequent for 30 days then keep cheaply for 4 years — start Standard, then a lifecycle rule SetStorageClass=Archive at 30 days and Delete at 4 years.", vi: "Thuong xuyen 30 ngay roi giu re trong 4 nam — bat dau Standard, roi lifecycle SetStorageClass=Archive o 30 ngay va Delete o 4 nam." },
      { en: "Long-term archive accessed less than once a year — use Archive (365-day minimum, cheapest, no committed SLA).", vi: "Luu tru dai han truy cap it hon 1 lan/nam — dung Archive (toi thieu 365 ngay, re nhat, khong co SLA cam ket)." },
      { en: "Give an external user 10-minute download access with no Google account — generate a signed URL.", vi: "Cho nguoi dung ngoai tai trong 10 phut ma khong co tai khoan Google — tao mot signed URL." },
      { en: "Records that must not be modified or deleted for N years for compliance — set and lock a retention policy on the bucket.", vi: "Ho so khong duoc sua hay xoa trong N nam de compliance — dat va lock mot retention policy tren bucket." },
    ],
  },
  objectives: [
    { en: "Describe Cloud Storage as serverless object storage: buckets, objects (key/value), whole-object unit, 5 TB max.", vi: "Mô tả Cloud Storage là object storage serverless: bucket, object (key/value), đơn vị cả object, tối đa 5 TB." },
    { en: "Choose the right storage class (Standard/Nearline/Coldline/Archive) for a given access pattern.", vi: "Chọn đúng storage class (Standard/Nearline/Coldline/Archive) theo mẫu truy cập." },
    { en: "Use Object Lifecycle Management to auto-transition or delete objects by condition.", vi: "Dùng Object Lifecycle Management để tự chuyển hoặc xoá object theo điều kiện." },
    { en: "Explain versioning, signed URLs and the three server-side encryption options.", vi: "Giải thích versioning, signed URL và ba lựa chọn mã hoá phía server." },
    { en: "Operate Cloud Storage from the CLI with gsutil (not gcloud).", vi: "Thao tác Cloud Storage từ CLI bằng gsutil (không phải gcloud)." },
  ],
  keyConcepts: [
    { term: "Bucket & Object", en: "Objects (key + value) live in buckets. Bucket names are GLOBALLY unique, 3–63 chars, lowercase/numbers/-/_/. only, no 'goog' prefix or 'google'. Used in the object URL.", vi: "Object (key + value) nằm trong bucket. Tên bucket DUY NHẤT TOÀN CẦU, 3–63 ký tự, chỉ chữ thường/số/-/_/., không bắt đầu 'goog' hay chứa 'google'. Dùng trong URL của object." },
    { term: "Whole-object unit", en: "An entire object is treated as one unit — no partial updates. To change a file you re-upload the whole object. Object-level access control is supported.", vi: "Cả object được coi là một đơn vị — không cập nhật một phần. Muốn đổi file thì tải lại cả object. Hỗ trợ kiểm soát truy cập ở cấp object." },
    { term: "Limits", en: "Max object size 5 TB; unlimited objects per bucket; unlimited storage. Low latency (first byte in tens of ms) across ALL classes.", vi: "Object tối đa 5 TB; số object không giới hạn mỗi bucket; dung lượng không giới hạn. Độ trễ thấp (byte đầu trong vài chục ms) ở MỌI class." },
    { term: "Storage classes", en: "Standard / Nearline / Coldline / Archive. Differ by min storage duration & price, NOT durability (all 11 nines). Set default at bucket level, override per object.", vi: "Standard / Nearline / Coldline / Archive. Khác nhau ở thời gian lưu tối thiểu & giá, KHÔNG khác độ bền (đều 11 số 9). Đặt mặc định ở cấp bucket, ghi đè theo từng object." },
    { term: "Object Lifecycle Management", en: "Rules of condition (age, createdBefore, isLive, storage class, # newer versions) + action (SetStorageClass or Delete). Fully automated. Transitions are one-way down: Standard→Nearline→Coldline→Archive.", vi: "Quy tắc gồm điều kiện (age, createdBefore, isLive, storage class, số version mới hơn) + hành động (SetStorageClass hoặc Delete). Hoàn toàn tự động. Chuyển một chiều xuống: Standard→Nearline→Coldline→Archive." },
    { term: "Versioning", en: "Bucket-level. Protects against accidental deletion + keeps history. Each version = key + generation number. Deleting live version → noncurrent; deleting noncurrent → gone permanently. More versions = more cost.", vi: "Ở cấp bucket. Chống xoá nhầm + giữ lịch sử. Mỗi version = key + generation number. Xoá version live → thành noncurrent; xoá noncurrent → mất hẳn. Càng nhiều version càng tốn chi phí." },
    { term: "Signed URL", en: "Gives time-limited permission to perform a specific action on an object WITHOUT a Google account. Created from a service account key (gsutil signurl).", vi: "Cấp quyền có giới hạn thời gian để thực hiện một hành động cụ thể trên object mà KHÔNG cần tài khoản Google. Tạo từ key của service account (gsutil signurl)." },
    { term: "Encryption (server-side)", en: "Always on. (1) Google-managed (default, no config); (2) Customer-managed = CMEK via Cloud KMS (GCS service account needs access to the key); (3) Customer-supplied = you send the key each API call, GCS never stores it. Client-side is optional/extra.", vi: "Luôn bật. (1) Google-managed (mặc định, không cấu hình); (2) Customer-managed = CMEK qua Cloud KMS (service account của GCS cần quyền truy cập key); (3) Customer-supplied = bạn gửi key mỗi lần gọi API, GCS không lưu key. Client-side là tuỳ chọn/thêm." },
    { term: "Retention policy", en: "Locks objects against modification/deletion for a set period — for regulatory compliance (lock it to enforce).", vi: "Khoá object khỏi sửa/xoá trong khoảng thời gian định trước — cho yêu cầu tuân thủ pháp lý (lock lại để bắt buộc)." },
  ],
  handsOn: [
    { en: "Create a bucket (gsutil mb), remembering the gs:// prefix and global uniqueness.", vi: "Tạo bucket (gsutil mb), nhớ tiền tố gs:// và tính duy nhất toàn cầu.", cmd: "gcloud config set project MY_PROJECT\ngsutil mb gs://my_bucket_in28minutes_shell" },
    { en: "List objects; use -a to also list noncurrent versions when versioning is on.", vi: "Liệt kê object; dùng -a để liệt kê cả version noncurrent khi bật versioning.", cmd: "gsutil ls gs://my_bucket_in28minutes_shell\ngsutil ls -a gs://my_bucket_in28minutes_shell" },
    { en: "Copy / move objects and change an object's storage class with rewrite.", vi: "Sao chép / di chuyển object và đổi storage class của object bằng rewrite.", cmd: "gsutil cp ./file.png gs://my_bucket_in28minutes_shell/\ngsutil rewrite -s nearline gs://my_bucket_in28minutes_shell/file.png" },
    { en: "Apply a lifecycle rule (move to Nearline after 365 days; delete after age).", vi: "Áp dụng lifecycle rule (chuyển Nearline sau 365 ngày; xoá theo tuổi).", cmd: "gsutil lifecycle set lifecycle.json gs://my_bucket_in28minutes_shell" },
    { en: "Create a signed URL for 10-minute access to one object using a service account key.", vi: "Tạo signed URL truy cập 10 phút tới một object bằng key của service account.", cmd: "gsutil signurl -d 10m key.json gs://my_bucket_in28minutes_shell/file.png" },
  ],
  examTips: [
    { en: "Keyword → class: 'frequent / short-lived' = Standard; '~monthly' = Nearline; '~quarterly' = Coldline; '<once a year / archive' = Archive. Min durations: 0 / 30 / 90 / 365 days.", vi: "Từ khoá → class: 'thường xuyên / ngắn hạn' = Standard; '~hàng tháng' = Nearline; '~hàng quý' = Coldline; '<1 lần/năm / lưu trữ' = Archive. Thời gian tối thiểu: 0 / 30 / 90 / 365 ngày." },
    { en: "Trap: all classes have the SAME 11-nines durability and low latency — only price/min-duration differ. There is NO committed SLA for Archive (SLA covers Standard/Nearline/Coldline).", vi: "Bẫy: mọi class có CÙNG độ bền 11 số 9 và độ trễ thấp — chỉ khác giá/thời gian tối thiểu. KHÔNG có SLA cam kết cho Archive (SLA chỉ phủ Standard/Nearline/Coldline)." },
    { en: "Scenario 'frequent for 30 days then keep 4 years cheaply' = Standard + lifecycle SetStorageClass=Archive at 30 days + Delete at 4 years. 'limited-time access, no Google account' = signed URL. 'customer manages keys' = CMEK in Cloud KMS. 'must not be modified for N years' = retention policy (lock it).", vi: "Tình huống 'thường xuyên 30 ngày rồi giữ rẻ 4 năm' = Standard + lifecycle SetStorageClass=Archive ở 30 ngày + Delete ở 4 năm. 'truy cập có hạn, không tài khoản Google' = signed URL. 'khách tự quản key' = CMEK trong Cloud KMS. 'không được sửa N năm' = retention policy (lock lại)." },
    { en: "CLI is gsutil, not gcloud. Bucket names are global; encryption is always on (server-side by default).", vi: "CLI là gsutil, không phải gcloud. Tên bucket toàn cầu; mã hoá luôn bật (mặc định phía server)." },
  ],
  mindmap: {
    en: `# Cloud Storage
## What
- Serverless object storage, infinite scale
- Object = key + value, whole-object unit
- REST API + gsutil CLI + client libraries
## Structure
- Bucket name globally unique (3–63, no 'goog')
- Unlimited objects, max object 5 TB
- Key unique per bucket; flat namespace
## Storage classes
- Standard: frequent / short-lived (0 day)
- Nearline: ~monthly (30 days)
- Coldline: ~quarterly (90 days)
- Archive: <yearly (365 days, no SLA)
- All: 11 nines durability + low latency
## Lifecycle
- Condition (age, isLive, class, versions)
- Action: SetStorageClass / Delete
- Auto, one-way down only
## Versioning
- Bucket-level, prevents accidental delete
- key + generation number
- live → noncurrent → deleted
## Encryption
- Server-side always on
  - Google-managed (default)
  - CMEK (Cloud KMS)
  - Customer-supplied keys
- Client-side optional
## Access
- Signed URL: time-limited, no account`,
    vi: `# Lưu trữ đối tượng (Cloud Storage)
## Là gì
- Object storage serverless, quy mô vô hạn
- Object = key + value, đơn vị cả object
- REST API + gsutil CLI + client library
## Cấu trúc
- Tên bucket duy nhất toàn cầu (3–63, không 'goog')
- Object không giới hạn, object tối đa 5 TB
- Key duy nhất mỗi bucket; namespace phẳng
## Lớp lưu trữ
- Standard: thường xuyên / ngắn hạn (0 ngày)
- Nearline: ~hàng tháng (30 ngày)
- Coldline: ~hàng quý (90 ngày)
- Archive: <hàng năm (365 ngày, không SLA)
- Tất cả: độ bền 11 số 9 + độ trễ thấp
## Vòng đời
- Điều kiện (age, isLive, class, versions)
- Hành động: SetStorageClass / Delete
- Tự động, chỉ một chiều xuống
## Phiên bản
- Cấp bucket, chống xoá nhầm
- key + generation number
- live → noncurrent → deleted
## Mã hoá
- Phía server luôn bật
  - Google-managed (mặc định)
  - CMEK (Cloud KMS)
  - Customer-supplied keys
- Phía client tuỳ chọn
## Truy cập
- Signed URL: giới hạn thời gian, không cần tài khoản`,
  },
  comparison: {
    title: { en: "Cloud Storage Storage Classes", vi: "Các lớp lưu trữ Cloud Storage" },
    columns: [
      { en: "Class", vi: "Lớp" },
      { en: "Best for / access", vi: "Hợp cho / truy cập" },
      { en: "Min storage duration", vi: "Thời gian lưu tối thiểu" },
      { en: "Notes", vi: "Lưu ý" },
    ],
    rows: [
      { cells: [{ en: "Standard", vi: "Standard" }, { en: "Frequent or short-lived data", vi: "Dữ liệu truy cập thường xuyên / ngắn hạn" }, { en: "None (0 days)", vi: "Không (0 ngày)" }, { en: "Highest availability; SLA covered", vi: "Sẵn sàng cao nhất; có SLA" }] },
      { cells: [{ en: "Nearline", vi: "Nearline" }, { en: "Accessed ~once a month", vi: "Truy cập ~1 lần/tháng" }, { en: "30 days", vi: "30 ngày" }, { en: "Cheaper storage; SLA covered", vi: "Lưu rẻ hơn; có SLA" }] },
      { cells: [{ en: "Coldline", vi: "Coldline" }, { en: "Accessed ~once a quarter", vi: "Truy cập ~1 lần/quý" }, { en: "90 days", vi: "90 ngày" }, { en: "Cheaper still; SLA covered", vi: "Rẻ hơn nữa; có SLA" }] },
      { cells: [{ en: "Archive", vi: "Archive" }, { en: "Accessed < once a year", vi: "Truy cập < 1 lần/năm" }, { en: "365 days", vi: "365 ngày" }, { en: "Cheapest; NO committed SLA", vi: "Rẻ nhất; KHÔNG có SLA cam kết" }] },
    ],
  },
  quiz: [
    {
      q: { en: "Objects are accessed frequently for 30 days, then almost never, but must be kept 4 years cheaply. What is the best setup?", vi: "Object được truy cập thường xuyên trong 30 ngày, sau đó hầu như không, nhưng phải giữ rẻ trong 4 năm. Cấu hình nào tốt nhất?" },
      options: [
        { en: "Archive from day 1, delete at 4 years", vi: "Archive từ ngày 1, xoá ở 4 năm" },
        { en: "Standard, then lifecycle SetStorageClass=Archive at 30 days, Delete at 4 years", vi: "Standard, rồi lifecycle SetStorageClass=Archive ở 30 ngày, Delete ở 4 năm" },
        { en: "Nearline forever", vi: "Nearline mãi mãi" },
        { en: "Standard forever, delete manually", vi: "Standard mãi mãi, xoá thủ công" },
      ],
      answer: 1,
      explain: { en: "Start Standard (frequent), then a lifecycle rule moves to Archive at 30 days and deletes at 4 years — fully automated, lowest cost.", vi: "Bắt đầu Standard (thường xuyên), rồi lifecycle chuyển Archive ở 30 ngày và xoá ở 4 năm — hoàn toàn tự động, chi phí thấp nhất." },
    },
    {
      q: { en: "Which statement about Cloud Storage durability/latency across classes is TRUE?", vi: "Phát biểu nào về độ bền/độ trễ của các class Cloud Storage là ĐÚNG?" },
      options: [
        { en: "Archive has lower durability than Standard", vi: "Archive có độ bền thấp hơn Standard" },
        { en: "Coldline has much higher latency", vi: "Coldline có độ trễ cao hơn nhiều" },
        { en: "All classes share 11-nines durability and low latency; only price/min-duration differ", vi: "Mọi class có độ bền 11 số 9 và độ trễ thấp; chỉ khác giá/thời gian tối thiểu" },
        { en: "Standard has no SLA", vi: "Standard không có SLA" },
      ],
      answer: 2,
      explain: { en: "All classes have 11-nines durability and low latency. Archive is the one with NO committed SLA.", vi: "Mọi class có độ bền 11 số 9 và độ trễ thấp. Archive là class KHÔNG có SLA cam kết." },
    },
    {
      q: { en: "You must give an external user 10-minute access to download one object, and they have no Google account. What do you use?", vi: "Bạn phải cấp cho người dùng ngoài quyền tải một object trong 10 phút, và họ không có tài khoản Google. Dùng gì?" },
      options: [
        { en: "A signed URL", vi: "Signed URL" },
        { en: "An IAM binding", vi: "IAM binding" },
        { en: "Make the bucket public", vi: "Mở public cho bucket" },
        { en: "A CMEK key", vi: "Key CMEK" },
      ],
      answer: 0,
      explain: { en: "A signed URL grants time-limited access to a specific object without requiring a Google account.", vi: "Signed URL cấp quyền có giới hạn thời gian tới một object cụ thể mà không cần tài khoản Google." },
    },
    {
      q: { en: "The customer wants to manage the encryption keys for their Cloud Storage data. What is the simplest option?", vi: "Khách hàng muốn tự quản lý key mã hoá cho dữ liệu Cloud Storage. Lựa chọn đơn giản nhất là gì?" },
      options: [
        { en: "Client-side encryption only", vi: "Chỉ mã hoá phía client" },
        { en: "Customer-managed keys (CMEK) in Cloud KMS", vi: "Customer-managed keys (CMEK) trong Cloud KMS" },
        { en: "Google-managed keys", vi: "Key do Google quản lý" },
        { en: "Disable encryption", vi: "Tắt mã hoá" },
      ],
      answer: 1,
      explain: { en: "CMEK lets the customer manage keys in Cloud KMS; the GCS service account must have access to the key.", vi: "CMEK cho khách quản key trong Cloud KMS; service account của GCS phải có quyền truy cập key." },
    },
  ],
  flashcards: [
    { front: { en: "Cloud Storage CLI", vi: "CLI của Cloud Storage" }, back: { en: "gsutil (NOT gcloud) — gs:// prefix", vi: "gsutil (KHÔNG phải gcloud) — tiền tố gs://" } },
    { front: { en: "Max object size / object count", vi: "Kích thước object tối đa / số lượng" }, back: { en: "5 TB per object; unlimited objects per bucket", vi: "5 TB mỗi object; số object không giới hạn mỗi bucket" } },
    { front: { en: "Storage class min durations", vi: "Thời gian tối thiểu các class" }, back: { en: "Standard 0, Nearline 30, Coldline 90, Archive 365 days", vi: "Standard 0, Nearline 30, Coldline 90, Archive 365 ngày" } },
    { front: { en: "Durability of all classes", vi: "Độ bền của mọi class" }, back: { en: "11 nines (99.999999999%); all low latency", vi: "11 số 9 (99.999999999%); đều độ trễ thấp" } },
    { front: { en: "Lifecycle actions", vi: "Hành động lifecycle" }, back: { en: "SetStorageClass and Delete, by condition (one-way down)", vi: "SetStorageClass và Delete, theo điều kiện (một chiều xuống)" } },
    { front: { en: "Three server-side encryption options", vi: "Ba lựa chọn mã hoá phía server" }, back: { en: "Google-managed (default), CMEK (Cloud KMS), Customer-supplied", vi: "Google-managed (mặc định), CMEK (Cloud KMS), Customer-supplied" } },
    { front: { en: "Signed URL", vi: "Signed URL" }, back: { en: "Time-limited access to an object, no Google account; from a service account key", vi: "Truy cập object có giới hạn thời gian, không cần tài khoản Google; từ key service account" } },
  ],
};
