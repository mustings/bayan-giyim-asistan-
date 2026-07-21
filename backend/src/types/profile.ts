export const BODY_TYPES = ["kum-saati", "armut", "elma", "dikdortgen", "ters-ucgen"] as const;
export const SKIN_TONES = ["acik", "orta", "bugday", "esmer"] as const;
export const HAIR_COLORS = ["siyah", "kahverengi", "sarisin", "kizil", "gri-beyaz", "diger"] as const;

export type BodyType = (typeof BODY_TYPES)[number];
export type SkinTone = (typeof SKIN_TONES)[number];
export type HairColor = (typeof HAIR_COLORS)[number];

export interface Profile {
  heightCm: number;
  bodyType: BodyType;
  skinTone: SkinTone;
  hairColor: HairColor;
  updatedAt: string;
}
