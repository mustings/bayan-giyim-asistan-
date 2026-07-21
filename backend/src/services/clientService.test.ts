import { test } from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { initSchema } from "../schema";
import { createClientStore } from "./clientService";

function setup() {
  const db = new DatabaseSync(":memory:");
  initSchema(db);
  db.prepare("INSERT INTO users (id, email, password_hash) VALUES (1, 'stilistA@test.local', 'x')").run();
  db.prepare("INSERT INTO users (id, email, password_hash) VALUES (2, 'stilistB@test.local', 'x')").run();
  return createClientStore(db);
}

test("yeni musteri olusturulunca alanlar dogru kaydedilir", () => {
  const store = setup();
  const client = store.create(1, {
    displayName: "Ayşe Yılmaz",
    heightCm: 168,
    bodyType: "armut",
    skinTone: "bugday",
    hairColor: "kahverengi",
    notes: "Kışlık kombin tercih ediyor",
  });

  assert.equal(client.displayName, "Ayşe Yılmaz");
  assert.equal(client.heightCm, 168);
  assert.equal(client.notes, "Kışlık kombin tercih ediyor");
});

test("bos musteri listesi bos dizi dondurur", () => {
  const store = setup();
  assert.deepEqual(store.list(1), []);
});

test("musteri listesi sadece o stiliste ait kayitlari dondurur (izolasyon)", () => {
  const store = setup();
  store.create(1, { displayName: "Stilist A Musterisi" });
  store.create(2, { displayName: "Stilist B Musterisi" });

  const listA = store.list(1);
  const listB = store.list(2);

  assert.equal(listA.length, 1);
  assert.equal(listA[0].displayName, "Stilist A Musterisi");
  assert.equal(listB.length, 1);
  assert.equal(listB[0].displayName, "Stilist B Musterisi");
});

test("bir stilist digerinin musterisini get ile goremez", () => {
  const store = setup();
  const clientOfA = store.create(1, { displayName: "Stilist A Musterisi" });

  assert.equal(store.get(2, clientOfA.id), null);
  assert.notEqual(store.get(1, clientOfA.id), null);
});

test("bir stilist digerinin musterisini guncelleyemez", () => {
  const store = setup();
  const clientOfA = store.create(1, { displayName: "Orijinal Isim" });

  const result = store.update(2, clientOfA.id, { displayName: "Degistirilmis Isim" });
  assert.equal(result, null);

  const stillOriginal = store.get(1, clientOfA.id);
  assert.equal(stillOriginal?.displayName, "Orijinal Isim");
});

test("bir stilist digerinin musterisini silemez", () => {
  const store = setup();
  const clientOfA = store.create(1, { displayName: "Silinemeyecek Musteri" });

  const deleted = store.remove(2, clientOfA.id);
  assert.equal(deleted, false);
  assert.notEqual(store.get(1, clientOfA.id), null);
});

test("sahibi kendi musterisini gunceller ve siler", () => {
  const store = setup();
  const client = store.create(1, { displayName: "Ilk Isim" });

  const updated = store.update(1, client.id, { displayName: "Guncel Isim", heightCm: 170 });
  assert.equal(updated?.displayName, "Guncel Isim");
  assert.equal(updated?.heightCm, 170);

  const deleted = store.remove(1, client.id);
  assert.equal(deleted, true);
  assert.equal(store.get(1, client.id), null);
});
