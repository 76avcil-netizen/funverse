"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function DancingBanana() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center text-center px-4">
      <motion.div
        animate={{ rotate: [0, 20, -20, 20, 0] }}
        transition={{ repeat: Infinity, duration: 1.2 }}
        className="text-8xl"
      >
        🍌
      </motion.div>
      <h1 className="text-3xl font-bold gradient-text mt-6">Dans Eden Muz</h1>
      <p className="text-white/60 mt-2">Çok gizli, çok eğlenceli.</p>
      <Link href="/" className="btn-fun mt-8">
        ← Geri dön
      </Link>
    </main>
  );
}
