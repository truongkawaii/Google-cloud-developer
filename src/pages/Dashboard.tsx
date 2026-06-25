import { Link } from "react-router-dom";
import { useI18n } from "../i18n";
import { useProgress } from "../useProgress";
import { CATALOG } from "../data/catalog";
import { GROUPS, groupById } from "../data/groups";
import { STUDY_PLAN, TOTAL_DAYS } from "../data/studyPlan";
import { hasContent } from "../data/sections";

function Ring({ percent }: { percent: number }) {
  const r = 34;
  const c = 2 * Math.PI * r;
  return (
    <svg width="88" height="88" viewBox="0 0 88 88" className="shrink-0">
      <circle cx="44" cy="44" r={r} fill="none" stroke="#e2e8f0" strokeWidth="8" />
      <circle
        cx="44"
        cy="44"
        r={r}
        fill="none"
        stroke="#34A853"
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={c - (c * percent) / 100}
        transform="rotate(-90 44 44)"
      />
      <text x="44" y="50" textAnchor="middle" className="fill-slate-800 text-lg font-extrabold">
        {percent}%
      </text>
    </svg>
  );
}

export default function Dashboard() {
  const { t, ui, lang } = useI18n();
  const { completedSections, completedDays } = useProgress();

  const totalSections = CATALOG.length;
  const pct = Math.round((completedSections.size / totalSections) * 100);
  const dayPct = Math.round((completedDays.size / TOTAL_DAYS) * 100);

  // Ngày học đầu tiên chưa hoàn thành = trọng tâm hôm nay
  const todayDay = STUDY_PLAN.find((d) => !completedDays.has(String(d.day))) ?? STUDY_PLAN[STUDY_PLAN.length - 1];
  const remainingDays = TOTAL_DAYS - completedDays.size;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-800">
          {lang === "vi" ? "Chào anh 👋 Sẵn sàng chinh phục cert chưa?" : "Welcome 👋 Ready to ace the cert?"}
        </h1>
        <p className="mt-1 text-slate-500">
          {lang === "vi"
            ? "Google Cloud Professional Cloud Developer · Lộ trình 60 ngày song ngữ"
            : "Google Cloud Professional Cloud Developer · Bilingual 60-day path"}
        </p>
      </div>

      {/* CTA: xem tổng thể trước khi học */}
      <Link
        to="/overview"
        className="flex items-center gap-3 rounded-xl border border-indigo-200 bg-gradient-to-r from-blue-50 to-indigo-50 p-4 transition hover:shadow-md"
      >
        <span className="text-2xl">🗺️</span>
        <div className="flex-1">
          <p className="font-bold text-slate-800">
            {lang === "vi" ? "Mới bắt đầu? Xem Bức tranh tổng thể trước" : "New here? See the Big Picture first"}
          </p>
          <p className="text-sm text-slate-500">
            {lang === "vi"
              ? "Toàn hệ thống GCP trong 1 trang: kiến trúc theo tầng + luồng làm việc + chọn nhanh dịch vụ."
              : "All of GCP on one page: layered architecture + the developer flow + quick service picks."}
          </p>
        </div>
        <span className="text-brand-blue">→</span>
      </Link>

      {/* Stat cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="card flex items-center gap-4 p-5">
          <Ring percent={pct} />
          <div>
            <p className="text-sm font-semibold text-slate-500">{ui("overallProgress")}</p>
            <p className="text-lg font-bold text-slate-800">
              {completedSections.size}/{totalSections} {ui("sectionsCount")}
            </p>
          </div>
        </div>
        <div className="card flex items-center gap-4 p-5">
          <Ring percent={dayPct} />
          <div>
            <p className="text-sm font-semibold text-slate-500">{ui("plan")}</p>
            <p className="text-lg font-bold text-slate-800">
              {completedDays.size}/{TOTAL_DAYS} {ui("day").toLowerCase()}
            </p>
          </div>
        </div>
        <div className="card flex flex-col justify-center p-5">
          <p className="text-sm font-semibold text-slate-500">{ui("examReady")}</p>
          <p className="text-4xl font-extrabold text-brand-blue">{remainingDays}</p>
          <p className="text-sm text-slate-500">{ui("daysLeft")}</p>
        </div>
      </div>

      {/* Today focus */}
      <div className="card overflow-hidden">
        <div className="bg-gradient-to-r from-brand-blue to-brand-green px-5 py-3 text-white">
          <p className="text-xs font-semibold uppercase opacity-90">{ui("todayFocus")}</p>
          <p className="text-lg font-bold">
            {ui("day")} {todayDay.day} · {ui("week")} {todayDay.week} — {t(todayDay.focus)}
          </p>
        </div>
        <div className="p-5">
          <ul className="mb-3 space-y-1.5">
            {todayDay.goals.map((g, i) => (
              <li key={i} className="flex gap-2 text-sm text-slate-700">
                <span>🎯</span>
                {t(g)}
              </li>
            ))}
            {todayDay.practice.map((p, i) => (
              <li key={i} className="flex gap-2 text-sm text-slate-700">
                <span>🛠️</span>
                {t(p)}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-2">
            {todayDay.sectionIds.map((sid) => {
              const entry = CATALOG.find((c) => c.id === sid);
              if (!entry) return null;
              return (
                <Link
                  key={sid}
                  to={`/sections/${sid}`}
                  className="rounded-lg bg-blue-50 px-3 py-1.5 text-sm font-medium text-brand-blue hover:bg-blue-100"
                >
                  {entry.number}. {t(entry.title)}
                </Link>
              );
            })}
            <Link to="/plan" className="rounded-lg border px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-50">
              {ui("plan")} →
            </Link>
          </div>
        </div>
      </div>

      {/* Topic groups */}
      <div>
        <h2 className="mb-3 text-lg font-bold text-slate-800">{ui("sections")}</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {GROUPS.map((g) => {
            const items = CATALOG.filter((c) => c.group === g.id);
            if (items.length === 0) return null;
            const doneCount = items.filter((c) => completedSections.has(c.id)).length;
            const ready = items.filter((c) => hasContent(c.id)).length;
            return (
              <Link
                key={g.id}
                to="/sections"
                className="card flex items-center gap-3 p-4 transition hover:shadow-md"
              >
                <span className={`grid h-10 w-10 place-items-center rounded-lg text-xl ${g.color}`}>{g.icon}</span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-slate-800">{t(g.title)}</p>
                  <p className="text-xs text-slate-500">
                    {items.length} {ui("sectionsCount")} · {doneCount} ✓ · {ready} {lang === "vi" ? "có nội dung" : "ready"}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
