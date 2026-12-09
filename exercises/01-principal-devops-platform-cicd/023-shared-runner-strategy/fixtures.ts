import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline fair scheduling",
    input: {
      slots: 2,
      jobs: [
        {
          id: "a1",
          team: "checkout",
          trusted: false,
          needsSecret: false,
        },
        {
          id: "a2",
          team: "checkout",
          trusted: false,
          needsSecret: false,
        },
        {
          id: "b1",
          team: "billing",
          trusted: true,
          needsSecret: true,
        },
      ],
    },
    expected: {
      scheduled: ["a1", "b1"],
      denied: [],
    },
  },
  {
    name: "untrusted secret request",
    input: {
      slots: 2,
      jobs: [
        {
          id: "a1",
          team: "checkout",
          trusted: false,
          needsSecret: true,
        },
        {
          id: "b1",
          team: "billing",
          trusted: true,
          needsSecret: true,
        },
      ],
    },
    expected: {
      scheduled: ["b1"],
      denied: ["a1"],
    },
  },
  {
    name: "recovery capacity",
    input: {
      slots: 3,
      jobs: [
        {
          id: "a1",
          team: "checkout",
          trusted: false,
          needsSecret: false,
        },
        {
          id: "a2",
          team: "checkout",
          trusted: false,
          needsSecret: false,
        },
        {
          id: "b1",
          team: "billing",
          trusted: true,
          needsSecret: true,
        },
      ],
    },
    expected: {
      scheduled: ["a1", "b1", "a2"],
      denied: [],
    },
  },
  {
    name: "zero capacity",
    input: {
      slots: 0,
      jobs: [
        {
          id: "a1",
          team: "checkout",
          trusted: false,
          needsSecret: false,
        },
        {
          id: "a2",
          team: "checkout",
          trusted: false,
          needsSecret: false,
        },
        {
          id: "b1",
          team: "billing",
          trusted: true,
          needsSecret: true,
        },
      ],
    },
    expected: {
      scheduled: [],
      denied: [],
    },
  },
] satisfies Scenario<Input>[];
