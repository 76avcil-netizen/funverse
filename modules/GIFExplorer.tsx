"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { pick } from "@/utils/helpers";
import { useFunStore } from "@/store/useFunStore";

// Curated, safe GIF URLs (GIPHY public CDN). Swap with an API later if desired.
const GIFS = [
  "https://media.giphy.com/media/3o7TKtnuHOHHUjR38Y/giphy.gif",
  "https://media.giphy.com/media/26ufdipQqU2lhNA4g/giphy.gif",
  "https://media.giphy.com/media/13CoXDiaCcCoyk/giphy.gif",
  "https://media.giphy.com/media/111ebonMs90YLu/giphy.gif",
  "https://media.giphy.com/media/l0HlBO7eyXzSZkJri/giphy.gif",
];

export default function GIFExplorer() {
  const [src, setSrc] = useState(() => pick(GIFS));
  const [err, setErr] = useState(false);
  const registerGame = useFunStore((s) => s.registerGame);

  return (
    <div className="glass p-6 rounded-2xl max-w-md mx-auto text-center">
      <h2 className="text-2xl font-bold gradient-text mb-4">🎬 GIF Explorer</h2>
      <div className="bg-black/30 rounded-2xl p-4 mb-4 min-h-[160px] grid place-items-center">
        {err ? (
          <p className="text-white/50 text-sm">GIF yüklenemedi (çevrimdışı olabilirsin)</p>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <motion.img
            key={src}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            src={src}
            alt="fun gif"
            className="rounded-xl max-h-48"
            onError={() => setErr(true)}
          />
        )}
      </div>
      <button
        className="btn-fun"
        onClick={() => {
          setErr(false);
          setSrc(pick(GIFS));
          registerGame("gif-explorer");
        }}
      >
        Sonraki GIF 🔄
      </button>
    </div>
  );
}
