import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline coexistence",
    input: {
      apps: [
        {
          name: "checkout",
          builder: "vite",
          contract: 2,
        },
        {
          name: "billing",
          builder: "webpack",
          contract: 1,
        },
      ],
      supported: [1, 2],
    },
    expected: [
      {
        app: "checkout",
        accepted: true,
        manifest: {
          entry: "checkout/index.js",
          contract: 2,
        },
      },
      {
        app: "billing",
        accepted: true,
        manifest: {
          entry: "billing/index.js",
          contract: 1,
        },
      },
    ],
  },
  {
    name: "unsupported legacy",
    input: {
      apps: [
        {
          name: "checkout",
          builder: "vite",
          contract: 2,
        },
        {
          name: "billing",
          builder: "webpack",
          contract: 1,
        },
      ],
      supported: [2],
    },
    expected: [
      {
        app: "checkout",
        accepted: true,
        manifest: {
          entry: "checkout/index.js",
          contract: 2,
        },
      },
      {
        app: "billing",
        accepted: false,
        manifest: {
          entry: "billing/index.js",
          contract: 1,
        },
      },
    ],
  },
  {
    name: "recovery bridge",
    input: {
      apps: [
        {
          name: "billing",
          builder: "webpack",
          contract: 1,
        },
      ],
      supported: [1, 2],
    },
    expected: [
      {
        app: "billing",
        accepted: true,
        manifest: {
          entry: "billing/index.js",
          contract: 1,
        },
      },
    ],
  },
  {
    name: "empty catalog",
    input: {
      apps: [],
      supported: [1, 2],
    },
    expected: [],
  },
] satisfies Scenario<Input>[];
