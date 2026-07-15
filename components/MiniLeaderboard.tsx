"use client";

import { useQuery } from "@tanstack/react-query";
import type { LeaderboardEntry } from "@/types/module";
import { uid } from "@/utils/helpers";

async function fetchLeaderboard(): Promise<LeaderboardEntry[]> {
  try {
    const r = await fetch("/api/leaderboard");
    if (r.ok) return (await r.json()) as LeaderboardEntry[];
  } catch {
    /* offline fallback */
  }
  // fallback: browser-local seed
  return [
    { id: uid(), name: "Nova", score: 980, module: "Wheel of Fortune", createdAt: Date.now() },
    { id: uid(), name: "Pixel", score: 740, module: "Guess Number", createdAt: Date.now() },
    { id: uid(), name: "Echo", score: 510, module: "RPS", createdAt: Date.now() },
  ];
}

export function MiniLeaderboard() {
  const { data } = useQuery({ queryKey: ["leaderboard"], queryFn: fetchLeaderboard });
  return (
    <div className="glass p-5 rounded-2xl">
      <p className="text-white/40 text-xs uppercase tracking-wide mb-3">Mini Leaderboard</p>
      <ul className="space-y-2">
        {(data ?? []).slice(0, 5).map((e, i) => (
          <li key={e.id} className="flex items-center justify-between text-sm">
            <span className="text-white/80">
              {i + 1}. {e.name}
            </span>
            <span className="text-white/50">{e.score}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
