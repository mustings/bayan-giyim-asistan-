import { test } from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { initSchema } from "../schema";
import { createFavoriteStore } from "./favoriteService";

function setup() {
  const db = new DatabaseSync(":memory:");
  initSchema(db);
  db.prepare("INSERT INTO users (id, email, password_hash) VALUES (1, 'a@test.local', 'x')").run();
  db.prepare("INSERT INTO users (id, email, password_hash) VALUES (2, 'b@test.local', 'x')").run();
  return createFavoriteStore(db);
}

test("bos kullanicinin favori listesi bostur", () => {
  const store = setup();
  assert.deepEqual(store.list(1), []);
});

test("favori eklenince listede gorunur", () => {
  const store = setup();
  store.add(1, "fr-ilkbahar-yaz");
  assert.deepEqual(store.list(1), ["fr-ilkbahar-yaz"]);
});

test("ayni favori tekrar eklenince kopyalanmaz", () => {
  const store = setup();
  store.add(1, "fr-ilkbahar-yaz");
  store.add(1, "fr-ilkbahar-yaz");
  assert.deepEqual(store.list(1), ["fr-ilkbahar-yaz"]);
});

test("favori silinince listeden kalkar", () => {
  const store = setup();
  store.add(1, "fr-ilkbahar-yaz");
  store.add(1, "it-sonbahar-kis");
  store.remove(1, "fr-ilkbahar-yaz");
  assert.deepEqual(store.list(1), ["it-sonbahar-kis"]);
});

test("kullanicilarin favorileri birbirinden izole", () => {
  const store = setup();
  store.add(1, "fr-ilkbahar-yaz");
  store.add(2, "it-sonbahar-kis");
  assert.deepEqual(store.list(1), ["fr-ilkbahar-yaz"]);
  assert.deepEqual(store.list(2), ["it-sonbahar-kis"]);
});
