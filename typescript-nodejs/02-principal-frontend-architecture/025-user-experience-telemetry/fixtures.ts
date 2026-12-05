import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline",
    input: {
      event: {
        name: "checkout.completed",
        version: 1,
        trace: "t1",
        duration: 20,
      },
    },
    expected: {
      name: "checkout.completed",
      version: 1,
      trace: "t1",
      duration: 20,
    },
  },
  {
    name: "personal field denied",
    input: {
      event: {
        name: "checkout.completed",
        version: 1,
        trace: "t1",
        duration: 20,
        email: "synthetic@example.test",
      },
    },
    expected: null,
  },
  {
    name: "recovery billing semantics",
    input: {
      event: {
        name: "billing.completed",
        version: 1,
        trace: "t1",
        duration: 20,
      },
    },
    expected: {
      name: "billing.completed",
      version: 1,
      trace: "t1",
      duration: 20,
    },
  },
  {
    name: "unknown schema",
    input: {
      event: {
        name: "checkout.completed",
        version: 2,
        trace: "t1",
        duration: 20,
      },
    },
    expected: null,
  },
] satisfies Scenario<Input>[];
