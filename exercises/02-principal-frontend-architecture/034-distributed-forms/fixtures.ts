import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "out-of-order baseline",
    input: {
      current: 2,
      responses: [
        {
          version: 2,
          valid: true,
        },
        {
          version: 1,
          valid: false,
        },
      ],
    },
    expected: {
      valid: true,
      discarded: 1,
    },
  },
  {
    name: "only stale response",
    input: {
      current: 2,
      responses: [
        {
          version: 1,
          valid: false,
        },
      ],
    },
    expected: {
      valid: null,
      discarded: 1,
    },
  },
  {
    name: "recovery current rejection",
    input: {
      current: 2,
      responses: [
        {
          version: 2,
          valid: false,
        },
      ],
    },
    expected: {
      valid: false,
      discarded: 0,
    },
  },
  {
    name: "no response",
    input: {
      current: 2,
      responses: [],
    },
    expected: {
      valid: null,
      discarded: 0,
    },
  },
] satisfies Scenario<Input>[];
