import test from "node:test";
import assert from "node:assert/strict";
import { compatibility, validateResponse, v1, v2, consumers } from "./lab.ts";
test("additive provider contracts preserve both consumers", () => {
  assert.deepEqual(compatibility(v1, consumers), []);
  assert.deepEqual(compatibility(v2, consumers), []);
  assert.deepEqual(compatibility({ quota: v1.quota! }, consumers), [
    "billing:queueName",
    "checkout:queueName",
  ]);
});
test("optionalizing or changing the type of a consumed field is breaking", () => {
  for (const field of [
    { type: "string", required: false },
    { type: "number", required: true },
  ] as const) {
    assert.equal(
      compatibility({ ...v1, queueName: field }, consumers).length,
      2,
    );
  }
});
test("real payloads need runtime checks, including missing, null and nonfinite fields", () => {
  assert.equal(
    validateResponse(v2, { queueName: "q", quota: 1, deadLetterQueue: "d" }),
    true,
  );
  for (const body of [
    null,
    [],
    { queueName: "q" },
    { queueName: "q", quota: "1" },
    { queueName: "q", quota: NaN },
  ]) {
    assert.equal(validateResponse(v1, body), false);
  }
});
