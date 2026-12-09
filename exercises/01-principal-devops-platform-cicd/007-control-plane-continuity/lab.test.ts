import test from "node:test";
import assert from "node:assert/strict";
import { Controller } from "./lab.ts";
test("partial reconciliation serves both revisions and resumes without duplicate updates", () => {
  const controller = new Controller({ checkout: "v1", billing: "v1" });
  const desired = { checkout: "v2", billing: "v2" } as const;
  assert.throws(() => controller.reconcile(desired, 1), /crash/);
  assert.deepEqual(controller.snapshot(), { checkout: "v2", billing: "v1" });
  controller.setAvailable(false);
  assert.throws(() => controller.reconcile(desired), /unavailable/);
  assert.equal(controller.serve("checkout").status, 200);
  assert.equal(controller.serve("billing").status, 200);
  controller.setAvailable(true);
  controller.reconcile(desired);
  controller.reconcile(desired);
  assert.equal(controller.updateCount(), 2);
  assert.deepEqual(controller.snapshot(), desired);
  controller.reconcile({ checkout: "v1", billing: "v1" });
  assert.deepEqual(controller.snapshot(), { checkout: "v1", billing: "v1" });
});
test("invalid desired revisions cause no partial mutations", () => {
  const controller = new Controller({ checkout: "v1", billing: "v1" });
  // Simulate an untyped request crossing a process boundary.
  const invalid = JSON.parse('{"checkout":"v2","billing":"v3"}');
  assert.throws(() => controller.reconcile(invalid), /contract/);
  assert.equal(controller.updateCount(), 0);
});
