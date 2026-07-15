"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { pick } from "@/utils/helpers";
import { useFunStore } from "@/store/useFunStore";

const JOKES = [
  "Bugün bulutlar düşük ama modum yüksek.",
  "Neden bilgisayarlar iyi dans eder? Çünkü Windows'ları var.",
  "Kedi klavyeye bastı: 'meow-del'in ne olduğunu bilir misin?Delete tuşu.",
  "Neden geliştirici bahçeye gitti? Çünkü root'a ihtiyacı vardı.",
  "Bir sayı sıfırla kavga etti: 'sen hiçbir şeysin!' Sıfır: 'ben her şeyin başıyım.'",
  "Optimist pompa: 'en azından çökmedik henüz.'",
  "Neden JavaScript partilere gider? Çünkü her yere girer (DOM).",
];

export default function RandomJoke() {
  const [joke, setJoke] = useState(pick(JOKES));
  const registerGame = useFunStore((s) => s.registerGame);

  return (
    <div className="glass p-6 rounded-2xl max-w-md mx-auto text-center">
      <h2 className="text-2xl font-bold gradient-text mb-4">Random Joke</h2>
      <motion.p
        key={joke}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-white/85 mb-5 min-h-[3rem] text-lg"
      >
        {joke}
      </motion.p>
      <button
        className="btn-fun"
        onClick={() => {
          setJoke(pick(JOKES));
          registerGame("random-joke");
        }}
      >
        Başka Bir Şaka 😂
      </button>
    </div>
  );
}
