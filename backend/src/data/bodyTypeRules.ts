import type { BodyType } from "../types/profile";

export interface BodyTypeRule {
  clothingTitle: string;
  clothingTips: string[];
  accessoryTips: {
    kolye: string;
    canta: string;
    ayakkabi: string;
    sapka: string;
  };
}

export const BODY_TYPE_RULES: Record<BodyType, BodyTypeRule> = {
  "kum-saati": {
    clothingTitle: "Beli vurgulayan kesimler",
    clothingTips: [
      "Kemerli veya wrap (kruvaze) elbiseler",
      "Yüksek bel pantolon ve etekler",
      "Vücuda oturan, aşırı bol olmayan üstler",
    ],
    accessoryTips: {
      kolye: "Orta uzunlukta, dekolteyi tamamlayan kolyeler",
      canta: "Bel hizasında taşınan orta boy çantalar",
      ayakkabi: "İnce topuklu veya sivri burunlu ayakkabılar",
      sapka: "Baş formuna yakın oturan, dar kenarlı şapkalar",
    },
  },
  armut: {
    clothingTitle: "Üst gövdeyi öne çıkaran kesimler",
    clothingTips: [
      "Omuzları vurgulayan detaylı üstler (volan, dolgu omuz)",
      "A-line etek ve pantolonlar",
      "Koyu renk alt, açık renk/desenli üst kombinasyonu",
    ],
    accessoryTips: {
      kolye: "Dikkat çekici, statement kolyeler",
      canta: "Omuzda taşınan, üst gövdeye odak katan çantalar",
      ayakkabi: "Sade, koyu renk ayakkabılar",
      sapka: "Geniş kenarlı, karakterli şapkalar",
    },
  },
  elma: {
    clothingTitle: "Bel bölgesini rahatlatan, dikeyliği vurgulayan kesimler",
    clothingTips: [
      "V yaka veya derin yaka üstler",
      "Empire bel elbiseler",
      "Düz (straight) kesim pantolonlar",
    ],
    accessoryTips: {
      kolye: "Uzun, dikey hat yaratan kolyeler",
      canta: "Çapraz askılı, gövdeyi bölmeyen çantalar",
      ayakkabi: "Bacak boyunu uzatan sivri burunlu ayakkabılar",
      sapka: "Yukarı doğru hat veren, yüksek tepeli şapkalar",
    },
  },
  dikdortgen: {
    clothingTitle: "Kavis illüzyonu yaratan kesimler",
    clothingTips: [
      "Kemerle bel vurgusu yaratan parçalar",
      "Peplum kesim üstler",
      "Katmanlı ve dokulu kombinler",
    ],
    accessoryTips: {
      kolye: "Katmanlı, çok sıralı kolyeler",
      canta: "Yapılandırılmış, belirgin formlu çantalar",
      ayakkabi: "Bilek bantlı veya platform ayakkabılar",
      sapka: "Dokulu, hacimli şapkalar",
    },
  },
  "ters-ucgen": {
    clothingTitle: "Alt gövdeye hacim katan kesimler",
    clothingTips: [
      "İspanyol paça veya bol kesim pantolonlar",
      "Midi ve maxi etekler",
      "Sade, dikkat çekmeyen üstler",
    ],
    accessoryTips: {
      kolye: "İnce, sade kolyeler",
      canta: "Kalça hizasında duran, hacimli çantalar",
      ayakkabi: "Şeritli veya bilekten bağlanan sandaletler",
      sapka: "Sade, düz kenarlı şapkalar",
    },
  },
};
