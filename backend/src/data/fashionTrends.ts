import type { TrendEntry } from "../types/trend";

/**
 * Curated/statik ornek veri seti. Gercek zamanli/dogrulanmis moda
 * haftasi verisi degildir; genel sezonluk stil temalarini yansitir.
 * Canli bir veri kaynagina baglanmak ileride ayri bir faz olarak
 * degerlendirilebilir.
 */
export const FASHION_TRENDS: TrendEntry[] = [
  {
    id: "tr-ilkbahar-yaz",
    country: "Türkiye",
    season: "İlkbahar/Yaz",
    title: "Rahat ve Doğal Kumaşlar",
    description: "Keten ve pamuklu kumaşlar, oversize gömlekler, rahat kesimler ön planda.",
    colors: ["Bej", "Beyaz", "Toprak Tonları"],
    keyPieces: ["Keten gömlek", "Midi etek", "Hasır çanta"],
  },
  {
    id: "tr-sonbahar-kis",
    country: "Türkiye",
    season: "Sonbahar/Kış",
    title: "Katmanlı Şıklık",
    description: "Kazak üzerine blazer, uzun trençkot ve örgü dokular katmanlı kombinlerle öne çıkıyor.",
    colors: ["Kahverengi", "Hardal", "Bordo"],
    keyPieces: ["Trençkot", "Örgü kazak", "Diz üstü bot"],
  },
  {
    id: "fr-ilkbahar-yaz",
    country: "Fransa",
    season: "İlkbahar/Yaz",
    title: "Zamansız Parizyen Şıklığı",
    description: "Minimal kesimler, çizgili tişörtler ve klasik trençkotlarla sade ama etkili kombinler.",
    colors: ["Lacivert", "Beyaz", "Kırmızı"],
    keyPieces: ["Çizgili tişört", "Düz kesim pantolon", "Balerin ayakkabı"],
  },
  {
    id: "fr-sonbahar-kis",
    country: "Fransa",
    season: "Sonbahar/Kış",
    title: "Şık Monokrom",
    description: "Tek renk üzerine kurulu kombinler, kaliteli kumaşlar ve sade aksesuarlar.",
    colors: ["Siyah", "Gri", "Krem"],
    keyPieces: ["Blazer ceket", "Culotte pantolon", "Deri çanta"],
  },
  {
    id: "it-ilkbahar-yaz",
    country: "İtalya",
    season: "İlkbahar/Yaz",
    title: "Canlı Renkler ve Dokular",
    description: "Cesur renk kombinasyonları, ipek kumaşlar ve gösterişli aksesuarlar dikkat çekiyor.",
    colors: ["Turuncu", "Fuşya", "Sarı"],
    keyPieces: ["İpek elbise", "Platform sandalet", "Büyük güneş gözlüğü"],
  },
  {
    id: "it-sonbahar-kis",
    country: "İtalya",
    season: "Sonbahar/Kış",
    title: "Lüks Dokular",
    description: "Kadife, deri ve yün karışımı kumaşlarla zengin dokulu, gösterişli parçalar öne çıkıyor.",
    colors: ["Bordo", "Zümrüt Yeşili", "Siyah"],
    keyPieces: ["Kadife blazer", "Deri pantolon", "Topuklu bot"],
  },
  {
    id: "us-ilkbahar-yaz",
    country: "ABD",
    season: "İlkbahar/Yaz",
    title: "Rahat Sporty-Şık",
    description: "Spor giyimden ilham alan rahat kesimler, günlük şıklıkla birleşiyor.",
    colors: ["Beyaz", "Pastel Mavi", "Gri"],
    keyPieces: ["Crop sweatshirt", "Bol paça pantolon", "Spor ayakkabı"],
  },
  {
    id: "us-sonbahar-kis",
    country: "ABD",
    season: "Sonbahar/Kış",
    title: "Kalın Dış Giyim Odağı",
    description: "Oversize mont ve kabanlar, kalın atkılarla katmanlı kış şıklığı.",
    colors: ["Kahverengi", "Haki", "Siyah"],
    keyPieces: ["Oversize mont", "Kalın atkı", "Bot"],
  },
  {
    id: "uk-ilkbahar-yaz",
    country: "İngiltere",
    season: "İlkbahar/Yaz",
    title: "Klasik ile Modernin Buluşması",
    description: "İngiliz klasiklerinden ekose desenler, modern kesimlerle yeniden yorumlanıyor.",
    colors: ["Bej", "Lacivert", "Ekose Desenler"],
    keyPieces: ["Ekose etek", "Trençkot", "Loafer"],
  },
  {
    id: "uk-sonbahar-kis",
    country: "İngiltere",
    season: "Sonbahar/Kış",
    title: "Akademik Şıklık",
    description: "Yün bleser, pileli etek ve dizüstü çoraplarla akademik esintili kombinler.",
    colors: ["Kahverengi", "Bordo", "Yeşil"],
    keyPieces: ["Yün blazer", "Pileli etek", "Dizüstü çorap"],
  },
];
