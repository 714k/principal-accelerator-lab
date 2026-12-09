import test from "node:test";
import assert from "node:assert/strict";
import { backup, restore, startupOrder } from "./lab.ts";
test("restore preserves both consumers and rejects corrupt, stale or future snapshots", () => {
  const rows = [
    { id: "a", service: "checkout", value: 10 },
    { id: "b", service: "billing", value: 20 },
  ] as const;
  const snapshot = backup([...rows], 1_000);
  assert.deepEqual(restore(snapshot, 2_000, 1_000), rows);
  assert.throws(
    () => restore({ ...snapshot, payload: "[]" }, 2_000, 1_000),
    /Checksum/,
  );
  assert.throws(() => restore(snapshot, 2_001, 1_000), /budget/);
  assert.throws(() => restore(snapshot, 999, 1_000), /budget/);
  assert.throws(
    () => restore(backup([rows[0], rows[0]], 0), 0, 0),
    /Duplicate/,
  );
});
test("dependencies start first; cycles and missing dependencies stop recovery", () => {
  const order = startupOrder({ checkout: ["db"], billing: ["db"], db: [] });
  assert.equal(order[0], "db");
  assert.deepEqual(new Set(order), new Set(["db", "checkout", "billing"]));
  assert.throws(() => startupOrder({ a: ["b"], b: ["a"] }), /cycle/);
  assert.throws(() => startupOrder({ a: ["missing"] }), /Missing/);
});
