import { Router } from "express";
import { z } from "zod";
import { db, getDefaultUserId } from "../db";

export const profileRouter = Router();

const BODY_TYPES = ["kum-saati", "armut", "elma", "dikdortgen", "ters-ucgen"] as const;
const SKIN_TONES = ["acik", "orta", "bugday", "esmer"] as const;
const HAIR_COLORS = ["siyah", "kahverengi", "sarisin", "kizil", "gri-beyaz", "diger"] as const;

const profileInputSchema = z.object({
  heightCm: z.number().int().min(100).max(230),
  bodyType: z.enum(BODY_TYPES),
  skinTone: z.enum(SKIN_TONES),
  hairColor: z.enum(HAIR_COLORS),
});

interface ProfileRow {
  height_cm: number;
  body_type: string;
  skin_tone: string;
  hair_color: string;
  updated_at: string;
}

function toApiShape(row: ProfileRow) {
  return {
    heightCm: row.height_cm,
    bodyType: row.body_type,
    skinTone: row.skin_tone,
    hairColor: row.hair_color,
    updatedAt: row.updated_at,
  };
}

profileRouter.get("/profile", (_req, res) => {
  const userId = getDefaultUserId();
  const row = db
    .prepare(
      "SELECT height_cm, body_type, skin_tone, hair_color, updated_at FROM profiles WHERE user_id = ?"
    )
    .get(userId) as ProfileRow | undefined;

  res.json(row ? toApiShape(row) : null);
});

profileRouter.put("/profile", (req, res) => {
  const parsed = profileInputSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Gecersiz profil verisi", details: parsed.error.issues });
    return;
  }

  const { heightCm, bodyType, skinTone, hairColor } = parsed.data;
  const userId = getDefaultUserId();

  db.prepare(
    `INSERT INTO profiles (user_id, height_cm, body_type, skin_tone, hair_color, updated_at)
     VALUES (?, ?, ?, ?, ?, datetime('now'))
     ON CONFLICT(user_id) DO UPDATE SET
       height_cm = excluded.height_cm,
       body_type = excluded.body_type,
       skin_tone = excluded.skin_tone,
       hair_color = excluded.hair_color,
       updated_at = datetime('now')`
  ).run(userId, heightCm, bodyType, skinTone, hairColor);

  const row = db
    .prepare(
      "SELECT height_cm, body_type, skin_tone, hair_color, updated_at FROM profiles WHERE user_id = ?"
    )
    .get(userId) as unknown as ProfileRow;

  res.json(toApiShape(row));
});
