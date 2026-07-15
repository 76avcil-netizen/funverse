"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { FunModule } from "@/types/module";
import { useFunStore } from "@/store/useFunStore";

export function ModuleShell({
  mod,
  children,
}: {
  mod: FunModule;
  children: React.ReactNode;
}) {
  const discover = useFunStore((s) => s.discoverModule);

  return (
    <main className="min-h-screen px-4 py-10 max-w-3xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`glass p-6 rounded-3xl bg-gradient-to-br ${mod.accent}`}
      >
        <Link href="/" className="text-white/60 text-sm hover:text-white">
          ← FunVerse
        </Link>
        <div className="flex items-center gap-3 mt-3 mb-6">
          <span className="text-4xl">{mod.icon}</span>
          <h1 className="text-3xl font-bold gradient-text">{mod.title}</h1>
        </div>
        {children}
      </motion.div>
      <p className="text-center text-white/40 text-xs mt-6">
        Modül keşfedildi: {discoverTo(mod.slug, discover)}
      </p>
    </main>
  );
}

function discoverTo(slug: string, discover: (s: string) => void) {
  // fire discover on render (client only)
  if (typeof window !== "undefined") discover(slug);
  return slug;
}
