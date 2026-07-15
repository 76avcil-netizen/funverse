"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useFunStore } from "@/store/useFunStore";

function hsl(): string {
  return `hsl(${Math.floor(Math.random() * 360)}, 80%, 60%)`;
}

export default function ColorGenerator() {
  const [bg, setBg] = useState(hsl());
  const registerGame = useFunStore((s) => s.registerGame);

  return (
    <div className="glass p-6 rounded-2xl max-w-md mx-auto text-center">
      <h2 className="text-2xl font-bold gradient-text mb-4">Color Generator</h2>
      <motion.div
        animate={{ backgroundColor: bg }}
        className="w-full h-40 rounded-2xl mb-4 grid place-items-center text-white font-mono"
      >
        {bg}
      </motion.div>
      <button
        className="btn-fun"
        onClick={() => {
          setBg(hsl());
          registerGame("color-generator");
        }}
      >
        Yeni Renk 🎨
      </button>
    </div>
  );
}
