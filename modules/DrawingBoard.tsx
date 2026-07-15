"use client";

import { useRef, useState } from "react";
import { useFunStore } from "@/store/useFunStore";

export default function DrawingBoard() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [color, setColor] = useState("#a855f7");
  const [size, setSize] = useState(4);
  const registerGame = useFunStore((s) => s.registerGame);
  const last = useRef<{ x: number; y: number } | null>(null);

  function pos(e: React.MouseEvent<HTMLCanvasElement>) {
    const c = ref.current!;
    const r = c.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) / r.width) * c.width,
      y: ((e.clientY - r.top) / r.height) * c.height,
    };
  }

  function down(e: React.MouseEvent<HTMLCanvasElement>) {
    last.current = pos(e);
    registerGame("drawing-board");
  }
  function move(e: React.MouseEvent<HTMLCanvasElement>) {
    if (!last.current) return;
    const c = ref.current!;
    const ctx = c.getContext("2d")!;
    const p = pos(e);
    ctx.strokeStyle = color;
    ctx.lineWidth = size;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(last.current.x, last.current.y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    last.current = p;
  }
  function up() {
    last.current = null;
  }

  function clear() {
    const c = ref.current!;
    c.getContext("2d")!.clearRect(0, 0, c.width, c.height);
  }

  return (
    <div className="glass p-6 rounded-2xl max-w-md mx-auto text-center">
      <h2 className="text-2xl font-bold gradient-text mb-4">✏️ Drawing Board</h2>
      <canvas
        ref={ref}
        width={400}
        height={300}
        onMouseDown={down}
        onMouseMove={move}
        onMouseUp={up}
        onMouseLeave={up}
        className="w-full rounded-xl bg-white/95 cursor-crosshair touch-none"
      />
      <div className="flex gap-3 items-center justify-center my-3">
        <input type="color" value={color} onChange={(e) => setColor(e.target.value)} className="w-10 h-10 rounded-lg bg-transparent border-0" />
        <input type="range" min={1} max={20} value={size} onChange={(e) => setSize(parseInt(e.target.value))} />
        <span className="text-white/60 text-sm">Fırça: {size}</span>
      </div>
      <button className="btn-fun" onClick={clear}>
        Temizle 🧽
      </button>
    </div>
  );
}
