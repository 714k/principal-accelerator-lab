import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "deduplicated baseline",
    input: {
      shortThreshold: 4,
      longThreshold: 2,
      alerts: [
        {
          service: "checkout",
          signal: "errors",
          short: 5,
          long: 3,
        },
        {
          service: "checkout",
          signal: "errors",
          short: 6,
          long: 4,
        },
        {
          service: "billing",
          signal: "latency",
          short: 5,
          long: 1,
        },
      ],
    },
    expected: [["checkout", "errors"]],
  },
  {
    name: "both teams affected",
    input: {
      shortThreshold: 4,
      longThreshold: 2,
      alerts: [
        {
          service: "billing",
          signal: "latency",
          short: 5,
          long: 3,
        },
        {
          service: "checkout",
          signal: "errors",
          short: 5,
          long: 3,
        },
      ],
    },
    expected: [
      ["billing", "latency"],
      ["checkout", "errors"],
    ],
  },
  {
    name: "recovery",
    input: {
      shortThreshold: 4,
      longThreshold: 2,
      alerts: [],
    },
    expected: [],
  },
  {
    name: "threshold equality",
    input: {
      shortThreshold: 4,
      longThreshold: 2,
      alerts: [
        {
          service: "billing",
          signal: "errors",
          short: 4,
          long: 2,
        },
      ],
    },
    expected: [["billing", "errors"]],
  },
] satisfies Scenario<Input>[];
