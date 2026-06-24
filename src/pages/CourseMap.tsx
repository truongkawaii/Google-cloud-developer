import { useI18n } from "../i18n";
import { GROUPS } from "../data/groups";
import { CATALOG } from "../data/catalog";
import Mindmap from "../components/Mindmap";

// Dựng mindmap tổng của toàn khoá từ catalog (gom theo nhóm chủ đề).
function buildCourseMarkdown(lang: "en" | "vi"): string {
  const lines: string[] = ["# Google Cloud Professional Cloud Developer"];
  for (const g of GROUPS) {
    const items = CATALOG.filter((c) => c.group === g.id);
    if (items.length === 0) continue;
    lines.push(`## ${g.icon} ${g.title[lang]}`);
    for (const c of items) {
      lines.push(`- ${c.number}. ${c.title[lang]}`);
    }
  }
  return lines.join("\n");
}

export default function CourseMap() {
  const { ui, lang } = useI18n();
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-800">{ui("mindmapAll")}</h1>
        <p className="mt-1 text-slate-500">
          {lang === "vi"
            ? "Toàn bộ khoá trong một sơ đồ. Click các nút tròn để mở/đóng nhánh."
            : "The whole course in one map. Click circles to expand/collapse."}
        </p>
      </div>
      <Mindmap markdown={buildCourseMarkdown(lang)} height={620} />
    </div>
  );
}
