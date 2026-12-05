import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline deduplicated",
    input: {
      total: 2,
      chunks: [
        {
          index: 0,
          data: "ab",
        },
        {
          index: 0,
          data: "ab",
        },
        {
          index: 1,
          data: "cd",
        },
      ],
    },
    expected: {
      complete: true,
      received: 2,
      payload: "abcd",
    },
  },
  {
    name: "conflicting retry",
    input: {
      total: 2,
      chunks: [
        {
          index: 0,
          data: "ab",
        },
        {
          index: 0,
          data: "xx",
        },
      ],
    },
    error: "Conflicting",
  },
  {
    name: "recovery reordered delivery",
    input: {
      total: 2,
      chunks: [
        {
          index: 1,
          data: "cd",
        },
        {
          index: 0,
          data: "ab",
        },
      ],
    },
    expected: {
      complete: true,
      received: 2,
      payload: "abcd",
    },
  },
  {
    name: "partial upload",
    input: {
      total: 2,
      chunks: [
        {
          index: 0,
          data: "ab",
        },
      ],
    },
    expected: {
      complete: false,
      received: 1,
      payload: null,
    },
  },
] satisfies Scenario<Input>[];
