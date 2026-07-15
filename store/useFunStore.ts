"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Achievement, UserStats } from "@/types/module";

export interface Settings {
  soundEnabled: boolean;
  reducedMotion: boolean;
  animationSpeed: number; // 0.5x - 2x
  language: "en" | "tr";
}

interface FunState {
  nickname: string;
  avatar: string;
  stats: UserStats;
  achievements: Achievement[];
  settings: Settings;
  setNickname: (n: string) => void;
  setAvatar: (a: string) => void;
  registerClick: () => void;
  registerGame: (moduleSlug: string) => void;
  discoverModule: (slug: string) => void;
  unlockAchievement: (a: Achievement) => void;
  updateSettings: (s: Partial<Settings>) => void;
  resetAll: () => void;
}

const initialStats: UserStats = {
  totalClicks: 0,
  gamesPlayed: 0,
  modulesDiscovered: [],
  lastVisit: Date.now(),
  firstVisit: Date.now(),
};

const defaultSettings: Settings = {
  soundEnabled: true,
  reducedMotion: false,
  animationSpeed: 1,
  language: "en",
};

export const useFunStore = create<FunState>()(
  persist(
    (set, get) => ({
      nickname: "Guest",
      avatar: "🦊",
      stats: initialStats,
      achievements: [],
      settings: defaultSettings,

      setNickname: (n) => set({ nickname: n.slice(0, 24) || "Guest" }),
      setAvatar: (a) => set({ avatar: a }),

      registerClick: () =>
        set((s) => ({
          stats: { ...s.stats, totalClicks: s.stats.totalClicks + 1 },
        })),

      registerGame: (moduleSlug) => {
        const s = get();
        const newDiscovered = s.stats.modulesDiscovered.includes(moduleSlug)
          ? s.stats.modulesDiscovered
          : [...s.stats.modulesDiscovered, moduleSlug];
        set({
          stats: {
            ...s.stats,
            gamesPlayed: s.stats.gamesPlayed + 1,
            modulesDiscovered: newDiscovered,
            lastVisit: Date.now(),
          },
        });
      },

      discoverModule: (slug) => {
        const s = get();
        if (s.stats.modulesDiscovered.includes(slug)) return;
        set({
          stats: {
            ...s.stats,
            modulesDiscovered: [...s.stats.modulesDiscovered, slug],
          },
        });
      },

      unlockAchievement: (a) => {
        const s = get();
        if (s.achievements.some((x) => x.id === a.id)) return;
        set({ achievements: [...s.achievements, a] });
      },

      updateSettings: (s) =>
        set((state) => ({ settings: { ...state.settings, ...s } })),

      resetAll: () =>
        set({
          nickname: "Guest",
          avatar: "🦊",
          stats: { ...initialStats, firstVisit: get().stats.firstVisit },
          achievements: [],
          settings: defaultSettings,
        }),
    }),
    { name: "funverse-store" }
  )
);
