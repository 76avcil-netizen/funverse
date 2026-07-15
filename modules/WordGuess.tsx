"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { pick } from "@/utils/helpers";
import { useFunStore } from "@/store/useFunStore";

const WORDS = ["eğlence", "bulut", "robot", "mucize", "neşe", "renk", "hayal", "parıltı"];

export default function WordGuess() {
  const [word, setWord] = useState(() => pick(WORDS));
  const [guess, setGuess] = useState("");
  const [tries, setTries] = useState(6);
  const [msg, setMsg] = useState("");
  const registerGame = useFunStore((s) => s.registerGame);

  const masked = word
    .split("")
    .map((c) => (guess.toLowerCase().includes(c) ? c : "_"))
    .join(" ");

  function play() {
    const g = guess.toLowerCase();
    if (!g) return;
    if (word.includes(g)) {
      setMsg("Harf var! 👍");
      if (masked.replace(/ /g, "") === word) {
        setMsg("🎉 Bildin!");
        registerGame("word-guess");
        setWord(pick(WORDS));
        setTries(6);
      }
    } else {
      setTries((t) => t - 1);
      setMsg("Yok, hak düştü 💔");
    }
    setGuess("");
  }

  return (
    <div className="glass p-6 rounded-2xl max-w-md mx-auto text-center">
      <h2 className="text-2xl font-bold gradient-text mb-4">Word Guess</h2>
      <p className="text-3xl tracking-widest mb-3 font-mono">{masked}</p>
      <p className="text-white/60 text-sm mb-3">Kalan hak: {tries}</p>
      <input
        value={guess}
        onChange={(e) => setGuess(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && play()}
        maxLength={1}
        className="glass px-4 py-2 rounded-xl w-20 text-center outline-none"
        placeholder="?"
      />
      <div className="mt-3">
        <button className="btn-fun" onClick={play}>
          Tahmin
        </button>
      </div>
      <p className="text-white/70 mt-3">{msg}</p>
    </div>
  );
}
