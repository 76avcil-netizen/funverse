"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { useFunStore } from "@/store/useFunStore";

const SEQ = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];

export function useKonami(onUnlock: () => void) {
  useEffect(() => {
    let i = 0;
    const handler = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (key === SEQ[i]) {
        i++;
        if (i === SEQ.length) {
          i = 0;
          onUnlock();
        }
      } else {
        i = key === SEQ[0] ? 1 : 0;
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onUnlock]);
}

export function KonamiWatcher() {
  const unlock = useFunStore((s) => s.unlockAchievement);
  useKonami(() => {
    unlock({ id: "explorer", title: "Explorer", description: "Secret found", icon: "🗺️" });
    if (typeof window !== "undefined") window.location.href = "/egg/duck";
  });
  return null;
}
