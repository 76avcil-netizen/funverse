"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { pick } from "@/utils/helpers";
import { useFunStore } from "@/store/useFunStore";

const FACTS = [
  "Bir balinanın kalbi 600 kilo ağırlığında olabilir.",
  "Muzlar teknik olarak yumuşak meyveli bitkilerdir.",
  "Ahtapotların üç kalbi vardır.",
  "Bir gün 24 saatten fazla uzayabilir (artık saniye nedeniyle).",
  "Karıncalar dünyadaki tüm böcek kütlesinin %15-25'ini oluşturur.",
  "Deniz suyu ortalama 3.5% tuz içerir.",
  "Bir kedi günde 12-16 saat uyuyabilir.",
];

export default function RandomFact() {
  const [fact, setFact] = useState(pick(FACTS));
  const registerGame = useFunStore((s) => s.registerGame);

  return (
    <div className="glass p-6 rounded-2xl max-w-md mx-auto text-center">
      <h2 className="text-2xl font-bold gradient-text mb-4">Random Fact</h2>
      <motion.p
        key={fact}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-white/90 text-lg mb-5 min-h-[3rem]"
      >
        💡 {fact}
      </motion.p>
      <button
        className="btn-fun"
        onClick={() => {
          setFact(pick(FACTS));
          registerGame("random-fact");
        }}
      >
        Başka Bir Bilgi 🧠
      </button>
    </div>
  );
}
