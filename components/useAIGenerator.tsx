"use client";

import { useCallback, useState } from "react";
import { motion } from "framer-motion";
import { getAIService, type AITask } from "@/services/ai";
import { useFunStore } from "@/store/useFunStore";

export function useAIGenerator(task: AITask, moduleSlug: string) {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const registerGame = useFunStore((s) => s.registerGame);

  const generate = useCallback(async () => {
    setLoading(true);
    try {
      const svc = getAIService();
      const out = await svc.generate(task);
      setText(out);
      registerGame(moduleSlug);
    } finally {
      setLoading(false);
    }
  }, [task, moduleSlug, registerGame]);

  return { text, loading, generate };
}

function AIBox({
  title,
  task,
  moduleSlug,
  placeholder,
  icon,
}: {
  title: string;
  task: AITask;
  moduleSlug: string;
  placeholder: string;
  icon: string;
}) {
  const { text, loading, generate } = useAIGenerator(task, moduleSlug);
  return (
    <div className="glass p-6 rounded-2xl max-w-md mx-auto text-center">
      <h2 className="text-2xl font-bold gradient-text mb-4">
        {icon} {title}
      </h2>
      <motion.p
        key={text}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-white/90 text-lg mb-5 min-h-[3rem]"
      >
        {text || placeholder}
      </motion.p>
      <button className="btn-fun" onClick={generate} disabled={loading}>
        {loading ? "Düşünüyor..." : "Üret ✨"}
      </button>
    </div>
  );
}

export function AIJoke() {
  return (
    <AIBox
      title="AI Joke"
      task="joke"
      moduleSlug="ai-joke"
      placeholder="AI'dan komik bir şey üret."
      icon="😂"
    />
  );
}

export function AIRoast() {
  return (
    <AIBox
      title="AI Roast"
      task="roast"
      moduleSlug="ai-roast"
      placeholder="Hazır mısın? 😈"
      icon="🔥"
    />
  );
}

export function AIStory() {
  return (
    <AIBox
      title="AI Story"
      task="story"
      moduleSlug="ai-story"
      placeholder="Kısa eğlenceli hikaye..."
      icon="📖"
    />
  );
}

export function AICompliment() {
  return (
    <AIBox
      title="AI Compliment"
      task="compliment"
      moduleSlug="ai-compliment"
      placeholder="Bir iltifat için tıkla 💖"
      icon="💖"
    />
  );
}
