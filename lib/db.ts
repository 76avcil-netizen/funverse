import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import type { LeaderboardEntry } from "@/types/module";

/**
 * Dev: SQLite (node:sqlite, built-in, zero deps).
 * Prod: set DATABASE_URL=postgres://... and swap the adapter.
 * This thin wrapper keeps the rest of the app DB-agnostic.
 */
const DB_DIR = process.env.FUNVERSE_DB_DIR ?? ".data";
const DB_PATH = process.env.FUNVERSE_DB ?? `${DB_DIR}/funverse.sqlite`;

let _db: DatabaseSync | null = null;

function client(): DatabaseSync {
  if (_db) return _db;
  mkdirSync(DB_DIR, { recursive: true });
  const db = new DatabaseSync(DB_PATH);
  db.exec(`
    CREATE TABLE IF NOT EXISTS leaderboard (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      score INTEGER NOT NULL,
      module TEXT NOT NULL,
      created_at INTEGER NOT NULL
    );
  `);
  _db = db;
  return db;
}

export class Database {
  private db = client();

  insert(e: LeaderboardEntry): void {
    this.db.prepare(
      "INSERT INTO leaderboard (id, name, score, module, created_at) VALUES (?, ?, ?, ?, ?)"
    ).run(e.id, e.name, e.score, e.module, e.createdAt);
  }

  topScores(limit = 10): LeaderboardEntry[] {
    const rows = this.db
      .prepare("SELECT * FROM leaderboard ORDER BY score DESC LIMIT ?")
      .all(limit) as Array<Record<string, unknown>>;
    return rows.map((r) => ({
      id: String(r.id),
      name: String(r.name),
      score: Number(r.score),
      module: String(r.module),
      createdAt: Number(r.created_at),
    }));
  }
}
