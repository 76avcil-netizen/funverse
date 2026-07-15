"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { randomInt } from "@/utils/helpers";

const COLORS = ["#a855f7", "#22d3ee", "#f472b6", "#facc15", "#4ade80"];

function Confetto() {
  const x = randomInt(-200, 200);
  const rot = randomInt(0, 360);
  const color = COLORS[randomInt(0, COLORS.length - 1)];
  return (
    <motion.span
      initial={{ opacity: 1, y: 0, x: 0, rotate: 0 }}
      animate={{ opacity: 0, y: randomInt(200, 500), x, rotate: rot }}
      transition={{ duration: 1.4, ease: "easeOut" }}
      style={{
        position: "absolute",
        left: "50%",
        top: "40%",
        width: 10,
        height: 14,
        background: color,
        borderRadius: 2,
      }}
    />
  );
}

export default function ConfettiButton() {
  const [bursts, setBursts] = useState<number[]>([]);

  function boom() {
    const id = Date.now();
    setBursts((b) => [...b, id]);
    setTimeout(() => setBursts((b) => b.filter((x) => x !== id)), 1500);
  }

  return (
    <div className="glass p-6 rounded-2xl max-w-md mx-auto text-center relative overflow-hidden">
      <h2 className="text-2xl font-bold gradient-text mb-4">Confetti Button</h2>
      <p className="text-white/70 mb-5">Mutluluk anı 🎉</p>
      <button className="btn-fun text-lg" onClick={boom}>
        🎉 PATLAT 🎉
      </button>
      <AnimatePresence>
        {bursts.map((id) => (
          <span key={id} className="absolute inset-0 pointer-events-none">
            {Array.from({ length: 40 }).map((_, i) => (
              <Confetto key={i} />
            ))}
          </span>
        ))}
      </AnimatePresence>
    </div>
  );
}
