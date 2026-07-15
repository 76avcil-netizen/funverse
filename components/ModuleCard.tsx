"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { FunModule } from "@/types/module";

export function ModuleCard({ mod }: { mod: FunModule }) {
  return (
    <Link href={`/modules/${mod.slug}`}>
      <motion.div
        whileHover={{ y: -6 }}
        className={`glass-card bg-gradient-to-br ${mod.accent} h-full`}
      >
        <div className="text-4xl mb-3">{mod.icon}</div>
        <h3 className="font-bold text-lg">{mod.title}</h3>
        <p className="text-white/65 text-sm mt-1">{mod.description}</p>
      </motion.div>
    </Link>
  );
}
