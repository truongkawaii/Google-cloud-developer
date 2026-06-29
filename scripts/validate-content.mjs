// Kiểm tra chất lượng dữ liệu section: thiếu en/vi, số lượng field, quiz hợp lệ, bảng so sánh đều cột.
// Chạy: node scripts/validate-content.mjs  (tự bundle TS bằng esbuild)
import { build } from "esbuild";
import { pathToFileURL } from "node:url";
import { writeFileSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

const entry = path.resolve("scripts/_validate-entry.ts");
writeFileSync(
  entry,
  `import { allSections } from "../src/data/sections/index";
   import { CATALOG } from "../src/data/catalog";
   globalThis.__DATA__ = { sections: allSections(), catalog: CATALOG };`
);

const out = path.join(mkdtempSync(path.join(tmpdir(), "val-")), "b.mjs");
await build({ entryPoints: [entry], bundle: true, format: "esm", outfile: out, logLevel: "error" });
await import(pathToFileURL(out).href);
rmSync(entry, { force: true }); // dọn file tạm để không lọt vào tsc

const { sections, catalog } = globalThis.__DATA__;
const issues = [];
const okBil = (b) => b && typeof b.en === "string" && b.en.trim() && typeof b.vi === "string" && b.vi.trim();

for (const s of sections) {
  const tag = `[${s.number}]`;
  if (!okBil(s.title)) issues.push(`${tag} title thiếu en/vi`);
  if (!okBil(s.summary)) issues.push(`${tag} summary thiếu en/vi`);
  if (s.simpleExplain && !okBil(s.simpleExplain)) issues.push(`${tag} simpleExplain thiếu en/vi`);
  if (s.deepDive) {
    for (const k of ["what", "why", "when", "how"]) if (!okBil(s.deepDive[k])) issues.push(`${tag} deepDive.${k} thiếu en/vi`);
    if (!s.deepDive.examples?.length) issues.push(`${tag} deepDive thiếu examples`);
    s.deepDive.examples?.forEach((e, i) => !okBil(e) && issues.push(`${tag} deepDive.example[${i}] thiếu en/vi`));
  }
  if (!s.objectives?.length || s.objectives.length < 3) issues.push(`${tag} objectives < 3 (${s.objectives?.length || 0})`);
  s.objectives?.forEach((o, i) => !okBil(o) && issues.push(`${tag} objective[${i}] thiếu en/vi`));
  if (!s.keyConcepts?.length || s.keyConcepts.length < 4) issues.push(`${tag} keyConcepts < 4 (${s.keyConcepts?.length || 0})`);
  s.keyConcepts?.forEach((k, i) => (!k.term || !k.en?.trim() || !k.vi?.trim()) && issues.push(`${tag} keyConcept[${i}] thiếu term/en/vi`));
  if (!s.handsOn?.length || s.handsOn.length < 3) issues.push(`${tag} handsOn < 3 (${s.handsOn?.length || 0})`);
  s.handsOn?.forEach((h, i) => (!h.en?.trim() || !h.vi?.trim()) && issues.push(`${tag} handsOn[${i}] thiếu en/vi`));
  if (!s.examTips?.length) issues.push(`${tag} thiếu examTips`);
  if (!okBil(s.mindmap)) issues.push(`${tag} mindmap thiếu en/vi`);
  else if (!s.mindmap.en.includes("#") || !s.mindmap.vi.includes("#")) issues.push(`${tag} mindmap (en/vi) không hợp lệ`);
  if (!s.quiz?.length || s.quiz.length < 3) issues.push(`${tag} quiz < 3 (${s.quiz?.length || 0})`);
  s.quiz?.forEach((q, i) => {
    if (!okBil(q.q)) issues.push(`${tag} quiz[${i}].q thiếu en/vi`);
    if (!Array.isArray(q.options) || q.options.length < 2) issues.push(`${tag} quiz[${i}] < 2 options`);
    if (typeof q.answer !== "number" || q.answer < 0 || q.answer >= (q.options?.length || 0)) issues.push(`${tag} quiz[${i}].answer ngoài phạm vi`);
    if (!okBil(q.explain)) issues.push(`${tag} quiz[${i}].explain thiếu en/vi`);
    q.options?.forEach((o, j) => !okBil(o) && issues.push(`${tag} quiz[${i}].option[${j}] thiếu en/vi`));
  });
  if (!s.flashcards?.length || s.flashcards.length < 4) issues.push(`${tag} flashcards < 4 (${s.flashcards?.length || 0})`);
  s.flashcards?.forEach((f, i) => (!okBil(f.front) || !okBil(f.back)) && issues.push(`${tag} flashcard[${i}] thiếu en/vi`));
  if (s.slideNotes) {
    if (!Array.isArray(s.slideNotes) || s.slideNotes.length === 0) issues.push(`${tag} slideNotes rỗng`);
    s.slideNotes?.forEach((n, i) => (!okBil(n.topic) || !okBil(n.detail)) && issues.push(`${tag} slideNote[${i}] thiếu topic/detail en-vi`));
  }
  if (s.scenarios) {
    if (!Array.isArray(s.scenarios) || s.scenarios.length === 0) issues.push(`${tag} scenarios rỗng`);
    s.scenarios?.forEach((sc, i) => (!okBil(sc.situation) || !okBil(sc.answer) || !okBil(sc.why)) && issues.push(`${tag} scenario[${i}] thiếu situation/answer/why en-vi`));
  }
  if (s.comparison) {
    const cols = s.comparison.columns?.length || 0;
    if (!okBil(s.comparison.title)) issues.push(`${tag} comparison.title thiếu en/vi`);
    s.comparison.rows?.forEach((r, i) => r.cells?.length !== cols && issues.push(`${tag} comparison row[${i}] số ô (${r.cells?.length}) != số cột (${cols})`));
  }
  // id phải khớp catalog
  if (!catalog.find((c) => c.id === s.id)) issues.push(`${tag} id "${s.id}" không có trong catalog`);
}

// Mọi section trong catalog phải có nội dung
const ids = new Set(sections.map((s) => s.id));
for (const c of catalog) if (!ids.has(c.id)) issues.push(`[${c.number}] catalog có nhưng THIẾU nội dung`);

const withComparison = sections.filter((s) => s.comparison).length;
const withSimple = sections.filter((s) => s.simpleExplain).length;
const withDeep = sections.filter((s) => s.deepDive).length;
console.log(`Có simpleExplain: ${withSimple}/${sections.length} | deepDive: ${withDeep}/${sections.length}`);
const withSlides = sections.filter((s) => s.slideNotes?.length).length;
const totalSlideNotes = sections.reduce((a, s) => a + (s.slideNotes?.length || 0), 0);
const withScenarios = sections.filter((s) => s.scenarios?.length).length;
const totalScenarios = sections.reduce((a, s) => a + (s.scenarios?.length || 0), 0);
console.log(`Sections: ${sections.length} | comparison: ${withComparison} | slideNotes: ${withSlides} (${totalSlideNotes}) | scenarios: ${withScenarios} (${totalScenarios})`);
console.log(`Tổng quiz: ${sections.reduce((a, s) => a + (s.quiz?.length || 0), 0)} | tổng flashcard: ${sections.reduce((a, s) => a + (s.flashcards?.length || 0), 0)}`);
if (issues.length === 0) {
  console.log("✅ Không phát hiện vấn đề. Dữ liệu hợp lệ.");
} else {
  console.log(`\n⚠️  ${issues.length} vấn đề:`);
  issues.forEach((i) => console.log("  - " + i));
  process.exit(1);
}
