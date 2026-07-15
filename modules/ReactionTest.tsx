"use client";

import { useState, useEffect, useRef } from "react";
import { useFunStore } from "@/store/useFunStore";

export default function ReactionTest() {
  const [state, setState] = useState<"wait" | "go" | "done">("wait");
  const [start, setStart] = useState(0);
  const [ms, setMs] = useState<number | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const registerGame = useFunStore((s) => s.registerGame);

  function begin() {
    setState("wait");
    setMs(null);
    const delay = 1000 + Math.random() * 3000;
    timer.current = setTimeout(() => {
      setState("go");
      setStart(performance.now());
    }, delay);
  }

  function click() {
    if (state === "wait") {
      clearTimeout(timer.current);
      setState("done");
      setMs(null);
    } else if (state === "go") {
      const r = Math.round(performance.now() - start);
      setMs(r);
      setState("done");
      registerGame("reaction-test");
    }
  }

  return (
    <div className="glass p-6 rounded-2xl max-w-md mx-auto text-center">
      <h2 className="text-2xl font-bold gradient-text mb-4">Reaction Speed</h2>
      <button
        onClick={state === "done" || state === "wait" ? begin : click}
        className={`w-full py-10 rounded-2xl font-bold text-xl transition-colors ${
          state === "go" ? "bg-green-500/80" : state === "wait" ? "bg-red-500/60" : "bg-white/10"
        }`}
      >
        {state === "wait" && "Yeşil olunca tıkla (bekle...)"}
        {state === "go" && "ŞİMDİ TIKLA!"}
        {state === "done" && (ms ? `⚡ ${ms}ms` : "Erken tıkladın! Tekrar")}
      </button>
      <p className="text-white/50 text-xs mt-3">Yeşil çıkana kadar bekle, sonra hızlı tıkla.</p>
    </div>
  );
}
