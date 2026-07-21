import type { DatabaseSync } from "node:sqlite";
import { generateSessionToken } from "./authService";

const SESSION_LIFETIME_DAYS = 7;

export interface SessionStore {
  create(userId: number): string;
  getUserId(token: string): number | null;
  remove(token: string): void;
}

export function createSessionStore(db: DatabaseSync): SessionStore {
  return {
    create(userId) {
      const token = generateSessionToken();
      db.prepare(
        `INSERT INTO sessions (token, user_id, expires_at)
         VALUES (?, ?, datetime('now', '+${SESSION_LIFETIME_DAYS} days'))`
      ).run(token, userId);
      return token;
    },
    getUserId(token) {
      const row = db
        .prepare("SELECT user_id FROM sessions WHERE token = ? AND expires_at > datetime('now')")
        .get(token) as { user_id: number } | undefined;
      return row ? row.user_id : null;
    },
    remove(token) {
      db.prepare("DELETE FROM sessions WHERE token = ?").run(token);
    },
  };
}
