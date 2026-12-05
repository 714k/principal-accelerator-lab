import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline bridge coexistence",
    input: {
      fields: ["answer", "response"],
      consumers: [
        {
          name: "support",
          generation: 2,
          requires: "response",
        },
        {
          name: "sales",
          generation: 1,
          requires: "answer",
        },
      ],
      costPerGeneration: 4,
      budget: 10,
      retireOld: false,
    },
    expected: {
      compatible: true,
      incompatible: [],
      cost: 8,
      adoption: 0.5,
    },
  },
  {
    name: "premature retirement",
    input: {
      fields: ["answer", "response"],
      consumers: [
        {
          name: "support",
          generation: 2,
          requires: "response",
        },
        {
          name: "sales",
          generation: 1,
          requires: "answer",
        },
      ],
      costPerGeneration: 4,
      budget: 10,
      retireOld: true,
    },
    expected: {
      compatible: false,
      incompatible: ["sales"],
      cost: 8,
      adoption: 0.5,
    },
  },
  {
    name: "recovery migrated consumers",
    input: {
      fields: ["answer", "response"],
      consumers: [
        {
          name: "support",
          generation: 2,
          requires: "response",
        },
        {
          name: "sales",
          generation: 2,
          requires: "response",
        },
      ],
      costPerGeneration: 4,
      budget: 10,
      retireOld: true,
    },
    expected: {
      compatible: true,
      incompatible: [],
      cost: 4,
      adoption: 1,
    },
  },
  {
    name: "coexistence budget exceeded",
    input: {
      fields: ["answer", "response"],
      consumers: [
        {
          name: "support",
          generation: 2,
          requires: "response",
        },
        {
          name: "sales",
          generation: 1,
          requires: "answer",
        },
      ],
      costPerGeneration: 4,
      budget: 7,
      retireOld: false,
    },
    expected: {
      compatible: false,
      incompatible: [],
      cost: 8,
      adoption: 0.5,
    },
  },
] satisfies Scenario<Input>[];
