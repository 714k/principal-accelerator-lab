import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline old provider",
    input: {
      provider: 1,
      consumers: [
        {
          name: "checkout",
          min: 1,
          max: 2,
        },
        {
          name: "billing",
          min: 1,
          max: 1,
        },
      ],
    },
    expected: {
      publish: true,
      blocked: [],
    },
  },
  {
    name: "provider too early",
    input: {
      provider: 2,
      consumers: [
        {
          name: "checkout",
          min: 1,
          max: 2,
        },
        {
          name: "billing",
          min: 1,
          max: 1,
        },
      ],
    },
    expected: {
      publish: false,
      blocked: ["billing"],
    },
  },
  {
    name: "recovery consumer migrated",
    input: {
      provider: 2,
      consumers: [
        {
          name: "checkout",
          min: 1,
          max: 2,
        },
        {
          name: "billing",
          min: 1,
          max: 2,
        },
      ],
    },
    expected: {
      publish: true,
      blocked: [],
    },
  },
  {
    name: "future unknown provider",
    input: {
      provider: 3,
      consumers: [
        {
          name: "checkout",
          min: 1,
          max: 2,
        },
        {
          name: "billing",
          min: 1,
          max: 1,
        },
      ],
    },
    expected: {
      publish: false,
      blocked: ["billing", "checkout"],
    },
  },
] satisfies Scenario<Input>[];
