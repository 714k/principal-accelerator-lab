import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline protected",
    input: {
      objects: [
        {
          id: "checkout",
          critical: true,
          age: 100,
        },
        {
          id: "billing",
          critical: false,
          age: 100,
        },
      ],
      coldAfter: 30,
      protectCritical: true,
    },
    expected: [
      {
        id: "checkout",
        tier: "hot",
        latencyMs: 5,
      },
      {
        id: "billing",
        tier: "cold",
        latencyMs: 500,
      },
    ],
  },
  {
    name: "unsafe blanket rule",
    input: {
      objects: [
        {
          id: "checkout",
          critical: true,
          age: 100,
        },
        {
          id: "billing",
          critical: false,
          age: 100,
        },
      ],
      coldAfter: 30,
      protectCritical: false,
    },
    expected: [
      {
        id: "checkout",
        tier: "cold",
        latencyMs: 500,
      },
      {
        id: "billing",
        tier: "cold",
        latencyMs: 500,
      },
    ],
  },
  {
    name: "recovery restored policy",
    input: {
      objects: [
        {
          id: "checkout",
          critical: true,
          age: 100,
        },
        {
          id: "billing",
          critical: false,
          age: 100,
        },
      ],
      coldAfter: 101,
      protectCritical: true,
    },
    expected: [
      {
        id: "checkout",
        tier: "hot",
        latencyMs: 5,
      },
      {
        id: "billing",
        tier: "hot",
        latencyMs: 5,
      },
    ],
  },
  {
    name: "threshold boundary",
    input: {
      objects: [
        {
          id: "checkout",
          critical: true,
          age: 100,
        },
        {
          id: "billing",
          critical: false,
          age: 100,
        },
      ],
      coldAfter: 100,
      protectCritical: true,
    },
    expected: [
      {
        id: "checkout",
        tier: "hot",
        latencyMs: 5,
      },
      {
        id: "billing",
        tier: "cold",
        latencyMs: 500,
      },
    ],
  },
] satisfies Scenario<Input>[];
