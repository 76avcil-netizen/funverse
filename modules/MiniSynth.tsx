"use client";

import { useState } from "react";
import { tone } from "@/lib/audio";
import { useFunStore } from "@/store/useFunStore";

const WAVES: OscillatorType[] = ["sine", "square", "sawtooth", "triangle"];

export default function MiniSynth() {
  const [wave, setWave] = useState<OscillatorType>("sine");
  const registerGame = useFunStore((s) => s.registerGame);

  function play(freq: number) {
    tone(freq, 0.6, wave, 0.1);
    registerGame("mini-synth");
  }

  return (
    <div className="glass p-6 rounded-2xl max-w-lg mx-auto text-center">
      <h2 className="text-2xl font-bold gradient-text mb-4">🎛️ Mini Synth</h2>
      <div className="flex gap-2 justify-center mb-4">
        {WAVES.map((w) => (
          <button
            key={w}
            onClick={() => setWave(w)}
            className={`btn-fun text-sm ${wave === w ? "bg-cyan-500/40" : ""}`}
          >
            {w}
          </button>
        ))}
      </div>
      <div className="flex gap-2 justify-center flex-wrap">
        {[196, 233, 262, 294, 349, 392, 440, 523].map((f) => (
          <button
            key={f}
            onClick={() => play(f)}
            className="btn-fun w-14 h-14 text-sm"
          >
            {f}
          </button>
        ))}
      </div>
    </div>
  );
}
