import test from "node:test";
import assert from "node:assert/strict";
import { provision, compareInventory } from "./lab.ts";
import type { Inventory, QuotaException } from "./lab.ts";
import { provisionFile, loadInventory } from "./adapter.ts";
import { mkdtemp, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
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

test("file adapter rejects invalid requests without changing bytes and recovers", async () => {
  const dir = await mkdtemp(join(tmpdir(), "platform-001-"));
  const path = join(dir, "inventory.json");
  try {
    assert.equal((await provisionFile(path, billing)).writes, 1);
    const before = await readFile(path);
    for (const bad of [
      { ...billing, version: "v3" }, { ...billing, team: "team-a" },
      { ...billing, quota: 11 }, { ...billing, quota: "4" },
      { ...billing, extra: true }, null,
    ]) {
      await assert.rejects(provisionFile(path, bad));
      assert.deepEqual(await readFile(path), before);
    }
    assert.equal((await provisionFile(path, billing)).writes, 0);
    assert.deepEqual(await readFile(path), before);
    assert.equal((await provisionFile(path, { ...billing, quota: 5 })).writes, 1);
    assert.equal((await loadInventory(path)).billing?.quota, 5);
    assert.deepEqual(await readdir(dir), ["inventory.json"]);
  } finally { await rm(dir, { recursive: true, force: true }); }
});

test("corrupt inventory is rejected without replacement", async () => {
  const dir = await mkdtemp(join(tmpdir(), "platform-001-"));
  const path = join(dir, "inventory.json");
  try {
    await writeFile(path, '{"billing":{"service":"billing","team":"team-a"}}');
    const before = await readFile(path);
    await assert.rejects(provisionFile(path, billing), /Invalid inventory/);
    assert.deepEqual(await readFile(path), before);
  } finally { await rm(dir, { recursive: true, force: true }); }
});

test("quota exception expires at the boundary and ownership still applies", () => {
  const exception: QuotaException = {
    service: "billing", version: "v1", approvedMaximum: 12,
    approver: "platform-lead", reason: "migration burst", expiresAt: "2026-12-07T12:00:00.000Z",
  };
  const request = { ...billing, quota: 11 };
  const prior = () => Date.parse(exception.expiresAt) - 1;
  const boundary = () => Date.parse(exception.expiresAt);
  assert.equal(provision({}, request, { exception, now: prior }).inventory.billing?.quota, 11);
  assert.throws(() => provision({}, request, { exception, now: boundary }), /expired/);
  assert.throws(() => provision({}, { ...request, team: "team-a" }, { exception, now: prior }), /Ownership/);
  assert.throws(() => provision({}, { ...request, quota: 13 }, { exception, now: prior }), /Quota/);
  assert.throws(() => provision({}, request, { exception: { ...exception, approver: "" }, now: prior }), /exception/);
  assert.equal(provision({}, billing).inventory.billing?.quota, 4);
});

test("drift and migration probes preserve both consumers", () => {
  const checkout = { service: "checkout", team: "team-a", version: "v2", quota: 8 };
  const initial = provision(provision({}, checkout).inventory, billing).inventory;
  const probe = (state: typeof initial) => {
    assert.equal(state.checkout?.queueName, "checkout-queue");
    assert.equal(state.checkout?.deadLetterQueue, "checkout-dlq");
    assert.equal(state.billing?.queueName, "billing-queue");
  };
  probe(initial);
  const observed = structuredClone(initial);
  delete observed.billing;
  observed.checkout!.quota = 9;
  assert.deepEqual(compareInventory(initial, observed), {
    missingQueues: ["billing-queue"], unexpectedQueues: [],
    changedQuotas: [{ service: "checkout", desired: 8, observed: 9 }],
  });
  assert.deepEqual(compareInventory(observed, initial).unexpectedQueues, ["billing-queue"]);
  const migrated = provision(initial, { ...billing, version: "v2" }).inventory;
  probe(migrated);
  assert.equal(migrated.billing?.deadLetterQueue, "billing-dlq");
  assert.deepEqual(migrated.checkout, initial.checkout);
  assert.deepEqual(compareInventory(migrated, initial).missingQueues, ["billing-dlq"]);
  const recovered = provision(migrated, billing).inventory;
  probe(recovered);
  assert.deepEqual(recovered, initial);
  assert.deepEqual(compareInventory(initial, recovered), { missingQueues: [], unexpectedQueues: [], changedQuotas: [] });
});

test("ten repeats per consumer keep exactly two unique records", () => {
  let state: Inventory = {};
  for (const request of [{ service: "checkout", team: "team-a", version: "v2", quota: 8 }, billing]) {
    state = provision(state, request).inventory;
    for (let i = 0; i < 10; i++) {
      const repeat = provision(state, request);
      assert.equal(repeat.action, "unchanged");
      state = repeat.inventory;
    }
  }
  assert.equal(Object.keys(state).length, 2);
  assert.equal(new Set(Object.values(state).map(q => q.queueName)).size, 2);
});
