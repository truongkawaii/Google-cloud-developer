import { Link } from "react-router-dom";
import { useI18n } from "../i18n";
import { useProgress } from "../useProgress";
import { CATALOG } from "../data/catalog";
import { GROUPS } from "../data/groups";
import { hasContent } from "../data/sections";

export default function SectionsList() {
  const { t, ui, lang } = useI18n();
  const { isSectionDone } = useProgress();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-800">{ui("sections")}</h1>
        <p className="mt-1 text-slate-500">
          {lang === "vi"
            ? "51 phần theo nhóm chủ đề. Phần có nhãn xanh đã có nội dung chi tiết song ngữ."
            : "51 sections grouped by topic. Green-badged ones have full bilingual content."}
        </p>
      </div>

      {GROUPS.map((g) => {
        const items = CATALOG.filter((c) => c.group === g.id);
        if (items.length === 0) return null;
        return (
          <section key={g.id}>
            <h2 className="mb-3 flex items-center gap-2 text-lg font-bold text-slate-800">
              <span className={`grid h-8 w-8 place-items-center rounded-lg ${g.color}`}>{g.icon}</span>
              {t(g.title)}
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((c) => {
                const ready = hasContent(c.id);
                const done = isSectionDone(c.id);
                return (
                  <Link
                    key={c.id}
                    to={`/sections/${c.id}`}
                    className={`card relative p-4 transition hover:shadow-md ${ready ? "" : "opacity-70"}`}
                  >
                    <div className="mb-1 flex items-center gap-2">
                      <span className="rounded bg-slate-100 px-1.5 py-0.5 text-xs font-bold text-slate-500">
                        {c.number}
                      </span>
                      {done && <span className="pill bg-green-100 text-brand-green">✓</span>}
                      {ready ? (
                        <span className="pill bg-blue-100 text-brand-blue">
                          {lang === "vi" ? "Chi tiết" : "Detailed"}
                        </span>
                      ) : (
                        <span className="pill bg-amber-100 text-amber-700">
                          {lang === "vi" ? "Đang cập nhật" : "Coming soon"}
                        </span>
                      )}
                    </div>
                    <p className="font-semibold leading-snug text-slate-800">{t(c.title)}</p>
                    <p className="mt-1 text-xs text-slate-400">
                      {c.videoCount} {ui("videos")}
                    </p>
                  </Link>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
