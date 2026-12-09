import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline",
    input: {
      floor: 10,
      target: 0.95,
      cohorts: [
        {
          name: "checkout-chromium",
          good: 100,
          total: 100,
        },
        {
          name: "billing-webkit",
          good: 10,
          total: 10,
        },
      ],
    },
    expected: {
      decision: "promote",
      failed: [],
    },
  },
  {
    name: "webkit regression",
    input: {
      floor: 10,
      target: 0.95,
      cohorts: [
        {
          name: "checkout-chromium",
          good: 100,
          total: 100,
        },
        {
          name: "billing-webkit",
          good: 8,
          total: 10,
        },
      ],
    },
    expected: {
      decision: "rollback",
      failed: ["billing-webkit"],
    },
  },
  {
    name: "recovery cohort",
    input: {
      floor: 10,
      target: 0.95,
      cohorts: [
        {
          name: "checkout-chromium",
          good: 100,
          total: 100,
        },
        {
          name: "billing-webkit",
          good: 10,
          total: 10,
        },
      ],
    },
    expected: {
      decision: "promote",
      failed: [],
    },
  },
  {
    name: "sample floor",
    input: {
      floor: 11,
      target: 0.95,
      cohorts: [
        {
          name: "checkout-chromium",
          good: 100,
          total: 100,
        },
        {
          name: "billing-webkit",
          good: 10,
          total: 10,
        },
      ],
    },
    expected: {
      decision: "hold",
      failed: [],
    },
  },
] satisfies Scenario<Input>[];
