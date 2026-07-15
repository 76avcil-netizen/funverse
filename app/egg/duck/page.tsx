"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { KonamiWatcher } from "@/hooks/useKonami";

export default function FlyingDuck() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center text-center px-4">
      <KonamiWatcher />
      <motion.div
        animate={{ x: [-200, 200, -200], y: [0, -30, 0] }}
        transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
        className="text-8xl"
      >
        🦆
      </motion.div>
      <h1 className="text-3xl font-bold gradient-text mt-6">Gizli Sayfa: Uçan Ördek</h1>
      <p className="text-white/60 mt-2">Konami Code&apos;i buldun! 🎉</p>
      <Link href="/" className="btn-fun mt-8">
        ← Geri dön
      </Link>
    </main>
  );
}
