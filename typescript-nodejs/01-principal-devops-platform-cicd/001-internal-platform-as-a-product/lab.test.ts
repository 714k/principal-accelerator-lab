import test from "node:test";
import assert from "node:assert/strict";
import { provision } from "./lab.ts";
const billing = { service: "billing", team: "team-b", version: "v1", quota: 4 };
test("coexistence, idempotency, migration and rollback preserve Checkout", () => {
  const initial = provision(
    provision(
      {},
      { service: "checkout", team: "team-a", version: "v2", quota: 8 },
    ).inventory,
    billing,
  ).inventory;
  assert.equal(provision(initial, billing).action, "unchanged");
  const migrated = provision(initial, { ...billing, version: "v2" }).inventory;
  assert.equal(migrated.billing?.deadLetterQueue, "billing-dlq");
  assert.deepEqual(provision(migrated, billing).inventory, initial);
  assert.equal(Object.keys(migrated).length, 2);
});
test("invalid version, quota, ownership and prototype keys leave inventory unchanged", () => {
  const state = provision({}, billing).inventory;
  const before = structuredClone(state);
  for (const bad of [
    { version: "v3" },
    { quota: 11 },
    { quota: NaN },
    { quota: 1.5 },
    { team: "team-a" },
    { service: "__proto__" },
    { extra: true },
  ]) {
    assert.throws(() => provision(state, { ...billing, ...bad }));
    assert.deepEqual(state, before);
  }
});
