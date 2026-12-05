import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "crash then replay",
    input: {
      attempts: [
        {
          operation: "credit-1",
          amount: 5,
          crashAfterEffect: true,
        },
        {
          operation: "credit-1",
          amount: 5,
          crashAfterEffect: false,
        },
      ],
    },
    expected: {
      balance: 5,
      effects: 1,
      completed: ["credit-1"],
    },
  },
  {
    name: "failure leaves pending checkpoint",
    input: {
      attempts: [
        {
          operation: "credit-1",
          amount: 5,
          crashAfterEffect: true,
        },
      ],
    },
    expected: {
      balance: 5,
      effects: 1,
      completed: [],
    },
  },
  {
    name: "recovery additional operation",
    input: {
      attempts: [
        {
          operation: "credit-1",
          amount: 5,
          crashAfterEffect: true,
        },
        {
          operation: "credit-1",
          amount: 5,
          crashAfterEffect: false,
        },
        {
          operation: "credit-2",
          amount: 3,
          crashAfterEffect: false,
        },
      ],
    },
    expected: {
      balance: 8,
      effects: 2,
      completed: ["credit-1", "credit-2"],
    },
  },
  {
    name: "conflicting replay",
    input: {
      attempts: [
        {
          operation: "credit-1",
          amount: 5,
          crashAfterEffect: true,
        },
        {
          operation: "credit-1",
          amount: 6,
          crashAfterEffect: false,
        },
      ],
    },
    error: "Conflicting",
  },
] satisfies Scenario<Input>[];
