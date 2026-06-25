import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Bilingual, Lang } from "./types";

interface I18nCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggle: () => void;
  t: (b: Bilingual) => string;
  /** Văn bản UI tĩnh. */
  ui: (key: keyof typeof UI) => string;
}

const STORAGE_KEY = "gcp-prep-lang";

const UI = {
  appTitle: { en: "GCP Cloud Developer Prep", vi: "Ôn thi GCP Cloud Developer" },
  dashboard: { en: "Dashboard", vi: "Trang chủ" },
  overview: { en: "Big Picture", vi: "Tổng thể" },
  sections: { en: "Sections", vi: "Các phần" },
  plan: { en: "60-Day Plan", vi: "Lộ trình 60 ngày" },
  mindmapAll: { en: "Course Map", vi: "Bản đồ khoá" },
  summary: { en: "Summary", vi: "Tóm tắt" },
  objectives: { en: "What you must know", vi: "Yêu cầu cần nắm" },
  keyConcepts: { en: "Key concepts", vi: "Khái niệm cốt lõi" },
  handsOn: { en: "Hands-on practice", vi: "Thực hành" },
  examTips: { en: "Exam tips & traps", vi: "Mẹo thi & bẫy" },
  mindmap: { en: "Mind map", vi: "Sơ đồ tư duy" },
  quiz: { en: "Quiz", vi: "Trắc nghiệm" },
  flashcards: { en: "Flashcards", vi: "Thẻ ghi nhớ" },
  comparison: { en: "Comparison", vi: "Bảng so sánh" },
  slides: { en: "Slides (PDF)", vi: "Slide (PDF)" },
  markComplete: { en: "Mark complete", vi: "Đánh dấu hoàn thành" },
  completed: { en: "Completed", vi: "Đã hoàn thành" },
  videos: { en: "videos", vi: "video" },
  min: { en: "min", vi: "phút" },
  progress: { en: "Progress", vi: "Tiến độ" },
  next: { en: "Next", vi: "Tiếp" },
  prev: { en: "Previous", vi: "Trước" },
  showAnswer: { en: "Show answer", vi: "Hiện đáp án" },
  flip: { en: "Flip", vi: "Lật thẻ" },
  correct: { en: "Correct!", vi: "Chính xác!" },
  incorrect: { en: "Not quite", vi: "Chưa đúng" },
  yourScore: { en: "Your score", vi: "Điểm của bạn" },
  restart: { en: "Restart", vi: "Làm lại" },
  day: { en: "Day", vi: "Ngày" },
  week: { en: "Week", vi: "Tuần" },
  goals: { en: "Goals", vi: "Mục tiêu" },
  practiceToday: { en: "Practice", vi: "Thực hành" },
  todayFocus: { en: "Today's focus", vi: "Trọng tâm hôm nay" },
  startLearning: { en: "Start learning", vi: "Bắt đầu học" },
  overallProgress: { en: "Overall progress", vi: "Tiến độ tổng" },
  sectionsCount: { en: "sections", vi: "phần" },
  examReady: { en: "Exam in", vi: "Còn" },
  daysLeft: { en: "days (target)", vi: "ngày (mục tiêu)" },
} as const;

const Ctx = createContext<I18nCtx | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    const saved = typeof localStorage !== "undefined" ? localStorage.getItem(STORAGE_KEY) : null;
    return saved === "en" || saved === "vi" ? saved : "vi";
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (l: Lang) => setLangState(l);
  const toggle = () => setLangState((p) => (p === "vi" ? "en" : "vi"));
  const t = (b: Bilingual) => (b ? b[lang] ?? b.en : "");
  const ui = (key: keyof typeof UI) => UI[key][lang];

  return <Ctx.Provider value={{ lang, setLang, toggle, t, ui }}>{children}</Ctx.Provider>;
}

export function useI18n() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useI18n must be used within I18nProvider");
  return c;
}
