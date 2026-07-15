"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { pick } from "@/utils/helpers";
import { useFunStore } from "@/store/useFunStore";

const WYR = [
  ["Sadece tatlı yemek", "Sadece tuzlu yemek"],
  ["Uçabilmek", "Görünmez olmak"],
  ["Geçmişe gitmek", "Geleceğe gitmek"],
  ["Süper zeka", "Süper güç"],
  ["Tek başına ada", "Kalabalık şehir"],
];

export default function WouldYouRather() {
  const [pair, setPair] = useState(() => pick(WYR));
  const registerGame = useFunStore((s) => s.registerGame);

  return (
    <div className="glass p-6 rounded-2xl max-w-md mx-auto text-center">
      <h2 className="text-2xl font-bold gradient-text mb-4">Would You Rather</h2>
      <div className="space-y-3">
        {pair.map((opt, i) => (
          <motion.button
            key={i}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="btn-fun w-full"
            onClick={() => registerGame("would-you-rather")}
          >
            {opt}
          </motion.button>
        ))}
      </div>
      <button
        className="btn-fun mt-4"
        onClick={() => setPair(pick(WYR))}
      >
        Sonraki soru 🔄
      </button>
    </div>
  );
}
