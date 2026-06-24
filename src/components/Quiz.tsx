import { useState } from "react";
import type { QuizQuestion } from "../types";
import { useI18n } from "../i18n";

export default function Quiz({ questions }: { questions: QuizQuestion[] }) {
  const { t, ui } = useI18n();
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [answeredThis, setAnsweredThis] = useState(false);

  if (questions.length === 0) return null;
  const q = questions[idx];

  if (done) {
    return (
      <div className="text-center py-8">
        <p className="text-lg font-semibold text-slate-600">{ui("yourScore")}</p>
        <p className="my-2 text-5xl font-extrabold text-brand-blue">
          {score}/{questions.length}
        </p>
        <button
          className="mt-4 rounded-lg bg-brand-blue px-5 py-2 font-semibold text-white hover:bg-blue-600"
          onClick={() => {
            setIdx(0);
            setPicked(null);
            setScore(0);
            setDone(false);
            setAnsweredThis(false);
          }}
        >
          {ui("restart")}
        </button>
      </div>
    );
  }

  const choose = (i: number) => {
    if (answeredThis) return;
    setPicked(i);
    setAnsweredThis(true);
    if (i === q.answer) setScore((s) => s + 1);
  };

  const next = () => {
    if (idx + 1 >= questions.length) {
      setDone(true);
      return;
    }
    setIdx((p) => p + 1);
    setPicked(null);
    setAnsweredThis(false);
  };

  return (
    <div>
      <div className="mb-3 flex items-center justify-between text-sm text-slate-500">
        <span>
          {idx + 1} / {questions.length}
        </span>
        <span className="font-semibold text-brand-green">{score} ✓</span>
      </div>
      <p className="mb-4 text-base font-semibold text-slate-800">{t(q.q)}</p>
      <div className="space-y-2">
        {q.options.map((opt, i) => {
          const isCorrect = i === q.answer;
          const isPicked = i === picked;
          let cls = "border-slate-200 hover:border-brand-blue hover:bg-blue-50";
          if (answeredThis && isCorrect) cls = "border-brand-green bg-green-50";
          else if (answeredThis && isPicked && !isCorrect) cls = "border-brand-red bg-red-50";
          return (
            <button
              key={i}
              onClick={() => choose(i)}
              disabled={answeredThis}
              className={`flex w-full items-center gap-3 rounded-lg border px-4 py-3 text-left text-sm transition ${cls}`}
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-bold">
                {String.fromCharCode(65 + i)}
              </span>
              <span>{t(opt)}</span>
            </button>
          );
        })}
      </div>
      {answeredThis && (
        <div className="mt-4 rounded-lg bg-slate-50 p-3 text-sm">
          <p className={`font-semibold ${picked === q.answer ? "text-brand-green" : "text-brand-red"}`}>
            {picked === q.answer ? ui("correct") : ui("incorrect")}
          </p>
          <p className="mt-1 text-slate-600">{t(q.explain)}</p>
          <button
            className="mt-3 rounded-lg bg-brand-blue px-4 py-1.5 text-sm font-semibold text-white hover:bg-blue-600"
            onClick={next}
          >
            {idx + 1 >= questions.length ? ui("yourScore") : ui("next")} →
          </button>
        </div>
      )}
    </div>
  );
}
