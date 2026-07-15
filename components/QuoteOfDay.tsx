"use client";

import { useQuery } from "@tanstack/react-query";

const QUOTES = [
  "Gülümse, bugünün tekrarı yok.",
  "Eğlence beyin için iyi bir egzersizdir.",
  "Küçük bir neşe büyük bir güne dönüşür.",
  "Hayatı fazla ciddiye alma, kaybetmek üzeresin.",
  "Bir dakika gülmek, sekiz saat uyku gibidir.",
  "Mutluluk bir seçimdir, sen seç.",
];

async function fetchQuote(): Promise<string> {
  // Local pool; backend entegrasyonu için hazır.
  return QUOTES[Math.floor(Math.random() * QUOTES.length)];
}

export function QuoteOfDay() {
  const { data } = useQuery({ queryKey: ["quote"], queryFn: fetchQuote });
  return (
    <div className="glass p-5 rounded-2xl">
      <p className="text-white/40 text-xs uppercase tracking-wide mb-2">Quote of the Day</p>
      <p className="text-lg italic text-white/90">“{data}”</p>
    </div>
  );
}
