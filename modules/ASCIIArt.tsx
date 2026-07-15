"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { pick } from "@/utils/helpers";
import { useFunStore } from "@/store/useFunStore";

const ART = [
  `  ╔════════════╗
  ║  FUNVERSE   ║
  ╚════════════╝`,
  `  ★ ★ ★
   ★ FUN ★
    ★ ★ ★`,
  `  ▟▙ ▟▙ ▟▙
   ▜▛ ▜▛ ▜▛
  play · smile`,
  `  /\\_/\\  
  ( o.o ) 
   > ^ <   meow`,
];

export default function ASCIIArt() {
  const [art, setArt] = useState(() => pick(ART));
  const registerGame = useFunStore((s) => s.registerGame);

  return (
    <div className="glass p-6 rounded-2xl max-w-md mx-auto text-center">
      <h2 className="text-2xl font-bold gradient-text mb-4">🎨 ASCII Art</h2>
      <motion.pre
        key={art}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-left inline-block text-cyan-300 text-sm whitespace-pre bg-black/30 p-4 rounded-xl mb-4"
      >
        {art}
      </motion.pre>
      <button
        className="btn-fun"
        onClick={() => {
          setArt(pick(ART));
          registerGame("ascii-art");
        }}
      >
        Yeni Sanat 🖌️
      </button>
    </div>
  );
}
