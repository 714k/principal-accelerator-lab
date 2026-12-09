import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline overlap",
    input: {
      text: "refund within thirty days",
      size: 3,
      overlap: 1,
      team: "sales",
      allowed: ["support", "sales"],
    },
    expected: [
      {
        start: 0,
        text: "refund within thirty",
      },
      {
        start: 2,
        text: "thirty days",
      },
    ],
  },
  {
    name: "private source denied",
    input: {
      text: "refund within thirty days",
      size: 3,
      overlap: 1,
      team: "sales",
      allowed: ["support"],
    },
    expected: [],
  },
  {
    name: "recovery authorized support",
    input: {
      text: "refund within thirty days",
      size: 3,
      overlap: 1,
      team: "support",
      allowed: ["support"],
    },
    expected: [
      {
        start: 0,
        text: "refund within thirty",
      },
      {
        start: 2,
        text: "thirty days",
      },
    ],
  },
  {
    name: "nonterminating overlap rejected",
    input: {
      text: "refund within thirty days",
      size: 3,
      overlap: 3,
      team: "sales",
      allowed: ["support", "sales"],
    },
    error: "Overlap",
  },
] satisfies Scenario<Input>[];
