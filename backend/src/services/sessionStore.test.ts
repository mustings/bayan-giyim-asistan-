import { test } from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { initSchema } from "../schema";
import { createSessionStore } from "./sessionStore";

function setup() {
  const db = new DatabaseSync(":memory:");
  initSchema(db);
  db.prepare("INSERT INTO users (id, email, password_hash) VALUES (1, 'a@test.local', 'x')").run();
  db.prepare("INSERT INTO users (id, email, password_hash) VALUES (2, 'b@test.local', 'x')").run();
  return createSessionStore(db);
}

test("olusturulan token dogru kullanici id'sine cozumlenir", () => {
  const store = setup();
  const token = store.create(1);
  assert.equal(store.getUserId(token), 1);
});

test("gecersiz token null dondurur", () => {
  const store = setup();
  assert.equal(store.getUserId("olmayan-token"), null);
});

test("silinen token artik gecersiz", () => {
  const store = setup();
  const token = store.create(2);
  store.remove(token);
  assert.equal(store.getUserId(token), null);
});

test("farkli kullanicilarin tokenlari birbirinden bagimsiz", () => {
  const store = setup();
  const token1 = store.create(1);
  const token2 = store.create(2);
  assert.equal(store.getUserId(token1), 1);
  assert.equal(store.getUserId(token2), 2);
});
