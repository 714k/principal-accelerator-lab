import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "consistent answer",
    input: {
      evidence: [
        {
          id: "a",
          authorized: true,
          value: "30 days",
        },
        {
          id: "b",
          authorized: true,
          value: "30 days",
        },
      ],
    },
    expected: {
      state: "answer",
      answer: "30 days",
      sources: ["a", "b"],
    },
  },
  {
    name: "contradiction",
    input: {
      evidence: [
        {
          id: "a",
          authorized: true,
          value: "30 days",
        },
        {
          id: "b",
          authorized: true,
          value: "14 days",
        },
      ],
    },
    expected: {
      state: "review",
      answer: null,
      sources: ["a", "b"],
    },
  },
  {
    name: "recovery reviewed evidence",
    input: {
      evidence: [
        {
          id: "a",
          authorized: true,
          value: "30 days",
        },
      ],
    },
    expected: {
      state: "answer",
      answer: "30 days",
      sources: ["a"],
    },
  },
  {
    name: "no authorized evidence",
    input: {
      evidence: [
        {
          id: "secret",
          authorized: false,
          value: "30 days",
        },
      ],
    },
    expected: {
      state: "abstain",
      answer: null,
      sources: [],
    },
  },
] satisfies Scenario<Input>[];
