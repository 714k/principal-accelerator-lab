import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline replay",
    input: {
      version: 1,
      value: 5,
      events: [
        {
          sequence: 2,
          delta: 3,
        },
        {
          sequence: 3,
          delta: 2,
        },
      ],
    },
    expected: {
      version: 3,
      value: 10,
      needsSnapshot: false,
    },
  },
  {
    name: "gap",
    input: {
      version: 1,
      value: 5,
      events: [
        {
          sequence: 3,
          delta: 2,
        },
      ],
    },
    expected: {
      version: 1,
      value: 5,
      needsSnapshot: true,
    },
  },
  {
    name: "recovery snapshot",
    input: {
      version: 2,
      value: 8,
      events: [
        {
          sequence: 2,
          delta: 3,
        },
        {
          sequence: 3,
          delta: 2,
        },
      ],
    },
    expected: {
      version: 3,
      value: 10,
      needsSnapshot: false,
    },
  },
  {
    name: "duplicate replay",
    input: {
      version: 3,
      value: 10,
      events: [
        {
          sequence: 2,
          delta: 3,
        },
        {
          sequence: 3,
          delta: 2,
        },
      ],
    },
    expected: {
      version: 3,
      value: 10,
      needsSnapshot: false,
    },
  },
] satisfies Scenario<Input>[];
