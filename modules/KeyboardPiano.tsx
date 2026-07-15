"use client";

import { motion } from "framer-motion";
import { tone, PIANO_KEYS } from "@/lib/audio";
import { useFunStore } from "@/store/useFunStore";

export default function KeyboardPiano() {
  const registerGame = useFunStore((s) => s.registerGame);
  return (
    <div className="glass p-6 rounded-2xl max-w-lg mx-auto text-center">
      <h2 className="text-2xl font-bold gradient-text mb-4">🎹 Keyboard Piano</h2>
      <div className="flex gap-2 justify-center flex-wrap">
        {PIANO_KEYS.map((k) => (
          <motion.button
            key={k.note}
            whileTap={{ scale: 0.9, y: 4 }}
            onClick={() => {
              tone(k.freq, 0.5, "triangle", 0.1);
              registerGame("keyboard-piano");
            }}
            className="w-14 h-24 rounded-b-xl bg-gradient-to-b from-white/90 to-white/50 text-purple-900 font-bold shadow-lg"
          >
            {k.note}
          </motion.button>
        ))}
      </div>
      <p className="text-white/50 text-xs mt-3">Tuşlara tıkla ve çal 🎶</p>
    </div>
  );
}
