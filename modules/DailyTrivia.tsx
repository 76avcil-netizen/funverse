"use client";

import { useState } from "react";
import { pick } from "@/utils/helpers";
import { useFunStore } from "@/store/useFunStore";

const TRIVIA = [
  { q: "İnsan vücudu kaç kemikten oluşur?", a: "206", opts: ["198", "206", "212"] },
  { q: "Hangisi güneş sisteminin en büyük gezegeni?", a: "Jüpiter", opts: ["Satürn", "Jüpiter", "Neptün"] },
  { q: "Su kaç derecede kaynar?", a: "100", opts: ["90", "100", "110"] },
  { q: "Hangisi bir programlama dili değildir?", a: "HTML", opts: ["Python", "HTML", "Rust"] },
  { q: "Dünya'nın uydusu nedir?", a: "Ay", opts: ["Mars", "Ay", "Venüs"] },
];

export default function DailyTrivia() {
  const [t, setT] = useState(() => pick(TRIVIA));
  const [choice, setChoice] = useState<string | null>(null);
  const registerGame = useFunStore((s) => s.registerGame);

  function next() {
    setT(pick(TRIVIA));
    setChoice(null);
  }

  return (
    <div className="glass p-6 rounded-2xl max-w-md mx-auto text-center">
      <h2 className="text-2xl font-bold gradient-text mb-4">🧠 Daily Trivia</h2>
      <p className="text-white/90 mb-4">{t.q}</p>
      <div className="space-y-2">
        {t.opts.map((o) => {
          const isAns = o === t.a;
          const isPick = o === choice;
          const bg = choice ? (isAns ? "bg-green-500/60" : isPick ? "bg-red-500/50" : "bg-white/5") : "bg-white/5 hover:bg-white/10";
          return (
            <button
              key={o}
              disabled={!!choice}
              onClick={() => {
                setChoice(o);
                registerGame("daily-trivia");
              }}
              className={`btn-fun w-full ${bg}`}
            >
              {o}
            </button>
          );
        })}
      </div>
      {choice && (
        <button className="btn-fun mt-4" onClick={next}>
          Sonraki Soru 🔄
        </button>
      )}
    </div>
  );
}
