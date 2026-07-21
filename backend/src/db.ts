import { DatabaseSync } from "node:sqlite";
import path from "node:path";
import fs from "node:fs";
import { initSchema } from "./schema";
import { createFavoriteStore } from "./services/favoriteService";

const DB_DIR = path.join(__dirname, "..", "db");
const DB_PATH = path.join(DB_DIR, "app.db");

if (!fs.existsSync(DB_DIR)) {
  fs.mkdirSync(DB_DIR, { recursive: true });
}

export const db = new DatabaseSync(DB_PATH);

initSchema(db);

export const favoriteStore = createFavoriteStore(db);

/**
 * Henuz kimlik dogrulama (auth) yok. Tek kullanicilik bu asamada,
 * ilk cagrida otomatik olusturulan sabit bir kullaniciya calisir.
 * Faz 8 (business modu) oncesi gercek auth ile degistirilecek.
 */
export function getDefaultUserId(): number {
  const existing = db
    .prepare("SELECT id FROM users ORDER BY id LIMIT 1")
    .get() as { id: number } | undefined;
  if (existing) return existing.id;

  const result = db
    .prepare("INSERT INTO users (email, password_hash) VALUES (?, ?)")
    .run("local@bayan-giyim-asistani.local", "no-auth-yet");
  return Number(result.lastInsertRowid);
}
