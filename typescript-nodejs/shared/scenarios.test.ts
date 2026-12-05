import assert from "node:assert/strict";
import test from "node:test";
import { demonstrate } from "./scenarios.ts";

test("demonstrations fail when an expected rejection does not occur", async (t) => {
  t.mock.method(console, "log", () => {});
  await assert.rejects(
    demonstrate(
      () => "unexpected success",
      [{ name: "must reject", input: null, error: "denied" }],
    ),
    /Expected rejection/,
  );
});

test("demonstrations propagate unexpected errors and accept only the expected rejection", async (t) => {
  t.mock.method(console, "log", () => {});
  await assert.rejects(
    demonstrate(() => {
      throw new Error("network");
    }, [{ name: "wrong error", input: null, error: "denied" }]),
    /network/,
  );
  await demonstrate(() => {
    throw new Error("denied");
  }, [{ name: "expected error", input: null, error: "denied" }]);
});

test("demonstrations give the implementation a fresh copy of fixture input", async (t) => {
  t.mock.method(console, "log", () => {});
  const input = { values: [1] };
  await demonstrate(
    (value) => {
      value.values.push(2);
      return value;
    },
    [{ name: "copy", input, expected: { values: [1, 2] } }],
  );
  assert.deepEqual(input, { values: [1] });
});
