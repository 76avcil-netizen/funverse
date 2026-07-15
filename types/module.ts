// Core type definitions for FunVerse modules and systems.

export type ModuleCategory =
  | "games"
  | "ai"
  | "sound"
  | "visual"
  | "social"
  | "creative";

export interface FunModule {
  /** URL-safe unique id, used for routing /modules/[slug] */
  slug: string;
  /** Display name shown in cards and headers */
  title: string;
  /** Short one-line description for cards */
  description: string;
  /** Emoji or icon key used in the UI */
  icon: string;
  category: ModuleCategory;
  /** Tailwind gradient classes for the card accent */
  accent: string;
  /** Marks featured modules shown on the home page */
  featured?: boolean;
  /** Marks trending modules (decorative) */
  trending?: boolean;
  /** React component rendered inside the module page */
  Component: React.ComponentType;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  score: number;
  module: string;
  createdAt: number;
}

export interface UserStats {
  totalClicks: number;
  gamesPlayed: number;
  modulesDiscovered: string[];
  lastVisit: number;
  firstVisit: number;
}
