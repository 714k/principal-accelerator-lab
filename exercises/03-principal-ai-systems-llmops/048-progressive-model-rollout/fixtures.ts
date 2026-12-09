import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline promotion",
    input: {
      cohorts: [
        {
          name: "support",
          grounded: 0.98,
        },
        {
          name: "sales",
          grounded: 0.99,
        },
      ],
      minimum: 0.95,
      cost: 4,
      budget: 5,
      latency: 80,
      latencyBudget: 100,
    },
    expected: {
      decision: "promote",
      failed: [],
    },
  },
  {
    name: "fast but ungrounded",
    input: {
      cohorts: [
        {
          name: "support",
          grounded: 0.8,
        },
        {
          name: "sales",
          grounded: 0.99,
        },
      ],
      minimum: 0.95,
      cost: 4,
      budget: 5,
      latency: 20,
      latencyBudget: 100,
    },
    expected: {
      decision: "rollback",
      failed: ["support"],
    },
  },
  {
    name: "recovery grounded version",
    input: {
      cohorts: [
        {
          name: "support",
          grounded: 0.98,
        },
        {
          name: "sales",
          grounded: 0.99,
        },
      ],
      minimum: 0.95,
      cost: 4,
      budget: 5,
      latency: 80,
      latencyBudget: 100,
    },
    expected: {
      decision: "promote",
      failed: [],
    },
  },
  {
    name: "cost budget failure",
    input: {
      cohorts: [
        {
          name: "support",
          grounded: 0.98,
        },
        {
          name: "sales",
          grounded: 0.99,
        },
      ],
      minimum: 0.95,
      cost: 6,
      budget: 5,
      latency: 80,
      latencyBudget: 100,
    },
    expected: {
      decision: "rollback",
      failed: [],
    },
  },
] satisfies Scenario<Input>[];
