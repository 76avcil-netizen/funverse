"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useFunStore } from "@/store/useFunStore";

const SAMPLE =
  "Eğlence, insanın kendi içindeki çocuğu özgür bıraktığı anın adıdır ve FunVerse tam olarak o kapıyı aralayan bir evrendir.";

export default function TypingSpeed() {
  const [text, setText] = useState("");
  const [start, setStart] = useState<number | null>(null);
  const [wpm, setWpm] = useState<number | null>(null);
  const registerGame = useFunStore((s) => s.registerGame);

  useEffect(() => {
    if (text.length === 1 && start === null) setStart(performance.now());
    if (text === SAMPLE && start !== null) {
      const mins = (performance.now() - start) / 60000;
      const words = SAMPLE.split(" ").length;
      setWpm(Math.round(words / mins));
      registerGame("typing-speed");
    }
  }, [text, start]);

  return (
    <div className="glass p-6 rounded-2xl max-w-lg mx-auto">
      <h2 className="text-2xl font-bold gradient-text mb-3">Typing Speed</h2>
      <p className="text-white/70 text-sm mb-3 bg-white/5 p-3 rounded-xl">{SAMPLE}</p>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={4}
        className="glass w-full p-3 rounded-xl outline-none resize-none text-white/90"
        placeholder="Buraya yaz..."
      />
      <p className="text-center mt-3 text-lg">
        {wpm ? `🚀 ${wpm} WPM` : "Yazmaya başla..."}
      </p>
    </div>
  );
}
