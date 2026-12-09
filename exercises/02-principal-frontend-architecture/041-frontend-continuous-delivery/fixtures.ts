import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline release",
    input: {
      candidateShell: 2,
      previousShell: 1,
      modules: [
        {
          name: "checkout",
          min: 1,
          max: 2,
          available: true,
        },
        {
          name: "billing",
          min: 1,
          max: 2,
          available: true,
        },
      ],
    },
    expected: {
      shell: 2,
      blocked: [],
      action: "release",
    },
  },
  {
    name: "module unavailable",
    input: {
      candidateShell: 2,
      previousShell: 1,
      modules: [
        {
          name: "checkout",
          min: 1,
          max: 2,
          available: true,
        },
        {
          name: "billing",
          min: 1,
          max: 2,
          available: false,
        },
      ],
    },
    expected: {
      shell: 1,
      blocked: ["billing"],
      action: "retain",
    },
  },
  {
    name: "recovery compatible rollback candidate",
    input: {
      candidateShell: 1,
      previousShell: 1,
      modules: [
        {
          name: "checkout",
          min: 1,
          max: 2,
          available: true,
        },
        {
          name: "billing",
          min: 1,
          max: 2,
          available: true,
        },
      ],
    },
    expected: {
      shell: 1,
      blocked: [],
      action: "release",
    },
  },
  {
    name: "unsupported new shell",
    input: {
      candidateShell: 3,
      previousShell: 1,
      modules: [
        {
          name: "checkout",
          min: 1,
          max: 2,
          available: true,
        },
        {
          name: "billing",
          min: 1,
          max: 2,
          available: true,
        },
      ],
    },
    expected: {
      shell: 1,
      blocked: ["checkout", "billing"],
      action: "retain",
    },
  },
] satisfies Scenario<Input>[];
