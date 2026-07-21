import { test } from "node:test";
import assert from "node:assert/strict";
import { filterTrends } from "./trendService";
import { FASHION_TRENDS } from "../data/fashionTrends";
import { COUNTRIES, SEASONS } from "../types/trend";

test("filtre yokken tum trendleri dondurur", () => {
  const result = filterTrends(FASHION_TRENDS, {});
  assert.equal(result.length, FASHION_TRENDS.length);
});

test("sadece ulkeye gore filtreler", () => {
  const result = filterTrends(FASHION_TRENDS, { country: "Fransa" });
  assert.ok(result.length > 0);
  assert.ok(result.every((t) => t.country === "Fransa"));
});

test("sadece sezona gore filtreler", () => {
  const result = filterTrends(FASHION_TRENDS, { season: "İlkbahar/Yaz" });
  assert.ok(result.length > 0);
  assert.ok(result.every((t) => t.season === "İlkbahar/Yaz"));
});

test("ulke ve sezona gore birlikte filtreler", () => {
  const result = filterTrends(FASHION_TRENDS, { country: "İtalya", season: "Sonbahar/Kış" });
  assert.equal(result.length, 1);
  assert.equal(result[0].country, "İtalya");
  assert.equal(result[0].season, "Sonbahar/Kış");
});

test("eslesme yoksa bos dizi dondurur", () => {
  // Ayni ulke/sezon kombinasyonunda birden fazla veri olmadigi icin
  // capraz eslesmeyen bir kombinasyon bulunmuyor; bunun yerine olmayan bir
  // veri seti ile bos sonucu dogrulariz.
  const result = filterTrends([], { country: "Türkiye" });
  assert.equal(result.length, 0);
});

test("her ulke-sezon kombinasyonu icin tam olarak bir kayit var", () => {
  for (const country of COUNTRIES) {
    for (const season of SEASONS) {
      const result = filterTrends(FASHION_TRENDS, { country, season });
      assert.equal(result.length, 1, `${country} / ${season}`);
    }
  }
});
