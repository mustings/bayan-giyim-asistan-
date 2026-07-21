import { test } from "node:test";
import assert from "node:assert/strict";
import { hashPassword, verifyPassword, generateSessionToken } from "./authService";

test("dogru sifre dogrulamayi gecer", async () => {
  const hash = await hashPassword("gizli-sifre-123");
  assert.equal(await verifyPassword("gizli-sifre-123", hash), true);
});

test("yanlis sifre dogrulamadan gecemez", async () => {
  const hash = await hashPassword("gizli-sifre-123");
  assert.equal(await verifyPassword("baska-sifre", hash), false);
});

test("hash duz metin sifreyi icermez", async () => {
  const hash = await hashPassword("gizli-sifre-123");
  assert.ok(!hash.includes("gizli-sifre-123"));
});

test("ayni sifre her seferinde farkli hash uretir (salt)", async () => {
  const hash1 = await hashPassword("ayni-sifre");
  const hash2 = await hashPassword("ayni-sifre");
  assert.notEqual(hash1, hash2);
});

test("token'lar benzersiz ve yeterince uzun", () => {
  const t1 = generateSessionToken();
  const t2 = generateSessionToken();
  assert.notEqual(t1, t2);
  assert.ok(t1.length >= 32);
});
