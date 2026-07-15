"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { pick } from "@/utils/helpers";
import { useFunStore } from "@/store/useFunStore";

const PRIZES = [
  { label: "🍀 Şanslısın!", win: true },
  { label: "2 Puan", win: false },
  { label: "Boş", win: false },
  { label: "🎁 Hediye", win: true },
  { label: "5 Puan", win: false },
  { label: "Tekrar Dene", win: false },
  { label: "💎 Mücevher", win: true },
  { label: "1 Puan", win: false },
];

const SEG = 360 / PRIZES.length;

export default function WheelOfFortune() {
  const [rot, setRot] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState("Çevir!");
  const registerGame = useFunStore((s) => s.registerGame);
  const unlock = useFunStore((s) => s.unlockAchievement);

  function spin() {
    if (spinning) return;
    setSpinning(true);
    const turns = 5 + Math.floor(Math.random() * 3);
    const idx = Math.floor(Math.random() * PRIZES.length);
    const target = turns * 360 + (360 - (idx * SEG + SEG / 2));
    setRot(target);
    setTimeout(() => {
      const p = PRIZES[idx];
      setResult(p.label);
      registerGame("wheel-of-fortune");
      if (p.win) unlock({ id: "lucky", title: "Lucky Winner", description: "Win the Wheel", icon: "🍀" });
      setSpinning(false);
    }, 3200);
  }

  return (
    <div className="glass p-6 rounded-2xl max-w-md mx-auto text-center">
      <h2 className="text-2xl font-bold gradient-text mb-4">Wheel of Fortune</h2>
      <div className="relative w-56 h-56 mx-auto mb-4">
        <div
          className="absolute left-1/2 -translate-x-1/2 -top-1 text-3xl z-10"
          style={{ filter: "drop-shadow(0 0 6px #fff)" }}
        >
          ▼
        </div>
        <motion.div
          animate={{ rotate: rot }}
          transition={{ duration: 3.2, ease: "easeOut" }}
          className="w-full h-full rounded-full grid place-items-center text-3xl"
          style={{
            background:
              "conic-gradient(" +
              PRIZES.map(
                (_, i) =>
                  `${i % 2 ? "#7c3aed" : "#22d3ee"} ${i * SEG}deg ${(i + 1) * SEG}deg`
              ).join(",") +
              ")",
            boxShadow: "0 0 40px rgba(168,85,247,.5)",
          }}
        >
          <span className="text-white font-bold drop-shadow">🎡</span>
        </motion.div>
      </div>
      <p className="text-white/85 mb-4 text-lg">{result}</p>
      <button className="btn-fun" onClick={spin} disabled={spinning}>
        {spinning ? "Dönüyor..." : "Çevir 🎡"}
      </button>
    </div>
  );
}
