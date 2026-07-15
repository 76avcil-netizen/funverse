"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useFunStore } from "@/store/useFunStore";

export default function GuessNumber() {
  const [target, setTarget] = useState(() => Math.floor(Math.random() * 100) + 1);
  const [guess, setGuess] = useState("");
  const [msg, setMsg] = useState("1-100 arası bir sayı tahmin et!");
  const registerGame = useFunStore((s) => s.registerGame);

  function play() {
    const g = parseInt(guess, 10);
    if (isNaN(g)) return setMsg("Geçerli bir sayı gir.");
    if (g === target) {
      setMsg(`🎉 Bildin! Cevap ${target} idi.`);
      registerGame("guess-number");
      setTarget(Math.floor(Math.random() * 100) + 1);
    } else if (g < target) setMsg("Daha büyük 🔼");
    else setMsg("Daha küçük 🔽");
    setGuess("");
  }

  return (
    <div className="glass p-6 rounded-2xl max-w-md mx-auto text-center">
      <h2 className="text-2xl font-bold gradient-text mb-3">Guess the Number</h2>
      <p className="mb-4 text-white/80">{msg}</p>
      <input
        value={guess}
        onChange={(e) => setGuess(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && play()}
        type="number"
        className="glass px-4 py-2 rounded-xl w-40 text-center outline-none"
        placeholder="?"
      />
      <div className="mt-4">
        <button className="btn-fun" onClick={play}>
          Tahmin Et
        </button>
      </div>
    </div>
  );
}
