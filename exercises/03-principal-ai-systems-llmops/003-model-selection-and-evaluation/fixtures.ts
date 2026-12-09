import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline candidate",
    input: {
      cohorts: [
        {
          name: "support",
          correct: 9,
          total: 10,
        },
        {
          name: "sales",
          correct: 95,
          total: 100,
        },
      ],
      minimum: 0.9,
      cost: 5,
      budget: 6,
    },
    expected: {
      failed: [],
      select: true,
    },
  },
  {
    name: "cheap critical regression",
    input: {
      cohorts: [
        {
          name: "support",
          correct: 8,
          total: 10,
        },
        {
          name: "sales",
          correct: 95,
          total: 100,
        },
      ],
      minimum: 0.9,
      cost: 2,
      budget: 6,
    },
    expected: {
      failed: ["support"],
      select: false,
    },
  },
  {
    name: "recovery quality restored",
    input: {
      cohorts: [
        {
          name: "support",
          correct: 9,
          total: 10,
        },
        {
          name: "sales",
          correct: 95,
          total: 100,
        },
      ],
      minimum: 0.9,
      cost: 5,
      budget: 6,
    },
    expected: {
      failed: [],
      select: true,
    },
  },
  {
    name: "budget exceeded",
    input: {
      cohorts: [
        {
          name: "support",
          correct: 9,
          total: 10,
        },
        {
          name: "sales",
          correct: 95,
          total: 100,
        },
      ],
      minimum: 0.9,
      cost: 7,
      budget: 6,
    },
    expected: {
      failed: [],
      select: false,
    },
  },
] satisfies Scenario<Input>[];
