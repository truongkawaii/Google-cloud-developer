import type { Section } from "../../types";

const SLIDE =
  "https://github.com/in28minutes/course-material/raw/main/14-google-certified-professional-cloud-developer/Course-Presentation-GoogleCloudProfessionalCloudDeveloper-v2.pdf";

export const s01: Section = {
  id: "01-google-cloud-certification-professional-cloud-developer-gett",
  number: "01",
  group: "exam",
  videoCount: 2,
  estMinutes: 14,
  scenarios: [
    { situation: { en: "An exam question describes \"a relational database that must scale horizontally and stay strongly consistent across the globe\" and asks which service to use.", vi: "Một câu hỏi thi mô tả \"database quan hệ cần mở rộng theo chiều ngang và giữ nhất quán mạnh trên toàn cầu\" và hỏi nên dùng dịch vụ nào." }, answer: { en: "Treat it as a decision/keyword-mapping question, not a definition recall.", vi: "Xem đó là câu hỏi ra quyết định/ánh xạ từ khóa, không phải nhớ định nghĩa." }, why: { en: "The exam tests WHICH service you choose in a given scenario; the skill is mapping keywords to the right service. The instructor stresses decision-making over memorization.", vi: "Đề thi kiểm tra bạn CHỌN dịch vụ nào trong một kịch bản; kỹ năng là ánh xạ từ khóa sang đúng dịch vụ. Giảng viên nhấn mạnh ra quyết định hơn là học vẹt." } },
    { situation: { en: "You have limited study time and worry you cannot learn all 200+ Google Cloud services before the exam.", vi: "Bạn có thời gian ôn hạn chế và lo không thể học hết hơn 200 dịch vụ Google Cloud trước khi thi." }, answer: { en: "Focus deeply on the ~40 core services this exam expects.", vi: "Tập trung hiểu sâu ~40 dịch vụ cốt lõi mà kỳ thi này yêu cầu." }, why: { en: "Of 200+ services, the Professional Cloud Developer exam only expects deep knowledge of around 40, so depth on the core set beats shallow coverage of everything.", vi: "Trong hơn 200 dịch vụ, kỳ thi Professional Cloud Developer chỉ yêu cầu hiểu sâu khoảng 40, nên hiểu kỹ nhóm cốt lõi tốt hơn biết sơ tất cả." } },
    { situation: { en: "You keep forgetting services a week after learning them and want to retain knowledge until exam day.", vi: "Bạn liên tục quên dịch vụ sau một tuần học và muốn nhớ được tới ngày thi." }, answer: { en: "Use active learning (think + take notes) plus periodic review of slides and videos.", vi: "Dùng học chủ động (suy nghĩ + ghi chú) cộng với ôn lại slide và video định kỳ." }, why: { en: "The instructor recommends writing things down and reviewing every few days; the more you actively engage and review, the longer you remember.", vi: "Giảng viên khuyên ghi chú lại và ôn vài ngày một lần; càng tham gia chủ động và ôn lại nhiều thì nhớ càng lâu." } },
    { situation: { en: "You are deciding which single topic to invest the most preparation time in for this certification.", vi: "Bạn đang quyết định nên đầu tư nhiều thời gian ôn nhất cho chủ đề duy nhất nào trong chứng chỉ này." }, answer: { en: "Prioritize Kubernetes (GKE).", vi: "Ưu tiên Kubernetes (GKE)." }, why: { en: "The instructor calls Kubernetes the single most important topic and dedicates four sections to it (intro, declarative config, serverless transition, authorization).", vi: "Giảng viên gọi Kubernetes là chủ đề quan trọng nhất và dành bốn section cho nó (giới thiệu, cấu hình khai báo, chuyển sang serverless, phân quyền)." } },
    { situation: { en: "An exam scenario asks how to make a web application stay up even if part of the cloud infrastructure fails.", vi: "Một kịch bản thi hỏi làm sao để ứng dụng web vẫn hoạt động kể cả khi một phần hạ tầng cloud gặp sự cố." }, answer: { en: "Distribute the application across multiple regions and multiple zones.", vi: "Phân tán ứng dụng qua nhiều region và nhiều zone." }, why: { en: "From the very first section the course frames high availability as deploying across multiple regions and zones — a principle that recurs throughout the exam.", vi: "Ngay từ section đầu khóa học đã định nghĩa high availability là triển khai qua nhiều region và zone — nguyên tắc lặp lại suốt đề thi." } },
  ],
  slideLink: SLIDE,
  title: {
    en: "Professional Cloud Developer - Getting Started",
    vi: "Professional Cloud Developer - Bắt đầu",
  },
  summary: {
    en: "Google Cloud has 200+ services, but the Professional Cloud Developer exam expects deep knowledge of around 40 of them. The exam is decision-focused: which service do you choose in which situation, and can you design, build, test and deploy cloud-native applications on Google Cloud. Because the certification requires remembering many services, the course relies on active learning (think + take notes), regular review of slides/videos, and a three-pronged teaching approach: video presentations, hands-on demos (Console + gcloud CLI), and quizzes (text + video). The course covers Compute Engine, instance groups + load balancing, gcloud, managed compute (App Engine, GKE, Cloud Functions, Cloud Run), storage (Cloud KMS, Cloud Storage), IAM/auth (Cloud IAM, IAP), DevOps/SRE (Cloud Build CI/CD), VPC networking, databases (Cloud SQL, Spanner, Datastore, Firestore, Bigtable), async messaging (Pub/Sub, Cloud Tasks), operations, architecture, the exam case study and exam prep. Kubernetes is highlighted as the single most important topic.",
    vi: "Google Cloud có hơn 200 dịch vụ, nhưng kỳ thi Professional Cloud Developer chỉ yêu cầu hiểu sâu khoảng 40 dịch vụ. Đề thi tập trung vào ra quyết định: chọn dịch vụ nào trong tình huống nào, và khả năng thiết kế, xây dựng, kiểm thử, triển khai ứng dụng cloud-native trên Google Cloud. Vì chứng chỉ đòi hỏi nhớ nhiều dịch vụ, khóa học dùng học chủ động (suy nghĩ + ghi chú), ôn lại slide/video định kỳ, và cách dạy ba mũi nhọn: trình bày video, demo thực hành (Console + gcloud CLI), và quiz (dạng chữ + dạng video). Khóa học bao gồm Compute Engine, instance group + cân bằng tải, gcloud, compute có quản lý (App Engine, GKE, Cloud Functions, Cloud Run), lưu trữ (Cloud KMS, Cloud Storage), IAM/xác thực (Cloud IAM, IAP), DevOps/SRE (Cloud Build CI/CD), mạng VPC, database (Cloud SQL, Spanner, Datastore, Firestore, Bigtable), nhắn tin bất đồng bộ (Pub/Sub, Cloud Tasks), vận hành, kiến trúc, case study của đề thi và ôn thi. Kubernetes được nhấn mạnh là chủ đề quan trọng nhất.",
  },
  simpleExplain: {
    en: `Imagine Google Cloud is a giant supermarket with 200+ tools on the shelves. This exam does not ask you to memorize every label. Instead, it gives you a situation, like "I need a fridge for ice cream", and checks if you can grab the RIGHT tool off the shelf.

So the real skill is matching: read the situation, spot the keywords, pick the matching service. You only need to know about 40 tools really well, not all 200.

Because there is a lot to remember, the smart way to study is like learning a sport: do not just watch, actually practice. Take notes, try things yourself, and review every few days so it sticks.

And if you only have time to master one thing, master Kubernetes (GKE) - the teacher says it is the single most important topic on this exam.`,
    vi: `Hãy tưởng tượng Google Cloud như một siêu thị khổng lồ với hơn 200 món đồ trên kệ. Kỳ thi này không bắt bạn học thuộc từng cái nhãn mác. Thay vào đó, nó đưa ra một tình huống, ví dụ "mình cần một cái tủ lạnh để đựng kem", rồi kiểm tra xem bạn có lấy đúng món đồ trên kệ không.

Nên kỹ năng thật sự là GHÉP ĐÔI: đọc tình huống, tìm từ khoá, chọn dịch vụ phù hợp. Bạn chỉ cần hiểu rõ khoảng 40 món, không phải cả 200.

Vì có nhiều thứ phải nhớ, cách học thông minh giống như học thể thao: đừng chỉ ngồi xem, hãy thực sự làm. Ghi chú lại, tự tay thử, và ôn lại vài ngày một lần để nó in vào đầu.

Và nếu chỉ có thời gian giỏi một thứ, hãy giỏi Kubernetes (GKE) — thầy giáo nói đây là chủ đề quan trọng nhất cả kỳ thi.`,
  },
  deepDive: {
    what: {
      en: `The Professional Cloud Developer certification is a decision-making exam from Google: it gives you a real-world situation and checks whether you can choose the right Google Cloud service and design, build, test and deploy cloud-native applications. Google Cloud has 200+ services, but this exam only expects deep knowledge of around 40 core ones. The course teaches them through video presentations, hands-on demos (Console + gcloud CLI), and quizzes.`,
      vi: `Chứng chỉ Professional Cloud Developer là một kỳ thi ra quyết định của Google: nó đưa ra một tình huống thực tế và kiểm tra xem bạn có chọn đúng dịch vụ Google Cloud và biết thiết kế, xây dựng, kiểm thử, triển khai ứng dụng cloud-native hay không. Google Cloud có hơn 200 dịch vụ, nhưng kỳ thi này chỉ yêu cầu hiểu sâu khoảng 40 dịch vụ cốt lõi. Khóa học dạy chúng qua trình bày video, demo thực hành (Console + gcloud CLI), và quiz.`,
    },
    why: {
      en: `Memorizing 200+ services is impossible and pointless; the real job skill is reading a requirement and picking the right tool. Focusing on the ~40 core services lets you go deep instead of shallow, and active learning (think + take notes + review) makes that knowledge stick until exam day. This mirrors what a real cloud developer does daily: map a business need to the correct managed service.`,
      vi: `Học thuộc hơn 200 dịch vụ là bất khả thi và vô nghĩa; kỹ năng thật sự là đọc một yêu cầu rồi chọn đúng công cụ. Tập trung vào ~40 dịch vụ cốt lõi giúp bạn hiểu sâu thay vì hiểu sơ, và học chủ động (suy nghĩ + ghi chú + ôn lại) giúp kiến thức bám trụ tới ngày thi. Điều này phản ánh đúng việc một cloud developer làm hằng ngày: ánh xạ nhu cầu nghiệp vụ sang đúng dịch vụ có quản lý.`,
    },
    when: {
      en: `Use this decision-making mindset whenever an exam question gives you a scenario with keywords (for example "global relational database, strongly consistent" points to Cloud Spanner). Prioritize study time on Kubernetes/GKE, the single most important topic. Do NOT try to memorize every service or treat the exam as definition recall; that wastes effort and misreads what is being tested.`,
      vi: `Dùng tư duy ra quyết định này mỗi khi câu hỏi thi đưa kịch bản có từ khóa (ví dụ "database quan hệ toàn cầu, nhất quán mạnh" trỏ tới Cloud Spanner). Ưu tiên thời gian ôn cho Kubernetes/GKE, chủ đề quan trọng nhất. ĐỪNG cố học thuộc mọi dịch vụ hay xem đề thi là kiểm tra định nghĩa; làm vậy phí công và hiểu sai điều đang được kiểm tra.`,
    },
    how: {
      en: `Build keyword-to-service mapping tables as you study, and practice on scenario questions instead of flashcards of definitions. Engage actively: watch each video, try the demo yourself in the Console and with gcloud, write notes on anything new, and review slides/videos every few days. Set up your environment early (gcloud auth login, gcloud config set project) so you can follow every hands-on demo.`,
      vi: `Xây bảng ánh xạ từ khóa sang dịch vụ trong lúc học, và luyện trên câu hỏi kịch bản thay vì thẻ định nghĩa. Học chủ động: xem từng video, tự làm demo trong Console và bằng gcloud, ghi chú mọi điều mới, và ôn lại slide/video vài ngày một lần. Thiết lập môi trường sớm (gcloud auth login, gcloud config set project) để theo được mọi demo thực hành.`,
    },
    examples: [
      { en: `A question says "relational database that scales horizontally and stays strongly consistent globally" — map the keywords to Cloud Spanner.`, vi: `Câu hỏi nói "database quan hệ mở rộng theo chiều ngang và nhất quán mạnh toàn cầu" — ánh xạ từ khóa sang Cloud Spanner.` },
      { en: `You have only two weeks to study, so you go deep on the ~40 core services instead of skimming all 200+.`, vi: `Bạn chỉ có hai tuần ôn, nên hiểu sâu ~40 dịch vụ cốt lõi thay vì lướt qua hơn 200 cái.` },
      { en: `You keep forgetting services after a week, so you write notes and review slides every few days to retain them until exam day.`, vi: `Bạn cứ quên dịch vụ sau một tuần, nên ghi chú và ôn slide vài ngày một lần để nhớ tới ngày thi.` },
      { en: `Deciding what to master first, you invest most time in Kubernetes/GKE because the instructor calls it the single most important topic.`, vi: `Khi quyết định giỏi cái gì trước, bạn dồn nhiều thời gian cho Kubernetes/GKE vì giảng viên gọi đó là chủ đề quan trọng nhất.` },
      { en: `A scenario asks how a web app stays up when part of the infrastructure fails — the answer is distribute it across multiple regions and zones.`, vi: `Một kịch bản hỏi làm sao app web vẫn chạy khi một phần hạ tầng hỏng — đáp án là phân tán qua nhiều region và zone.` },
    ],
  },
  objectives: [
    { en: "Understand the exam's focus: choosing the right service per situation + designing/building/testing/deploying cloud-native apps.", vi: "Hiểu trọng tâm đề thi: chọn đúng dịch vụ cho từng tình huống + thiết kế/xây dựng/kiểm thử/triển khai app cloud-native." },
    { en: "Know that ~40 of 200+ services matter for this exam.", vi: "Biết chỉ ~40 trong hơn 200 dịch vụ quan trọng cho kỳ thi này." },
    { en: "Adopt the study method: active learning (notes), periodic review, three-pronged approach (videos + demos + quizzes).", vi: "Áp dụng phương pháp học: học chủ động (ghi chú), ôn lại định kỳ, cách ba mũi nhọn (video + demo + quiz)." },
    { en: "See the big picture / course roadmap and where each topic fits.", vi: "Nhìn bức tranh tổng thể / lộ trình khóa học và vị trí từng chủ đề." },
    { en: "Recognize Kubernetes (GKE) as the single most important exam topic.", vi: "Nhận ra Kubernetes (GKE) là chủ đề thi quan trọng nhất." },
  ],
  keyConcepts: [
    { term: "Decision-making exam", en: "The exam tests WHICH service you pick in a given scenario, not just definitions. Keyword-to-service mapping is the core skill.", vi: "Đề thi kiểm tra bạn CHỌN dịch vụ nào trong một kịch bản, không chỉ định nghĩa. Ánh xạ từ khóa → dịch vụ là kỹ năng cốt lõi." },
    { term: "Cloud-native development", en: "Designing, building, testing and deploying apps that take full advantage of cloud (managed services, scaling, automation) — the exam's main theme.", vi: "Thiết kế, xây dựng, kiểm thử, triển khai app tận dụng tối đa cloud (dịch vụ có quản lý, mở rộng, tự động hóa) — chủ đề chính của đề thi." },
    { term: "~40 core services", en: "Of Google Cloud's 200+ services, the developer exam focuses on roughly 40. Know these deeply rather than all of them shallowly.", vi: "Trong hơn 200 dịch vụ của Google Cloud, đề thi developer tập trung vào khoảng 40. Hiểu sâu nhóm này thay vì biết sơ tất cả." },
    { term: "Three-pronged approach", en: "Course delivery = video presentations + hands-on demos (Console + gcloud CLI) + quizzes (text + video) to reinforce memory.", vi: "Cách dạy = trình bày video + demo thực hành (Console + gcloud CLI) + quiz (chữ + video) để củng cố trí nhớ." },
    { term: "Active learning", en: "Think and take notes when you see something interesting; review slides/videos every few days to retain long-term.", vi: "Suy nghĩ và ghi chú khi gặp điểm thú vị; ôn slide/video vài ngày một lần để nhớ lâu." },
    { term: "Kubernetes emphasis", en: "GKE/Kubernetes is the most important topic — the course devotes multiple sections to it (intro, declarative config, authorization).", vi: "GKE/Kubernetes là chủ đề quan trọng nhất — khóa học dành nhiều section cho nó (giới thiệu, cấu hình khai báo, phân quyền)." },
    { term: "gcloud CLI", en: "Google Cloud's command-line utility; you'll use it (and the Console) throughout the demos.", vi: "Tiện ích dòng lệnh của Google Cloud; bạn dùng nó (và Console) xuyên suốt các demo." },
    { term: "High availability via regions/zones", en: "A cloud best practice highlighted from the start: distribute apps across multiple regions and zones.", vi: "Một best practice được nhấn từ đầu: phân tán app qua nhiều region và zone." },
  ],
  handsOn: [
    { en: "Sign in to the Google Cloud Console and browse the full list of services to feel the breadth (200+).", vi: "Đăng nhập Google Cloud Console và xem toàn bộ danh sách dịch vụ để cảm nhận độ rộng (hơn 200).", cmd: "# Console → menu ☰ → xem tất cả services" },
    { en: "Install the gcloud CLI and authenticate so you're ready for later demos.", vi: "Cài gcloud CLI và xác thực để sẵn sàng cho các demo sau.", cmd: "gcloud auth login\ngcloud config set project YOUR_PROJECT_ID" },
    { en: "List the active project and config to confirm your setup.", vi: "Liệt kê project và cấu hình hiện tại để xác nhận thiết lập.", cmd: "gcloud config list\ngcloud projects list" },
    { en: "Start a running notes file mapping keywords → services as you progress (active learning).", vi: "Tạo file ghi chú ánh xạ từ khóa → dịch vụ khi học (học chủ động).", cmd: "# Ví dụ: 'global relational DB' → Cloud Spanner" },
  ],
  examTips: [
    { en: "The exam is about CHOICE: read each scenario for keywords, then map to the right service. Memorize keyword→service tables.", vi: "Đề thi xoay quanh LỰA CHỌN: đọc kịch bản tìm từ khóa rồi ánh xạ sang dịch vụ đúng. Học thuộc bảng từ khóa→dịch vụ." },
    { en: "Don't try to know all 200+ services — focus on the ~40 core ones, especially Kubernetes/GKE.", vi: "Đừng cố biết hết hơn 200 dịch vụ — tập trung ~40 dịch vụ cốt lõi, đặc biệt Kubernetes/GKE." },
    { en: "Remember the four pillars: design, build, test, deploy cloud-native apps.", vi: "Nhớ bốn trụ cột: thiết kế, xây dựng, kiểm thử, triển khai app cloud-native." },
    { en: "High availability = multiple regions + multiple zones; this principle recurs across the whole exam.", vi: "Tính sẵn sàng cao = nhiều region + nhiều zone; nguyên tắc này lặp lại suốt đề thi." },
  ],
  mindmap: {
    en: `# Professional Cloud Developer / Getting Started
## Exam focus
- Decision-making: which service when?
- Design / build / test / deploy cloud-native apps
- ~40 of 200+ services
## How to study
- Active learning: think + take notes
- Review slides/videos regularly
- Three-pronged: videos + demos + quizzes
- Not a race, have fun
## Course roadmap
- Regions & zones (HA)
- Compute Engine + instance groups + LB
- gcloud CLI
- Managed compute: App Engine / GKE / Functions / Cloud Run
- Storage: Cloud KMS / Cloud Storage
- IAM / IAP (auth)
- DevOps / SRE / Cloud Build
- VPC, databases, Pub/Sub & Cloud Tasks
- Operations, architecture, case study, exam prep
## Most important
- Kubernetes / GKE (multiple sections)`,
    vi: `# Professional Cloud Developer / Bắt đầu
## Trọng tâm thi
- Ra quyết định: dịch vụ nào khi nào?
- Thiết kế / xây dựng / kiểm thử / triển khai app cloud-native
- ~40 trong hơn 200 dịch vụ
## Cách học
- Học chủ động: suy nghĩ + ghi chú
- Ôn lại slide/video định kỳ
- Ba mũi nhọn: video + demo + quiz
- Không phải cuộc đua, hãy tận hưởng
## Lộ trình khóa học
- Region & zone (HA)
- Compute Engine + instance group + LB
- gcloud CLI
- Compute có quản lý: App Engine / GKE / Functions / Cloud Run
- Lưu trữ: Cloud KMS / Cloud Storage
- IAM / IAP (xác thực)
- DevOps / SRE / Cloud Build
- VPC, database, Pub/Sub & Cloud Tasks
- Vận hành, kiến trúc, case study, ôn thi
## Quan trọng nhất
- Kubernetes / GKE (nhiều section)`,
  },
  quiz: [
    {
      q: { en: "What does the Professional Cloud Developer exam primarily test?", vi: "Kỳ thi Professional Cloud Developer chủ yếu kiểm tra điều gì?" },
      options: [
        { en: "Memorizing all 200+ Google Cloud services", vi: "Học thuộc hơn 200 dịch vụ Google Cloud" },
        { en: "Decision-making: choosing the right service per situation, and designing/building/testing/deploying cloud-native apps", vi: "Ra quyết định: chọn đúng dịch vụ theo tình huống, và thiết kế/xây dựng/kiểm thử/triển khai app cloud-native" },
        { en: "Only theoretical networking concepts", vi: "Chỉ lý thuyết mạng" },
        { en: "Hardware-level data center operations", vi: "Vận hành phần cứng trung tâm dữ liệu" },
      ],
      answer: 1,
      explain: { en: "The exam is decision-focused: which service when, plus the design/build/test/deploy lifecycle of cloud-native apps.", vi: "Đề thi tập trung ra quyết định: chọn dịch vụ nào khi nào, cùng vòng đời thiết kế/xây dựng/kiểm thử/triển khai app cloud-native." },
    },
    {
      q: { en: "Roughly how many of Google Cloud's services does this exam focus on?", vi: "Kỳ thi này tập trung vào khoảng bao nhiêu dịch vụ của Google Cloud?" },
      options: [
        { en: "All 200+", vi: "Tất cả hơn 200" },
        { en: "Around 40", vi: "Khoảng 40" },
        { en: "Exactly 10", vi: "Đúng 10" },
        { en: "Around 100", vi: "Khoảng 100" },
      ],
      answer: 1,
      explain: { en: "Of 200+ services, the exam expects deep knowledge of about 40.", vi: "Trong hơn 200 dịch vụ, đề thi yêu cầu hiểu sâu khoảng 40." },
    },
    {
      q: { en: "Which topic does the instructor call the single most important for this certification?", vi: "Giảng viên gọi chủ đề nào là quan trọng nhất cho chứng chỉ này?" },
      options: [
        { en: "Cloud Storage", vi: "Cloud Storage" },
        { en: "Pub/Sub", vi: "Pub/Sub" },
        { en: "Kubernetes (GKE)", vi: "Kubernetes (GKE)" },
        { en: "Cloud KMS", vi: "Cloud KMS" },
      ],
      answer: 2,
      explain: { en: "Kubernetes/GKE is emphasized as the most important topic, with multiple dedicated sections.", vi: "Kubernetes/GKE được nhấn là chủ đề quan trọng nhất, với nhiều section riêng." },
    },
  ],
  flashcards: [
    { front: { en: "What kind of exam is it?", vi: "Đây là loại đề thi gì?" }, back: { en: "Decision-making: which service in which situation + design/build/test/deploy cloud-native apps.", vi: "Ra quyết định: chọn dịch vụ nào trong tình huống nào + thiết kế/xây dựng/kiểm thử/triển khai app cloud-native." } },
    { front: { en: "How many core services?", vi: "Bao nhiêu dịch vụ cốt lõi?" }, back: { en: "~40 of 200+.", vi: "~40 trong hơn 200." } },
    { front: { en: "Three-pronged learning approach", vi: "Cách học ba mũi nhọn" }, back: { en: "Video presentations + hands-on demos (Console + gcloud) + quizzes (text + video).", vi: "Trình bày video + demo thực hành (Console + gcloud) + quiz (chữ + video)." } },
    { front: { en: "Most important exam topic", vi: "Chủ đề thi quan trọng nhất" }, back: { en: "Kubernetes / GKE.", vi: "Kubernetes / GKE." } },
    { front: { en: "Cloud HA best practice from day one", vi: "Best practice HA của cloud ngay từ đầu" }, back: { en: "Distribute apps across multiple regions and zones.", vi: "Phân tán app qua nhiều region và zone." } },
    { front: { en: "Google Cloud CLI name", vi: "Tên CLI của Google Cloud" }, back: { en: "gcloud", vi: "gcloud" } },
  ],
};
