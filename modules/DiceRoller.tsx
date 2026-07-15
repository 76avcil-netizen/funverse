"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { randomInt } from "@/utils/helpers";
import { useFunStore } from "@/store/useFunStore";

const DICE = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];

export default function DiceRoller() {
  const [faces, setFaces] = useState<number[]>([0, 0]);
  const [rolling, setRolling] = useState(false);
  const registerGame = useFunStore((s) => s.registerGame);

  function roll() {
    if (rolling) return;
    setRolling(true);
    let ticks = 0;
    const iv = setInterval(() => {
      setFaces([randomInt(0, 5), randomInt(0, 5)]);
      if (++ticks > 10) {
        clearInterval(iv);
        setRolling(false);
        registerGame("dice-roller");
      }
    }, 60);
  }

  return (
    <div className="glass p-6 rounded-2xl max-w-md mx-auto text-center">
      <h2 className="text-2xl font-bold gradient-text mb-4">Dice Roller</h2>
      <div className="flex justify-center gap-6 text-7xl mb-4">
        <AnimatePresence mode="popLayout">
          <motion.span key={faces[0]} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }}>
            {DICE[faces[0]]}
          </motion.span>
          <motion.span key={faces[1]} initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }}>
            {DICE[faces[1]]}
          </motion.span>
        </AnimatePresence>
      </div>
      <p className="text-white/70 mb-4">Toplam: {faces[0] + faces[1] + 2}</p>
      <button className="btn-fun" onClick={roll} disabled={rolling}>
        {rolling ? "Atılıyor..." : "Zar At 🎲"}
      </button>
    </div>
  );
}
