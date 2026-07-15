"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { shuffle } from "@/utils/helpers";
import { useFunStore } from "@/store/useFunStore";

const EMOJIS = ["🍎", "🍌", "🍇", "🍓", "🍑", "🍒", "🥝", "🍉"];

export default function MemoryCards() {
  const [deck, setDeck] = useState(() => {
    const pair = shuffle([...EMOJIS, ...EMOJIS]).map((e, i) => ({ id: i, e, open: false, matched: false }));
    return pair;
  });
  const [first, setFirst] = useState<number | null>(null);
  const [moves, setMoves] = useState(0);
  const registerGame = useFunStore((s) => s.registerGame);

  function flip(i: number) {
    if (deck[i].open || deck[i].matched) return;
    const next = deck.map((c) => (c.id === i ? { ...c, open: true } : c));
    if (first === null) {
      setDeck(next);
      setFirst(i);
      return;
    }
    if (first === i) return;
    setMoves((m) => m + 1);
    if (deck[first].e === next[i].e) {
      next[i].matched = next[first].matched = true;
      setDeck(next);
      setFirst(null);
      registerGame("memory-cards");
    } else {
      setDeck(next);
      setTimeout(() => {
        setDeck((d) => d.map((c) => (c.id === i || c.id === first ? { ...c, open: false } : c)));
        setFirst(null);
      }, 700);
    }
  }

  const won = deck.every((c) => c.matched);

  return (
    <div className="glass p-6 rounded-2xl max-w-md mx-auto text-center">
      <h2 className="text-2xl font-bold gradient-text mb-2">Memory Cards</h2>
      <p className="text-white/60 text-sm mb-4">Eşleştir · {moves} hamle {won && "🎉"}</p>
      <div className="grid grid-cols-4 gap-2">
        {deck.map((c) => (
          <motion.button
            key={c.id}
            whileTap={{ scale: 0.9 }}
            onClick={() => flip(c.id)}
            className={`aspect-square rounded-xl text-2xl grid place-items-center ${
              c.open || c.matched ? "bg-white/15" : "bg-white/5 hover:bg-white/10"
            }`}
          >
            {c.open || c.matched ? c.e : "?"}
          </motion.button>
        ))}
      </div>
      <button className="btn-fun mt-4" onClick={() => setDeck(shuffle([...EMOJIS, ...EMOJIS]).map((e, i) => ({ id: i, e, open: false, matched: false })))}>
        Yeniden 🔄
      </button>
    </div>
  );
}
