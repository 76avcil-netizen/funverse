"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useFunStore } from "@/store/useFunStore";

export default function CoinFlip() {
  const [side, setSide] = useState<"Yazı" | "Tura">("Yazı");
  const [flipping, setFlipping] = useState(false);
  const registerGame = useFunStore((s) => s.registerGame);

  function flip() {
    if (flipping) return;
    setFlipping(true);
    setTimeout(() => {
      const r = Math.random() < 0.5 ? "Yazı" : "Tura";
      setSide(r);
      setFlipping(false);
      registerGame("coin-flip");
    }, 900);
  }

  return (
    <div className="glass p-6 rounded-2xl max-w-md mx-auto text-center">
      <h2 className="text-2xl font-bold gradient-text mb-4">Coin Flip</h2>
      <motion.div
        animate={flipping ? { rotateY: [0, 360, 720, 1080] } : {}}
        transition={{ duration: 0.9 }}
        style={{ transformStyle: "preserve-3d" }}
        className="mx-auto w-28 h-28 rounded-full bg-gradient-to-br from-yellow-300 to-amber-500 grid place-items-center text-3xl font-bold text-amber-900 shadow-lg mb-4"
      >
        🪙
      </motion.div>
      <p className="text-white/85 mb-4 text-xl">{side}</p>
      <button className="btn-fun" onClick={flip} disabled={flipping}>
        {flipping ? "Atılıyor..." : "Para At 🪙"}
      </button>
    </div>
  );
}
