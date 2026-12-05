import test from "node:test";
import assert from "node:assert/strict";
import { DelayInjector, experiment } from "./lab.ts";
test("deterministic clock proves stop boundary, isolation and cleanup", async () => {
  const injector = new DelayInjector();
  let now = 0;
  const result = await experiment(
    injector,
    [0, 10, 40, 80],
    25,
    async (service) => {
      now += service === "checkout" ? injector.delayMs : 0;
    },
    () => now,
  );
  assert.equal(result.aborted, true);
  assert.equal(result.samples.length, 6);
  assert.equal(result.samples.at(-1)?.latencyMs, 40);
  assert.ok(
    result.samples
      .filter((s) => s.service === "billing")
      .every((s) => s.latencyMs === 0),
  );
  assert.equal(injector.delayMs, 0);
});
test("normal exit, probe exception and bad inputs all remove the fault", async () => {
  const injector = new DelayInjector();
  assert.equal(
    (
      await experiment(
        injector,
        [0],
        25,
        async () => {},
        () => 0,
      )
    ).aborted,
    false,
  );
  await assert.rejects(
    experiment(injector, [10], 25, async () => {
      throw new Error("probe failed");
    }),
    /probe failed/,
  );
  assert.equal(injector.delayMs, 0);
  injector.delayMs = 10;
  await assert.rejects(experiment(injector, [-1], 25), /bounds/);
  assert.equal(injector.delayMs, 0);
});
