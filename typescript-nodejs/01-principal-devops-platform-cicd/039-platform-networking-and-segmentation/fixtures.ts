import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline allowed",
    input: {
      source: {
        namespace: "checkout",
        labels: {
          access: "checkout",
        },
      },
      target: "checkout",
      port: 443,
    },
    expected: true,
  },
  {
    name: "cross tenant denied",
    input: {
      source: {
        namespace: "checkout",
        labels: {
          access: "checkout",
        },
      },
      target: "billing",
      port: 443,
    },
    expected: false,
  },
  {
    name: "recovery billing identity",
    input: {
      source: {
        namespace: "billing",
        labels: {
          access: "billing",
        },
      },
      target: "billing",
      port: 443,
    },
    expected: true,
  },
  {
    name: "missing label",
    input: {
      source: {
        namespace: "checkout",
        labels: {},
      },
      target: "checkout",
      port: 443,
    },
    expected: false,
  },
] satisfies Scenario<Input>[];
