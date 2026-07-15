"use client";

import { useCallback } from "react";
import { useFunStore } from "@/store/useFunStore";

/**
 * Tiny UI sounds via Web Audio API — no audio files needed.
 * Sound is gated by the user's `soundEnabled` setting.
 */
let ctx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AC = window.AudioContext || (window as any).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  return ctx;
}

function beep(freq: number, dur = 0.08, type: OscillatorType = "sine", gain = 0.05) {
  const c = getCtx();
  if (!c) return;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  g.gain.value = gain;
  osc.connect(g);
  g.connect(c.destination);
  osc.start();
  g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + dur);
  osc.stop(c.currentTime + dur);
}

export function useSound() {
  const enabled = useFunStore((s) => s.settings.soundEnabled);

  const play = useCallback(
    (kind: "click" | "success" | "pop" | "confetti" | "error") => {
      if (!enabled) return;
      switch (kind) {
        case "click":
          beep(440, 0.05, "square", 0.03);
          break;
        case "success":
          beep(660, 0.08, "sine");
          setTimeout(() => beep(880, 0.1, "sine"), 80);
          break;
        case "pop":
          beep(900, 0.04, "triangle", 0.04);
          break;
        case "confetti":
          [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => beep(f, 0.12, "triangle"), i * 60));
          break;
        case "error":
          beep(160, 0.15, "sawtooth", 0.04);
          break;
      }
    },
    [enabled]
  );

  return play;
}
