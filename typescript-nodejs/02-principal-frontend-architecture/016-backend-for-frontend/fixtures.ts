import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline",
    input: {
      dependencies: [
        {
          name: "identity",
          required: true,
          fails: false,
        },
        {
          name: "orders",
          required: true,
          fails: false,
        },
        {
          name: "offers",
          required: false,
          fails: false,
        },
      ],
    },
    expected: {
      status: 200,
      data: {
        identity: "identity-data",
        orders: "orders-data",
        offers: "offers-data",
      },
      degraded: [],
    },
  },
  {
    name: "required failure",
    input: {
      dependencies: [
        {
          name: "identity",
          required: true,
          fails: true,
        },
      ],
    },
    expected: {
      status: 503,
      data: {
        identity: null,
      },
      degraded: ["identity"],
    },
  },
  {
    name: "recovery optional degradation",
    input: {
      dependencies: [
        {
          name: "identity",
          required: true,
          fails: false,
        },
        {
          name: "offers",
          required: false,
          fails: true,
        },
      ],
    },
    expected: {
      status: 200,
      data: {
        identity: "identity-data",
        offers: null,
      },
      degraded: ["offers"],
    },
  },
  {
    name: "no dependencies",
    input: {
      dependencies: [],
    },
    expected: {
      status: 200,
      data: {},
      degraded: [],
    },
  },
] satisfies Scenario<Input>[];
