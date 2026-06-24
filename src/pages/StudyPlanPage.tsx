import { Link } from "react-router-dom";
import { useI18n } from "../i18n";
import { useProgress } from "../useProgress";
import { STUDY_PLAN } from "../data/studyPlan";
import { CATALOG } from "../data/catalog";

export default function StudyPlanPage() {
  const { t, ui, lang } = useI18n();
  const { isDayDone, toggleDay } = useProgress();

  const weeks = [...new Set(STUDY_PLAN.map((d) => d.week))];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-800">{ui("plan")}</h1>
        <p className="mt-1 text-slate-500">
          {lang === "vi"
            ? "60 ngày để học hết khoá và sẵn sàng thi. Tick từng ngày khi hoàn thành."
            : "60 days to finish the course and be exam-ready. Tick each day when done."}
        </p>
      </div>

      {weeks.map((w) => {
        const days = STUDY_PLAN.filter((d) => d.week === w);
        return (
          <section key={w}>
            <h2 className="mb-3 text-lg font-bold text-slate-700">
              {ui("week")} {w}
            </h2>
            <div className="space-y-3">
              {days.map((d) => {
                const done = isDayDone(d.day);
                return (
                  <div key={d.day} className={`card p-4 ${done ? "border-green-200 bg-green-50/40" : ""}`}>
                    <div className="flex items-start gap-3">
                      <button
                        onClick={() => toggleDay(d.day)}
                        className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 text-sm font-bold transition ${
                          done ? "border-brand-green bg-brand-green text-white" : "border-slate-300 text-transparent hover:border-brand-blue"
                        }`}
                        aria-label="toggle day"
                      >
                        ✓
                      </button>
                      <div className="min-w-0 flex-1">
                        <p className="font-bold text-slate-800">
                          {ui("day")} {d.day} — {t(d.focus)}
                        </p>
                        <ul className="mt-2 space-y-1 text-sm text-slate-600">
                          {d.goals.map((g, i) => (
                            <li key={i} className="flex gap-2">
                              <span>🎯</span>
                              {t(g)}
                            </li>
                          ))}
                          {d.practice.map((p, i) => (
                            <li key={i} className="flex gap-2">
                              <span>🛠️</span>
                              {t(p)}
                            </li>
                          ))}
                        </ul>
                        {d.sectionIds.length > 0 && (
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {d.sectionIds.map((sid) => {
                              const entry = CATALOG.find((c) => c.id === sid);
                              if (!entry) return null;
                              return (
                                <Link
                                  key={sid}
                                  to={`/sections/${sid}`}
                                  className="rounded bg-blue-50 px-2 py-1 text-xs font-medium text-brand-blue hover:bg-blue-100"
                                >
                                  {entry.number}. {t(entry.title)}
                                </Link>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
