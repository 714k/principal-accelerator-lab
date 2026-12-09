import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "inner close restores its trigger",
    input: {
      initialFocus: "checkout-trigger",
      actions: [
        {
          type: "open",
          trigger: "checkout-trigger",
          first: "outer-first",
        },
        {
          type: "open",
          trigger: "billing-trigger",
          first: "inner-first",
        },
        {
          type: "close",
        },
      ],
    },
    expected: {
      focus: "billing-trigger",
      open: 1,
    },
  },
  {
    name: "unbalanced close",
    input: {
      initialFocus: "x",
      actions: [
        {
          type: "close",
        },
      ],
    },
    error: "No open",
  },
  {
    name: "recovery close outer",
    input: {
      initialFocus: "checkout-trigger",
      actions: [
        {
          type: "open",
          trigger: "checkout-trigger",
          first: "outer-first",
        },
        {
          type: "open",
          trigger: "billing-trigger",
          first: "inner-first",
        },
        {
          type: "close",
        },
        {
          type: "close",
        },
      ],
    },
    expected: {
      focus: "checkout-trigger",
      open: 0,
    },
  },
  {
    name: "no dialogs",
    input: {
      initialFocus: "checkout-trigger",
      actions: [],
    },
    expected: {
      focus: "checkout-trigger",
      open: 0,
    },
  },
] satisfies Scenario<Input>[];
