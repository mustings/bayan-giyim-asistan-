import { Router } from "express";
import { z } from "zod";
import { db, getDefaultUserId } from "../db";
import { BODY_TYPES, SKIN_TONES, HAIR_COLORS } from "../types/profile";
import { getCurrentProfile } from "../services/profileService";

export const profileRouter = Router();

const profileInputSchema = z.object({
  heightCm: z.number().int().min(100).max(230),
  bodyType: z.enum(BODY_TYPES),
  skinTone: z.enum(SKIN_TONES),
  hairColor: z.enum(HAIR_COLORS),
});

profileRouter.get("/profile", (_req, res) => {
  res.json(getCurrentProfile());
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

  res.json(getCurrentProfile());
});
