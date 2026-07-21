import { DatabaseSync } from "node:sqlite";
import path from "node:path";
import fs from "node:fs";
import { initSchema } from "./schema";
import { createFavoriteStore } from "./services/favoriteService";
import { createSessionStore } from "./services/sessionStore";
import { createClientStore } from "./services/clientService";

const DB_DIR = path.join(__dirname, "..", "db");
const DB_PATH = path.join(DB_DIR, "app.db");

if (!fs.existsSync(DB_DIR)) {
  fs.mkdirSync(DB_DIR, { recursive: true });
}

export const db = new DatabaseSync(DB_PATH);

initSchema(db);

export const favoriteStore = createFavoriteStore(db);
export const sessionStore = createSessionStore(db);
export const clientStore = createClientStore(db);

/**
 * Bireysel (auth'suz) mod icin sabit bir "yerel kullanici" e-postasi.
 * Faz 8'de users tablosu gercek stilist hesaplariyla da paylasildigi
 * icin "ilk olusturulan kullanici" mantigi guvenli degildi; bu sabit
 * e-posta ile eslestirme, bireysel modun stilist kayitlarindan
 * etkilenmemesini garantiler.
 */
export const LOCAL_USER_EMAIL = "local@bayan-giyim-asistani.local";

export function getDefaultUserId(): number {
  const existing = db
    .prepare("SELECT id FROM users WHERE email = ?")
    .get(LOCAL_USER_EMAIL) as { id: number } | undefined;
  if (existing) return existing.id;

  const result = db
    .prepare("INSERT INTO users (email, password_hash) VALUES (?, ?)")
    .run(LOCAL_USER_EMAIL, "no-auth-yet");
  return Number(result.lastInsertRowid);
}
