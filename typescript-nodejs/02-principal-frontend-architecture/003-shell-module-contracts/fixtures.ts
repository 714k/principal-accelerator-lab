import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline",
    input: {
      event: {
        version: 1,
        type: "navigate",
        path: "/billing",
      },
    },
    expected: {
      accepted: true,
      path: "/billing",
    },
  },
  {
    name: "breaking path type",
    input: {
      event: {
        version: 1,
        type: "navigate",
        path: 3,
      },
    },
    expected: {
      accepted: false,
      path: null,
    },
  },
  {
    name: "recovery additive field",
    input: {
      event: {
        version: 1,
        type: "navigate",
        path: "/billing",
        source: "checkout",
      },
    },
    expected: {
      accepted: true,
      path: "/billing",
    },
  },
  {
    name: "external destination",
    input: {
      event: {
        version: 1,
        type: "navigate",
        path: "//evil.example",
      },
    },
    expected: {
      accepted: false,
      path: null,
    },
  },
] satisfies Scenario<Input>[];
