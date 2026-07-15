"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useFunStore } from "@/store/useFunStore";

const COLS = 8;
const ROWS = 6;

export default function BubbleWrap() {
  const [popped, setPopped] = useState<boolean[]>(() => Array(COLS * ROWS).fill(false));
  const registerGame = useFunStore((s) => s.registerGame);

  function pop(i: number) {
    if (popped[i]) return;
    const next = [...popped];
    next[i] = true;
    setPopped(next);
    registerGame("bubble-wrap");
    if (next.every(Boolean)) setTimeout(() => setPopped(Array(COLS * ROWS).fill(false)), 500);
  }

  return (
    <div className="glass p-6 rounded-2xl max-w-md mx-auto text-center">
      <h2 className="text-2xl font-bold gradient-text mb-4">Stress Relief Bubble Wrap</h2>
      <p className="text-white/60 text-sm mb-4">Patlat 💥 (ses yok, sadece keyif)</p>
      <div
        className="grid gap-2 justify-center"
        style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)` }}
      >
        {popped.map((p, i) => (
          <motion.button
            key={i}
            whileTap={{ scale: 0.8 }}
            onClick={() => pop(i)}
            className={`w-10 h-10 rounded-full ${
              p ? "bg-white/5" : "bg-gradient-to-br from-cyan-300/70 to-blue-500/70 shadow-inner"
            }`}
            aria-label={p ? "patlatıldı" : "balon"}
          />
        ))}
      </div>
    </div>
  );
}
