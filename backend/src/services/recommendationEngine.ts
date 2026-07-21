import type { Profile } from "../types/profile";
import { BODY_TYPE_RULES } from "../data/bodyTypeRules";
import { SKIN_TONE_RULES } from "../data/skinToneRules";
import { HAIR_COLOR_RULES } from "../data/hairColorRules";

export interface Recommendation {
  giyim: {
    title: string;
    tips: string[];
  };
  aksesuar: {
    kolye: string;
    kupe: string;
    canta: string;
    ayakkabi: string;
    yuzuk: string;
    gozluk: string;
    sapka: string;
  };
  makyaj: {
    ruj: string;
    oje: string;
    rimel: string;
  };
  renkPaleti: {
    title: string;
    colors: string[];
  };
}

export function buildRecommendation(profile: Pick<Profile, "bodyType" | "skinTone" | "hairColor">): Recommendation {
  const bodyRule = BODY_TYPE_RULES[profile.bodyType];
  const skinRule = SKIN_TONE_RULES[profile.skinTone];
  const hairRule = HAIR_COLOR_RULES[profile.hairColor];

  const metalTip = `${hairRule.metalToneLabel} takılar saç renginizle uyumlu`;

  return {
    giyim: {
      title: bodyRule.clothingTitle,
      tips: bodyRule.clothingTips,
    },
    aksesuar: {
      kolye: bodyRule.accessoryTips.kolye,
      kupe: metalTip,
      canta: bodyRule.accessoryTips.canta,
      ayakkabi: bodyRule.accessoryTips.ayakkabi,
      yuzuk: metalTip,
      gozluk: skinRule.gozlukCercevesi,
      sapka: bodyRule.accessoryTips.sapka,
    },
    makyaj: {
      ruj: skinRule.ruj,
      oje: skinRule.oje,
      rimel: hairRule.rimel,
    },
    renkPaleti: {
      title: skinRule.paletteTitle,
      colors: skinRule.clothingColors,
    },
  };
}
