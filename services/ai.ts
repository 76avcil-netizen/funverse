// AI service layer — provider-agnostic.
// Ready for OpenAI / Gemini / Claude / local LLM.
// Reads keys from env (server-side only). No key => falls back to local canned content.

export type AIProvider = "openai" | "gemini" | "claude" | "local";

export type AITask =
  | "story"
  | "joke"
  | "roast"
  | "compliment"
  | "pickup"
  | "challenge"
  | "prompt";

// Turkish prompts per task so generated content fits the app's tone.
const PROMPTS: Record<AITask, string> = {
  story: "Çok kısa, eğlenceli ve cesur bir hikaye anlat. Türkçe, 2-3 cümle.",
  joke: "Çok kısa, eğlenceli bir espri yaz. Türkçe, 1 cümle.",
  roast: "Kullanıcıyı dostça ama komik şekilde 'roast' et (hafif şaka). Türkçe, 1-2 cümle.",
  compliment: "Samimi ve sıcak bir iltifat yaz. Türkçe, 1 cümle.",
  pickup: "Komik ve eğlenceli bir açılış cümlesi (pickup line) yaz. Türkçe, 1 cümle.",
  challenge: "Eğlenceli, yapılabilir küçük bir meydan okuma üret. Türkçe, 1 cümle.",
  prompt: "Yaratıcı bir yazma/yapma fikri ver. Türkçe, 1 cümle.",
};

const LOCAL_BANK: Record<AITask, string[]> = {
  story: [
    "Bir zamanlar, bulutların koyu olduğu ama modun açık olduğu bir kasabada küçük bir robot neşeyi arıyordu...",
  ],
  joke: ["Neden bilgisayarlar iyi şaka yapar? Çünkü byte'ları vardır!"],
  roast: ["Kodun çalışıyor ama benim gözlerim yanıyor."],
  compliment: ["Bugün özellikle parlak görünüyorsun ✨"],
  pickup: ["Sen FunVerse misin? Çünkü her tıklamada güzelleşiyorsun."],
  challenge: ["30 saniyede 10 balon patlat."],
  prompt: ["Gökyüzünde yüzen bir şehir hayal et ve anlat."],
};

export interface AIService {
  generate(task: AITask, opts?: { tone?: string }): Promise<string>;
}

class LocalAIService implements AIService {
  async generate(task: AITask): Promise<string> {
    const bank = LOCAL_BANK[task];
    return bank[Math.floor(Math.random() * bank.length)];
  }
}

class OpenAIService implements AIService {
  constructor(private key: string) {}
  async generate(task: AITask): Promise<string> {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${this.key}` },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: PROMPTS[task] }],
      }),
    });
    const data = await res.json();
    return data?.choices?.[0]?.message?.content?.trim() ?? "";
  }
}

class ClaudeService implements AIService {
  constructor(private key: string) {}
  async generate(task: AITask): Promise<string> {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": this.key,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-3-5-haiku-latest",
        max_tokens: 200,
        messages: [{ role: "user", content: PROMPTS[task] }],
      }),
    });
    const data = await res.json();
    return data?.content?.[0]?.text?.trim() ?? "";
  }
}

class GeminiService implements AIService {
  constructor(private key: string) {}
  async generate(task: AITask): Promise<string> {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${this.key}`;
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: PROMPTS[task] }] }],
        generationConfig: { maxOutputTokens: 200, temperature: 0.9 },
      }),
    });
    const data = await res.json();
    return data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ?? "";
  }
}

export function getAIService(): AIService {
  const openai = process.env.OPENAI_API_KEY;
  const gemini = process.env.GEMINI_API_KEY;
  const claude = process.env.CLAUDE_API_KEY;
  if (openai) return new OpenAIService(openai);
  if (claude) return new ClaudeService(claude);
  if (gemini) return new GeminiService(gemini);
  return new LocalAIService();
}
