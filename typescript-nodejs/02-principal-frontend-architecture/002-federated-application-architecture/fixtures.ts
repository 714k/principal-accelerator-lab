import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline",
    input: {
      modules: [
        {
          name: "checkout",
          fails: false,
        },
        {
          name: "billing",
          fails: false,
        },
      ],
    },
    expected: ["checkout:ready", "billing:ready"],
  },
  {
    name: "remote fails",
    input: {
      modules: [
        {
          name: "checkout",
          fails: false,
        },
        {
          name: "billing",
          fails: true,
        },
      ],
    },
    expected: ["checkout:ready", "billing:fallback"],
  },
  {
    name: "recovery retry",
    input: {
      modules: [
        {
          name: "billing",
          fails: false,
        },
      ],
    },
    expected: ["billing:ready"],
  },
  {
    name: "all fail locally",
    input: {
      modules: [
        {
          name: "checkout",
          fails: true,
        },
        {
          name: "billing",
          fails: true,
        },
      ],
    },
    expected: ["checkout:fallback", "billing:fallback"],
  },
] satisfies Scenario<Input>[];
