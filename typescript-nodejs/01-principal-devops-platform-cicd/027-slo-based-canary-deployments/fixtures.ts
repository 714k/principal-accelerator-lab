import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline",
    input: {
      target: 0.95,
      floor: 10,
      routes: [
        {
          name: "checkout",
          good: 100,
          total: 100,
        },
        {
          name: "billing",
          good: 10,
          total: 10,
        },
      ],
    },
    expected: "promote",
  },
  {
    name: "low-volume regression",
    input: {
      target: 0.95,
      floor: 10,
      routes: [
        {
          name: "checkout",
          good: 100,
          total: 100,
        },
        {
          name: "billing",
          good: 9,
          total: 10,
        },
      ],
    },
    expected: "rollback",
  },
  {
    name: "recovery",
    input: {
      target: 1,
      floor: 10,
      routes: [
        {
          name: "checkout",
          good: 100,
          total: 100,
        },
        {
          name: "billing",
          good: 10,
          total: 10,
        },
      ],
    },
    expected: "promote",
  },
  {
    name: "insufficient samples",
    input: {
      target: 0.95,
      floor: 11,
      routes: [
        {
          name: "checkout",
          good: 100,
          total: 100,
        },
        {
          name: "billing",
          good: 10,
          total: 10,
        },
      ],
    },
    expected: "hold",
  },
] satisfies Scenario<Input>[];
