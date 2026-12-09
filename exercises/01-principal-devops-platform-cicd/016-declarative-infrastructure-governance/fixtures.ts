import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "review baseline",
    input: {
      desired: {
        checkout: 2,
        billing: 2,
      },
      live: {
        checkout: 3,
        billing: 2,
      },
      approved: false,
    },
    expected: {
      drift: ["checkout"],
      state: {
        checkout: 3,
        billing: 2,
      },
      action: "review",
    },
  },
  {
    name: "unexpected resource",
    input: {
      desired: {
        checkout: 2,
        billing: 2,
      },
      live: {
        checkout: 2,
        billing: 2,
        unknown: 1,
      },
      approved: false,
    },
    expected: {
      drift: ["unknown"],
      state: {
        checkout: 2,
        billing: 2,
        unknown: 1,
      },
      action: "review",
    },
  },
  {
    name: "approved recovery",
    input: {
      desired: {
        checkout: 2,
        billing: 2,
      },
      live: {
        checkout: 3,
        billing: 2,
      },
      approved: true,
    },
    expected: {
      drift: ["checkout"],
      state: {
        checkout: 2,
        billing: 2,
      },
      action: "reconcile",
    },
  },
  {
    name: "invalid replicas",
    input: {
      desired: {
        billing: 0,
      },
      live: {
        checkout: 3,
        billing: 2,
      },
      approved: false,
    },
    error: "replicas",
  },
] satisfies Scenario<Input>[];
