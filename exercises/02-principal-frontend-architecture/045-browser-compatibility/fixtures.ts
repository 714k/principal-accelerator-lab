import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline native",
    input: {
      native: true,
      value: {
        cart: [1, 2],
      },
      date: false,
    },
    expected: {
      result: {
        cart: [1, 2],
      },
      independent: true,
    },
  },
  {
    name: "unsupported fallback value",
    input: {
      native: false,
      value: {
        cart: [1, 2],
      },
      date: true,
    },
    error: "JSON data",
  },
  {
    name: "recovery JSON fallback",
    input: {
      native: false,
      value: {
        cart: [1, 2],
      },
      date: false,
    },
    expected: {
      result: {
        cart: [1, 2],
      },
      independent: true,
    },
  },
  {
    name: "native Date semantics",
    input: {
      native: true,
      value: {
        cart: [1, 2],
      },
      date: true,
    },
    expected: {
      result: "2025-01-01T00:00:00.000Z",
      independent: true,
    },
  },
] satisfies Scenario<Input>[];
