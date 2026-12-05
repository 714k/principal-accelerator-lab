import test from "node:test";
import assert from "node:assert/strict";
import { allocate } from "./lab.ts";
test("correlated overload preserves reservations without exceeding shared capacity", () => {
  const result = allocate(100, [
    { service: "checkout", requested: 120, reservation: 60, limit: 80 },
    { service: "billing", requested: 120, reservation: 20, limit: 60 },
  ]);
  assert.deepEqual(result, [
    { service: "checkout", granted: 70, deferred: 50 },
    { service: "billing", granted: 30, deferred: 90 },
  ]);
});
test("sweep demands to verify capacity, limits, demand conservation and reservations", () => {
  for (let a = 0; a <= 150; a += 5)
    for (let b = 0; b <= 150; b += 5) {
      const demands = [
        { service: "a", requested: a, reservation: 60, limit: 80 },
        { service: "b", requested: b, reservation: 20, limit: 60 },
      ];
      const result = allocate(100, demands);
      assert.ok(result.reduce((sum, r) => sum + r.granted, 0) <= 100);
      result.forEach((r, i) => {
        const d = demands[i]!;
        assert.ok(r.granted >= Math.min(d.requested, d.reservation));
        assert.ok(r.granted <= Math.min(d.requested, d.limit));
        assert.equal(r.granted + r.deferred, d.requested);
      });
    }
});
test("invalid reservations fail closed; empty demand returns immediately", () => {
  assert.throws(
    () =>
      allocate(10, [
        { service: "a", requested: 1, reservation: 11, limit: 12 },
      ]),
    /Overcommitted/,
  );
  assert.deepEqual(allocate(0, []), []);
});
