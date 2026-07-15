"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { dayKey } from "@/utils/helpers";

function getDailyCount(): number {
  const k = dayKey();
  const raw = localStorage.getItem(`funverse:clicks:${k}`);
  return raw ? parseInt(raw, 10) : 0;
}

export function DailyCounter() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    setCount(getDailyCount());
    const onClk = () => {
      const k = dayKey();
      const n = getDailyCount() + 1;
      localStorage.setItem(`funverse:clicks:${k}`, String(n));
      setCount(n);
    };
    window.addEventListener("click", onClk);
    return () => window.removeEventListener("click", onClk);
  }, []);

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="glass p-5 rounded-2xl text-center"
    >
      <p className="text-white/40 text-xs uppercase tracking-wide">Daily Fun Counter</p>
      <p className="text-4xl font-extrabold gradient-text mt-1">{count}</p>
      <p className="text-white/50 text-xs mt-1">bugünkü tıklama</p>
    </motion.div>
  );
}
