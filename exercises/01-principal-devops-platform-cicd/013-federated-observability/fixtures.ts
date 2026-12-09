import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline",
    input: {
      spans: [
        {
          id: "a",
          parent: null,
          trace: "t",
          service: "checkout",
        },
        {
          id: "b",
          parent: "a",
          trace: "t",
          service: "pricing",
        },
        {
          id: "c",
          parent: "b",
          trace: "t",
          service: "billing",
        },
      ],
    },
    expected: [],
  },
  {
    name: "propagation failure",
    input: {
      spans: [
        {
          id: "a",
          parent: null,
          trace: "t",
          service: "checkout",
        },
        {
          id: "b",
          parent: "a",
          trace: "other",
          service: "pricing",
        },
      ],
    },
    expected: ["b:trace-break"],
  },
  {
    name: "recovery",
    input: {
      spans: [
        {
          id: "a",
          parent: null,
          trace: "t",
          service: "checkout",
        },
        {
          id: "b",
          parent: "a",
          trace: "t",
          service: "pricing",
        },
      ],
    },
    expected: [],
  },
  {
    name: "orphan boundary",
    input: {
      spans: [
        {
          id: "c",
          parent: "b",
          trace: "t",
          service: "billing",
        },
      ],
    },
    expected: ["c:missing-parent"],
  },
] satisfies Scenario<Input>[];
