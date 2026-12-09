import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline",
    input: {
      target: 0.9,
      routes: [
        {
          route: "checkout",
          good: 10,
          total: 10,
        },
        {
          route: "billing",
          good: 9,
          total: 10,
        },
      ],
    },
    expected: {
      aggregate: 0.95,
      routes: [
        {
          route: "checkout",
          sli: 1,
          meets: true,
        },
        {
          route: "billing",
          sli: 0.9,
          meets: true,
        },
      ],
      release: true,
    },
  },
  {
    name: "failure hidden by volume",
    input: {
      target: 0.9,
      routes: [
        {
          route: "checkout",
          good: 99,
          total: 100,
        },
        {
          route: "billing",
          good: 0,
          total: 10,
        },
      ],
    },
    expected: {
      aggregate: 0.9,
      routes: [
        {
          route: "checkout",
          sli: 0.99,
          meets: true,
        },
        {
          route: "billing",
          sli: 0,
          meets: false,
        },
      ],
      release: false,
    },
  },
  {
    name: "recovery",
    input: {
      target: 0.9,
      routes: [
        {
          route: "billing",
          good: 10,
          total: 10,
        },
      ],
    },
    expected: {
      aggregate: 1,
      routes: [
        {
          route: "billing",
          sli: 1,
          meets: true,
        },
      ],
      release: true,
    },
  },
  {
    name: "invalid denominator",
    input: {
      target: 0.9,
      routes: [
        {
          route: "billing",
          good: 0,
          total: 0,
        },
      ],
    },
    error: "total",
  },
] satisfies Scenario<Input>[];
