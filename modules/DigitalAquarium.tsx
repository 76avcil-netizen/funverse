"use client";

import { useEffect, useRef } from "react";
import { useFunStore } from "@/store/useFunStore";

export default function DigitalAquarium() {
  const ref = useRef<HTMLCanvasElement>(null);
  const registerGame = useFunStore((s) => s.registerGame);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const c = ctx;
    let raf = 0;
    const W = (canvas.width = 400);
    const H = (canvas.height = 260);
    const fish = Array.from({ length: 8 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 1.5,
      c: ["#f472b6", "#22d3ee", "#facc15", "#a855f7"][Math.floor(Math.random() * 4)],
    }));

    function frame() {
      c.fillStyle = "rgba(5,20,40,0.2)";
      c.fillRect(0, 0, W, H);
      for (const f of fish) {
        f.x += f.vx;
        if (f.x < 0) f.x = W;
        if (f.x > W) f.x = 0;
        f.y += Math.sin(f.x / 30) * 0.4;
        c.fillStyle = f.c;
        c.beginPath();
        c.ellipse(f.x, f.y, 10, 5, 0, 0, Math.PI * 2);
        c.fill();
        c.beginPath();
        c.moveTo(f.x - (f.vx > 0 ? 10 : -10), f.y);
        c.lineTo(f.x - (f.vx > 0 ? 18 : -18), f.y - 5);
        c.lineTo(f.x - (f.vx > 0 ? 18 : -18), f.y + 5);
        c.fill();
      }
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="glass p-6 rounded-2xl max-w-md mx-auto text-center">
      <h2 className="text-2xl font-bold gradient-text mb-4">🐠 Digital Aquarium</h2>
      <canvas ref={ref} className="w-full rounded-2xl bg-black/40" />
      <button className="btn-fun mt-3" onClick={() => registerGame("digital-aquarium")}>
        Balıkları Besle 🍞
      </button>
    </div>
  );
}
