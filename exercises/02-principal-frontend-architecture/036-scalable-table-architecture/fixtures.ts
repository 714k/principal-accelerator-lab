import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline first page",
    input: {
      rows: [
        {
          id: 1,
          created: 1,
        },
        {
          id: 2,
          created: 1,
        },
        {
          id: 3,
          created: 3,
        },
      ],
      snapshot: 2,
      after: 0,
      limit: 1,
      selected: 2,
    },
    expected: {
      ids: [1],
      next: 1,
      selectionExists: true,
    },
  },
  {
    name: "deleted selected row",
    input: {
      rows: [
        {
          id: 1,
          created: 1,
        },
      ],
      snapshot: 2,
      after: 0,
      limit: 1,
      selected: 2,
    },
    expected: {
      ids: [1],
      next: 1,
      selectionExists: false,
    },
  },
  {
    name: "recovery second page",
    input: {
      rows: [
        {
          id: 1,
          created: 1,
        },
        {
          id: 2,
          created: 1,
        },
        {
          id: 3,
          created: 3,
        },
      ],
      snapshot: 2,
      after: 1,
      limit: 1,
      selected: 2,
    },
    expected: {
      ids: [2],
      next: 2,
      selectionExists: true,
    },
  },
  {
    name: "end of snapshot",
    input: {
      rows: [
        {
          id: 1,
          created: 1,
        },
        {
          id: 2,
          created: 1,
        },
        {
          id: 3,
          created: 3,
        },
      ],
      snapshot: 2,
      after: 2,
      limit: 1,
      selected: 2,
    },
    expected: {
      ids: [],
      next: null,
      selectionExists: true,
    },
  },
] satisfies Scenario<Input>[];
