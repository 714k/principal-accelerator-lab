import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline owner isolation",
    input: {
      owner: "support",
      workspace: "w1",
      now: 100,
      memories: [
        {
          id: "a",
          owner: "support",
          workspace: "w1",
          expires: 101,
          text: "allowed",
        },
        {
          id: "b",
          owner: "sales",
          workspace: "w1",
          expires: 200,
          text: "private",
        },
      ],
    },
    expected: [
      {
        id: "a",
        text: "allowed",
      },
    ],
  },
  {
    name: "wrong workspace",
    input: {
      owner: "support",
      workspace: "w2",
      now: 100,
      memories: [
        {
          id: "a",
          owner: "support",
          workspace: "w1",
          expires: 101,
          text: "allowed",
        },
        {
          id: "b",
          owner: "sales",
          workspace: "w1",
          expires: 200,
          text: "private",
        },
      ],
    },
    expected: [],
  },
  {
    name: "recovery correct sales identity",
    input: {
      owner: "sales",
      workspace: "w1",
      now: 100,
      memories: [
        {
          id: "a",
          owner: "support",
          workspace: "w1",
          expires: 101,
          text: "allowed",
        },
        {
          id: "b",
          owner: "sales",
          workspace: "w1",
          expires: 200,
          text: "private",
        },
      ],
    },
    expected: [
      {
        id: "b",
        text: "private",
      },
    ],
  },
  {
    name: "expiry boundary",
    input: {
      owner: "support",
      workspace: "w1",
      now: 101,
      memories: [
        {
          id: "a",
          owner: "support",
          workspace: "w1",
          expires: 101,
          text: "allowed",
        },
        {
          id: "b",
          owner: "sales",
          workspace: "w1",
          expires: 200,
          text: "private",
        },
      ],
    },
    expected: [],
  },
] satisfies Scenario<Input>[];
