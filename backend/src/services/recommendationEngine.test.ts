import { test } from "node:test";
import assert from "node:assert/strict";
import { buildRecommendation } from "./recommendationEngine";
import { BODY_TYPES, SKIN_TONES, HAIR_COLORS } from "../types/profile";
import { BODY_TYPE_RULES } from "../data/bodyTypeRules";
import { SKIN_TONE_RULES } from "../data/skinToneRules";
import { HAIR_COLOR_RULES } from "../data/hairColorRules";

test("ornek profil icin beklenen degerleri dondurur", () => {
  const result = buildRecommendation({
    bodyType: "kum-saati",
    skinTone: "acik",
    hairColor: "siyah",
  });

  assert.equal(result.giyim.title, BODY_TYPE_RULES["kum-saati"].clothingTitle);
  assert.deepEqual(result.giyim.tips, BODY_TYPE_RULES["kum-saati"].clothingTips);
  assert.equal(result.makyaj.ruj, SKIN_TONE_RULES["acik"].ruj);
  assert.equal(result.makyaj.oje, SKIN_TONE_RULES["acik"].oje);
  assert.equal(result.makyaj.rimel, HAIR_COLOR_RULES["siyah"].rimel);
  assert.equal(result.aksesuar.gozluk, SKIN_TONE_RULES["acik"].gozlukCercevesi);
  assert.equal(result.aksesuar.canta, BODY_TYPE_RULES["kum-saati"].accessoryTips.canta);
  assert.match(result.aksesuar.kupe, /Gümüş/);
  assert.deepEqual(result.renkPaleti.colors, SKIN_TONE_RULES["acik"].clothingColors);
});

test("farkli sac rengi metal tonunu degistirir", () => {
  const result = buildRecommendation({
    bodyType: "armut",
    skinTone: "esmer",
    hairColor: "sarisin",
  });

  assert.match(result.aksesuar.kupe, /Altın/);
  assert.match(result.aksesuar.yuzuk, /Altın/);
});

test("tum vucut tipleri icin bos olmayan giyim tavsiyesi uretir", () => {
  for (const bodyType of BODY_TYPES) {
    const result = buildRecommendation({ bodyType, skinTone: "orta", hairColor: "diger" });
    assert.ok(result.giyim.title.length > 0, `bodyType=${bodyType}`);
    assert.ok(result.giyim.tips.length > 0, `bodyType=${bodyType}`);
  }
});

test("tum cilt tonlari icin makyaj ve renk paleti tavsiyesi uretir", () => {
  for (const skinTone of SKIN_TONES) {
    const result = buildRecommendation({ bodyType: "elma", skinTone, hairColor: "diger" });
    assert.ok(result.makyaj.ruj.length > 0, `skinTone=${skinTone}`);
    assert.ok(result.makyaj.oje.length > 0, `skinTone=${skinTone}`);
    assert.ok(result.renkPaleti.colors.length > 0, `skinTone=${skinTone}`);
  }
});

test("tum sac renkleri icin metal tonu ve rimel tavsiyesi uretir", () => {
  for (const hairColor of HAIR_COLORS) {
    const result = buildRecommendation({ bodyType: "dikdortgen", skinTone: "bugday", hairColor });
    assert.ok(result.aksesuar.kupe.length > 0, `hairColor=${hairColor}`);
    assert.ok(result.makyaj.rimel.length > 0, `hairColor=${hairColor}`);
  }
});
