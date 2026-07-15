"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { pick } from "@/utils/helpers";
import { useFunStore } from "@/store/useFunStore";

const FORTUNES = [
  "Bugün beklenmedik bir neşe kapını çalacak.",
  "Küçük bir cesaret, büyük bir macerayı başlatır.",
  "Yarınki sen, bugünkü kararlarına teşekkür edecek.",
  "Bir gülümseme, bir yolculuğun başlangıcıdır.",
  "Şans, hazır olanı sever.",
  "En karanlık an, şafaktan öncekidir.",
];

export default function FortuneCookie() {
  const [open, setOpen] = useState(false);
  const [fortune, setFortune] = useState("");
  const registerGame = useFunStore((s) => s.registerGame);

  function crack() {
    setOpen(true);
    setFortune(pick(FORTUNES));
    registerGame("fortune-cookie");
  }

  return (
    <div className="glass p-6 rounded-2xl max-w-md mx-auto text-center">
      <h2 className="text-2xl font-bold gradient-text mb-4">Fortune Cookie</h2>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={crack}
        className="text-7xl"
      >
        {open ? "🥠" : "🥠"}
      </motion.button>
      <p className="text-white/70 mt-4 mb-4 min-h-[3rem]">
        {open ? `📜 ${fortune}` : "Kurabiyeyi kır ve falını gör"}
      </p>
      {open && (
        <button className="btn-fun" onClick={() => { setOpen(false); }}>
          Yeni Kurabiye 🔄
        </button>
      )}
    </div>
  );
}
