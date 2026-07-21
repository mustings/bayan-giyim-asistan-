export const COUNTRIES = ["Türkiye", "Fransa", "İtalya", "ABD", "İngiltere"] as const;
export const SEASONS = ["İlkbahar/Yaz", "Sonbahar/Kış"] as const;

export type Country = (typeof COUNTRIES)[number];
export type Season = (typeof SEASONS)[number];

export interface TrendEntry {
  id: string;
  country: Country;
  season: Season;
  title: string;
  description: string;
  colors: string[];
  keyPieces: string[];
}
