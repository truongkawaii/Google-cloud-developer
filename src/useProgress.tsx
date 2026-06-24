import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

// Theo dõi tiến độ: lưu section đã hoàn thành + ngày đã xong vào localStorage, chia sẻ toàn app.

const SECTION_KEY = "gcp-prep-completed-sections";
const DAY_KEY = "gcp-prep-completed-days";

function load(key: string): Set<string> {
  try {
    const raw = localStorage.getItem(key);
    return new Set(raw ? (JSON.parse(raw) as string[]) : []);
  } catch {
    return new Set();
  }
}
function save(key: string, set: Set<string>) {
  localStorage.setItem(key, JSON.stringify([...set]));
}

interface ProgressCtx {
  completedSections: Set<string>;
  completedDays: Set<string>;
  toggleSection: (id: string) => void;
  toggleDay: (day: number) => void;
  isSectionDone: (id: string) => boolean;
  isDayDone: (day: number) => boolean;
}

const Ctx = createContext<ProgressCtx | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [sections, setSections] = useState<Set<string>>(() => load(SECTION_KEY));
  const [days, setDays] = useState<Set<string>>(() => load(DAY_KEY));

  useEffect(() => save(SECTION_KEY, sections), [sections]);
  useEffect(() => save(DAY_KEY, days), [days]);

  const toggleSection = (id: string) =>
    setSections((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  const toggleDay = (day: number) =>
    setDays((prev) => {
      const next = new Set(prev);
      const k = String(day);
      next.has(k) ? next.delete(k) : next.add(k);
      return next;
    });

  const value: ProgressCtx = {
    completedSections: sections,
    completedDays: days,
    toggleSection,
    toggleDay,
    isSectionDone: (id) => sections.has(id),
    isDayDone: (day) => days.has(String(day)),
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useProgress() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useProgress must be used within ProgressProvider");
  return c;
}
