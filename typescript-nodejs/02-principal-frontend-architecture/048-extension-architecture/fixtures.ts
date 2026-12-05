import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline",
    input: {
      host: 2,
      extensions: [
        {
          name: "checkout",
          api: 2,
          throws: false,
        },
        {
          name: "billing",
          api: 2,
          throws: false,
        },
      ],
    },
    expected: [
      {
        name: "checkout",
        state: "ready",
      },
      {
        name: "billing",
        state: "ready",
      },
    ],
  },
  {
    name: "initializer failure",
    input: {
      host: 2,
      extensions: [
        {
          name: "checkout",
          api: 2,
          throws: false,
        },
        {
          name: "billing",
          api: 2,
          throws: true,
        },
      ],
    },
    expected: [
      {
        name: "checkout",
        state: "ready",
      },
      {
        name: "billing",
        state: "failed",
      },
    ],
  },
  {
    name: "recovery compatible module",
    input: {
      host: 2,
      extensions: [
        {
          name: "billing",
          api: 2,
          throws: false,
        },
      ],
    },
    expected: [
      {
        name: "billing",
        state: "ready",
      },
    ],
  },
  {
    name: "incompatible not initialized",
    input: {
      host: 2,
      extensions: [
        {
          name: "billing",
          api: 1,
          throws: true,
        },
      ],
    },
    expected: [
      {
        name: "billing",
        state: "incompatible",
      },
    ],
  },
] satisfies Scenario<Input>[];
