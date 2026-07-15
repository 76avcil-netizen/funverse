"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { pick } from "@/utils/helpers";
import { useFunStore } from "@/store/useFunStore";

const AVATARS = ["🦊", "🐱", "🐸", "👽", "🤖", "🐼", "🦄", "🐯", "🐙", "🦉", "🐲", "🦖", "🐝", "🦋", "🐺", "🐧"];

export default function RandomAvatar() {
  const [a, setA] = useState(() => pick(AVATARS));
  const registerGame = useFunStore((s) => s.registerGame);

  return (
    <div className="glass p-6 rounded-2xl max-w-md mx-auto text-center">
      <h2 className="text-2xl font-bold gradient-text mb-4">🎭 Random Avatar</h2>
      <motion.div
        key={a}
        initial={{ scale: 0.5, rotate: -20, opacity: 0 }}
        animate={{ scale: 1, rotate: 0, opacity: 1 }}
        className="text-8xl mb-4"
      >
        {a}
      </motion.div>
      <button
        className="btn-fun"
        onClick={() => {
          setA(pick(AVATARS));
          registerGame("random-avatar");
        }}
      >
        Yeni Avatar 🎲
      </button>
    </div>
  );
}
