import test from "node:test";
import assert from "node:assert/strict";
import { render, drift, migrate } from "./lab.ts";
test("templates are reproducible and tenant labels survive upgrade and rollback", () => {
  const source = render("checkout", 1, { team: "a" });
  assert.deepEqual(source, render("checkout", 1, { team: "a" }));
  const billing = render("billing", 1);
  assert.equal(migrate(source, 2).healthPath, "/healthz");
  assert.deepEqual(migrate(migrate(source, 2), 1), source);
  assert.equal(billing.templateVersion, 1);
});
test("managed drift blocks upgrades; labels are tenant-owned", () => {
  const source = render("billing", 1);
  assert.deepEqual(drift({ ...source, labels: { custom: "ok" } }), []);
  const broken = { ...source, telemetry: false, replicas: 0 };
  assert.deepEqual(drift(broken), ["telemetry", "replicas"]);
  assert.throws(() => migrate(broken, 2), /drift/);
  assert.equal(broken.templateVersion, 1);
});
