import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline revoke clears both",
    input: {
      initial: true,
      actions: [
        {
          type: "event",
          name: "checkout.view",
        },
        {
          type: "event",
          name: "billing.view",
        },
        {
          type: "revoke",
        },
      ],
    },
    expected: {
      consent: false,
      queue: [],
      discarded: 2,
    },
  },
  {
    name: "stale event after revoke",
    input: {
      initial: true,
      actions: [
        {
          type: "event",
          name: "checkout.view",
        },
        {
          type: "event",
          name: "billing.view",
        },
        {
          type: "revoke",
        },
        {
          type: "event",
          name: "late",
        },
      ],
    },
    expected: {
      consent: false,
      queue: [],
      discarded: 3,
    },
  },
  {
    name: "recovery new consent",
    input: {
      initial: true,
      actions: [
        {
          type: "event",
          name: "checkout.view",
        },
        {
          type: "event",
          name: "billing.view",
        },
        {
          type: "revoke",
        },
        {
          type: "grant",
        },
        {
          type: "event",
          name: "new",
        },
      ],
    },
    expected: {
      consent: true,
      queue: ["new"],
      discarded: 2,
    },
  },
  {
    name: "no initial consent",
    input: {
      initial: false,
      actions: [
        {
          type: "event",
          name: "x",
        },
      ],
    },
    expected: {
      consent: false,
      queue: [],
      discarded: 1,
    },
  },
] satisfies Scenario<Input>[];
