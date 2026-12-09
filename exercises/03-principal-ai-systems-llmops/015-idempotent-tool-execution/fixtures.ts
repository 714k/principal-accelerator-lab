import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline durable-result model",
    input: {
      requests: [
        {
          key: "a",
          team: "support",
          amount: 5,
        },
        {
          key: "a",
          team: "support",
          amount: 5,
        },
        {
          key: "b",
          team: "sales",
          amount: 3,
        },
      ],
    },
    expected: {
      effects: 2,
      total: 8,
      results: [5, 5, 8],
    },
  },
  {
    name: "changed retry",
    input: {
      requests: [
        {
          key: "a",
          team: "support",
          amount: 5,
        },
        {
          key: "a",
          team: "support",
          amount: 6,
        },
      ],
    },
    error: "conflict",
  },
  {
    name: "recovery independent team key",
    input: {
      requests: [
        {
          key: "a",
          team: "support",
          amount: 5,
        },
        {
          key: "a",
          team: "sales",
          amount: 3,
        },
      ],
    },
    expected: {
      effects: 2,
      total: 8,
      results: [5, 8],
    },
  },
  {
    name: "empty queue",
    input: {
      requests: [],
    },
    expected: {
      effects: 0,
      total: 0,
      results: [],
    },
  },
] satisfies Scenario<Input>[];
