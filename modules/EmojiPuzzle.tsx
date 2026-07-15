"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { pick, shuffle } from "@/utils/helpers";
import { useFunStore } from "@/store/useFunStore";

const PUZZLES: { emoji: string; answer: string }[] = [
  { emoji: "🌞🔥🌊", answer: "güneş yanığı" },
  { emoji: "🐱📚", answer: "kedi kitabı" },
  { emoji: "⏰😴", answer: "uyku vakti" },
  { emoji: "💔🔧", answer: "kalp kırığı" },
  { emoji: "🍎💻", answer: "elma bilgisayar" },
  { emoji: "🌧️🎵", answer: "yağmur şarkısı" },
];

export default function EmojiPuzzle() {
  const [p, setP] = useState(() => pick(PUZZLES));
  const [guess, setGuess] = useState("");
  const [msg, setMsg] = useState("Bu emojiler neyi anlatıyor?");
  const registerGame = useFunStore((s) => s.registerGame);

  function check() {
    if (guess.trim().toLowerCase() === p.answer) {
      setMsg("🎉 Doğru!");
      registerGame("emoji-puzzle");
      setP(pick(PUZZLES));
    } else setMsg("Tekrar dene 🤔");
    setGuess("");
  }

  return (
    <div className="glass p-6 rounded-2xl max-w-md mx-auto text-center">
      <h2 className="text-2xl font-bold gradient-text mb-4">Emoji Puzzle</h2>
      <motion.div
        key={p.emoji}
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="text-6xl mb-4"
      >
        {p.emoji}
      </motion.div>
      <p className="text-white/70 mb-3">{msg}</p>
      <input
        value={guess}
        onChange={(e) => setGuess(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && check()}
        className="glass px-4 py-2 rounded-xl w-60 text-center outline-none"
        placeholder="cevap?"
      />
      <div className="mt-3">
        <button className="btn-fun" onClick={check}>
          Kontrol Et
        </button>
      </div>
    </div>
  );
}
