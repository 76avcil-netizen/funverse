import type { Achievement } from "@/types/module";

export const ACHIEVEMENTS: Achievement[] = [
  { id: "click100", title: "Click Master", description: "100 clicks", icon: "👆" },
  { id: "play10", title: "Player", description: "Play 10 games", icon: "🎮" },
  { id: "comeback", title: "Comeback", description: "Visit two days in a row", icon: "📅" },
  { id: "explorer", title: "Explorer", description: "Discover a hidden page", icon: "🗺️" },
  { id: "lucky", title: "Lucky Winner", description: "Win the Wheel of Fortune", icon: "🍀" },
  { id: "nightowl", title: "Night Owl", description: "Visit after midnight", icon: "🦉" },
  { id: "earlybird", title: "Early Bird", description: "Visit before 6am", icon: "🐦" },
];

export function checkAchievements(
  ctx: {
    totalClicks: number;
    gamesPlayed: number;
    lastVisit: number;
    firstVisit: number;
    hiddenFound: boolean;
    wonWheel: boolean;
  }
): Achievement[] {
  const unlocked: Achievement[] = [];
  const hour = new Date().getHours();
  if (ctx.totalClicks >= 100) unlocked.push(ACHIEVEMENTS[0]);
  if (ctx.gamesPlayed >= 10) unlocked.push(ACHIEVEMENTS[1]);
  const days =
    Math.abs(ctx.lastVisit - ctx.firstVisit) > 0 &&
    new Date(ctx.lastVisit).toDateString() !== new Date(ctx.firstVisit).toDateString();
  if (days) unlocked.push(ACHIEVEMENTS[2]);
  if (ctx.hiddenFound) unlocked.push(ACHIEVEMENTS[3]);
  if (ctx.wonWheel) unlocked.push(ACHIEVEMENTS[4]);
  if (hour >= 0 && hour < 6) unlocked.push(ACHIEVEMENTS[5]);
  if (hour >= 4 && hour < 6) unlocked.push(ACHIEVEMENTS[6]);
  return unlocked;
}
