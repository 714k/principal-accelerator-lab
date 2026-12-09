import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "single worker loss",
    input: {
      nodes: ["n1", "n2", "n3"],
      replicas: {
        checkout: 2,
        billing: 2,
      },
      failed: ["n1"],
    },
    expected: [
      {
        service: "checkout",
        survivors: 1,
      },
      {
        service: "billing",
        survivors: 1,
      },
    ],
  },
  {
    name: "insufficient topology",
    input: {
      nodes: ["n1"],
      replicas: {
        checkout: 2,
        billing: 2,
      },
      failed: ["n1"],
    },
    error: "Insufficient",
  },
  {
    name: "recovery",
    input: {
      nodes: ["n1", "n2", "n3"],
      replicas: {
        checkout: 2,
        billing: 2,
      },
      failed: [],
    },
    expected: [
      {
        service: "checkout",
        survivors: 2,
      },
      {
        service: "billing",
        survivors: 2,
      },
    ],
  },
  {
    name: "all placed workers fail",
    input: {
      nodes: ["n1", "n2", "n3"],
      replicas: {
        checkout: 2,
        billing: 2,
      },
      failed: ["n1", "n2"],
    },
    expected: [
      {
        service: "checkout",
        survivors: 0,
      },
      {
        service: "billing",
        survivors: 0,
      },
    ],
  },
] satisfies Scenario<Input>[];
