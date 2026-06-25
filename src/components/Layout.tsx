import { NavLink, Outlet } from "react-router-dom";
import { useI18n } from "../i18n";

function LangToggle() {
  const { lang, setLang } = useI18n();
  return (
    <div className="flex items-center rounded-full border border-slate-200 bg-white p-0.5 text-xs font-bold">
      {(["vi", "en"] as const).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className={`rounded-full px-3 py-1 uppercase transition ${
            lang === l ? "bg-brand-blue text-white" : "text-slate-500 hover:text-slate-800"
          }`}
        >
          {l === "vi" ? "🇻🇳 VI" : "🇬🇧 EN"}
        </button>
      ))}
    </div>
  );
}

export default function Layout() {
  const { ui } = useI18n();
  const links: { to: string; key: Parameters<typeof ui>[0] }[] = [
    { to: "/", key: "dashboard" },
    { to: "/overview", key: "overview" },
    { to: "/sections", key: "sections" },
    { to: "/plan", key: "plan" },
    { to: "/map", key: "mindmapAll" },
  ];
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3">
          <NavLink to="/" className="flex items-center gap-2 font-extrabold text-slate-800">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-brand-blue to-brand-green text-white">
              ☁
            </span>
            <span className="hidden sm:inline">{ui("appTitle")}</span>
          </NavLink>
          <nav className="ml-auto flex items-center gap-1">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                    isActive ? "bg-blue-50 text-brand-blue" : "text-slate-600 hover:bg-slate-100"
                  }`
                }
              >
                {ui(l.key)}
              </NavLink>
            ))}
          </nav>
          <LangToggle />
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-6">
        <Outlet />
      </main>
      <footer className="mx-auto max-w-6xl px-4 py-8 text-center text-xs text-slate-400">
        Built for self-study · Based on in28Minutes GCP Professional Cloud Developer course
      </footer>
    </div>
  );
}
