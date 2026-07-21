import type { SkinTone } from "../types/profile";

export interface SkinToneRule {
  paletteTitle: string;
  clothingColors: string[];
  ruj: string;
  oje: string;
  gozlukCercevesi: string;
}

export const SKIN_TONE_RULES: Record<SkinTone, SkinToneRule> = {
  acik: {
    paletteTitle: "Soğuk ve pastel tonlar",
    clothingColors: ["Lacivert", "Gri", "Pudra Pembe", "Leylak"],
    ruj: "Şeftali ve pembe tonları",
    oje: "Açık pembe, mercan",
    gozlukCercevesi: "Gümüş, siyah veya şeffaf çerçeveler",
  },
  orta: {
    paletteTitle: "Sıcak, toprak tonları",
    clothingColors: ["Hardal", "Kahverengi", "Mercan", "Zeytin Yeşili"],
    ruj: "Kiremit ve nude tonları",
    oje: "Terracotta, taba",
    gozlukCercevesi: "Bakır, altın veya kaplumbağa desenli çerçeveler",
  },
  bugday: {
    paletteTitle: "Zengin, doygun tonlar",
    clothingColors: ["Zümrüt Yeşili", "Bordo", "Altın Sarısı", "Turuncu"],
    ruj: "Tuğla kırmızısı, terracotta",
    oje: "Bakır, hardal",
    gozlukCercevesi: "Altın veya kaplumbağa desenli çerçeveler",
  },
  esmer: {
    paletteTitle: "Canlı ve kontrastlı tonlar",
    clothingColors: ["Fuşya", "Kraliyet Mavisi", "Sarı", "Beyaz"],
    ruj: "Koyu kırmızı, bordo",
    oje: "Canlı kırmızı, mor",
    gozlukCercevesi: "Siyah veya beyaz altın çerçeveler",
  },
};
