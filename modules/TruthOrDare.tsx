"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { pick } from "@/utils/helpers";
import { useFunStore } from "@/store/useFunStore";

const TRUTHS = [
  "En komik anında ne oldu?",
  "Çocukken ne olmak istiyordun?",
  "En utanç verici şarkı hangisi?",
  "Bir süper gücün olsa ne olurdu?",
  "Telefonunda en son açtığın uyg ne?",
];
const DARES = [
  "30 saniye dans et 💃",
  "En sevdiğin hayvanın sesini çıkar 🐶",
  "Gözlerin kapalı bir şarkı mırıldan 🎵",
  "Bir tekerleme hızlıca söyle 🌀",
  "Komik bir yürüyüş yap 🚶",
];

export default function TruthOrDare() {
  const [mode, setMode] = useState<"truth" | "dare" | null>(null);
  const [text, setText] = useState("");
  const registerGame = useFunStore((s) => s.registerGame);

  function choose(m: "truth" | "dare") {
    setMode(m);
    setText(m === "truth" ? pick(TRUTHS) : pick(DARES));
    registerGame("truth-or-dare");
  }

  return (
    <div className="glass p-6 rounded-2xl max-w-md mx-auto text-center">
      <h2 className="text-2xl font-bold gradient-text mb-4">Truth or Dare</h2>
      <div className="flex gap-3 justify-center mb-4">
        <button className="btn-fun" onClick={() => choose("truth")}>
          💬 Truth
        </button>
        <button className="btn-fun" onClick={() => choose("dare")}>
          🔥 Dare
        </button>
      </div>
      {mode && (
        <motion.p
          key={text}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-lg text-white/90"
        >
          {text}
        </motion.p>
      )}
    </div>
  );
}
