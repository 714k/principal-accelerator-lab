import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline update",
    input: {
      session: "checkout-user",
      resource: "cart",
      revision: 2,
      expected: 2,
      value: "old",
      next: "new",
    },
    expected: {
      key: '["checkout-user","cart"]',
      accepted: true,
      revision: 3,
      value: "new",
    },
  },
  {
    name: "stale tab",
    input: {
      session: "checkout-user",
      resource: "cart",
      revision: 2,
      expected: 1,
      value: "old",
      next: "new",
    },
    expected: {
      key: '["checkout-user","cart"]',
      accepted: false,
      revision: 2,
      value: "old",
    },
  },
  {
    name: "recovery refetch",
    input: {
      session: "checkout-user",
      resource: "cart",
      revision: 3,
      expected: 3,
      value: "old",
      next: "new",
    },
    expected: {
      key: '["checkout-user","cart"]',
      accepted: true,
      revision: 4,
      value: "new",
    },
  },
  {
    name: "different session",
    input: {
      session: "billing-user",
      resource: "cart",
      revision: 2,
      expected: 2,
      value: "old",
      next: "new",
    },
    expected: {
      key: '["billing-user","cart"]',
      accepted: true,
      revision: 3,
      value: "new",
    },
  },
] satisfies Scenario<Input>[];
