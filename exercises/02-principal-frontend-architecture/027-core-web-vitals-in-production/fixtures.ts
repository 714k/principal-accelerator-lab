import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "hidden cohort regression",
    input: {
      cohorts: {
        "checkout-fast": [100, 100, 100, 100],
        "billing-slow": [200, 300, 400, 500],
      },
      budget: 350,
    },
    expected: {
      globalP75: 300,
      cohorts: [
        {
          name: "checkout-fast",
          p75: 100,
        },
        {
          name: "billing-slow",
          p75: 400,
        },
      ],
      pass: false,
    },
  },
  {
    name: "worse rare cohort",
    input: {
      cohorts: {
        a: [100, 100, 100, 100],
        b: [1000],
      },
      budget: 350,
    },
    expected: {
      globalP75: 100,
      cohorts: [
        {
          name: "a",
          p75: 100,
        },
        {
          name: "b",
          p75: 1000,
        },
      ],
      pass: false,
    },
  },
  {
    name: "recovery",
    input: {
      cohorts: {
        "checkout-fast": [100, 100, 100, 100],
        "billing-slow": [200, 300, 400, 500],
      },
      budget: 400,
    },
    expected: {
      globalP75: 300,
      cohorts: [
        {
          name: "checkout-fast",
          p75: 100,
        },
        {
          name: "billing-slow",
          p75: 400,
        },
      ],
      pass: true,
    },
  },
  {
    name: "empty observations",
    input: {
      cohorts: {
        a: [],
      },
      budget: 350,
    },
    error: "Empty",
  },
] satisfies Scenario<Input>[];
