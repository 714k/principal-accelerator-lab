import test from "node:test";
import assert from "node:assert/strict";
import { RegionalStore } from "./lab.ts";
test("promotion checks loss budget before changing writer and fences stale tokens", () => {
  const store = new RegionalStore();
  const old = store.token();
  store.write(old, { id: "a", service: "checkout", at: 0 });
  store.replicate();
  store.write(old, { id: "b", service: "billing", at: 3 });
  assert.throws(() => store.promote("west", 0), /budget/);
  assert.deepEqual(store.token(), old);
  assert.deepEqual(store.promote("west", 1).lostIds, ["b"]);
  assert.throws(
    () => store.write(old, { id: "c", service: "checkout", at: 4 }),
    /Fenced/,
  );
  store.write(store.token(), { id: "b", service: "billing", at: 3 });
  store.replicate();
  assert.deepEqual(store.promote("east", 0).lostIds, []);
  assert.throws(
    () => store.write(old, { id: "d", service: "checkout", at: 5 }),
    /Fenced/,
  );
  assert.equal(store.records("east").length, 2);
});
test("idempotent replay rejects conflicting reuse and snapshots cannot mutate storage", () => {
  const store = new RegionalStore();
  const record = { id: "a", service: "checkout", at: 0 } as const;
  store.write(store.token(), record);
  store.write(store.token(), record);
  assert.equal(store.records("east").length, 1);
  assert.throws(
    () => store.write(store.token(), { ...record, service: "billing" }),
    /conflict/,
  );
  store.records("east").pop();
  assert.equal(store.records("east").length, 1);
});
