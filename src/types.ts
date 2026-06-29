// Kiểu dữ liệu dùng chung cho toàn bộ nội dung song ngữ.

export type Lang = "en" | "vi";

/** Một chuỗi song ngữ. */
export interface Bilingual {
  en: string;
  vi: string;
}

/** Khái niệm cốt lõi: thuật ngữ giữ nguyên (thường tiếng Anh) + giải thích 2 thứ tiếng. */
export interface KeyConcept {
  term: string;
  en: string;
  vi: string;
}

/** Một bước thực hành, có thể kèm lệnh CLI. */
export interface HandsOnStep {
  en: string;
  vi: string;
  cmd?: string;
}

/** Câu hỏi trắc nghiệm. */
export interface QuizQuestion {
  q: Bilingual;
  options: Bilingual[];
  answer: number; // index của đáp án đúng
  explain: Bilingual;
}

/** Thẻ ghi nhớ. */
export interface Flashcard {
  front: Bilingual;
  back: Bilingual;
}

/** Bảng so sánh dịch vụ. */
export interface ComparisonTable {
  title: Bilingual;
  columns: Bilingual[];
  rows: { cells: Bilingual[] }[];
}

/** Trả lời chi tiết 4 câu hỏi What/Why/When/How + ví dụ cụ thể, song ngữ. */
export interface DeepDive {
  what: Bilingual; // nó là cái gì
  why: Bilingual; // tại sao cần dùng
  when: Bilingual; // khi nào nên dùng
  how: Bilingual; // dùng như thế nào
  examples: Bilingual[]; // ví dụ trường hợp cụ thể
}

/** Ghi chú bổ sung lấy từ slide bài giảng: 1 điểm chính + giải thích, song ngữ. */
export interface SlideNote {
  topic: Bilingual; // tiêu đề điểm kiến thức (ngắn)
  detail: Bilingual; // giải thích chi tiết
}

/** Tình huống luyện thi: đề bài → dịch vụ/khái niệm nên chọn → vì sao. */
export interface Scenario {
  situation: Bilingual; // thách thức / đề bài
  answer: Bilingual; // dịch vụ hoặc khái niệm nên chọn (ngắn gọn)
  why: Bilingual; // giải thích vì sao đáp án đúng
}

/** Nhóm chủ đề. */
export type GroupId =
  | "fundamentals"
  | "compute"
  | "loadbalancing"
  | "tooling"
  | "serverless"
  | "containers"
  | "kubernetes"
  | "storage"
  | "security"
  | "iam"
  | "databases"
  | "messaging"
  | "devops"
  | "networking"
  | "operations"
  | "exam";

/** Một section của khoá học. */
export interface Section {
  id: string; // slug, ví dụ "18-getting-started-with-kubernetes"
  number: string; // "18"
  group: GroupId;
  title: Bilingual;
  summary: Bilingual;
  simpleExplain?: Bilingual; // giải thích siêu dễ hiểu (kiểu giảng cho học sinh lớp 10, có ví dụ đời thường)
  deepDive?: DeepDive; // What/Why/When/How + ví dụ cụ thể
  objectives: Bilingual[]; // yêu cầu cần nắm (exam objectives)
  keyConcepts: KeyConcept[];
  handsOn: HandsOnStep[];
  examTips: Bilingual[];
  mindmap: Bilingual; // markdown dạng cây cho markmap (song ngữ: en + vi)
  quiz: QuizQuestion[];
  flashcards: Flashcard[];
  comparison?: ComparisonTable;
  slideNotes?: SlideNote[]; // bổ sung từ slide bài giảng (tuỳ chọn)
  scenarios?: Scenario[]; // tình huống luyện thi (tuỳ chọn)
  slideLink: string;
  videoCount: number;
  estMinutes: number; // thời lượng ước tính để học
}

/** Một ngày trong lộ trình 60 ngày. */
export interface StudyDay {
  day: number;
  week: number;
  focus: Bilingual; // chủ đề chính trong ngày
  sectionIds: string[]; // các section cần học
  goals: Bilingual[]; // mục tiêu / việc cần làm
  practice: Bilingual[]; // hướng dẫn thực hành
}
