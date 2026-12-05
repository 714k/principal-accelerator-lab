import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline scoped cache",
    input: {
      requests: [
        {
          user: "checkout",
          path: "/home",
          revision: 1,
          body: "A",
        },
        {
          user: "billing",
          path: "/home",
          revision: 1,
          body: "B",
        },
        {
          user: "checkout",
          path: "/home",
          revision: 1,
          body: "A2",
        },
      ],
    },
    expected: [
      {
        hit: false,
        body: "A",
      },
      {
        hit: false,
        body: "B",
      },
      {
        hit: true,
        body: "A",
      },
    ],
  },
  {
    name: "revision invalidates",
    input: {
      requests: [
        {
          user: "checkout",
          path: "/home",
          revision: 1,
          body: "A",
        },
        {
          user: "checkout",
          path: "/home",
          revision: 2,
          body: "new",
        },
      ],
    },
    expected: [
      {
        hit: false,
        body: "A",
      },
      {
        hit: false,
        body: "new",
      },
    ],
  },
  {
    name: "recovery fresh cache",
    input: {
      requests: [
        {
          user: "billing",
          path: "/home",
          revision: 1,
          body: "B",
        },
      ],
    },
    expected: [
      {
        hit: false,
        body: "B",
      },
    ],
  },
  {
    name: "no requests",
    input: {
      requests: [],
    },
    expected: [],
  },
] satisfies Scenario<Input>[];
