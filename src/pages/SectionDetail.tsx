import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useI18n } from "../i18n";
import { useProgress } from "../useProgress";
import { getSection } from "../data/sections";
import { CATALOG } from "../data/catalog";
import { groupById } from "../data/groups";
import Mindmap from "../components/Mindmap";
import Quiz from "../components/Quiz";
import Flashcards from "../components/Flashcards";
import Scenarios from "../components/Scenarios";
import ComparisonTable from "../components/ComparisonTable";

type Tab = "learn" | "slides" | "scenarios" | "mindmap" | "comparison" | "quiz" | "flashcards";

export default function SectionDetail() {
  const { id = "" } = useParams();
  const { t, ui, lang } = useI18n();
  const { isSectionDone, toggleSection } = useProgress();
  const [tab, setTab] = useState<Tab>("learn");

  const section = getSection(id);
  const entry = CATALOG.find((c) => c.id === id);
  const group = entry ? groupById(entry.group) : null;
  const done = isSectionDone(id);

  // Section chưa có nội dung chi tiết
  if (!section) {
    return (
      <div className="space-y-4">
        <Link to="/sections" className="text-sm text-brand-blue hover:underline">
          ← {ui("sections")}
        </Link>
        <div className="card p-8 text-center">
          <p className="text-5xl">🚧</p>
          <h1 className="mt-3 text-xl font-bold text-slate-800">{entry ? t(entry.title) : id}</h1>
          <p className="mt-2 text-slate-500">
            {lang === "vi"
              ? "Nội dung chi tiết song ngữ cho phần này đang được biên soạn. 4 phần mẫu đã sẵn sàng để anh duyệt: 02, 15, 18, 39."
              : "Detailed bilingual content for this section is being prepared. 4 sample sections are ready: 02, 15, 18, 39."}
          </p>
          <a
            href="https://github.com/in28minutes/course-material/blob/main/14-google-certified-professional-cloud-developer/downloads.md"
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-block rounded-lg bg-brand-blue px-4 py-2 text-sm font-semibold text-white hover:bg-blue-600"
          >
            {ui("slides")} ↗
          </a>
        </div>
      </div>
    );
  }

  const tabs: { key: Tab; label: string; show: boolean }[] = [
    { key: "learn", label: lang === "vi" ? "Học" : "Learn", show: true },
    { key: "slides", label: `📑 ${lang === "vi" ? "Từ slide" : "Slides"}${section.slideNotes?.length ? ` (${section.slideNotes.length})` : ""}`, show: !!section.slideNotes?.length },
    { key: "scenarios", label: `🎯 ${lang === "vi" ? "Tình huống" : "Scenarios"}${section.scenarios?.length ? ` (${section.scenarios.length})` : ""}`, show: !!section.scenarios?.length },
    { key: "mindmap", label: ui("mindmap"), show: !!section.mindmap?.en },
    { key: "comparison", label: ui("comparison"), show: !!section.comparison },
    { key: "quiz", label: `${ui("quiz")} (${section.quiz.length})`, show: section.quiz.length > 0 },
    { key: "flashcards", label: `${ui("flashcards")} (${section.flashcards.length})`, show: section.flashcards.length > 0 },
  ];

  return (
    <div className="space-y-5">
      <Link to="/sections" className="text-sm text-brand-blue hover:underline">
        ← {ui("sections")}
      </Link>

      {/* Header */}
      <div className="card overflow-hidden">
        <div className="flex flex-wrap items-start gap-3 p-5">
          <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl text-2xl ${group?.color}`}>
            {group?.icon}
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-slate-400">
              {section.number} · {group && t(group.title)} · {section.videoCount} {ui("videos")} · ~{section.estMinutes}{" "}
              {ui("min")}
            </p>
            <h1 className="text-xl font-extrabold text-slate-800">{t(section.title)}</h1>
          </div>
          <div className="flex flex-col items-stretch gap-2">
            <button
              onClick={() => toggleSection(id)}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                done ? "bg-green-100 text-brand-green" : "bg-brand-blue text-white hover:bg-blue-600"
              }`}
            >
              {done ? "✓ " + ui("completed") : ui("markComplete")}
            </button>
            <a
              href={section.slideLink}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border px-4 py-2 text-center text-sm font-medium text-slate-600 hover:bg-slate-50"
            >
              {ui("slides")} ↗
            </a>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-1 border-b border-slate-200">
        {tabs
          .filter((tb) => tb.show)
          .map((tb) => (
            <button
              key={tb.key}
              onClick={() => setTab(tb.key)}
              className={`-mb-px rounded-t-lg border-b-2 px-4 py-2 text-sm font-semibold transition ${
                tab === tb.key
                  ? "border-brand-blue text-brand-blue"
                  : "border-transparent text-slate-500 hover:text-slate-800"
              }`}
            >
              {tb.label}
            </button>
          ))}
      </div>

      {/* Tab content */}
      {tab === "learn" && (
        <div className="space-y-5">
          <Block title={ui("summary")} icon="📌">
            <p className="leading-relaxed text-slate-700">{t(section.summary)}</p>
          </Block>

          {section.simpleExplain && (
            <section className="rounded-xl border-2 border-amber-200 bg-amber-50 p-5">
              <h2 className="mb-2 flex items-center gap-2 text-lg font-bold text-amber-900">
                <span>🧒</span>
                {lang === "vi" ? "Giải thích siêu dễ hiểu" : "Explain like I'm 15"}
              </h2>
              <p className="whitespace-pre-line leading-relaxed text-slate-700">{t(section.simpleExplain)}</p>
            </section>
          )}

          {section.deepDive && (
            <Block title={lang === "vi" ? "What · Why · When · How" : "What · Why · When · How"} icon="🔎">
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  { k: "what", q: lang === "vi" ? "What — Nó là cái gì?" : "What — what is it?", c: "border-blue-200 bg-blue-50 text-blue-900" },
                  { k: "why", q: lang === "vi" ? "Why — Tại sao cần dùng?" : "Why — why use it?", c: "border-emerald-200 bg-emerald-50 text-emerald-900" },
                  { k: "when", q: lang === "vi" ? "When — Khi nào dùng?" : "When — when to use?", c: "border-amber-200 bg-amber-50 text-amber-900" },
                  { k: "how", q: lang === "vi" ? "How — Dùng thế nào?" : "How — how to use?", c: "border-orange-200 bg-orange-50 text-orange-900" },
                ].map((it) => (
                  <div key={it.k} className={`rounded-lg border p-3 ${it.c}`}>
                    <p className="mb-1 text-sm font-bold">{it.q}</p>
                    <p className="whitespace-pre-line text-sm leading-relaxed text-slate-700">
                      {t(section.deepDive![it.k as "what" | "why" | "when" | "how"])}
                    </p>
                  </div>
                ))}
              </div>
              {section.deepDive.examples.length > 0 && (
                <div className="mt-3 rounded-lg border border-slate-100 bg-slate-50/60 p-3">
                  <p className="mb-2 text-sm font-bold text-slate-800">
                    {lang === "vi" ? "💡 Ví dụ trường hợp cụ thể" : "💡 Concrete examples"}
                  </p>
                  <ul className="space-y-1.5">
                    {section.deepDive.examples.map((ex, i) => (
                      <li key={i} className="flex gap-2 text-sm text-slate-700">
                        <span className="text-brand-blue">▸</span>
                        <span>{t(ex)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </Block>
          )}

          <Block title={ui("objectives")} icon="✅">
            <ul className="space-y-2">
              {section.objectives.map((o, i) => (
                <li key={i} className="flex gap-2 text-slate-700">
                  <span className="mt-0.5 text-brand-green">✓</span>
                  <span>{t(o)}</span>
                </li>
              ))}
            </ul>
          </Block>

          <Block title={ui("keyConcepts")} icon="🧠">
            <div className="grid gap-3 sm:grid-cols-2">
              {section.keyConcepts.map((k, i) => (
                <div key={i} className="rounded-lg border border-slate-100 bg-slate-50/60 p-3">
                  <p className="font-bold text-brand-blue">{k.term}</p>
                  <p className="mt-1 text-sm text-slate-700">{lang === "vi" ? k.vi : k.en}</p>
                </div>
              ))}
            </div>
          </Block>

          <Block title={ui("handsOn")} icon="🛠️">
            <ol className="space-y-3">
              {section.handsOn.map((h, i) => (
                <li key={i} className="rounded-lg border border-slate-100 p-3">
                  <p className="flex gap-2 text-slate-700">
                    <span className="font-bold text-brand-blue">{i + 1}.</span>
                    {lang === "vi" ? h.vi : h.en}
                  </p>
                  {h.cmd && (
                    <pre className="mt-2 overflow-x-auto rounded-md bg-slate-900 px-3 py-2 text-xs text-green-300">
                      <code>{h.cmd}</code>
                    </pre>
                  )}
                </li>
              ))}
            </ol>
          </Block>

          <Block title={ui("examTips")} icon="💡">
            <ul className="space-y-2">
              {section.examTips.map((e, i) => (
                <li key={i} className="flex gap-2 rounded-lg bg-amber-50 p-3 text-sm text-slate-700">
                  <span>💡</span>
                  <span>{t(e)}</span>
                </li>
              ))}
            </ul>
          </Block>
        </div>
      )}

      {tab === "slides" && section.slideNotes && (
        <Block title={lang === "vi" ? "Bổ sung từ slide bài giảng" : "Extra notes from the slides"} icon="📑">
          <p className="mb-4 text-sm text-slate-500">
            {lang === "vi"
              ? "Những điểm có trong slide chính thức của khoá, kèm giải thích — bổ sung cho phần Học ở trên."
              : "Points from the official course slides, with explanations — complementing the Learn tab above."}
          </p>
          <div className="space-y-3">
            {section.slideNotes.map((n, i) => (
              <div key={i} className="rounded-lg border border-slate-100 bg-slate-50/60 p-4">
                <p className="font-bold text-brand-blue">
                  {i + 1}. {lang === "vi" ? n.topic.vi : n.topic.en}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                  {lang === "vi" ? n.detail.vi : n.detail.en}
                </p>
              </div>
            ))}
          </div>
        </Block>
      )}

      {tab === "scenarios" && section.scenarios && (
        <Block title={lang === "vi" ? "Tình huống luyện thi" : "Exam scenarios"} icon="🎯">
          <Scenarios scenarios={section.scenarios} />
        </Block>
      )}

      {tab === "mindmap" && (
        <Block title={ui("mindmap")} icon="🗺️">
          <p className="mb-3 text-sm text-slate-500">
            {lang === "vi" ? "Click vào nút tròn để mở/đóng nhánh." : "Click circles to expand/collapse branches."}
          </p>
          <Mindmap markdown={t(section.mindmap)} key={lang} />
        </Block>
      )}

      {tab === "comparison" && section.comparison && (
        <Block title={t(section.comparison.title)} icon="📊">
          <ComparisonTable table={section.comparison} />
        </Block>
      )}

      {tab === "quiz" && (
        <Block title={ui("quiz")} icon="❓">
          <Quiz questions={section.quiz} />
        </Block>
      )}

      {tab === "flashcards" && (
        <Block title={ui("flashcards")} icon="🃏">
          <Flashcards cards={section.flashcards} />
        </Block>
      )}
    </div>
  );
}

function Block({ title, icon, children }: { title: string; icon: string; children: React.ReactNode }) {
  return (
    <section className="card p-5">
      <h2 className="mb-3 flex items-center gap-2 text-lg font-bold text-slate-800">
        <span>{icon}</span>
        {title}
      </h2>
      {children}
    </section>
  );
}
