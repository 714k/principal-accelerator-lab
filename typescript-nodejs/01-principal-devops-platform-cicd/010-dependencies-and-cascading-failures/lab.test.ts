import test from "node:test";
import assert from "node:assert/strict";
import { CircuitBreaker, retryPlan } from "./lab.ts";
test("retry deadline includes backoff and never admits a partial attempt", () => {
  assert.deepEqual(
    retryPlan({
      maxAttempts: 4,
      attemptMs: 100,
      backoffMs: 20,
      deadlineMs: 250,
    }),
    { attempts: 2, elapsedMs: 220 },
  );
  assert.deepEqual(
    retryPlan({
      maxAttempts: 4,
      attemptMs: 100,
      backoffMs: 20,
      deadlineMs: 99,
    }),
    { attempts: 0, elapsedMs: 0 },
  );
  assert.throws(() =>
    retryPlan({ maxAttempts: 0, attemptMs: 1, backoffMs: 0, deadlineMs: 10 }),
  );
});
test("open circuit avoids calls, permits one recovery probe and isolates consumers", async () => {
  let now = 0;
  let calls = 0;
  const breaker = new CircuitBreaker(2, 100, () => now);
  const billing = new CircuitBreaker(2, 100, () => now);
  const fail = async (): Promise<never> => {
    calls++;
    throw new Error("offline");
  };
  await assert.rejects(breaker.call(fail), /offline/);
  await assert.rejects(breaker.call(fail), /offline/);
  await assert.rejects(breaker.call(fail), /Circuit open/);
  assert.equal(calls, 2);
  assert.equal(await billing.call(async () => "ok"), "ok");
  now = 100;
  let resolve!: (value: string) => void;
  const probe = breaker.call(
    () =>
      new Promise<string>((done) => {
        resolve = done;
      }),
  );
  await assert.rejects(breaker.call(fail), /Circuit open/);
  resolve("recovered");
  assert.equal(await probe, "recovered");
  assert.equal(await breaker.call(async () => "ok"), "ok");
});
test("failed half-open probe restarts cooldown", async () => {
  let now = 0;
  const breaker = new CircuitBreaker(1, 100, () => now);
  const fail = async (): Promise<never> => {
    throw new Error("offline");
  };
  await assert.rejects(breaker.call(fail));
  now = 100;
  await assert.rejects(breaker.call(fail), /offline/);
  now = 199;
  await assert.rejects(
    breaker.call(async () => "ok"),
    /Circuit open/,
  );
  now = 200;
  assert.equal(await breaker.call(async () => "ok"), "ok");
});
test("a late in-flight success cannot close a circuit opened by another request", async () => {
  const breaker = new CircuitBreaker(1, 100, () => 0);
  let resolve!: (value: string) => void;
  const pending = breaker.call(
    () =>
      new Promise<string>((done) => {
        resolve = done;
      }),
  );
  await assert.rejects(
    breaker.call(async () => {
      throw new Error("offline");
    }),
    /offline/,
  );
  resolve("late success");
  assert.equal(await pending, "late success");
  await assert.rejects(
    breaker.call(async () => "unexpected"),
    /Circuit open/,
  );
});
