"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { pick } from "@/utils/helpers";
import { useFunStore } from "@/store/useFunStore";

const TELLERS = [
  "Yıldızlar sana gülümsüyor — risk al, kazanacaksın.",
  "Geçmişin gölgesi uzun ama geleceğin parlak.",
  "Bir yabancı sana bugün hayat dersi verecek.",
  "Gizli bir yeteneğin bu hafta ortaya çıkacak.",
  "Sabır, senin için çalışan sessiz bir büyü.",
];

export default function FakeFortuneTeller() {
  const [text, setText] = useState("Kristal küreye bakıyorum...");
  const registerGame = useFunStore((s) => s.registerGame);

  return (
    <div className="glass p-6 rounded-2xl max-w-md mx-auto text-center">
      <h2 className="text-2xl font-bold gradient-text mb-4">🔮 Fake Fortune Teller</h2>
      <motion.div
        animate={{ rotate: [0, 8, -8, 0] }}
        transition={{ repeat: Infinity, duration: 4 }}
        className="text-6xl mb-4"
      >
        🔮
      </motion.div>
      <motion.p
        key={text}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-white/90 text-lg mb-5 min-h-[3rem]"
      >
        {text}
      </motion.p>
      <button
        className="btn-fun"
        onClick={() => {
          setText(pick(TELLERS));
          registerGame("fake-fortune-teller");
        }}
      >
        Falı Söyle ✨
      </button>
    </div>
  );
}
