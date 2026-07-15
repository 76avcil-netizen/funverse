"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useFunStore } from "@/store/useFunStore";

const opts = ["✊", "✋", "✌️"];
const beats: Record<string, string> = { "✊": "✌️", "✋": "✊", "✌️": "✋" };

export default function RockPaperScissors() {
  const [you, setYou] = useState<string | null>(null);
  const [cpu, setCpu] = useState<string | null>(null);
  const [result, setResult] = useState("");
  const registerGame = useFunStore((s) => s.registerGame);

  function play(choice: string) {
    const c = opts[Math.floor(Math.random() * 3)];
    setYou(choice);
    setCpu(c);
    if (choice === c) setResult("Berabere 🤝");
    else if (beats[choice] === c) {
      setResult("Kazandın! 🎉");
      registerGame("rock-paper-scissors");
    } else setResult("Kaybettin 😢");
  }

  return (
    <div className="glass p-6 rounded-2xl max-w-md mx-auto text-center">
      <h2 className="text-2xl font-bold gradient-text mb-4">Rock Paper Scissors</h2>
      <div className="flex justify-center gap-3 text-4xl mb-4">
        {opts.map((o) => (
          <motion.button
            key={o}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
            className="btn-fun"
            onClick={() => play(o)}
          >
            {o}
          </motion.button>
        ))}
      </div>
      <p className="text-white/80">
        {you && cpu ? `${you} vs ${cpu} → ${result}` : "Birini seç!"}
      </p>
    </div>
  );
}
