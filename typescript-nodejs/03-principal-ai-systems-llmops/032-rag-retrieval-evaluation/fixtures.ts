import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline",
    input: {
      k: 1,
      minimum: 1,
      queries: [
        {
          cohort: "sales",
          relevant: ["a"],
          ranking: ["a", "b"],
        },
        {
          cohort: "support",
          relevant: ["b"],
          ranking: ["b", "a"],
        },
      ],
    },
    expected: {
      recall: {
        sales: 1,
        support: 1,
      },
      pass: true,
    },
  },
  {
    name: "rare query lost",
    input: {
      k: 1,
      minimum: 1,
      queries: [
        {
          cohort: "sales",
          relevant: ["a"],
          ranking: ["a", "b"],
        },
        {
          cohort: "support",
          relevant: ["b"],
          ranking: ["a", "b"],
        },
      ],
    },
    expected: {
      recall: {
        sales: 1,
        support: 0,
      },
      pass: false,
    },
  },
  {
    name: "recovery larger k",
    input: {
      k: 2,
      minimum: 1,
      queries: [
        {
          cohort: "sales",
          relevant: ["a"],
          ranking: ["a", "b"],
        },
        {
          cohort: "support",
          relevant: ["b"],
          ranking: ["b", "a"],
        },
      ],
    },
    expected: {
      recall: {
        sales: 1,
        support: 1,
      },
      pass: true,
    },
  },
  {
    name: "duplicate results not double counted",
    input: {
      k: 2,
      minimum: 1,
      queries: [
        {
          cohort: "support",
          relevant: ["a", "b"],
          ranking: ["a", "a"],
        },
      ],
    },
    expected: {
      recall: {
        support: 0.5,
      },
      pass: false,
    },
  },
] satisfies Scenario<Input>[];
