import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "out-of-order baseline",
    input: {
      currentQuery: 2,
      currentFilter: "billing",
      responses: [
        {
          query: 2,
          filter: "billing",
          items: ["new"],
        },
        {
          query: 1,
          filter: "checkout",
          items: ["old"],
        },
      ],
    },
    expected: {
      items: ["new"],
      ignored: 1,
    },
  },
  {
    name: "wrong filter same query",
    input: {
      currentQuery: 2,
      currentFilter: "billing",
      responses: [
        {
          query: 2,
          filter: "checkout",
          items: ["leak"],
        },
      ],
    },
    expected: {
      items: [],
      ignored: 1,
    },
  },
  {
    name: "recovery current filter",
    input: {
      currentQuery: 2,
      currentFilter: "billing",
      responses: [
        {
          query: 2,
          filter: "billing",
          items: ["new"],
        },
      ],
    },
    expected: {
      items: ["new"],
      ignored: 0,
    },
  },
  {
    name: "empty results",
    input: {
      currentQuery: 2,
      currentFilter: "billing",
      responses: [
        {
          query: 2,
          filter: "billing",
          items: [],
        },
      ],
    },
    expected: {
      items: [],
      ignored: 0,
    },
  },
] satisfies Scenario<Input>[];
