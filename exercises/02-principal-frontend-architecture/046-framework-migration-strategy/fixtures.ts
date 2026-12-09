import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline coexistence",
    input: {
      shared: {
        user: "u1",
        theme: "light",
      },
      adapters: [
        {
          name: "checkout-v2",
          user: "u1",
          theme: "light",
        },
        {
          name: "billing-v1",
          user: "u1",
          theme: "light",
        },
      ],
    },
    expected: {
      compatible: true,
      incompatible: [],
    },
  },
  {
    name: "split identity",
    input: {
      shared: {
        user: "u1",
        theme: "light",
      },
      adapters: [
        {
          name: "checkout-v2",
          user: "u1",
          theme: "light",
        },
        {
          name: "billing-v1",
          user: "u2",
          theme: "light",
        },
      ],
    },
    expected: {
      compatible: false,
      incompatible: ["billing-v1"],
    },
  },
  {
    name: "recovery shared adapter",
    input: {
      shared: {
        user: "u1",
        theme: "light",
      },
      adapters: [
        {
          name: "checkout-v2",
          user: "u1",
          theme: "light",
        },
      ],
    },
    expected: {
      compatible: true,
      incompatible: [],
    },
  },
  {
    name: "theme mismatch",
    input: {
      shared: {
        user: "u1",
        theme: "dark",
      },
      adapters: [
        {
          name: "checkout-v2",
          user: "u1",
          theme: "light",
        },
        {
          name: "billing-v1",
          user: "u1",
          theme: "light",
        },
      ],
    },
    expected: {
      compatible: false,
      incompatible: ["checkout-v2", "billing-v1"],
    },
  },
] satisfies Scenario<Input>[];
