"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useFunStore } from "@/store/useFunStore";

const ZEN = [
  "Nefes al... tut... bırak.",
  "Şu an buradasın. Yeter.",
  "Düşünceler geçer, sen kalırsın.",
  "Sessizlik bir cevaptır.",
  "Şimdiye odaklan.",
];

export default function ZenMode() {
  const [line, setLine] = useState(ZEN[0]);
  const registerGame = useFunStore((s) => s.registerGame);
  const [i, setI] = useState(0);

  function next() {
    const n = (i + 1) % ZEN.length;
    setI(n);
    setLine(ZEN[n]);
    registerGame("zen-mode");
  }

  return (
    <div className="glass p-10 rounded-3xl max-w-lg mx-auto text-center min-h-[320px] grid place-items-center bg-gradient-to-br from-slate-900/60 to-purple-900/40">
      <div>
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ repeat: Infinity, duration: 5 }}
          className="text-5xl mb-6"
        >
          🧘
        </motion.div>
        <motion.p
          key={line}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl text-white/80 font-light mb-8"
        >
          {line}
        </motion.p>
        <button className="btn-fun" onClick={next}>
          Derin Nefes 🌬️
        </button>
      </div>
    </div>
  );
}
