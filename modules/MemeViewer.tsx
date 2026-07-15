"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { pick } from "@/utils/helpers";
import { useFunStore } from "@/store/useFunStore";

// Safe, self-contained meme captions (no external fetch -> no injection surface).
const MEMES = [
  { top: "WHEN THE CODE", bottom: "FINALLY COMPILES", emoji: "🎉" },
  { top: "MONDAY", bottom: "BE LIKE", emoji: "🧟" },
  { top: "ME", bottom: "AFTER COFFEE", emoji: "⚡" },
  { top: "DEPLOY DAY", bottom: "NO FEAR", emoji: "🔥" },
  { top: "BUG", bottom: "NOT TODAY", emoji: "🛡️" },
];

export default function MemeViewer() {
  const [m, setM] = useState(() => pick(MEMES));
  const registerGame = useFunStore((s) => s.registerGame);

  return (
    <div className="glass p-6 rounded-2xl max-w-md mx-auto text-center">
      <h2 className="text-2xl font-bold gradient-text mb-4">😹 Meme Viewer</h2>
      <motion.div
        key={m.top}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-gradient-to-br from-purple-700 to-fuchsia-700 rounded-2xl p-8 mb-4"
      >
        <div className="text-6xl mb-3">{m.emoji}</div>
        <p className="text-white font-black uppercase text-xl drop-shadow">{m.top}</p>
        <p className="text-white font-black uppercase text-xl drop-shadow">{m.bottom}</p>
      </motion.div>
      <button
        className="btn-fun"
        onClick={() => {
          setM(pick(MEMES));
          registerGame("meme-viewer");
        }}
      >
        Sonraki Meme 🔄
      </button>
    </div>
  );
}
