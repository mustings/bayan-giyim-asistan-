import type { HairColor } from "../types/profile";

export type MetalTone = "altin" | "gumus" | "ikisi-de";

export interface HairColorRule {
  metalTone: MetalTone;
  metalToneLabel: string;
  rimel: string;
}

export const HAIR_COLOR_RULES: Record<HairColor, HairColorRule> = {
  siyah: { metalTone: "gumus", metalToneLabel: "Gümüş / Beyaz Altın", rimel: "Siyah, yoğun formüller" },
  kahverengi: { metalTone: "altin", metalToneLabel: "Altın", rimel: "Kahverengi veya siyah" },
  sarisin: { metalTone: "altin", metalToneLabel: "Altın", rimel: "Kahverengi tonları" },
  kizil: { metalTone: "altin", metalToneLabel: "Altın / Rose Gold", rimel: "Kahverengi, bordo tonları" },
  "gri-beyaz": { metalTone: "gumus", metalToneLabel: "Gümüş / Platin", rimel: "Siyah, koyu gri" },
  diger: { metalTone: "ikisi-de", metalToneLabel: "Altın veya Gümüş", rimel: "Siyah veya kahverengi" },
};
