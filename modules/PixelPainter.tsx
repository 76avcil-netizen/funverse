"use client";

import { useRef, useState } from "react";
import { useFunStore } from "@/store/useFunStore";

const COLORS = ["#a855f7", "#22d3ee", "#f472b6", "#facc15", "#4ade80", "#fff", "#000"];

export default function PixelPainter() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [color, setColor] = useState(COLORS[0]);
  const registerGame = useFunStore((s) => s.registerGame);
  const drawing = useRef(false);

  function paint(e: React.MouseEvent<HTMLCanvasElement>) {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const rect = c.getBoundingClientRect();
    const x = Math.floor(((e.clientX - rect.left) / rect.width) * 16);
    const y = Math.floor(((e.clientY - rect.top) / rect.height) * 16);
    ctx.fillStyle = color;
    ctx.fillRect(x * 25, y * 25, 25, 25);
    registerGame("pixel-painter");
  }

  function clear() {
    const c = ref.current;
    const ctx = c?.getContext("2d");
    if (c && ctx) ctx.clearRect(0, 0, c.width, c.height);
  }

  return (
    <div className="glass p-6 rounded-2xl max-w-md mx-auto text-center">
      <h2 className="text-2xl font-bold gradient-text mb-4">🟪 Pixel Painter</h2>
      <canvas
        ref={ref}
        width={400}
        height={400}
        onMouseDown={(e) => {
          drawing.current = true;
          paint(e);
        }}
        onMouseUp={() => (drawing.current = false)}
        onMouseMove={(e) => drawing.current && paint(e)}
        className="w-full rounded-xl bg-white/90 cursor-crosshair touch-none"
      />
      <div className="flex gap-2 justify-center my-3">
        {COLORS.map((c) => (
          <button
            key={c}
            onClick={() => setColor(c)}
            className="w-7 h-7 rounded-full border-2"
            style={{ background: c, borderColor: color === c ? "#fff" : "transparent" }}
          />
        ))}
      </div>
      <button className="btn-fun" onClick={clear}>
        Temizle 🧽
      </button>
    </div>
  );
}
