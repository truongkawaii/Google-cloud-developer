import type { Section } from "../../types";

const SLIDE =
  "https://github.com/in28minutes/course-material/raw/main/14-google-certified-professional-cloud-developer/Course-Presentation-GoogleCloudProfessionalCloudDeveloper-v2.pdf";

export const s53: Section = {
  id: "53-google-cloud-professional-cloud-developer-certification-gett",
  number: "53",
  group: "exam",
  videoCount: 3,
  estMinutes: 21,
  scenarios: [
    { situation: { en: "Both a regional and a multi-regional option satisfy all stated requirements, and the question asks for the MOST AVAILABLE solution.", vi: "Cả phương án regional và multi-regional đều thoả mọi yêu cầu nêu ra, và câu hỏi cần giải pháp SẴN SÀNG NHẤT." }, answer: { en: "Pick the multi-regional option", vi: "Chọn phương án multi-regional" }, why: { en: "When both are valid, the constraint word decides: 'most available' favors multi-regional; if it had said 'most cost-effective' you would choose regional.", vi: "Khi cả hai đều hợp lệ, từ ràng buộc quyết định: 'sẵn sàng nhất' chọn multi-regional; nếu nói 'tiết kiệm nhất' thì chọn regional." } },
    { situation: { en: "You are unsure of a question, have eliminated two obviously wrong options, and time is running short.", vi: "Bạn không chắc một câu, đã loại hai đáp án sai rõ ràng, và thời gian sắp hết." }, answer: { en: "Guess from the remaining options — never leave it blank", vi: "Đoán trong các đáp án còn lại — đừng để trống" }, why: { en: "There is no penalty for wrong answers, so a guess after elimination can only help; a blank scores zero.", vi: "Không trừ điểm khi sai, nên đoán sau khi loại trừ chỉ có lợi; bỏ trống là 0 điểm." } },
    { situation: { en: "A multiple-select question shows 5 options and tells you to select all that apply.", vi: "Một câu multiple-select hiện 5 đáp án và yêu cầu chọn tất cả phù hợp." }, answer: { en: "Select exactly the 2 correct answers — both are required", vi: "Chọn đúng 2 đáp án đúng — phải đủ cả hai" }, why: { en: "Multiple-select on this exam has exactly 2 correct of 5; you score the question only if you pick both and no extras.", vi: "Multiple-select trong đề này có đúng 2/5 đúng; chỉ được điểm nếu chọn đủ cả hai và không thừa." } },
    { situation: { en: "You have spent four minutes on one tricky question and still aren't sure, with 40 questions left.", vi: "Bạn đã mất bốn phút cho một câu hóc búa mà vẫn chưa chắc, còn 40 câu nữa." }, answer: { en: "Flag the question, move on, revisit before final submission", vi: "Flag câu đó, đi tiếp, xem lại trước khi nộp" }, why: { en: "This exam often uses the full 120 minutes; don't get stuck. The flag feature lets you return to hard questions at the end.", vi: "Đề này thường dùng hết 120 phút; đừng kẹt. Tính năng flag cho phép quay lại câu khó ở cuối." } },
    { situation: { en: "Before booking the exam you want to gauge readiness and find your weak topics.", vi: "Trước khi đặt lịch thi bạn muốn đánh giá mức sẵn sàng và tìm chủ đề yếu." }, answer: { en: "Take the official 20-question Sample Questions practice test", vi: "Làm bài Sample Questions 20 câu chính thức" }, why: { en: "The Sample Questions test (linked from the certification homepage) reveals strengths/weaknesses so you can revisit weak sections before scheduling.", vi: "Bài Sample Questions (link từ trang chủ chứng chỉ) cho thấy điểm mạnh/yếu để bạn ôn lại phần yếu trước khi đặt lịch." } },
    { situation: { en: "An option names a secondary GCP service that has nothing to do with the question's requirement.", vi: "Một đáp án nêu một dịch vụ GCP phụ chẳng liên quan gì tới yêu cầu của câu hỏi." }, answer: { en: "Eliminate it confidently (answer by elimination)", vi: "Loại nó một cách tự tin (trả lời bằng loại trừ)" }, why: { en: "Knowing even a 10,000-ft overview of secondary services lets you rule out unrelated options and narrow to the right answer.", vi: "Chỉ cần nắm tổng quan các dịch vụ phụ là đủ để loại đáp án không liên quan và thu hẹp về đáp án đúng." } },
  ],
  slideLink: SLIDE,
  title: {
    en: "Professional Cloud Developer Certification - Getting Ready",
    vi: "Chứng chỉ Professional Cloud Developer - Chuẩn bị thi",
  },
  summary: {
    en: "Final prep for the Google Cloud Professional Cloud Developer exam. Resources to review first: the certification homepage (overview), the Exam Guide page (objectives + case-study details), and the official Sample Questions practice test (20 questions) to find your strengths and weaknesses — revisit weak topics. Then register/schedule via the certification site; delivery modes are remote (online proctored) or at a testing center. Exam format: 60 questions in 2 hours (120 minutes), no penalty for wrong answers. Two question types: multiple choice (4 options, 1 correct) and multiple select (5 options, 2 correct — you must get both). Results show immediately, with a confirmation email a few days later. Three exam strategies from the instructor: (1) manage time — this exam often uses the full 120 minutes, so don't spend more than a couple of minutes per question and use the flag feature to revisit later; (2) read the whole question and identify the constraint (e.g. 'most cost-effective' → regional vs 'most available' → multi-regional); (3) answer by elimination — the broad overview of secondary services lets you confidently rule out unrelated options.",
    vi: "Chuẩn bị cuối cho kỳ thi Google Cloud Professional Cloud Developer. Tài nguyên cần xem trước: trang chủ chứng chỉ (tổng quan), trang Exam Guide (mục tiêu + chi tiết case study), và bài Sample Questions chính thức (20 câu) để tìm điểm mạnh/yếu — ôn lại phần yếu. Sau đó đăng ký/đặt lịch qua trang chứng chỉ; hình thức thi là remote (online có giám thị) hoặc tại testing center. Định dạng: 60 câu trong 2 tiếng (120 phút), không trừ điểm khi sai. Hai loại câu: trắc nghiệm (4 đáp án, 1 đúng) và multiple select (5 đáp án, 2 đúng — phải chọn đủ cả hai). Kết quả hiện ngay, email xác nhận vài ngày sau. Ba chiến lược của giảng viên: (1) quản lý thời gian — đề này thường dùng hết 120 phút, đừng quá vài phút mỗi câu và dùng tính năng flag để xem lại; (2) đọc hết câu hỏi và xác định ràng buộc (vd 'tiết kiệm nhất' → regional vs 'sẵn sàng nhất' → multi-regional); (3) trả lời bằng loại trừ — tổng quan các dịch vụ phụ giúp bạn tự tin loại đáp án không liên quan.",
  },
  simpleExplain: {
    en: `This part is the game rules and smart tactics for test day, like a coach talking to you before a match.
First, scout the field: read the official pages and try the free 20-question practice test so you know your weak spots before the real game.
The rules: 60 questions in 2 hours, and getting one wrong costs you nothing extra. So the golden rule is simple — never leave a blank. Even a smart guess can win you points; an empty answer always scores zero.
Some questions are "pick 1 of 4", others are "pick exactly 2 of 5" where you only score if you nail both.
Three tactics win the game. One: do not get stuck — if a question is fighting you, flag it, move on, and come back later. Two: read the whole question and hunt for the magic word; "cheapest" and "most reliable" point to different answers even with the same options. Three: cross out the answers you know are silly first, so the right one is easier to spot.`,
    vi: `Phần này là luật chơi và chiến thuật thông minh cho ngày thi, giống như huấn luyện viên dặn dò bạn trước trận đấu.
Đầu tiên, đi do thám sân: đọc các trang chính thức và làm thử bài luyện 20 câu miễn phí để biết điểm yếu của mình trước trận thật.
Luật chơi: 60 câu trong 2 tiếng, và trả lời sai cũng không bị trừ thêm điểm. Vậy nên nguyên tắc vàng rất đơn giản — đừng bao giờ để trống. Một câu đoán khôn ngoan vẫn có thể ăn điểm; bỏ trống thì luôn là 0.
Có câu là "chọn 1 trong 4", có câu là "chọn đúng 2 trong 5", và bạn chỉ được điểm khi chọn đúng cả hai.
Ba chiến thuật giúp thắng trận. Một: đừng kẹt — câu nào làm khó bạn thì đánh dấu, đi tiếp, rồi quay lại sau. Hai: đọc hết câu hỏi và săn từ khoá quan trọng; "rẻ nhất" và "ổn định nhất" cho ra đáp án khác nhau dù cùng một loạt lựa chọn. Ba: gạch bỏ những đáp án bạn biết chắc là vô lý trước, để đáp án đúng lộ ra dễ hơn.`,
  },
  deepDive: {
    what: {
      en: "This is the final-prep section: the resources to review (certification homepage, Exam Guide page, the official 20-question Sample Questions test), the exam format (60 questions, 120 minutes, no penalty for wrong answers, two question types), how to register (remote online-proctored or a testing center), and three exam-day strategies. It is about test logistics and tactics rather than any GCP service.",
      vi: "Đây là phần chuẩn bị cuối: các tài nguyên cần xem (trang chủ chứng chỉ, trang Exam Guide, bài Sample Questions 20 câu chính thức), định dạng thi (60 câu, 120 phút, không trừ điểm khi sai, hai loại câu hỏi), cách đăng ký (remote online có giám thị hoặc testing center), và ba chiến lược trong ngày thi. Nó nói về hậu cần và chiến thuật thi chứ không phải dịch vụ GCP nào.",
    },
    why: {
      en: "Knowing the format and tactics is worth real points: because there is no penalty for wrong answers, leaving a blank is strictly worse than guessing; because multiple-select needs both correct options, a partial pick scores nothing; and because the exam often uses the full 2 hours, poor time management can leave questions unanswered. Good prep resources also tell you exactly what to study and where you are weak.",
      vi: "Biết định dạng và chiến thuật đem lại điểm thật: vì không trừ điểm khi sai, để trống luôn tệ hơn đoán; vì multiple-select cần chọn đủ cả hai đáp án đúng, chọn nửa vời thì 0 điểm; và vì đề thường dùng hết 2 tiếng, quản lý thời gian kém có thể khiến bỏ sót câu. Tài nguyên ôn tốt cũng cho biết chính xác cần học gì và bạn đang yếu chỗ nào.",
    },
    when: {
      en: "Use the resources before booking: take the Sample Questions test to find weak topics, then revisit them. Use the three strategies during the exam: flag and move on when stuck, read the whole question to spot the constraint word, and answer by elimination. Always guess after eliminating rather than leaving a blank — there is no situation where a blank is better.",
      vi: "Dùng các tài nguyên trước khi đặt lịch: làm bài Sample Questions để tìm chủ đề yếu, rồi ôn lại. Dùng ba chiến lược trong lúc thi: flag và đi tiếp khi bị kẹt, đọc hết câu hỏi để bắt từ ràng buộc, và trả lời bằng loại trừ. Luôn đoán sau khi đã loại trừ thay vì để trống — không có tình huống nào để trống lại tốt hơn.",
    },
    how: {
      en: "Search 'Google Cloud Professional Cloud Developer' to reach the certification homepage, open the Exam Guide for objectives and the HipLocal case, and take the linked Sample Questions test. Create an account and schedule remote or at a center. During the exam: budget roughly two minutes per question, flag hard ones to revisit before submitting, underline constraint words ('most cost-effective' vs 'most available'), and eliminate options that clearly violate the requirement before choosing.",
      vi: "Search 'Google Cloud Professional Cloud Developer' để tới trang chủ chứng chỉ, mở Exam Guide xem mục tiêu và case HipLocal, và làm bài Sample Questions được link. Tạo tài khoản và đặt lịch remote hoặc tại trung tâm. Trong lúc thi: dành khoảng hai phút mỗi câu, flag câu khó để xem lại trước khi nộp, gạch chân từ ràng buộc ('tiết kiệm chi phí nhất' vs 'sẵn sàng nhất'), và loại các đáp án rõ ràng vi phạm yêu cầu trước khi chọn.",
    },
    examples: [
      { en: "Both a regional and a multi-regional option satisfy the requirements and the question asks for the MOST AVAILABLE → pick multi-regional; if it said most cost-effective → pick regional.", vi: "Cả regional và multi-regional đều thoả yêu cầu và câu hỏi cần SẴN SÀNG NHẤT → chọn multi-regional; nếu nói tiết kiệm chi phí nhất → chọn regional." },
      { en: "Unsure, eliminated two wrong options, time short → guess from the remaining options; never leave it blank because there is no penalty.", vi: "Không chắc, đã loại hai đáp án sai, hết giờ → đoán trong các đáp án còn lại; đừng để trống vì không bị trừ điểm." },
      { en: "A multiple-select question with 5 options → exactly 2 are correct and you must select both (and no extras) to score.", vi: "Một câu multiple-select có 5 đáp án → đúng 2 cái và phải chọn đủ cả hai (không thừa) mới được điểm." },
      { en: "Stuck four minutes on one tricky question with 40 left → flag it, move on, and revisit before final submission.", vi: "Kẹt bốn phút ở một câu hóc búa còn 40 câu → flag nó, đi tiếp, và xem lại trước khi nộp." },
      { en: "Want to gauge readiness before booking → take the official 20-question Sample Questions test and revisit weak sections.", vi: "Muốn đánh giá mức sẵn sàng trước khi đặt lịch → làm bài Sample Questions 20 câu chính thức và ôn lại phần yếu." },
    ],
  },
  objectives: [
    { en: "Know the key prep resources: certification homepage, Exam Guide page, Sample Questions practice test.", vi: "Biết các tài nguyên ôn chính: trang chủ chứng chỉ, trang Exam Guide, bài Sample Questions." },
    { en: "Know the exam format: 60 questions, 120 minutes, no penalty for wrong answers, two question types.", vi: "Biết định dạng thi: 60 câu, 120 phút, không trừ điểm khi sai, hai loại câu hỏi." },
    { en: "Know how to register/schedule and the two delivery modes (remote vs testing center).", vi: "Biết cách đăng ký/đặt lịch và hai hình thức thi (remote vs testing center)." },
    { en: "Apply the three exam strategies: time management, read constraints, answer by elimination.", vi: "Áp dụng ba chiến lược thi: quản lý thời gian, đọc ràng buộc, trả lời bằng loại trừ." },
  ],
  keyConcepts: [
    { term: "Certification homepage", en: "Overview of the entire exam. Found by searching 'Google Cloud Professional Cloud Developer'. Has links to the Exam Guide and Sample Questions.", vi: "Tổng quan toàn bộ kỳ thi. Tìm bằng cách search 'Google Cloud Professional Cloud Developer'. Có link tới Exam Guide và Sample Questions." },
    { term: "Exam Guide page", en: "Lists the exam objectives (domains) and the case-study details (HipLocal). Review it and spend time with it before the exam.", vi: "Liệt kê mục tiêu thi (domain) và chi tiết case study (HipLocal). Xem và dành thời gian với nó trước khi thi." },
    { term: "Sample Questions", en: "Official 20-question practice test linked from the homepage. Use it to assess preparation and identify strengths/weaknesses; repeat weak sections.", vi: "Bài luyện 20 câu chính thức được link từ trang chủ. Dùng để đánh giá mức chuẩn bị và tìm điểm mạnh/yếu; ôn lại phần yếu." },
    { term: "Exam format", en: "60 questions, 2 hours (120 minutes), NO penalty for wrong answers — so never leave a question blank.", vi: "60 câu, 2 tiếng (120 phút), KHÔNG trừ điểm khi sai — vì vậy đừng để trống câu nào." },
    { term: "Question types", en: "Type 1 = multiple choice: 4 options, 1 correct answer. Type 2 = multiple select: 5 options, 2 correct answers — you must select BOTH to get it right.", vi: "Loại 1 = trắc nghiệm: 4 đáp án, 1 đúng. Loại 2 = multiple select: 5 đáp án, 2 đúng — phải chọn ĐỦ cả hai mới được tính đúng." },
    { term: "Results", en: "Pass/fail shown immediately after finishing; a confirmation email arrives a few days later.", vi: "Đỗ/trượt hiện ngay sau khi xong; email xác nhận đến vài ngày sau." },
    { term: "Delivery modes", en: "Remote (online proctored) or at a testing center. Register/schedule via the certification site after creating an account.", vi: "Remote (online có giám thị) hoặc tại testing center. Đăng ký/đặt lịch qua trang chứng chỉ sau khi tạo tài khoản." },
    { term: "Time management", en: "This exam often uses the full 120 minutes. Don't spend more than a couple of minutes per question; use the FLAG feature to mark and revisit hard questions before final submission.", vi: "Đề này thường dùng hết 120 phút. Đừng quá vài phút mỗi câu; dùng tính năng FLAG để đánh dấu và xem lại câu khó trước khi nộp." },
    { term: "Answer by elimination", en: "Identify the question's key constraint, then eliminate options that violate it. Knowing the 10,000-ft overview of secondary services lets you confidently rule out unrelated answers.", vi: "Xác định ràng buộc chính của câu hỏi, rồi loại đáp án vi phạm. Nắm tổng quan các dịch vụ phụ giúp tự tin loại đáp án không liên quan." },
  ],
  handsOn: [
    { en: "Analysis: open the certification homepage and the Exam Guide; read the objectives/domains.", vi: "Phân tích: mở trang chủ chứng chỉ và Exam Guide; đọc mục tiêu/domain.", cmd: "# Google search: 'Google Cloud Professional Cloud Developer' → Exam Guide" },
    { en: "Take the official 20-question Sample Questions test; note weak topics and revisit them.", vi: "Làm bài Sample Questions 20 câu chính thức; ghi lại chủ đề yếu và ôn lại.", cmd: "# Homepage → 'Sample Questions' → 20-question practice test" },
    { en: "Create an account, then register and schedule the exam (choose remote or a testing center).", vi: "Tạo tài khoản, sau đó đăng ký và đặt lịch thi (chọn remote hoặc testing center).", cmd: "# Certification FAQs → resources → registration and scheduling" },
  ],
  examTips: [
    { en: "Format facts: 60 questions / 120 minutes / no penalty for wrong answers. Multiple choice = 1 of 4; multiple select = 2 of 5 (both required).", vi: "Số liệu định dạng: 60 câu / 120 phút / không trừ điểm khi sai. Trắc nghiệm = 1 trong 4; multiple select = 2 trong 5 (phải đủ cả hai)." },
    { en: "No penalty for wrong answers → never leave a blank; always guess after eliminating.", vi: "Không trừ điểm khi sai → đừng để trống; luôn đoán sau khi đã loại trừ." },
    { en: "Read constraint words: 'most cost-effective' → regional; 'most available' → multi-regional. The same options can be right or wrong depending on the constraint.", vi: "Đọc từ ràng buộc: 'tiết kiệm chi phí nhất' → regional; 'sẵn sàng nhất' → multi-regional. Cùng đáp án có thể đúng hoặc sai tuỳ ràng buộc." },
    { en: "Time management: flag long questions and move on; this exam can take the full 2 hours, so don't get stuck.", vi: "Quản lý thời gian: flag câu dài rồi đi tiếp; đề có thể mất hết 2 tiếng, đừng kẹt một chỗ." },
  ],
  mindmap: {
    en: `# Getting Ready
## Resources
- Certification homepage (overview)
- Exam Guide page (objectives + case study)
- Sample Questions (20-question practice test)
## Format
- 60 questions / 120 minutes
- No penalty for wrong answers
- Type 1: multiple choice (4 → 1 correct)
- Type 2: multiple select (5 → 2 correct, both required)
- Results immediate + email later
## Registration
- Create account → register → schedule
- Remote (online proctored) OR testing center
## Strategies
- 1. Time management (flag + revisit)
- 2. Read whole question, find constraint
  - cost-effective → regional
  - most available → multi-regional
- 3. Answer by elimination`,
    vi: `# Chuẩn bị thi
## Tài nguyên
- Trang chủ chứng chỉ (tổng quan)
- Trang Exam Guide (mục tiêu + case study)
- Sample Questions (bài luyện 20 câu)
## Định dạng
- 60 câu / 120 phút
- Không trừ điểm khi sai
- Loại 1: trắc nghiệm (4 → 1 đúng)
- Loại 2: multiple select (5 → 2 đúng, phải đủ cả hai)
- Kết quả hiện ngay + email sau
## Đăng ký
- Tạo tài khoản → đăng ký → đặt lịch
- Remote (online có giám thị) HOẶC testing center
## Chiến lược
- 1. Quản lý thời gian (flag + xem lại)
- 2. Đọc hết câu hỏi, tìm ràng buộc
  - tiết kiệm chi phí → regional
  - sẵn sàng nhất → multi-regional
- 3. Trả lời bằng loại trừ`,
  },
  quiz: [
    {
      q: { en: "What is the format of the Professional Cloud Developer exam?", vi: "Định dạng kỳ thi Professional Cloud Developer là gì?" },
      options: [
        { en: "50 questions, 90 minutes, penalty for wrong answers", vi: "50 câu, 90 phút, có trừ điểm khi sai" },
        { en: "60 questions, 120 minutes, no penalty for wrong answers", vi: "60 câu, 120 phút, không trừ điểm khi sai" },
        { en: "100 questions, 180 minutes, penalty for wrong answers", vi: "100 câu, 180 phút, có trừ điểm khi sai" },
        { en: "40 questions, 60 minutes, no penalty", vi: "40 câu, 60 phút, không trừ điểm" },
      ],
      answer: 1,
      explain: { en: "60 questions in 120 minutes with no penalty for wrong answers — so never leave a blank.", vi: "60 câu trong 120 phút, không trừ điểm khi sai — vì vậy đừng để trống câu nào." },
    },
    {
      q: { en: "A multiple-select question has 5 options. How many are correct, and what must you do?", vi: "Một câu multiple-select có 5 đáp án. Có bao nhiêu đáp án đúng, và bạn phải làm gì?" },
      options: [
        { en: "1 correct; pick any one", vi: "1 đúng; chọn bất kỳ một" },
        { en: "2 correct; you must select both to get it right", vi: "2 đúng; phải chọn đủ cả hai mới được tính đúng" },
        { en: "3 correct; pick the best two", vi: "3 đúng; chọn hai cái tốt nhất" },
        { en: "All are partially correct", vi: "Tất cả đều đúng một phần" },
      ],
      answer: 1,
      explain: { en: "Multiple-select = 5 options, exactly 2 correct, and you must get both to score the question.", vi: "Multiple-select = 5 đáp án, đúng 2 cái, và phải chọn đủ cả hai mới được điểm câu đó." },
    },
    {
      q: { en: "Both a regional and a multi-regional option satisfy all requirements, and the question asks for the MOST COST-EFFECTIVE solution. Which do you pick?", vi: "Cả phương án regional và multi-regional đều thoả mọi yêu cầu, và câu hỏi cần giải pháp TIẾT KIỆM CHI PHÍ NHẤT. Bạn chọn cái nào?" },
      options: [
        { en: "Multi-regional", vi: "Multi-regional" },
        { en: "Regional", vi: "Regional" },
        { en: "Either, it doesn't matter", vi: "Cái nào cũng được" },
        { en: "Neither", vi: "Không cái nào" },
      ],
      answer: 1,
      explain: { en: "When both satisfy the requirements, regional is the most cost-effective. If the question asked for 'most available', you'd pick multi-regional. Read the constraint.", vi: "Khi cả hai đều thoả yêu cầu, regional tiết kiệm chi phí nhất. Nếu câu hỏi cần 'sẵn sàng nhất' thì chọn multi-regional. Đọc kỹ ràng buộc." },
    },
    {
      q: { en: "Which official resource helps you assess your readiness and find weak topics before the exam?", vi: "Tài nguyên chính thức nào giúp bạn đánh giá mức sẵn sàng và tìm chủ đề yếu trước khi thi?" },
      options: [
        { en: "The certification homepage", vi: "Trang chủ chứng chỉ" },
        { en: "The official 20-question Sample Questions practice test", vi: "Bài luyện Sample Questions 20 câu chính thức" },
        { en: "The registration page", vi: "Trang đăng ký" },
        { en: "The confirmation email", vi: "Email xác nhận" },
      ],
      answer: 1,
      explain: { en: "The official Sample Questions test (20 questions) helps assess preparation and identify strengths/weaknesses; revisit weak sections.", vi: "Bài Sample Questions chính thức (20 câu) giúp đánh giá mức chuẩn bị và tìm điểm mạnh/yếu; ôn lại phần yếu." },
    },
  ],
  flashcards: [
    { front: { en: "Exam format numbers", vi: "Số liệu định dạng thi" }, back: { en: "60 questions, 120 minutes, no penalty for wrong answers", vi: "60 câu, 120 phút, không trừ điểm khi sai" } },
    { front: { en: "Two question types", vi: "Hai loại câu hỏi" }, back: { en: "Multiple choice (4 options, 1 correct) and multiple select (5 options, 2 correct — both required)", vi: "Trắc nghiệm (4 đáp án, 1 đúng) và multiple select (5 đáp án, 2 đúng — phải đủ cả hai)" } },
    { front: { en: "Delivery modes", vi: "Hình thức thi" }, back: { en: "Remote (online proctored) or testing center", vi: "Remote (online có giám thị) hoặc testing center" } },
    { front: { en: "Three exam strategies", vi: "Ba chiến lược thi" }, back: { en: "1) Time management (flag + revisit) 2) Read the constraint 3) Answer by elimination", vi: "1) Quản lý thời gian (flag + xem lại) 2) Đọc ràng buộc 3) Trả lời bằng loại trừ" } },
    { front: { en: "Cost-effective vs most available", vi: "Tiết kiệm vs sẵn sàng nhất" }, back: { en: "Most cost-effective → regional; most available → multi-regional", vi: "Tiết kiệm nhất → regional; sẵn sàng nhất → multi-regional" } },
    { front: { en: "Key prep resources", vi: "Tài nguyên ôn chính" }, back: { en: "Certification homepage, Exam Guide page, official Sample Questions (20-question test)", vi: "Trang chủ chứng chỉ, trang Exam Guide, Sample Questions chính thức (bài 20 câu)" } },
    { front: { en: "When are results shown?", vi: "Kết quả hiện khi nào?" }, back: { en: "Immediately after the exam; confirmation email a few days later", vi: "Ngay sau khi thi; email xác nhận vài ngày sau" } },
  ],
};
