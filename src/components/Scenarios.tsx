import { useState } from "react";
import type { Scenario } from "../types";
import { useI18n } from "../i18n";

function ScenarioCard({ s, index }: { s: Scenario; index: number }) {
  const { t, lang } = useI18n();
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4">
      <div className="flex gap-3">
        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-amber-100 text-sm font-bold text-amber-700">
          {index + 1}
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-medium text-slate-800">{t(s.situation)}</p>
          {!open ? (
            <button
              onClick={() => setOpen(true)}
              className="mt-2 rounded-lg border border-brand-blue px-3 py-1 text-sm font-semibold text-brand-blue hover:bg-blue-50"
            >
              {lang === "vi" ? "Hiện đáp án" : "Show answer"} ↓
            </button>
          ) : (
            <div className="mt-2 space-y-1.5">
              <p className="inline-flex items-center gap-2 rounded-md bg-green-50 px-3 py-1.5 text-sm font-bold text-brand-green">
                ✅ {t(s.answer)}
              </p>
              <p className="text-sm leading-relaxed text-slate-600">
                <span className="font-semibold text-slate-700">{lang === "vi" ? "Vì sao: " : "Why: "}</span>
                {t(s.why)}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Scenarios({ scenarios }: { scenarios: Scenario[] }) {
  const { lang } = useI18n();
  const [allOpen, setAllOpen] = useState(false);
  // key trick: remount cards when "reveal all" toggled
  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm text-slate-500">
          {lang === "vi"
            ? "Đọc tình huống, tự nghĩ đáp án rồi bấm để kiểm tra."
            : "Read the scenario, decide your answer, then reveal to check."}
        </p>
        <button
          onClick={() => setAllOpen((v) => !v)}
          className="rounded-lg border px-3 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50"
        >
          {allOpen ? (lang === "vi" ? "Ẩn tất cả" : "Hide all") : lang === "vi" ? "Hiện tất cả" : "Reveal all"}
        </button>
      </div>
      <div key={allOpen ? "open" : "closed"} className="space-y-3">
        {scenarios.map((s, i) =>
          allOpen ? (
            <AlwaysOpenCard key={i} s={s} index={i} />
          ) : (
            <ScenarioCard key={i} s={s} index={i} />
          )
        )}
      </div>
    </div>
  );
}

function AlwaysOpenCard({ s, index }: { s: Scenario; index: number }) {
  const { t, lang } = useI18n();
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4">
      <div className="flex gap-3">
        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-amber-100 text-sm font-bold text-amber-700">
          {index + 1}
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-medium text-slate-800">{t(s.situation)}</p>
          <div className="mt-2 space-y-1.5">
            <p className="inline-flex items-center gap-2 rounded-md bg-green-50 px-3 py-1.5 text-sm font-bold text-brand-green">
              ✅ {t(s.answer)}
            </p>
            <p className="text-sm leading-relaxed text-slate-600">
              <span className="font-semibold text-slate-700">{lang === "vi" ? "Vì sao: " : "Why: "}</span>
              {t(s.why)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
