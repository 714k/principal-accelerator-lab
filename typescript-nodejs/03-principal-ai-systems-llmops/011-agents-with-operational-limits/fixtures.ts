import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline",
    input: {
      capabilities: ["search"],
      maxSteps: 3,
      budget: 5,
      maxRepeats: 2,
      plan: [
        {
          tool: "search",
          cost: 2,
        },
        {
          tool: "search",
          cost: 2,
        },
      ],
    },
    expected: {
      steps: 2,
      spent: 4,
      stop: "complete",
    },
  },
  {
    name: "loop bounded",
    input: {
      capabilities: ["search"],
      maxSteps: 3,
      budget: 5,
      maxRepeats: 2,
      plan: [
        {
          tool: "search",
          cost: 2,
        },
        {
          tool: "search",
          cost: 2,
        },
        {
          tool: "search",
          cost: 0,
        },
      ],
    },
    expected: {
      steps: 2,
      spent: 4,
      stop: "repetition",
    },
  },
  {
    name: "recovery larger approved budget",
    input: {
      capabilities: ["search"],
      maxSteps: 3,
      budget: 2,
      maxRepeats: 2,
      plan: [
        {
          tool: "search",
          cost: 2,
        },
      ],
    },
    expected: {
      steps: 1,
      spent: 2,
      stop: "complete",
    },
  },
  {
    name: "unauthorized action",
    input: {
      capabilities: ["search"],
      maxSteps: 3,
      budget: 5,
      maxRepeats: 2,
      plan: [
        {
          tool: "export",
          cost: 1,
        },
      ],
    },
    expected: {
      steps: 0,
      spent: 0,
      stop: "capability",
    },
  },
  {
    name: "cost precheck",
    input: {
      capabilities: ["search"],
      maxSteps: 3,
      budget: 3,
      maxRepeats: 2,
      plan: [
        {
          tool: "search",
          cost: 2,
        },
        {
          tool: "search",
          cost: 2,
        },
      ],
    },
    expected: {
      steps: 1,
      spent: 2,
      stop: "budget",
    },
  },
] satisfies Scenario<Input>[];
