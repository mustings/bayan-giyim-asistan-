import type { DatabaseSync } from "node:sqlite";
import type { Client, ClientInput } from "../types/client";

interface ClientRow {
  id: number;
  display_name: string;
  height_cm: number | null;
  body_type: string | null;
  skin_tone: string | null;
  hair_color: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

function toClient(row: ClientRow): Client {
  return {
    id: row.id,
    displayName: row.display_name,
    heightCm: row.height_cm,
    bodyType: row.body_type as Client["bodyType"],
    skinTone: row.skin_tone as Client["skinTone"],
    hairColor: row.hair_color as Client["hairColor"],
    notes: row.notes,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export interface ClientStore {
  list(stylistUserId: number): Client[];
  get(stylistUserId: number, clientId: number): Client | null;
  create(stylistUserId: number, input: ClientInput): Client;
  update(stylistUserId: number, clientId: number, input: ClientInput): Client | null;
  remove(stylistUserId: number, clientId: number): boolean;
}

export function createClientStore(db: DatabaseSync): ClientStore {
  function getClient(stylistUserId: number, clientId: number): Client | null {
    const row = db
      .prepare(
        `SELECT id, display_name, height_cm, body_type, skin_tone, hair_color, notes, created_at, updated_at
         FROM clients WHERE stylist_user_id = ? AND id = ?`
      )
      .get(stylistUserId, clientId) as ClientRow | undefined;
    return row ? toClient(row) : null;
  }

  return {
    list(stylistUserId) {
      const rows = db
        .prepare(
          `SELECT id, display_name, height_cm, body_type, skin_tone, hair_color, notes, created_at, updated_at
           FROM clients WHERE stylist_user_id = ? ORDER BY created_at DESC`
        )
        .all(stylistUserId) as unknown as ClientRow[];
      return rows.map(toClient);
    },

    get: getClient,

    create(stylistUserId, input) {
      const result = db
        .prepare(
          `INSERT INTO clients (stylist_user_id, display_name, height_cm, body_type, skin_tone, hair_color, notes)
           VALUES (?, ?, ?, ?, ?, ?, ?)`
        )
        .run(
          stylistUserId,
          input.displayName,
          input.heightCm ?? null,
          input.bodyType ?? null,
          input.skinTone ?? null,
          input.hairColor ?? null,
          input.notes ?? null
        );
      return getClient(stylistUserId, Number(result.lastInsertRowid))!;
    },

    update(stylistUserId, clientId, input) {
      const existing = getClient(stylistUserId, clientId);
      if (!existing) return null;

      db.prepare(
        `UPDATE clients SET
           display_name = ?, height_cm = ?, body_type = ?, skin_tone = ?, hair_color = ?, notes = ?,
           updated_at = datetime('now')
         WHERE stylist_user_id = ? AND id = ?`
      ).run(
        input.displayName,
        input.heightCm ?? null,
        input.bodyType ?? null,
        input.skinTone ?? null,
        input.hairColor ?? null,
        input.notes ?? null,
        stylistUserId,
        clientId
      );

      return getClient(stylistUserId, clientId);
    },

    remove(stylistUserId, clientId) {
      const result = db
        .prepare("DELETE FROM clients WHERE stylist_user_id = ? AND id = ?")
        .run(stylistUserId, clientId);
      return result.changes > 0;
    },
  };
}
