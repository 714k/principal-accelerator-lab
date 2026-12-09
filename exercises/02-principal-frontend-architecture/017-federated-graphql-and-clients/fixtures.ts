import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline",
    input: {
      fields: {
        "invoice.id": 1,
        "invoice.total": 2,
      },
      selected: ["invoice.id", "invoice.total"],
      budget: 3,
    },
    expected: {
      missing: [],
      cost: 3,
      allowed: true,
    },
  },
  {
    name: "removed field",
    input: {
      fields: {
        "invoice.id": 1,
      },
      selected: ["invoice.id", "invoice.total"],
      budget: 3,
    },
    expected: {
      missing: ["invoice.total"],
      cost: 1,
      allowed: false,
    },
  },
  {
    name: "recovery reduced query",
    input: {
      fields: {
        "invoice.id": 1,
        "invoice.total": 2,
      },
      selected: ["invoice.id"],
      budget: 3,
    },
    expected: {
      missing: [],
      cost: 1,
      allowed: true,
    },
  },
  {
    name: "complexity exceeded",
    input: {
      fields: {
        "invoice.id": 1,
        "invoice.total": 2,
      },
      selected: ["invoice.id", "invoice.total"],
      budget: 2,
    },
    expected: {
      missing: [],
      cost: 3,
      allowed: false,
    },
  },
] satisfies Scenario<Input>[];
