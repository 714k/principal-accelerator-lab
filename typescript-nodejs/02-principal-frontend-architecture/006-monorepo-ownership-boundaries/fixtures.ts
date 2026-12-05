import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline",
    input: {
      edges: [
        {
          from: "checkout",
          to: "billing",
          entry: "index",
        },
        {
          from: "billing",
          to: "billing",
          entry: "internal",
        },
      ],
      publicEntries: {
        billing: ["index"],
      },
    },
    expected: [],
  },
  {
    name: "private import",
    input: {
      edges: [
        {
          from: "checkout",
          to: "billing",
          entry: "internal",
        },
      ],
      publicEntries: {
        billing: ["index"],
      },
    },
    expected: ["checkout->billing/internal"],
  },
  {
    name: "recovery public entry",
    input: {
      edges: [
        {
          from: "checkout",
          to: "billing",
          entry: "index",
        },
      ],
      publicEntries: {
        billing: ["index"],
      },
    },
    expected: [],
  },
  {
    name: "unknown package denied",
    input: {
      edges: [
        {
          from: "checkout",
          to: "missing",
          entry: "index",
        },
      ],
      publicEntries: {
        billing: ["index"],
      },
    },
    expected: ["checkout->missing/index"],
  },
] satisfies Scenario<Input>[];
