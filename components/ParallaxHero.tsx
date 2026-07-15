"use client";

import { motion } from "framer-motion";
import { useParallax } from "@/hooks/useParallax";
import { SurpriseButton } from "@/components/SurpriseButton";

export function ParallaxHero() {
  const ref = useParallax();
  return (
    <section ref={ref} className="relative text-center mb-14 overflow-hidden py-10">
      {/* parallax layers */}
      <div
        data-parallax="0.5"
        className="pointer-events-none absolute -top-20 left-1/4 text-[10rem] opacity-10 select-none"
      >
        🌀
      </div>
      <div
        data-parallax="0.3"
        className="pointer-events-none absolute top-10 right-1/4 text-8xl opacity-10 select-none"
      >
        ✨
      </div>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative text-6xl md:text-7xl font-black neon-text"
      >
        <span className="gradient-text">FunVerse</span>
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="relative text-white/70 text-lg md:text-xl mt-4"
      >
        Eğlence evrenine hoş geldin. Bir tık daha... 🌀
      </motion.p>
      <div className="relative mt-10 flex justify-center">
        <SurpriseButton />
      </div>
    </section>
  );
}
