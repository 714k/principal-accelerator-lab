import test from "node:test";
import assert from "node:assert/strict";
import { TenantPool } from "./lab.ts";
test("a noisy tenant cannot consume the other reservation", () => {
  const pool = new TenantPool({ checkout: 4, billing: 2 });
  pool.acquire("checkout", "checkout", 4);
  assert.throws(() => pool.acquire("checkout", "checkout", 1), /quota/);
  pool.acquire("billing", "billing", 2);
  assert.equal(pool.used("billing"), 2);
  assert.equal(pool.used("checkout"), 4);
});
test("cross-tenant actions are denied; release is idempotent", () => {
  const pool = new TenantPool({ checkout: 4, billing: 2 });
  const id = pool.acquire("checkout", "checkout", 4);
  assert.throws(() => pool.acquire("billing", "checkout", 1), /denied/);
  assert.throws(() => pool.release("billing", id), /denied/);
  assert.equal(pool.used("checkout"), 4);
  assert.equal(pool.release("checkout", id), true);
  assert.equal(pool.release("checkout", id), false);
  assert.equal(pool.used("checkout"), 0);
  for (const n of [0, -1, NaN, 1.5])
    assert.throws(() => pool.acquire("billing", "billing", n));
});
