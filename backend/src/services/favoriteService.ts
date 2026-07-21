import type { DatabaseSync } from "node:sqlite";

export interface FavoriteStore {
  list(userId: number): string[];
  add(userId: number, trendId: string): void;
  remove(userId: number, trendId: string): void;
}

export function createFavoriteStore(db: DatabaseSync): FavoriteStore {
  return {
    list(userId) {
      const rows = db
        .prepare("SELECT trend_id FROM favorites WHERE user_id = ? ORDER BY created_at DESC")
        .all(userId) as { trend_id: string }[];
      return rows.map((row) => row.trend_id);
    },
    add(userId, trendId) {
      db.prepare("INSERT OR IGNORE INTO favorites (user_id, trend_id) VALUES (?, ?)").run(
        userId,
        trendId
      );
    },
    remove(userId, trendId) {
      db.prepare("DELETE FROM favorites WHERE user_id = ? AND trend_id = ?").run(userId, trendId);
    },
  };
}
