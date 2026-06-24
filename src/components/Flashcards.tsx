import { useState } from "react";
import type { Flashcard } from "../types";
import { useI18n } from "../i18n";

export default function Flashcards({ cards }: { cards: Flashcard[] }) {
  const { t, ui } = useI18n();
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  if (cards.length === 0) return null;
  const card = cards[idx];

  const go = (d: number) => {
    setFlipped(false);
    setIdx((p) => (p + d + cards.length) % cards.length);
  };

  return (
    <div>
      <div className="mb-3 text-center text-sm text-slate-500">
        {idx + 1} / {cards.length}
      </div>
      <button
        onClick={() => setFlipped((f) => !f)}
        className="flex min-h-[180px] w-full flex-col items-center justify-center rounded-xl border-2 border-slate-200 bg-gradient-to-br from-white to-slate-50 p-6 text-center transition hover:border-brand-blue"
      >
        <span className={`mb-2 text-xs font-semibold uppercase ${flipped ? "text-brand-green" : "text-brand-blue"}`}>
          {flipped ? "↩ " + ui("flashcards") : "❓"}
        </span>
        <span className="text-lg font-semibold text-slate-800">{flipped ? t(card.back) : t(card.front)}</span>
        {!flipped && <span className="mt-3 text-xs text-slate-400">— {ui("flip")} —</span>}
      </button>
      <div className="mt-4 flex items-center justify-between">
        <button className="rounded-lg border px-4 py-2 text-sm font-medium hover:bg-slate-50" onClick={() => go(-1)}>
          ← {ui("prev")}
        </button>
        <button
          className="rounded-lg bg-brand-blue px-4 py-2 text-sm font-semibold text-white hover:bg-blue-600"
          onClick={() => setFlipped((f) => !f)}
        >
          {ui("flip")}
        </button>
        <button className="rounded-lg border px-4 py-2 text-sm font-medium hover:bg-slate-50" onClick={() => go(1)}>
          {ui("next")} →
        </button>
      </div>
    </div>
  );
}
