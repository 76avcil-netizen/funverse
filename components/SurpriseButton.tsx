"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { MODULE_MAP, randomModule } from "@/lib/modules";
import { useFunStore } from "@/store/useFunStore";
import { pick } from "@/utils/helpers";

const EASTER = ["/egg/duck", "/egg/banana"];

export function SurpriseButton() {
  const router = useRouter();
  const registerClick = useFunStore((s) => s.registerClick);
  const last = useFunStore((s) => s.stats.modulesDiscovered.at(-1));

  function surprise() {
    registerClick();
    // 1% Rick Roll
    if (Math.random() < 0.01) {
      window.open("https://www.youtube.com/watch?v=dQw4w9WgXcQ", "_blank");
      return;
    }
    // 3% hidden page
    if (Math.random() < 0.03) {
      router.push(pick(EASTER));
      return;
    }
    const mod = randomModule(last);
    router.push(`/modules/${mod.slug}`);
  }

  return (
    <motion.button
      onClick={surprise}
      whileHover={{ scale: 1.08, rotate: [0, -3, 3, 0] }}
      whileTap={{ scale: 0.92 }}
      animate={{ y: [0, -10, 0] }}
      transition={{ y: { repeat: Infinity, duration: 4, ease: "easeInOut" } }}
      className="btn-fun text-xl px-10 py-6 rounded-full bg-gradient-to-br from-fuchsia-500 to-cyan-500 text-white font-extrabold shadow-[0_0_40px_rgba(168,85,247,0.6)]"
    >
      🎲 Surprise Me!
    </motion.button>
  );
}
