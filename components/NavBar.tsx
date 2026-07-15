"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { KonamiWatcher } from "@/hooks/useKonami";

const links = [
  { href: "/", label: "🏠 Home" },
  { href: "/leaderboard", label: "🏆 Leaderboard" },
  { href: "/profile", label: "👤 Profile" },
];

export function NavBar() {
  const path = usePathname();
  return (
    <>
      <KonamiWatcher />
      <nav className="sticky top-0 z-20 glass m-3 rounded-2xl px-4 py-2 flex items-center justify-between">
        <Link href="/" className="font-black text-lg gradient-text">
          FunVerse
        </Link>
        <div className="flex gap-2">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`px-3 py-1 rounded-xl text-sm transition-colors ${
                path === l.href ? "bg-white/15 text-white" : "text-white/60 hover:text-white"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
}
