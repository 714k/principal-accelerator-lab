import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline allocation",
    input: {
      direct: {
        checkout: 100,
        billing: 50,
      },
      shared: 5,
      unattributed: 7,
    },
    expected: {
      ledger: {
        billing: 53,
        checkout: 102,
      },
      unattributed: 7,
      total: 162,
    },
  },
  {
    name: "untagged increase",
    input: {
      direct: {
        checkout: 100,
        billing: 50,
      },
      shared: 5,
      unattributed: 20,
    },
    expected: {
      ledger: {
        billing: 53,
        checkout: 102,
      },
      unattributed: 20,
      total: 175,
    },
  },
  {
    name: "recovery attribution",
    input: {
      direct: {
        checkout: 107,
        billing: 50,
      },
      shared: 5,
      unattributed: 0,
    },
    expected: {
      ledger: {
        billing: 53,
        checkout: 109,
      },
      unattributed: 0,
      total: 162,
    },
  },
  {
    name: "fractional cent rejected",
    input: {
      direct: {
        checkout: 100,
        billing: 50,
      },
      shared: 0.5,
      unattributed: 7,
    },
    error: "cost cents",
  },
] satisfies Scenario<Input>[];
