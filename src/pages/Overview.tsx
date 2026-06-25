import { Link } from "react-router-dom";
import { useI18n } from "../i18n";
import { CATALOG } from "../data/catalog";
import {
  LAYERS,
  SECURITY_SERVICES,
  BIG_QUESTIONS,
  FLOW,
  COMPUTE_PICKS,
  DB_PICKS,
  type OverviewService,
} from "../data/overview";

// Tra id section theo số thứ tự để tạo link.
const idByNum = (num?: string) => (num ? CATALOG.find((c) => c.number === num)?.id : undefined);

function ServiceChip({ s, badge }: { s: OverviewService; badge: string }) {
  const { lang } = useI18n();
  const id = idByNum(s.num);
  const inner = (
    <div className={`rounded-lg px-3 py-2 text-left transition ${badge}`}>
      <div className="flex items-center gap-1 font-semibold leading-tight">
        {s.name}
        {id && <span className="text-[10px] opacity-60">↗</span>}
      </div>
      <div className="mt-0.5 text-xs opacity-80">{lang === "vi" ? s.role.vi : s.role.en}</div>
    </div>
  );
  return id ? (
    <Link to={`/sections/${id}`} title={lang === "vi" ? "Mở section" : "Open section"}>
      {inner}
    </Link>
  ) : (
    inner
  );
}

export default function Overview() {
  const { lang } = useI18n();

  return (
    <div className="space-y-8">
      {/* Hero */}
      <div className="rounded-2xl bg-gradient-to-br from-brand-blue via-indigo-600 to-brand-green p-6 text-white">
        <h1 className="text-2xl font-extrabold sm:text-3xl">
          {lang === "vi" ? "Bức tranh tổng thể Google Cloud" : "The Google Cloud Big Picture"}
        </h1>
        <p className="mt-2 max-w-3xl text-white/90">
          {lang === "vi"
            ? "Trước khi đi vào chi tiết, hãy nắm bản đồ toàn cảnh: GCP về cơ bản là lời giải cho 4 câu hỏi. Hiểu 4 câu này, mọi dịch vụ sẽ vào đúng chỗ của nó."
            : "Before the details, grab the whole map: GCP is essentially the answer to 4 questions. Get these 4 and every service falls into place."}
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {BIG_QUESTIONS.map((q, i) => (
            <div key={i} className="rounded-xl bg-white/15 p-3 backdrop-blur">
              <div className="text-xl">{q.icon}</div>
              <div className="mt-1 font-bold">{lang === "vi" ? q.q.vi : q.q.en}</div>
              <div className="mt-1 text-xs text-white/85">{lang === "vi" ? q.a.vi : q.a.en}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Layered architecture */}
      <section>
        <h2 className="mb-1 text-xl font-bold text-slate-800">
          {lang === "vi" ? "🏛️ Kiến trúc theo tầng" : "🏛️ The layered architecture"}
        </h2>
        <p className="mb-4 text-sm text-slate-500">
          {lang === "vi"
            ? "Đọc từ dưới lên: Nền tảng đỡ mọi thứ → chọn nơi chạy code → lưu dữ liệu → kết nối → đóng gói giao hàng → giám sát. Bảo mật phủ lên tất cả. Bấm vào ô dịch vụ để mở bài học."
            : "Read bottom-up: Foundation holds everything → run code → store data → connect → ship → observe. Security wraps it all. Click a service to open its lesson."}
        </p>

        <div className="flex flex-col gap-3 lg:flex-row">
          {/* Security vertical band */}
          <div className="rounded-xl border-2 border-red-300 bg-red-50 p-4 lg:w-56 lg:shrink-0">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🔐</span>
              <div>
                <div className="font-bold text-red-800">{lang === "vi" ? "Bảo mật xuyên suốt" : "Security everywhere"}</div>
                <div className="text-xs text-red-700/80">
                  {lang === "vi" ? "Áp lên MỌI tầng" : "Applies to EVERY layer"}
                </div>
              </div>
            </div>
            <div className="mt-3 space-y-2">
              {SECURITY_SERVICES.map((s) => (
                <ServiceChip key={s.name} s={s} badge="bg-red-100 text-red-800 hover:bg-red-200" />
              ))}
            </div>
          </div>

          {/* Stacked layers */}
          <div className="flex flex-1 flex-col gap-3">
            {LAYERS.map((layer) => (
              <div key={layer.id} className={`rounded-xl border-2 p-4 ${layer.color}`}>
                <div className="flex flex-col gap-3 md:flex-row">
                  <div className="md:w-52 md:shrink-0">
                    <div className="flex items-center gap-2 font-bold text-slate-800">
                      <span className="text-xl">{layer.icon}</span>
                      {lang === "vi" ? layer.title.vi : layer.title.en}
                    </div>
                    <p className="mt-1 text-xs text-slate-600">{lang === "vi" ? layer.subtitle.vi : layer.subtitle.en}</p>
                  </div>
                  <div className="grid flex-1 gap-2 sm:grid-cols-2 xl:grid-cols-3">
                    {layer.services.map((s) => (
                      <ServiceChip key={s.name} s={s} badge={layer.badge} />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Typical flow */}
      <section className="card p-5">
        <h2 className="mb-1 text-xl font-bold text-slate-800">
          {lang === "vi" ? "🔄 Luồng làm việc điển hình" : "🔄 The typical developer flow"}
        </h2>
        <p className="mb-4 text-sm text-slate-500">
          {lang === "vi"
            ? "Một request/đời sống ứng dụng đi qua các mảnh ghép như thế này:"
            : "How a request / an app's life flows through the pieces:"}
        </p>
        <div className="flex flex-wrap items-stretch gap-2">
          {FLOW.map((step, i) => (
            <div key={i} className="flex items-stretch gap-2">
              <div className="flex w-36 flex-col rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="text-xl">{step.icon}</div>
                <div className="mt-1 text-sm font-bold text-slate-800">{lang === "vi" ? step.label.vi : step.label.en}</div>
                <div className="mt-0.5 text-xs text-slate-500">{lang === "vi" ? step.detail.vi : step.detail.en}</div>
              </div>
              {i < FLOW.length - 1 && <div className="flex items-center text-xl text-slate-300">→</div>}
            </div>
          ))}
        </div>
      </section>

      {/* Quick decisions */}
      <section className="grid gap-4 md:grid-cols-2">
        <div className="card p-5">
          <h3 className="mb-1 font-bold text-slate-800">
            {lang === "vi" ? "🏃 Chọn Compute nào?" : "🏃 Which Compute?"}
          </h3>
          <p className="mb-3 text-xs text-slate-500">
            {lang === "vi" ? "Nhiều kiểm soát (trái) ↔ ít vận hành (phải)" : "More control (left) ↔ less ops (right)"}
          </p>
          <div className="mb-3 flex items-center gap-1 text-[11px] font-semibold">
            <span className="rounded bg-sky-100 px-2 py-1 text-sky-700">Compute Engine</span>
            <span className="text-slate-300">›</span>
            <span className="rounded bg-purple-100 px-2 py-1 text-purple-700">GKE</span>
            <span className="text-slate-300">›</span>
            <span className="rounded bg-indigo-100 px-2 py-1 text-indigo-700">App Engine</span>
            <span className="text-slate-300">›</span>
            <span className="rounded bg-indigo-100 px-2 py-1 text-indigo-700">Cloud Run</span>
            <span className="text-slate-300">›</span>
            <span className="rounded bg-indigo-100 px-2 py-1 text-indigo-700">Functions</span>
          </div>
          <ul className="space-y-1.5 text-sm">
            {COMPUTE_PICKS.map((p, i) => (
              <li key={i} className="flex justify-between gap-3 border-b border-slate-100 pb-1.5">
                <span className="text-slate-600">{lang === "vi" ? p.when.vi : p.when.en}</span>
                <span className="shrink-0 font-semibold text-indigo-700">{lang === "vi" ? p.pick.vi : p.pick.en}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="card p-5">
          <h3 className="mb-1 font-bold text-slate-800">
            {lang === "vi" ? "💾 Chọn Database nào?" : "💾 Which Database?"}
          </h3>
          <p className="mb-3 text-xs text-slate-500">
            {lang === "vi" ? "Theo dạng dữ liệu, quy mô và nhu cầu" : "By data shape, scale and need"}
          </p>
          <ul className="space-y-1.5 text-sm">
            {DB_PICKS.map((p, i) => (
              <li key={i} className="flex justify-between gap-3 border-b border-slate-100 pb-1.5">
                <span className="text-slate-600">{lang === "vi" ? p.when.vi : p.when.en}</span>
                <span className="shrink-0 font-semibold text-amber-700">{lang === "vi" ? p.pick.vi : p.pick.en}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="flex flex-col items-center gap-3 rounded-2xl border border-slate-200 bg-white p-6 text-center">
        <p className="text-slate-700">
          {lang === "vi"
            ? "Đã nắm bức tranh tổng thể? Giờ đi sâu từng phần theo lộ trình 60 ngày."
            : "Got the big picture? Now go deep, section by section, with the 60-day plan."}
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          <Link to="/plan" className="rounded-lg bg-brand-blue px-4 py-2 font-semibold text-white hover:bg-blue-600">
            {lang === "vi" ? "Lộ trình 60 ngày →" : "60-Day Plan →"}
          </Link>
          <Link to="/map" className="rounded-lg border px-4 py-2 font-semibold text-slate-600 hover:bg-slate-50">
            {lang === "vi" ? "Sơ đồ tư duy toàn khoá" : "Full course mind map"}
          </Link>
          <Link to="/sections" className="rounded-lg border px-4 py-2 font-semibold text-slate-600 hover:bg-slate-50">
            {lang === "vi" ? "Tất cả các phần" : "All sections"}
          </Link>
        </div>
      </section>
    </div>
  );
}
