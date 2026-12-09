import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline within budget",
    input: {
      budget: 10,
      stages: [
        {
          name: "retrieve",
          tokens: 3,
        },
        {
          name: "generate",
          tokens: 6,
        },
      ],
    },
    expected: {
      used: 9,
      executed: ["retrieve", "generate"],
      stoppedAt: null,
    },
  },
  {
    name: "context growth stops generation",
    input: {
      budget: 10,
      stages: [
        {
          name: "retrieve",
          tokens: 5,
        },
        {
          name: "generate",
          tokens: 6,
        },
      ],
    },
    expected: {
      used: 5,
      executed: ["retrieve"],
      stoppedAt: "generate",
    },
  },
  {
    name: "recovery bounded generation",
    input: {
      budget: 9,
      stages: [
        {
          name: "retrieve",
          tokens: 3,
        },
        {
          name: "generate",
          tokens: 6,
        },
      ],
    },
    expected: {
      used: 9,
      executed: ["retrieve", "generate"],
      stoppedAt: null,
    },
  },
  {
    name: "zero budget",
    input: {
      budget: 0,
      stages: [
        {
          name: "retrieve",
          tokens: 3,
        },
        {
          name: "generate",
          tokens: 6,
        },
      ],
    },
    expected: {
      used: 0,
      executed: [],
      stoppedAt: "retrieve",
    },
  },
] satisfies Scenario<Input>[];
