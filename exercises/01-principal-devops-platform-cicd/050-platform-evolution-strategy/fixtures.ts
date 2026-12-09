import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "pilot exceeds budget",
    input: {
      versions: {
        checkout: 2,
        billing: 1,
      },
      costPerGeneration: 40,
      budget: 70,
      rollback: false,
    },
    expected: {
      versions: {
        checkout: 2,
        billing: 1,
      },
      adoption: 0.5,
      cost: 80,
      expand: false,
    },
  },
  {
    name: "tighter budget",
    input: {
      versions: {
        checkout: 2,
        billing: 1,
      },
      costPerGeneration: 40,
      budget: 30,
      rollback: false,
    },
    expected: {
      versions: {
        checkout: 2,
        billing: 1,
      },
      adoption: 0.5,
      cost: 80,
      expand: false,
    },
  },
  {
    name: "recovery rollback",
    input: {
      versions: {
        checkout: 2,
        billing: 1,
      },
      costPerGeneration: 40,
      budget: 70,
      rollback: true,
    },
    expected: {
      versions: {
        checkout: 1,
        billing: 1,
      },
      adoption: 0,
      cost: 40,
      expand: true,
    },
  },
  {
    name: "full adoption",
    input: {
      versions: {
        checkout: 2,
        billing: 2,
      },
      costPerGeneration: 40,
      budget: 70,
      rollback: false,
    },
    expected: {
      versions: {
        checkout: 2,
        billing: 2,
      },
      adoption: 1,
      cost: 40,
      expand: true,
    },
  },
] satisfies Scenario<Input>[];
