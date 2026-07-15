"use client";

import { useQuery } from "@tanstack/react-query";
import type { LeaderboardEntry } from "@/types/module";
import { uid } from "@/utils/helpers";

async function fetchLeaderboard(): Promise<LeaderboardEntry[]> {
  try {
    const r = await fetch("/api/leaderboard");
    if (r.ok) return (await r.json()) as LeaderboardEntry[];
  } catch {
    /* ignore */
  }
  return [];
}

export default function LeaderboardPage() {
  const { data } = useQuery({ queryKey: ["leaderboard-full"], queryFn: fetchLeaderboard });
  const rows = data ?? [];

  return (
    <main className="min-h-screen px-4 py-12 max-w-2xl mx-auto">
      <div className="glass p-6 rounded-3xl">
        <h1 className="text-3xl font-bold gradient-text mb-6">🏆 Leaderboard</h1>
        {rows.length === 0 ? (
          <p className="text-white/60">Henüz skor yok. Oyna ve ilk sen ol!</p>
        ) : (
          <ol className="space-y-2">
            {rows.map((e, i) => (
              <li
                key={e.id}
                className="glass p-3 rounded-xl flex items-center justify-between"
              >
                <span className="text-white/80">
                  {i + 1}. {e.name}{" "}
                  <span className="text-white/40 text-xs">({e.module})</span>
                </span>
                <span className="font-bold gradient-text">{e.score}</span>
              </li>
            ))}
          </ol>
        )}
      </div>
    </main>
  );
}
