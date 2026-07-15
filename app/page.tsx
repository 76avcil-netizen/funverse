"use client";

import { motion } from "framer-motion";
import { MODULES } from "@/lib/modules";
import { ModuleCard } from "@/components/ModuleCard";
import { SurpriseButton } from "@/components/SurpriseButton";
import { QuoteOfDay } from "@/components/QuoteOfDay";
import { MiniLeaderboard } from "@/components/MiniLeaderboard";
import { DailyCounter } from "@/components/DailyCounter";
import { ParallaxHero } from "@/components/ParallaxHero";

export default function Home() {
  const featured = MODULES.filter((m) => m.featured);
  const trending = MODULES.filter((m) => m.trending);

  return (
    <main className="min-h-screen px-4 py-12 max-w-6xl mx-auto">
      {/* HERO (parallax) */}
      <ParallaxHero />

      <div className="grid md:grid-cols-3 gap-5 mb-12">
        <DailyCounter />
        <QuoteOfDay />
        <MiniLeaderboard />
      </div>

      {/* FEATURED */}
      <Section title="⭐ Featured Games" modules={featured} />
      {/* TRENDING */}
      <Section title="🔥 Trending" modules={trending} />
      {/* ALL */}
      <Section title="🎮 All Modules" modules={MODULES} />
    </main>
  );
}

function Section({ title, modules }: { title: string; modules: typeof MODULES }) {
  return (
    <section className="mb-12">
      <h2 className="text-2xl font-bold mb-5 text-white/90">{title}</h2>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {modules.map((m) => (
          <ModuleCard key={m.slug} mod={m} />
        ))}
      </div>
    </section>
  );
}
