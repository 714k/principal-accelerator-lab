import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "healthy rollout",
    input: {
      rows: [
        {
          id: "a",
          value: 1,
        },
      ],
      greenWrites: [
        {
          id: "b",
          value: 2,
        },
      ],
      greenHealthy: true,
      schema: "expanded",
    },
    expected: {
      route: "green",
      rows: [
        {
          id: "a",
          value: 1,
        },
        {
          id: "b",
          value: 2,
        },
      ],
    },
  },
  {
    name: "failure routes back",
    input: {
      rows: [
        {
          id: "a",
          value: 1,
        },
      ],
      greenWrites: [
        {
          id: "b",
          value: 2,
        },
      ],
      greenHealthy: false,
      schema: "expanded",
    },
    expected: {
      route: "blue",
      rows: [
        {
          id: "a",
          value: 1,
        },
        {
          id: "b",
          value: 2,
        },
      ],
    },
  },
  {
    name: "recovery after rollback",
    input: {
      rows: [
        {
          id: "a",
          value: 1,
        },
      ],
      greenWrites: [],
      greenHealthy: false,
      schema: "expanded",
    },
    expected: {
      route: "blue",
      rows: [
        {
          id: "a",
          value: 1,
        },
      ],
    },
  },
  {
    name: "unsafe contraction",
    input: {
      rows: [
        {
          id: "a",
          value: 1,
        },
      ],
      greenWrites: [
        {
          id: "b",
          value: 2,
        },
      ],
      greenHealthy: false,
      schema: "contracted",
    },
    error: "Blue cannot",
  },
] satisfies Scenario<Input>[];
