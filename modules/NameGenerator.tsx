"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { pick } from "@/utils/helpers";
import { useFunStore } from "@/store/useFunStore";

const ADJ = ["Neşeli", "Gizemli", "Parlak", "Sessiz", "Cesur", "Uçan", "Mor", "Altın"];
const NOUN = ["Kedi", "Kartal", "Bulut", "Yıldız", "Deniz", "Rüzgar", "Ateş", "Ay"];

export default function NameGenerator() {
  const [name, setName] = useState(() => `${pick(ADJ)} ${pick(NOUN)}`);
  const registerGame = useFunStore((s) => s.registerGame);

  return (
    <div className="glass p-6 rounded-2xl max-w-md mx-auto text-center">
      <h2 className="text-2xl font-bold gradient-text mb-4">Name Generator</h2>
      <motion.p
        key={name}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="text-3xl font-bold gradient-text mb-5"
      >
        {name}
      </motion.p>
      <button
        className="btn-fun"
        onClick={() => {
          setName(`${pick(ADJ)} ${pick(NOUN)}`);
          registerGame("name-generator");
        }}
      >
        Yeni İsim ✨
      </button>
    </div>
  );
}
