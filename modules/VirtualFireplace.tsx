"use client";

import { useEffect, useRef } from "react";
import { useFunStore } from "@/store/useFunStore";

export default function VirtualFireplace() {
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
    const parts = Array.from({ length: 60 }, () => ({
      x: Math.random() * W,
      y: H,
      s: Math.random() * 2 + 1,
      life: Math.random(),
    }));

    function frame() {
      c.fillStyle = "rgba(10,5,2,0.25)";
      c.fillRect(0, 0, W, H);
      for (const p of parts) {
        p.y -= p.s;
        p.x += Math.sin(p.y / 20) * 0.5;
        p.life -= 0.01;
        if (p.y < 0 || p.life <= 0) {
          p.y = H;
          p.x = Math.random() * W;
          p.life = 1;
        }
        const t = p.life;
        c.fillStyle = `rgba(255,${100 + t * 100},20,${t})`;
        c.fillRect(p.x, p.y, 3, 3);
      }
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="glass p-6 rounded-2xl max-w-md mx-auto text-center">
      <h2 className="text-2xl font-bold gradient-text mb-4">🔥 Virtual Fireplace</h2>
      <canvas
        ref={ref}
        onClick={() => registerGame("virtual-fireplace")}
        className="w-full rounded-2xl bg-black/40 cursor-pointer"
      />
      <p className="text-white/50 text-xs mt-2">Dokun ve ateşi besle 🔥</p>
    </div>
  );
}
