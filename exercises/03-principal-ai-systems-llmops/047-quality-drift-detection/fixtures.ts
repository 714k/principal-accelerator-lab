import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline drift and regression",
    input: {
      baseline: {
        support: 50,
        sales: 50,
      },
      current: {
        support: 20,
        sales: 80,
      },
      quality: [
        {
          cohort: "support",
          before: 0.9,
          after: 0.7,
        },
        {
          cohort: "sales",
          before: 0.9,
          after: 0.95,
        },
      ],
      maxDrop: 0.05,
    },
    expected: {
      totalVariation: 0.3,
      regressions: ["support"],
    },
  },
  {
    name: "quality loss without mix drift",
    input: {
      baseline: {
        support: 50,
        sales: 50,
      },
      current: {
        support: 50,
        sales: 50,
      },
      quality: [
        {
          cohort: "support",
          before: 0.9,
          after: 0.7,
        },
        {
          cohort: "sales",
          before: 0.9,
          after: 0.95,
        },
      ],
      maxDrop: 0.05,
    },
    expected: {
      totalVariation: 0,
      regressions: ["support"],
    },
  },
  {
    name: "recovery quality",
    input: {
      baseline: {
        support: 50,
        sales: 50,
      },
      current: {
        support: 20,
        sales: 80,
      },
      quality: [
        {
          cohort: "support",
          before: 0.9,
          after: 0.9,
        },
      ],
      maxDrop: 0.05,
    },
    expected: {
      totalVariation: 0.3,
      regressions: [],
    },
  },
  {
    name: "empty reference",
    input: {
      baseline: {},
      current: {
        support: 20,
        sales: 80,
      },
      quality: [
        {
          cohort: "support",
          before: 0.9,
          after: 0.7,
        },
        {
          cohort: "sales",
          before: 0.9,
          after: 0.95,
        },
      ],
      maxDrop: 0.05,
    },
    error: "Empty distribution",
  },
] satisfies Scenario<Input>[];
