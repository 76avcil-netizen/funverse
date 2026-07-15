"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { pick } from "@/utils/helpers";
import { useFunStore } from "@/store/useFunStore";

const COMPLIMENTS = [
  "Bugün özellikle parlak görünüyorsun ✨",
  "Gülümsemen odayı aydınlatıyor 🌟",
  "Bu evren senin gibi birine daha iyi görünüyor 💫",
  "Düşünme şeklin gerçekten özgün 🧠",
  "Varlığın bir hediye 🎁",
  "Küçük şeylerde güzellik buluyorsun 🌸",
];

export default function RandomCompliment() {
  const [c, setC] = useState(pick(COMPLIMENTS));
  const registerGame = useFunStore((s) => s.registerGame);

  return (
    <div className="glass p-6 rounded-2xl max-w-md mx-auto text-center">
      <h2 className="text-2xl font-bold gradient-text mb-4">💖 Random Compliment</h2>
      <motion.p
        key={c}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="text-xl text-white/90 mb-5 min-h-[3rem]"
      >
        {c}
      </motion.p>
      <button
        className="btn-fun"
        onClick={() => {
          setC(pick(COMPLIMENTS));
          registerGame("random-compliment");
        }}
      >
        Bir İltifat Daha 💖
      </button>
    </div>
  );
}
