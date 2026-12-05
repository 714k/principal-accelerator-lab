import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline reconcile",
    input: {
      desired: {
        checkout: 2,
        billing: 2,
      },
      live: {
        checkout: 3,
        billing: 2,
      },
      sourceAvailable: true,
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
    name: "source outage",
    input: {
      desired: {
        checkout: 2,
        billing: 2,
      },
      live: {
        checkout: 3,
        billing: 2,
      },
      sourceAvailable: false,
    },
    expected: {
      drift: ["checkout"],
      state: {
        checkout: 3,
        billing: 2,
      },
      action: "hold",
    },
  },
  {
    name: "recovery no drift",
    input: {
      desired: {
        checkout: 2,
        billing: 2,
      },
      live: {
        checkout: 2,
        billing: 2,
      },
      sourceAvailable: true,
    },
    expected: {
      drift: [],
      state: {
        checkout: 2,
        billing: 2,
      },
      action: "unchanged",
    },
  },
  {
    name: "unmanaged resource",
    input: {
      desired: {
        checkout: 2,
        billing: 2,
      },
      live: {
        checkout: 2,
        billing: 2,
        rogue: 1,
      },
      sourceAvailable: true,
    },
    expected: {
      drift: ["rogue"],
      state: {
        checkout: 2,
        billing: 2,
      },
      action: "reconcile",
    },
  },
] satisfies Scenario<Input>[];
