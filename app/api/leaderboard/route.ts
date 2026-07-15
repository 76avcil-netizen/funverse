import { NextRequest, NextResponse } from "next/server";
import { Database } from "@/lib/db";
import type { LeaderboardEntry } from "@/types/module";

// Rate limiting (in-memory, dev only)
const hits = new Map<string, number[]>();
function rateLimited(ip: string): boolean {
  const now = Date.now();
  const arr = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  arr.push(now);
  hits.set(ip, arr);
  return arr.length > 30;
}

export async function GET() {
  const db = new Database();
  const rows = db.topScores(10);
  return NextResponse.json(rows);
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") ?? "local";
  if (rateLimited(ip)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }
  const body = await req.json().catch(() => null);
  if (!body || typeof body.name !== "string" || typeof body.score !== "number") {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }
  const name = body.name.slice(0, 24);
  const score = Math.max(0, Math.min(1_000_000, Math.floor(body.score)));
  const entry: LeaderboardEntry = {
    id: Math.random().toString(36).slice(2, 10),
    name,
    score,
    module: String(body.module ?? "unknown").slice(0, 40),
    createdAt: Date.now(),
  };
  const db = new Database();
  db.insert(entry);
  return NextResponse.json(entry, { status: 201 });
}
