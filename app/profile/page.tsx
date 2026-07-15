"use client";

import { motion } from "framer-motion";
import { useFunStore } from "@/store/useFunStore";
import { ACHIEVEMENTS } from "@/lib/achievements";

export default function ProfilePage() {
  const { nickname, avatar, stats, achievements, settings, setNickname, setAvatar, updateSettings, resetAll } =
    useFunStore();

  return (
    <main className="min-h-screen px-4 py-12 max-w-2xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass p-6 rounded-3xl">
        <h1 className="text-3xl font-bold gradient-text mb-6">Profil</h1>

        <div className="flex items-center gap-4 mb-6">
          <span className="text-5xl">{avatar}</span>
          <div className="flex-1">
            <input
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              className="glass px-3 py-2 rounded-xl w-full outline-none"
              placeholder="Nickname"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {["🦊", "🐱", "🐸", "👽", "🤖", "🐼", "🦄", "🐯"].map((a) => (
            <button
              key={a}
              onClick={() => setAvatar(a)}
              className={`text-3xl p-2 rounded-xl ${avatar === a ? "bg-white/15" : "hover:bg-white/5"}`}
            >
              {a}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3 mb-6">
          <Stat label="Toplam Tıklama" value={stats.totalClicks} />
          <Stat label="Oynanan Oyun" value={stats.gamesPlayed} />
          <Stat label="Keşfedilen Modül" value={stats.modulesDiscovered.length} />
          <Stat label="Kazanılan Başarım" value={achievements.length} />
        </div>

        <h2 className="font-bold text-white/80 mb-3">Ayarlar</h2>
        <div className="space-y-3 mb-6">
          <Toggle
            label="🔊 Ses"
            on={settings.soundEnabled}
            onToggle={() => updateSettings({ soundEnabled: !settings.soundEnabled })}
          />
          <Toggle
            label="🎬 Azaltılmış Hareket (Reduced Motion)"
            on={settings.reducedMotion}
            onToggle={() => updateSettings({ reducedMotion: !settings.reducedMotion })}
          />
          <div className="glass p-3 rounded-xl flex items-center justify-between">
            <span className="text-sm text-white/80">🐢 Animasyon Hızı: {settings.animationSpeed}x</span>
            <input
              type="range"
              min={0.5}
              max={2}
              step={0.5}
              value={settings.animationSpeed}
              onChange={(e) => updateSettings({ animationSpeed: parseFloat(e.target.value) })}
            />
          </div>
          <div className="glass p-3 rounded-xl flex items-center justify-between">
            <span className="text-sm text-white/80">🌐 Dil</span>
            <select
              value={settings.language}
              onChange={(e) => updateSettings({ language: e.target.value as "en" | "tr" })}
              className="glass px-2 py-1 rounded-lg outline-none"
            >
              <option value="en">English</option>
              <option value="tr">Türkçe</option>
            </select>
          </div>
        </div>

        <h2 className="font-bold text-white/80 mb-3">Başarımlar</h2>
        <div className="grid grid-cols-2 gap-2 mb-6">
          {ACHIEVEMENTS.map((a) => {
            const got = achievements.some((x) => x.id === a.id);
            return (
              <div
                key={a.id}
                className={`glass p-3 rounded-xl flex items-center gap-2 ${got ? "" : "opacity-40"}`}
              >
                <span className="text-2xl">{a.icon}</span>
                <div>
                  <p className="text-sm font-semibold">{a.title}</p>
                  <p className="text-xs text-white/50">{a.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        <button className="btn-fun" onClick={resetAll}>
          Her Şeyi Sıfırla 🔄
        </button>
      </motion.div>
    </main>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="glass p-3 rounded-xl text-center">
      <p className="text-2xl font-bold gradient-text">{value}</p>
      <p className="text-xs text-white/50">{label}</p>
    </div>
  );
}

function Toggle({ label, on, onToggle }: { label: string; on: boolean; onToggle: () => void }) {
  return (
    <div className="glass p-3 rounded-xl flex items-center justify-between">
      <span className="text-sm text-white/80">{label}</span>
      <button
        onClick={onToggle}
        className={`w-12 h-7 rounded-full transition-colors ${on ? "bg-cyan-500" : "bg-white/20"}`}
      >
        <span
          className={`block w-5 h-5 rounded-full bg-white transition-transform ${on ? "translate-x-6" : "translate-x-1"}`}
        />
      </button>
    </div>
  );
}
