"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { pick } from "@/utils/helpers";
import { useFunStore } from "@/store/useFunStore";

const ANSWERS = [
  "Kesinlikle.",
  "Elbette hayır.",
  "Belirsiz, sonra tekrar sor.",
  "İşaretler evet diyor.",
  "Pek emin değilim.",
  "Odaklan ve tekrar sor.",
  "Şüphe yok ki evet.",
  "Şu an söyleyemem.",
  "Kader buna gülümsüyor.",
  "Cevap sislerde gizli.",
];

export default function Magic8Ball() {
  const [answer, setAnswer] = useState("Soruyu düşün ve çalkala...");
  const [shake, setShake] = useState(false);
  const registerGame = useFunStore((s) => s.registerGame);

  function ask() {
    setShake(true);
    setTimeout(() => {
      setAnswer(pick(ANSWERS));
      setShake(false);
      registerGame("magic-8-ball");
    }, 600);
  }

  return (
    <div className="glass p-6 rounded-2xl max-w-md mx-auto text-center">
      <h2 className="text-2xl font-bold gradient-text mb-4">Magic 8 Ball</h2>
      <motion.div
        animate={shake ? { rotate: [0, -12, 12, -8, 8, 0] } : {}}
        transition={{ duration: 0.6 }}
        className="mx-auto w-32 h-32 rounded-full bg-gradient-to-br from-indigo-900 to-purple-700 grid place-items-center text-4xl shadow-lg mb-4"
      >
        🎱
      </motion.div>
      <p className="text-white/85 mb-4 min-h-[2rem]">{answer}</p>
      <button className="btn-fun" onClick={ask}>
        Çalkala 🔮
      </button>
    </div>
  );
}
