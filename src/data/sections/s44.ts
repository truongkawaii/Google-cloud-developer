import type { Section } from "../../types";

const SLIDE =
  "https://github.com/in28minutes/course-material/raw/main/14-google-certified-professional-cloud-developer/Course-Presentation-GoogleCloudProfessionalCloudDeveloper-v2.pdf";

export const s44: Section = {
  id: "44-asynchronous-communication-in-google-cloud-pub-sub-and-cloud",
  number: "44",
  group: "messaging",
  videoCount: 7,
  estMinutes: 49,
  slideNotes: [
    { topic: { en: "Create topics and subscriptions via gcloud", vi: "Tạo topic và subscription bằng gcloud" }, detail: { en: "`gcloud pubsub topics create my-topic` makes a topic; `gcloud pubsub subscriptions create my-subscription --topic=my-topic` attaches a subscription to it. The subscription is what actually delivers messages — a topic with no subscription drops messages.", vi: "`gcloud pubsub topics create my-topic` tạo topic; `gcloud pubsub subscriptions create my-subscription --topic=my-topic` gắn một subscription vào topic đó. Subscription mới là thứ thực sự giao message — topic không có subscription sẽ bỏ message." } },
    { topic: { en: "Subscription creation options", vi: "Tuỳ chọn khi tạo subscription" }, detail: { en: "Useful flags when creating a subscription: `--enable-message-ordering` (deliver in publish order), `--ack-deadline` (how long Pub/Sub waits for an ack before redelivering), and `--message-filter` (criteria so the subscription only receives matching messages).", vi: "Cờ hữu ích khi tạo subscription: `--enable-message-ordering` (giao theo thứ tự publish), `--ack-deadline` (thời gian Pub/Sub chờ ack trước khi gửi lại), và `--message-filter` (tiêu chí để subscription chỉ nhận message khớp)." } },
    { topic: { en: "Pulling and acknowledging messages", vi: "Pull và acknowledge message" }, detail: { en: "`gcloud pubsub subscriptions pull my-subscription --auto-ack --limit` retrieves messages; `--auto-ack` acks them automatically and `--limit` caps how many are pulled. To ack manually use `gcloud pubsub subscriptions ack my-subscription --ack-ids=[ACK_ID,...]`, passing the ack IDs returned by the pull.", vi: "`gcloud pubsub subscriptions pull my-subscription --auto-ack --limit` lấy message; `--auto-ack` tự ack và `--limit` giới hạn số lượng pull. Để ack thủ công dùng `gcloud pubsub subscriptions ack my-subscription --ack-ids=[ACK_ID,...]`, truyền các ack ID mà pull trả về." } },
    { topic: { en: "Listing topics and their subscriptions", vi: "Liệt kê topic và subscription của nó" }, detail: { en: "`gcloud pubsub topics list` shows all topics and `gcloud pubsub topics delete my-topic` removes one. To see which subscriptions hang off a topic, use `gcloud pubsub topics list-subscriptions my-topic` — handy because one topic can fan out to many subscriptions.", vi: "`gcloud pubsub topics list` hiển thị mọi topic và `gcloud pubsub topics delete my-topic` xoá một topic. Để xem subscription nào gắn vào một topic, dùng `gcloud pubsub topics list-subscriptions my-topic` — tiện vì một topic có thể fan-out tới nhiều subscription." } },
  ],
  scenarios: [
    {
      situation: { en: "A web server calls a logging service synchronously; when the logging service is down or overloaded, the web app risks going down too. How do you fix it?", vi: "Một web server gọi dịch vụ logging đồng bộ; khi dịch vụ logging sập hoặc quá tải, web app cũng có nguy cơ sập. Khắc phục thế nào?" },
      answer: { en: "Decouple with a Pub/Sub topic.", vi: "Tách rời bằng một Pub/Sub topic." },
      why: { en: "The app publishes log messages to a topic and the logging service consumes them when ready — decoupling improves availability, scalability and durability.", vi: "App publish log message lên topic và dịch vụ logging xử lý khi sẵn sàng — tách rời giúp cải thiện tính sẵn sàng, mở rộng và độ bền." },
    },
    {
      situation: { en: "One log message must be processed independently by several different consumers, each getting its own copy.", vi: "Một log message phải được nhiều consumer khác nhau xử lý độc lập, mỗi cái nhận bản sao riêng." },
      answer: { en: "One Pub/Sub topic with a separate subscription per consumer.", vi: "Một Pub/Sub topic với một subscription riêng cho mỗi consumer." },
      why: { en: "Every subscription on a topic receives its own copy of every message and acknowledges independently.", vi: "Mỗi subscription trên topic nhận bản sao riêng của mọi message và ack độc lập." },
    },
    {
      situation: { en: "You need to asynchronously call ONE specific HTTP endpoint 30 minutes from now; the producer knows exactly which URL, method and body to use.", vi: "Bạn cần gọi bất đồng bộ MỘT endpoint HTTP cụ thể sau 30 phút; producer biết chính xác URL, method và body nào dùng." },
      answer: { en: "Cloud Tasks.", vi: "Cloud Tasks." },
      why: { en: "Cloud Tasks is push-only with EXPLICIT invocation — the producer specifies the exact target endpoint, method, body and optional schedule time.", vi: "Cloud Tasks chỉ push với gọi TƯỜNG MINH — producer chỉ rõ endpoint đích, method, body và thời điểm tuỳ chọn." },
    },
    {
      situation: { en: "You want to trigger an HTTP call every few minutes on a recurring UNIX cron schedule, or periodically put a message on a topic for compute instances to pick up.", vi: "Bạn muốn kích hoạt một lệnh gọi HTTP vài phút một lần theo lịch cron UNIX định kỳ, hoặc định kỳ đặt message lên topic cho các compute instance lấy về." },
      answer: { en: "Cloud Scheduler.", vi: "Cloud Scheduler." },
      why: { en: "Cloud Scheduler is the managed enterprise cron service (UNIX cron) targeting HTTP/Pub/Sub/App Engine — but it requires an App Engine app in the project.", vi: "Cloud Scheduler là dịch vụ cron doanh nghiệp có quản lý (cron UNIX) nhắm tới HTTP/Pub/Sub/App Engine — nhưng cần một App Engine app trong project." },
    },
    {
      situation: { en: "A subscriber pulls a message but does not acknowledge it within the ack deadline (default 10s). What happens?", vi: "Một subscriber pull một message nhưng không ack trong ack deadline (mặc định 10s). Điều gì xảy ra?" },
      answer: { en: "Pub/Sub redelivers the message.", vi: "Pub/Sub gửi lại message." },
      why: { en: "If no ack arrives within the deadline, Pub/Sub puts the message back on the subscription for redelivery; only an ack removes it from that subscription's queue.", vi: "Nếu không có ack trong deadline, Pub/Sub đặt message lại lên subscription để gửi lại; chỉ ack mới xoá nó khỏi hàng đợi của subscription đó." },
    },
    {
      situation: { en: "Cost is the absolute top priority and you only need zonal messaging. Which option might fit, and is it recommended?", vi: "Chi phí là ưu tiên tuyệt đối và bạn chỉ cần nhắn tin zonal. Tuỳ chọn nào có thể hợp, và có được khuyến nghị không?" },
      answer: { en: "Pub/Sub Lite — but NOT recommended.", vi: "Pub/Sub Lite — nhưng KHÔNG khuyến nghị." },
      why: { en: "Pub/Sub Lite is a zonal, lower-cost variant; Google still recommends regular Pub/Sub for most users due to more flexibility, reliability and features.", vi: "Pub/Sub Lite là biến thể zonal, chi phí thấp hơn; Google vẫn khuyến nghị Pub/Sub thường cho đa số vì linh hoạt, tin cậy và nhiều tính năng hơn." },
    },
  ],
  slideLink: SLIDE,
  title: {
    en: "Asynchronous Communication: Pub/Sub & Cloud Tasks",
    vi: "Giao tiếp bất đồng bộ: Pub/Sub & Cloud Tasks",
  },
  summary: {
    en: "Synchronous calls tightly couple services: if the callee (e.g. a logging service) goes down or is overloaded, the caller can fail too. Asynchronous communication decouples them — you put messages on a topic, and consumers process them when ready. Benefits: decoupling, availability, scalability and durability (messages aren't lost). Cloud Pub/Sub is a reliable, scalable, fully managed async messaging service (up to billions of messages/day, pay-per-use, auto-scaling). You create a TOPIC; publishers send messages to it; subscribers receive them via SUBSCRIPTIONS using PULL (subscriber asks when ready) or PUSH (Pub/Sub posts to a webhook endpoint). Each subscription gets its own copy of every message and acknowledges independently. Cloud Tasks is similar but uses ONLY push and EXPLICIT invocation — the producer specifies exactly which HTTP endpoint to call and when (like scheduling a function call). Cloud Scheduler is a managed cron service for recurring jobs.",
    vi: "Gọi đồng bộ làm các dịch vụ phụ thuộc chặt: nếu bên được gọi (vd dịch vụ logging) sập hoặc quá tải thì bên gọi cũng có thể sập. Giao tiếp bất đồng bộ tách rời chúng — bạn đẩy message lên một topic, consumer xử lý khi sẵn sàng. Lợi ích: tách rời (decoupling), tính sẵn sàng, khả năng mở rộng và độ bền (message không bị mất). Cloud Pub/Sub là dịch vụ nhắn tin bất đồng bộ tin cậy, mở rộng tốt, được quản lý hoàn toàn (tới hàng tỷ message/ngày, trả theo dùng, tự mở rộng). Bạn tạo TOPIC; publisher gửi message tới topic; subscriber nhận qua SUBSCRIPTION theo kiểu PULL (subscriber chủ động kéo khi sẵn sàng) hoặc PUSH (Pub/Sub gọi tới webhook endpoint). Mỗi subscription nhận một bản sao của mọi message và ack độc lập. Cloud Tasks tương tự nhưng CHỈ dùng push và gọi TƯỜNG MINH — producer chỉ rõ endpoint HTTP nào cần gọi và lúc nào (giống lên lịch gọi một hàm). Cloud Scheduler là dịch vụ cron có quản lý cho job định kỳ.",
  },
  simpleExplain: {
    en: `Imagine you ask a friend a question and just stand there waiting for the answer. If your friend faints, you're stuck too. That's a synchronous call, and it's risky.
A better way is to drop a note in your friend's mailbox and walk away to do other things. Your friend reads it whenever they're ready. That's asynchronous communication, and it keeps you running even if your friend is busy or asleep.
Pub/Sub is exactly this mailbox idea. You post a message to a board (a topic), and anyone who signed up (a subscription) gets their own copy to handle on their own time. One announcement can reach many listeners, and no message gets lost.
Cloud Tasks is a bit different: instead of a public board, you write one specific delivery order, like "knock on this exact door at 3pm." You name the precise destination and time.
Cloud Scheduler is just an alarm clock for the cloud. It says "do this thing every morning at 8" on a repeating schedule, over and over.`,
    vi: `Hãy tưởng tượng bạn hỏi một người bạn một câu rồi cứ đứng đó chờ câu trả lời. Nếu bạn ấy ngất xỉu, bạn cũng kẹt luôn. Đó là gọi đồng bộ, và nó nhiều rủi ro.
Cách tốt hơn là bỏ một mẩu giấy vào hộp thư của bạn ấy rồi đi làm việc khác. Bạn của bạn đọc nó khi nào rảnh. Đó là giao tiếp bất đồng bộ, và nó giúp bạn vẫn chạy được dù bạn ấy đang bận hay đang ngủ.
Pub/Sub chính là ý tưởng hộp thư này. Bạn dán một tin nhắn lên bảng tin (một topic), và bất kỳ ai đã đăng ký (một subscription) đều nhận bản sao riêng để xử lý vào lúc của họ. Một thông báo có thể tới nhiều người nghe, và không tin nhắn nào bị mất.
Cloud Tasks thì hơi khác: thay vì bảng tin chung, bạn viết một phiếu giao hàng cụ thể, kiểu "gõ đúng cái cửa này lúc 3 giờ chiều." Bạn nêu rõ đích đến chính xác và thời gian.
Cloud Scheduler chỉ là một cái đồng hồ báo thức cho đám mây. Nó bảo "làm việc này mỗi sáng lúc 8 giờ" theo lịch lặp lại, hết lần này tới lần khác.`,
  },
  deepDive: {
    what: {
      en: "Asynchronous communication lets services talk without waiting on each other. Cloud Pub/Sub is a fully managed messaging service where publishers send messages to a topic and subscribers receive copies through subscriptions, using pull or push. Cloud Tasks dispatches individual tasks to a specific HTTP endpoint (push-only, explicit), and Cloud Scheduler is a managed cron service that triggers jobs on a recurring schedule.",
      vi: "Giao tiếp bất đồng bộ cho phép các dịch vụ nói chuyện mà không phải chờ nhau. Cloud Pub/Sub là dịch vụ nhắn tin được quản lý hoàn toàn, nơi publisher gửi message lên topic và subscriber nhận bản sao qua subscription, theo kiểu pull hoặc push. Cloud Tasks điều phối từng task tới một endpoint HTTP cụ thể (chỉ push, tường minh), còn Cloud Scheduler là dịch vụ cron có quản lý kích hoạt job theo lịch định kỳ.",
    },
    why: {
      en: "Synchronous calls tightly couple services: if the callee is down or overloaded, the caller can fail too. Decoupling through a message queue improves availability, scalability and durability, because messages are stored safely until a consumer is ready. This lets you absorb traffic spikes and process work in the background instead of blocking the user request.",
      vi: "Gọi đồng bộ làm các dịch vụ phụ thuộc chặt: nếu bên được gọi sập hoặc quá tải thì bên gọi cũng có thể sập. Tách rời qua một hàng đợi message giúp cải thiện tính sẵn sàng, khả năng mở rộng và độ bền, vì message được lưu an toàn cho tới khi consumer sẵn sàng. Nhờ vậy bạn hấp thụ được các đợt tải tăng đột biến và xử lý việc ở nền thay vì chặn request của người dùng.",
    },
    when: {
      en: "Use Pub/Sub to decouple services, fan out one message to many consumers, or ingest streaming events. Use Cloud Tasks when you must asynchronously call one specific HTTP endpoint, possibly at a future time. Use Cloud Scheduler for recurring cron jobs. Avoid Cloud Tasks when you need fan-out to many consumers (that is Pub/Sub), and remember Cloud Scheduler requires an App Engine app in the project.",
      vi: "Dùng Pub/Sub để tách rời dịch vụ, fan-out một message tới nhiều consumer, hoặc thu nạp sự kiện streaming. Dùng Cloud Tasks khi bạn phải gọi bất đồng bộ một endpoint HTTP cụ thể, có thể ở một thời điểm tương lai. Dùng Cloud Scheduler cho job cron định kỳ. Tránh Cloud Tasks khi cần fan-out tới nhiều consumer (đó là việc của Pub/Sub), và nhớ Cloud Scheduler cần một App Engine app trong project.",
    },
    how: {
      en: "For Pub/Sub: create a topic, attach one subscription per independent consumer, publish messages, then pull and acknowledge them (an unacked message past the ack deadline, default 10s, is redelivered). For Cloud Tasks: create a queue and add tasks targeting a URL, method and body. For Cloud Scheduler: create a job with a UNIX cron schedule pointing at an HTTP, Pub/Sub or App Engine target.",
      vi: "Với Pub/Sub: tạo topic, gắn một subscription cho mỗi consumer độc lập, publish message, rồi pull và ack (message không được ack quá ack deadline, mặc định 10s, sẽ được gửi lại). Với Cloud Tasks: tạo queue và thêm task nhắm tới một URL, method và body. Với Cloud Scheduler: tạo job với lịch cron UNIX trỏ tới đích HTTP, Pub/Sub hoặc App Engine.",
    },
    examples: [
      { en: "A web app publishes log messages to a Pub/Sub topic so it keeps running even when the logging service is overloaded.", vi: "Một web app publish log message lên một Pub/Sub topic để vẫn chạy được ngay cả khi dịch vụ logging quá tải." },
      { en: "One topic has three subscriptions, so an analytics service, an email service and an archiver each get their own copy of every message.", vi: "Một topic có ba subscription, nên dịch vụ analytics, dịch vụ email và bộ lưu trữ mỗi cái nhận bản sao riêng của mọi message." },
      { en: "Cloud Tasks schedules a single HTTP call to a specific endpoint to run 30 minutes from now.", vi: "Cloud Tasks lên lịch một lệnh gọi HTTP duy nhất tới một endpoint cụ thể chạy sau 30 phút." },
      { en: "Cloud Scheduler triggers an HTTP cleanup endpoint every night at midnight using a cron expression.", vi: "Cloud Scheduler kích hoạt một endpoint HTTP dọn dẹp mỗi đêm lúc nửa đêm bằng một biểu thức cron." },
      { en: "Three workers pull from the same subscription, so the messages are load-balanced and split among them rather than duplicated.", vi: "Ba worker cùng pull từ một subscription, nên message được cân bằng tải và chia cho chúng thay vì nhân bản." },
    ],
  },
  objectives: [
    { en: "Explain why asynchronous communication is needed (decoupling, availability, scalability, durability).", vi: "Giải thích vì sao cần giao tiếp bất đồng bộ (decoupling, sẵn sàng, mở rộng, độ bền)." },
    { en: "Describe Pub/Sub: topic, publisher, subscriber, subscription; pull vs push delivery.", vi: "Mô tả Pub/Sub: topic, publisher, subscriber, subscription; phân phối pull vs push." },
    { en: "Understand the message lifecycle: fan-out copy per subscription + acknowledgement.", vi: "Hiểu vòng đời message: mỗi subscription nhận một bản sao + cơ chế acknowledgement." },
    { en: "Distinguish Cloud Tasks from Pub/Sub (explicit + push-only vs implicit + pull/push).", vi: "Phân biệt Cloud Tasks với Pub/Sub (tường minh + chỉ push vs ngầm định + pull/push)." },
    { en: "Know Cloud Scheduler as the managed cron service (and that it needs an App Engine app).", vi: "Biết Cloud Scheduler là dịch vụ cron có quản lý (và cần một App Engine app)." },
  ],
  keyConcepts: [
    { term: "Asynchronous communication", en: "Sender puts a message on a topic and moves on; receiver processes later. Decouples services so a down/overloaded consumer doesn't break the producer.", vi: "Bên gửi đẩy message lên topic rồi đi tiếp; bên nhận xử lý sau. Tách rời dịch vụ để consumer sập/quá tải không làm hỏng producer." },
    { term: "Cloud Pub/Sub", en: "Reliable, scalable, fully managed async messaging service. Backbone for HA/scalable solutions. Billions of msgs/day, auto-scaling, pay-per-use. Supports BOTH push and pull.", vi: "Dịch vụ nhắn tin bất đồng bộ tin cậy, mở rộng tốt, được quản lý hoàn toàn. Nền tảng cho giải pháp HA/mở rộng. Hàng tỷ msg/ngày, tự mở rộng, trả theo dùng. Hỗ trợ CẢ push và pull." },
    { term: "Topic", en: "The named channel publishers send messages to. Many publishers and many subscriptions can attach (one-to-many, many-to-one, many-to-many).", vi: "Kênh có tên mà publisher gửi message tới. Nhiều publisher và nhiều subscription có thể gắn vào (một-nhiều, nhiều-một, nhiều-nhiều)." },
    { term: "Subscription", en: "Each subscription = a discrete queue of messages from a topic. EVERY subscription gets a copy of every message; a message is removed only when THAT subscription acknowledges it.", vi: "Mỗi subscription = một hàng đợi message riêng từ topic. MỌI subscription đều nhận một bản sao của mỗi message; message chỉ bị xoá khi subscription ĐÓ ack." },
    { term: "Pull vs Push", en: "Pull = subscriber requests messages when ready (HTTPS to pubsub.googleapis.com). Push = Pub/Sub POSTs each message to a webhook endpoint the subscriber registered.", vi: "Pull = subscriber chủ động xin message khi sẵn sàng (HTTPS tới pubsub.googleapis.com). Push = Pub/Sub POST mỗi message tới webhook endpoint subscriber đã đăng ký." },
    { term: "Acknowledgement & ack deadline", en: "Subscriber acks after processing → message deleted from that subscription's queue. If not acked within the ack deadline (default 10s) the message is redelivered.", vi: "Subscriber ack sau khi xử lý → message bị xoá khỏi hàng đợi của subscription đó. Nếu không ack trong ack deadline (mặc định 10s), message được gửi lại." },
    { term: "Dead-letter & retry", en: "After N failed delivery attempts a message can go to a dead-letter topic. Retry policy can be immediate or exponential backoff. Optional exactly-once delivery and message ordering.", vi: "Sau N lần giao thất bại, message có thể chuyển sang dead-letter topic. Retry policy là gửi lại ngay hoặc exponential backoff. Tuỳ chọn exactly-once delivery và message ordering." },
    { term: "Cloud Tasks", en: "Manages execution/dispatch/delivery of large numbers of distributed tasks. PUSH-ONLY, EXPLICIT invocation: producer creates a task with the exact target HTTP endpoint, method, body and (optionally) schedule time.", vi: "Quản lý thực thi/điều phối/giao lượng lớn task phân tán. CHỈ PUSH, gọi TƯỜNG MINH: producer tạo task với endpoint HTTP đích, method, body và (tuỳ chọn) thời điểm chạy cụ thể." },
    { term: "Cloud Scheduler", en: "Fully managed enterprise cron service. UNIX cron format. Targets: HTTP(S) endpoint, Pub/Sub topic, or App Engine. Has auto-retry. NOTE: requires an App Engine app in the project.", vi: "Dịch vụ cron doanh nghiệp được quản lý hoàn toàn. Dùng định dạng cron UNIX. Mục tiêu: endpoint HTTP(S), Pub/Sub topic hoặc App Engine. Có tự retry. LƯU Ý: cần một App Engine app trong project." },
    { term: "Pub/Sub Lite", en: "Zonal, lower-cost variant for cost-sensitive cases. NOT recommended by Google — most users should start with regular Pub/Sub (more flexible, reliable, feature-rich).", vi: "Biến thể zonal, chi phí thấp hơn cho trường hợp ưu tiên giá. KHÔNG được Google khuyến nghị — đa số nên dùng Pub/Sub thường (linh hoạt, tin cậy, nhiều tính năng hơn)." },
  ],
  handsOn: [
    { en: "Create a Pub/Sub topic.", vi: "Tạo một Pub/Sub topic.", cmd: "gcloud pubsub topics create my-first-topic" },
    { en: "Create two pull subscriptions on the same topic — each will receive every message.", vi: "Tạo hai pull subscription trên cùng topic — mỗi cái sẽ nhận mọi message.", cmd: "gcloud pubsub subscriptions create sub1 --topic=my-first-topic\ngcloud pubsub subscriptions create sub2 --topic=my-first-topic" },
    { en: "Publish messages, then pull and acknowledge from a subscription.", vi: "Publish message, rồi pull và ack từ một subscription.", cmd: "gcloud pubsub topics publish my-first-topic --message=\"hello\"\ngcloud pubsub subscriptions pull sub1 --auto-ack" },
    { en: "Create a push subscription pointing at a webhook endpoint.", vi: "Tạo một push subscription trỏ tới webhook endpoint.", cmd: "gcloud pubsub subscriptions create push-sub --topic=my-first-topic --push-endpoint=https://example.com/handler" },
    { en: "Create a Cloud Tasks queue and a Cloud Scheduler cron job that runs every minute.", vi: "Tạo một Cloud Tasks queue và một job Cloud Scheduler chạy mỗi phút.", cmd: "gcloud tasks queues create my-queue\ngcloud scheduler jobs create http my-job --schedule=\"* * * * *\" --uri=https://example.com/run" },
  ],
  examTips: [
    { en: "Keyword → service: 'decouple services / fan-out one message to many consumers / streaming + event ingestion' = Pub/Sub; 'call a specific HTTP endpoint asynchronously / defer a task / explicit target' = Cloud Tasks; 'recurring/cron schedule' = Cloud Scheduler.", vi: "Từ khoá → dịch vụ: 'tách rời dịch vụ / fan-out một message tới nhiều consumer / streaming + thu thập sự kiện' = Pub/Sub; 'gọi một endpoint HTTP cụ thể bất đồng bộ / hoãn một task / đích tường minh' = Cloud Tasks; 'lịch định kỳ/cron' = Cloud Scheduler." },
    { en: "Key difference: Pub/Sub = IMPLICIT invocation + PULL or PUSH; Cloud Tasks = EXPLICIT invocation + PUSH only.", vi: "Khác biệt then chốt: Pub/Sub = gọi NGẦM ĐỊNH + PULL hoặc PUSH; Cloud Tasks = gọi TƯỜNG MINH + chỉ PUSH." },
    { en: "Trap: every SUBSCRIPTION gets its own copy of each message; but multiple clients pulling the SAME subscription SPLIT the messages (load-balanced).", vi: "Bẫy: mỗi SUBSCRIPTION nhận bản sao riêng của mỗi message; nhưng nhiều client kéo CÙNG MỘT subscription thì CHIA NHAU message (cân bằng tải)." },
    { en: "Trap: Cloud Scheduler requires an App Engine app in the project (it builds on the App Engine Cron Service).", vi: "Bẫy: Cloud Scheduler cần một App Engine app trong project (nó xây trên App Engine Cron Service)." },
  ],
  mindmap: {
    en: `# Async Communication
## Why
- Sync = tight coupling → caller fails if callee down/overloaded
- Async benefits
  - Decoupling
  - Availability
  - Scalability
  - Durability (no lost messages)
## Cloud Pub/Sub
- Fully managed, scalable, reliable
- Billions msgs/day, pay-per-use
- Use cases: event ingestion, streaming analytics
- Model
  - Topic
  - Publisher → HTTPS to topic
  - Subscription (pull or push)
  - Each subscription = own copy + ack
  - Multiple clients on same sub → split messages
- Features: ack deadline (10s), dead-letter, retry/backoff, ordering, exactly-once
- Pub/Sub Lite: zonal, cheap, NOT recommended
## Cloud Tasks
- Push-only + EXPLICIT invocation
- Task queue → target HTTP endpoint
- Configure URL / method / body / schedule time
- "Schedule a function call later"
## Cloud Scheduler
- Managed enterprise cron (UNIX cron format)
- Targets: HTTP(S) / Pub/Sub / App Engine
- Auto-retry
- Needs App Engine app in project`,
    vi: `# Giao tiếp bất đồng bộ
## Vì sao
- Sync = phụ thuộc chặt → bên gọi sập nếu bên được gọi sập/quá tải
- Lợi ích async
  - Tách rời (decoupling)
  - Tính sẵn sàng
  - Khả năng mở rộng
  - Độ bền (không mất message)
## Cloud Pub/Sub
- Quản lý hoàn toàn, mở rộng tốt, tin cậy
- Hàng tỷ msg/ngày, trả theo dùng
- Use case: thu thập sự kiện, streaming analytics
- Mô hình
  - Topic
  - Publisher → HTTPS tới topic
  - Subscription (pull hoặc push)
  - Mỗi subscription = bản sao riêng + ack
  - Nhiều client trên cùng sub → chia message
- Tính năng: ack deadline (10s), dead-letter, retry/backoff, ordering, exactly-once
- Pub/Sub Lite: zonal, rẻ, KHÔNG khuyến nghị
## Cloud Tasks
- Chỉ push + gọi TƯỜNG MINH
- Task queue → endpoint HTTP đích
- Cấu hình URL / method / body / thời điểm chạy
- "Lên lịch gọi một hàm sau"
## Cloud Scheduler
- Cron doanh nghiệp có quản lý (định dạng cron UNIX)
- Đích: HTTP(S) / Pub/Sub / App Engine
- Tự retry
- Cần App Engine app trong project`,
  },
  comparison: {
    title: { en: "Pub/Sub vs Cloud Tasks vs Cloud Scheduler", vi: "Pub/Sub vs Cloud Tasks vs Cloud Scheduler" },
    columns: [
      { en: "Service", vi: "Dịch vụ" },
      { en: "Purpose", vi: "Mục đích" },
      { en: "Delivery / Invocation", vi: "Phân phối / Cách gọi" },
      { en: "Best for", vi: "Hợp nhất cho" },
    ],
    rows: [
      { cells: [{ en: "Pub/Sub", vi: "Pub/Sub" }, { en: "Decoupled async messaging, fan-out", vi: "Nhắn tin bất đồng bộ tách rời, fan-out" }, { en: "Pull OR Push; IMPLICIT (consumer decides)", vi: "Pull HOẶC Push; NGẦM ĐỊNH (consumer tự quyết)" }, { en: "Event ingestion, streaming analytics, 1-to-many", vi: "Thu thập sự kiện, streaming analytics, một-tới-nhiều" }] },
      { cells: [{ en: "Cloud Tasks", vi: "Cloud Tasks" }, { en: "Dispatch distributed tasks to HTTP targets", vi: "Điều phối task phân tán tới đích HTTP" }, { en: "PUSH only; EXPLICIT (producer names the target)", vi: "Chỉ PUSH; TƯỜNG MINH (producer chỉ rõ đích)" }, { en: "Defer/schedule a specific HTTP call asynchronously", vi: "Hoãn/lên lịch một lệnh gọi HTTP cụ thể bất đồng bộ" }] },
      { cells: [{ en: "Cloud Scheduler", vi: "Cloud Scheduler" }, { en: "Recurring cron jobs", vi: "Job cron định kỳ" }, { en: "Push on a cron schedule", vi: "Push theo lịch cron" }, { en: "Periodic tasks (cron); targets HTTP/Pub/Sub/App Engine; needs App Engine app", vi: "Tác vụ định kỳ (cron); đích HTTP/Pub/Sub/App Engine; cần App Engine app" }] },
    ],
  },
  quiz: [
    {
      q: { en: "A web app must keep working even if the logging service is down or overloaded, and one log message may be processed by several independent consumers. Best approach?", vi: "Một web app phải vẫn chạy dù dịch vụ logging sập hoặc quá tải, và một log message có thể được nhiều consumer độc lập xử lý. Cách tốt nhất?" },
      options: [
        { en: "Synchronous HTTP calls to the logging service", vi: "Gọi HTTP đồng bộ tới dịch vụ logging" },
        { en: "Publish to a Pub/Sub topic with multiple subscriptions", vi: "Publish lên một Pub/Sub topic với nhiều subscription" },
        { en: "Cloud Scheduler cron job", vi: "Job cron Cloud Scheduler" },
        { en: "Cloud Tasks with a single push target", vi: "Cloud Tasks với một đích push duy nhất" },
      ],
      answer: 1,
      explain: { en: "Pub/Sub decouples producer and consumers; each subscription gets its own copy, so multiple consumers process independently and durability/availability are preserved.", vi: "Pub/Sub tách rời producer và consumer; mỗi subscription nhận bản sao riêng, nên nhiều consumer xử lý độc lập và giữ được độ bền/tính sẵn sàng." },
    },
    {
      q: { en: "You need to asynchronously call a SPECIFIC HTTP endpoint 30 minutes from now — the producer knows exactly which URL and method to invoke. Which service?", vi: "Bạn cần gọi bất đồng bộ một endpoint HTTP CỤ THỂ sau 30 phút — producer biết chính xác URL và method nào để gọi. Dịch vụ nào?" },
      options: [
        { en: "Pub/Sub pull subscription", vi: "Pub/Sub pull subscription" },
        { en: "Cloud Tasks", vi: "Cloud Tasks" },
        { en: "Cloud Trace", vi: "Cloud Trace" },
        { en: "Memorystore", vi: "Memorystore" },
      ],
      answer: 1,
      explain: { en: "Cloud Tasks uses explicit, push-only invocation: the producer specifies the exact HTTP target, method, body and optional schedule time — like scheduling a function call.", vi: "Cloud Tasks dùng cách gọi tường minh, chỉ push: producer chỉ rõ đích HTTP, method, body và thời điểm tuỳ chọn — giống lên lịch gọi một hàm." },
    },
    {
      q: { en: "Three clients all pull from the SAME Pub/Sub subscription. What happens to the messages?", vi: "Ba client cùng pull từ CÙNG MỘT Pub/Sub subscription. Điều gì xảy ra với message?" },
      options: [
        { en: "Each client receives every message", vi: "Mỗi client nhận mọi message" },
        { en: "The messages are split (load-balanced) across the three clients", vi: "Message được chia (cân bằng tải) cho ba client" },
        { en: "Only the first client receives messages", vi: "Chỉ client đầu tiên nhận message" },
        { en: "Messages are discarded", vi: "Message bị bỏ" },
      ],
      answer: 1,
      explain: { en: "Within one subscription, messages are split across pulling clients. To have each consumer get every message you need a separate subscription per consumer.", vi: "Trong một subscription, message được chia cho các client đang pull. Muốn mỗi consumer nhận mọi message thì cần một subscription riêng cho mỗi consumer." },
    },
    {
      q: { en: "Which statement about Cloud Scheduler is TRUE?", vi: "Phát biểu nào về Cloud Scheduler là ĐÚNG?" },
      options: [
        { en: "It only targets Pub/Sub topics", vi: "Chỉ nhắm tới Pub/Sub topic" },
        { en: "It requires an App Engine app in the project and uses UNIX cron format", vi: "Cần một App Engine app trong project và dùng định dạng cron UNIX" },
        { en: "It supports pull delivery", vi: "Hỗ trợ phân phối pull" },
        { en: "It is a tracing tool", vi: "Là công cụ tracing" },
      ],
      answer: 1,
      explain: { en: "Cloud Scheduler builds on the App Engine Cron Service (so an App Engine app is required) and schedules jobs with UNIX cron syntax, targeting HTTP/Pub/Sub/App Engine.", vi: "Cloud Scheduler xây trên App Engine Cron Service (nên cần App Engine app) và lên lịch job theo cú pháp cron UNIX, nhắm tới HTTP/Pub/Sub/App Engine." },
    },
  ],
  flashcards: [
    { front: { en: "Four benefits of async communication", vi: "Bốn lợi ích của giao tiếp bất đồng bộ" }, back: { en: "Decoupling, availability, scalability, durability.", vi: "Tách rời, sẵn sàng, mở rộng, độ bền." } },
    { front: { en: "Pub/Sub in one line", vi: "Pub/Sub trong một câu" }, back: { en: "Reliable, scalable, fully managed async messaging; supports BOTH pull and push.", vi: "Nhắn tin bất đồng bộ tin cậy, mở rộng, quản lý hoàn toàn; hỗ trợ CẢ pull và push." } },
    { front: { en: "Pull vs Push", vi: "Pull vs Push" }, back: { en: "Pull = subscriber requests when ready. Push = Pub/Sub POSTs to a webhook endpoint.", vi: "Pull = subscriber xin khi sẵn sàng. Push = Pub/Sub POST tới webhook endpoint." } },
    { front: { en: "Each subscription vs same subscription", vi: "Mỗi subscription vs cùng subscription" }, back: { en: "Each subscription = own copy of every message. Same subscription, many clients = messages split.", vi: "Mỗi subscription = bản sao riêng của mọi message. Cùng subscription, nhiều client = chia message." } },
    { front: { en: "Cloud Tasks vs Pub/Sub", vi: "Cloud Tasks vs Pub/Sub" }, back: { en: "Cloud Tasks = explicit + push only. Pub/Sub = implicit + pull/push.", vi: "Cloud Tasks = tường minh + chỉ push. Pub/Sub = ngầm định + pull/push." } },
    { front: { en: "Cloud Scheduler prerequisite", vi: "Điều kiện của Cloud Scheduler" }, back: { en: "Needs an App Engine app; UNIX cron; targets HTTP/Pub/Sub/App Engine.", vi: "Cần App Engine app; cron UNIX; đích HTTP/Pub/Sub/App Engine." } },
    { front: { en: "Pub/Sub Lite", vi: "Pub/Sub Lite" }, back: { en: "Zonal, cheaper, NOT recommended — start with regular Pub/Sub.", vi: "Zonal, rẻ hơn, KHÔNG khuyến nghị — nên bắt đầu với Pub/Sub thường." } },
  ],
};
