"use client";

import { motion } from "framer-motion";
import { tone } from "@/lib/audio";
import { useFunStore } from "@/store/useFunStore";

const DRUMS = [
  { label: "Kick", freq: 80, type: "sine" as OscillatorType },
  { label: "Snare", freq: 220, type: "square" as OscillatorType },
  { label: "Hi-Hat", freq: 900, type: "triangle" as OscillatorType },
  { label: "Tom", freq: 140, type: "sawtooth" as OscillatorType },
];

export default function VirtualDrum() {
  const registerGame = useFunStore((s) => s.registerGame);
  return (
    <div className="glass p-6 rounded-2xl max-w-md mx-auto text-center">
      <h2 className="text-2xl font-bold gradient-text mb-4">🥁 Virtual Drum</h2>
      <div className="grid grid-cols-2 gap-3">
        {DRUMS.map((d) => (
          <motion.button
            key={d.label}
            whileTap={{ scale: 0.9 }}
            onClick={() => {
              tone(d.freq, d.label === "Kick" ? 0.3 : 0.12, d.type, 0.12);
              registerGame("virtual-drum");
            }}
            className="btn-fun text-lg py-8 bg-gradient-to-br from-rose-500/40 to-orange-500/30"
          >
            {d.label}
          </motion.button>
        ))}
      </div>
    </div>
  );
}
