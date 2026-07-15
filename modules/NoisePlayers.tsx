"use client";

import { useEffect, useRef, useState } from "react";
import { startNoise } from "@/lib/audio";
import { useFunStore } from "@/store/useFunStore";

function NoisePlayer({ title, filterFreq, gain, icon }: { title: string; filterFreq: number; gain: number; icon: string }) {
  const [on, setOn] = useState(false);
  const handle = useRef<{ stop: () => void } | null>(null);
  const registerGame = useFunStore((s) => s.registerGame);

  useEffect(() => {
    return () => handle.current?.stop();
  }, []);

  function toggle() {
    if (on) {
      handle.current?.stop();
      handle.current = null;
      setOn(false);
    } else {
      handle.current = startNoise(filterFreq, gain);
      setOn(true);
      registerGame("relaxation-sounds");
    }
  }

  return (
    <div className="glass p-6 rounded-2xl max-w-md mx-auto text-center">
      <h2 className="text-2xl font-bold gradient-text mb-2">
        {icon} {title}
      </h2>
      <p className="text-white/50 text-sm mb-4">Sentezlenmiş ortam sesi (dosya yok)</p>
      <button className={`btn-fun ${on ? "bg-green-500/50" : ""}`} onClick={toggle}>
        {on ? "Durdur ⏸️" : "Başlat ▶️"}
      </button>
    </div>
  );
}

export function RelaxationSounds() {
  return <NoisePlayer title="Relaxation Sounds" filterFreq={500} gain={0.03} icon="🌿" />;
}
export function RainSounds() {
  return <NoisePlayer title="Rain Sounds" filterFreq={1200} gain={0.05} icon="🌧️" />;
}
