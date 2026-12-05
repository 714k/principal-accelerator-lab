import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline new space",
    input: {
      generation: "v2",
      dimensions: 3,
      indexes: [
        {
          name: "old",
          generation: "v1",
          dimensions: 3,
        },
        {
          name: "new",
          generation: "v2",
          dimensions: 3,
        },
      ],
    },
    expected: "new",
  },
  {
    name: "same dimension wrong generation",
    input: {
      generation: "v2",
      dimensions: 3,
      indexes: [
        {
          name: "old",
          generation: "v1",
          dimensions: 3,
        },
      ],
    },
    error: "compatible index",
  },
  {
    name: "recovery old client coexistence",
    input: {
      generation: "v1",
      dimensions: 3,
      indexes: [
        {
          name: "old",
          generation: "v1",
          dimensions: 3,
        },
        {
          name: "new",
          generation: "v2",
          dimensions: 3,
        },
      ],
    },
    expected: "old",
  },
  {
    name: "dimension mismatch",
    input: {
      generation: "v2",
      dimensions: 4,
      indexes: [
        {
          name: "old",
          generation: "v1",
          dimensions: 3,
        },
        {
          name: "new",
          generation: "v2",
          dimensions: 3,
        },
      ],
    },
    error: "compatible index",
  },
] satisfies Scenario<Input>[];
