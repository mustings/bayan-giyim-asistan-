import { db, getDefaultUserId } from "../db";
import type { Profile } from "../types/profile";

interface ProfileRow {
  height_cm: number;
  body_type: string;
  skin_tone: string;
  hair_color: string;
  updated_at: string;
}

function toProfile(row: ProfileRow): Profile {
  return {
    heightCm: row.height_cm,
    bodyType: row.body_type as Profile["bodyType"],
    skinTone: row.skin_tone as Profile["skinTone"],
    hairColor: row.hair_color as Profile["hairColor"],
    updatedAt: row.updated_at,
  };
}

export function getCurrentProfile(): Profile | null {
  const userId = getDefaultUserId();
  const row = db
    .prepare(
      "SELECT height_cm, body_type, skin_tone, hair_color, updated_at FROM profiles WHERE user_id = ?"
    )
    .get(userId) as ProfileRow | undefined;

  return row ? toProfile(row) : null;
}

export function formatProfileContext(profile: Profile): string {
  return `${profile.heightCm} cm boy, ${profile.bodyType} vücut tipi, ${profile.skinTone} cilt tonu, ${profile.hairColor} saç rengi.`;
}
