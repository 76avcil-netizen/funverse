"use client";

import { useEffect, useRef } from "react";
import { useFunStore } from "@/store/useFunStore";

export default function Fireworks() {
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
    const H = (canvas.height = 300);
    type P = { x: number; y: number; vx: number; vy: number; life: number; c: string };
    let parts: P[] = [];

    function burst() {
      const cx = W / 2 + (Math.random() - 0.5) * W * 0.6;
      const cy = H / 2 + (Math.random() - 0.5) * H * 0.4;
      const color = `hsl(${Math.floor(Math.random() * 360)},90%,60%)`;
      for (let i = 0; i < 40; i++) {
        const a = (Math.PI * 2 * i) / 40;
        const sp = Math.random() * 3 + 1;
        parts.push({ x: cx, y: cy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, c: color });
      }
    }
    burst();
    const timer = setInterval(burst, 900);

    function frame() {
      c.fillStyle = "rgba(5,2,15,0.2)";
      c.fillRect(0, 0, W, H);
      parts = parts.filter((p) => p.life > 0);
      for (const p of parts) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.03;
        p.life -= 0.012;
        c.fillStyle = p.c;
        c.globalAlpha = Math.max(0, p.life);
        c.fillRect(p.x, p.y, 2, 2);
      }
      c.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      clearInterval(timer);
    };
  }, []);

  return (
    <div className="glass p-6 rounded-2xl max-w-md mx-auto text-center">
      <h2 className="text-2xl font-bold gradient-text mb-4">🎆 Fireworks</h2>
      <canvas
        ref={ref}
        onClick={() => registerGame("fireworks")}
        className="w-full rounded-2xl bg-black/50 cursor-pointer"
      />
      <p className="text-white/50 text-xs mt-2">Tıkla ve havai fişek patlat 🎆</p>
    </div>
  );
}
