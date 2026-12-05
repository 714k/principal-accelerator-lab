import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline",
    input: {
      fragments: [
        {
          name: "checkout",
          delay: 0,
        },
        {
          name: "billing",
          delay: 0,
        },
      ],
      deadline: 100,
    },
    expected: [
      {
        name: "checkout",
        state: "rendered",
      },
      {
        name: "billing",
        state: "rendered",
      },
    ],
  },
  {
    name: "slow fragment",
    input: {
      fragments: [
        {
          name: "billing",
          delay: 1000,
        },
      ],
      deadline: 5,
    },
    expected: [
      {
        name: "billing",
        state: "fallback",
      },
    ],
  },
  {
    name: "recovery",
    input: {
      fragments: [
        {
          name: "billing",
          delay: 0,
        },
      ],
      deadline: 100,
    },
    expected: [
      {
        name: "billing",
        state: "rendered",
      },
    ],
  },
  {
    name: "invalid deadline",
    input: {
      fragments: [
        {
          name: "checkout",
          delay: 0,
        },
        {
          name: "billing",
          delay: 0,
        },
      ],
      deadline: 0,
    },
    error: "deadline",
  },
] satisfies Scenario<Input>[];
