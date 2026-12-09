import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline grounded",
    input: {
      question: "refundDays",
      team: "support",
      documents: [
        {
          id: "a",
          allowed: ["support"],
          facts: {
            refundDays: "30",
          },
        },
      ],
    },
    expected: {
      state: "answer",
      answer: "30",
      citations: ["a"],
    },
  },
  {
    name: "related document missing answer",
    input: {
      question: "refundDeadline",
      team: "support",
      documents: [
        {
          id: "a",
          allowed: ["support"],
          facts: {
            refundDays: "30",
          },
        },
      ],
    },
    expected: {
      state: "abstain",
      answer: null,
      citations: [],
    },
  },
  {
    name: "recovery authorized fact",
    input: {
      question: "refundDays",
      team: "support",
      documents: [
        {
          id: "a",
          allowed: ["support"],
          facts: {
            refundDays: "30",
          },
        },
      ],
    },
    expected: {
      state: "answer",
      answer: "30",
      citations: ["a"],
    },
  },
  {
    name: "unauthorized evidence",
    input: {
      question: "refundDays",
      team: "sales",
      documents: [
        {
          id: "a",
          allowed: ["support"],
          facts: {
            refundDays: "30",
          },
        },
      ],
    },
    expected: {
      state: "abstain",
      answer: null,
      citations: [],
    },
  },
] satisfies Scenario<Input>[];
