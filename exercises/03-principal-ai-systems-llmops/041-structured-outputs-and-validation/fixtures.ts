import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline valid output",
    input: {
      allowedCustomers: ["support-1"],
      candidates: ['{"customer":"support-1","amount":5}'],
      maxAttempts: 2,
    },
    expected: {
      attempts: 1,
      state: "valid",
      value: {
        customer: "support-1",
        amount: 5,
      },
    },
  },
  {
    name: "valid JSON unauthorized ID",
    input: {
      allowedCustomers: ["support-1"],
      candidates: ['{"customer":"sales-1","amount":5}'],
      maxAttempts: 2,
    },
    expected: {
      attempts: 1,
      state: "invalid",
      value: null,
    },
  },
  {
    name: "recovery bounded retry",
    input: {
      allowedCustomers: ["support-1"],
      candidates: ["not-json", '{"customer":"support-1","amount":5}'],
      maxAttempts: 2,
    },
    expected: {
      attempts: 2,
      state: "valid",
      value: {
        customer: "support-1",
        amount: 5,
      },
    },
  },
  {
    name: "cap stops retries",
    input: {
      allowedCustomers: ["support-1"],
      candidates: ["not-json", '{"customer":"support-1","amount":5}'],
      maxAttempts: 1,
    },
    expected: {
      attempts: 1,
      state: "invalid",
      value: null,
    },
  },
] satisfies Scenario<Input>[];
