export const BODY_TYPES = ["kum-saati", "armut", "elma", "dikdortgen", "ters-ucgen"] as const;
export const SKIN_TONES = ["acik", "orta", "bugday", "esmer"] as const;
export const HAIR_COLORS = ["siyah", "kahverengi", "sarisin", "kizil", "gri-beyaz", "diger"] as const;

export type BodyType = (typeof BODY_TYPES)[number];
export type SkinTone = (typeof SKIN_TONES)[number];
export type HairColor = (typeof HAIR_COLORS)[number];

export const BODY_TYPE_LABELS: Record<BodyType, string> = {
  "kum-saati": "Kum Saati",
  armut: "Armut",
  elma: "Elma",
  dikdortgen: "Dikdörtgen",
  "ters-ucgen": "Ters Üçgen",
};

export const SKIN_TONE_LABELS: Record<SkinTone, string> = {
  acik: "Açık",
  orta: "Orta",
  bugday: "Buğday",
  esmer: "Esmer",
};

export const HAIR_COLOR_LABELS: Record<HairColor, string> = {
  siyah: "Siyah",
  kahverengi: "Kahverengi",
  sarisin: "Sarışın",
  kizil: "Kızıl",
  "gri-beyaz": "Gri / Beyaz",
  diger: "Diğer",
};

export interface Profile {
  heightCm: number;
  bodyType: BodyType;
  skinTone: SkinTone;
  hairColor: HairColor;
  updatedAt: string;
}

export type ProfileInput = Omit<Profile, "updatedAt">;
