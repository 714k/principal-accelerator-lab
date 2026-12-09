import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline lift",
    input: {
      clickLift: 0.2,
      cohorts: [
        {
          name: "support",
          baseline: 0.9,
          candidate: 0.9,
        },
        {
          name: "sales",
          baseline: 0.9,
          candidate: 0.95,
        },
      ],
      maxDrop: 0.02,
    },
    expected: {
      failed: [],
      promote: true,
    },
  },
  {
    name: "quality guardrail",
    input: {
      clickLift: 0.2,
      cohorts: [
        {
          name: "support",
          baseline: 0.9,
          candidate: 0.8,
        },
      ],
      maxDrop: 0.02,
    },
    expected: {
      failed: ["support"],
      promote: false,
    },
  },
  {
    name: "recovery allowed boundary",
    input: {
      clickLift: 0.2,
      cohorts: [
        {
          name: "support",
          baseline: 0.9,
          candidate: 0.88,
        },
      ],
      maxDrop: 0.02,
    },
    expected: {
      failed: [],
      promote: true,
    },
  },
  {
    name: "no engagement improvement",
    input: {
      clickLift: 0,
      cohorts: [
        {
          name: "support",
          baseline: 0.9,
          candidate: 0.9,
        },
        {
          name: "sales",
          baseline: 0.9,
          candidate: 0.95,
        },
      ],
      maxDrop: 0.02,
    },
    expected: {
      failed: [],
      promote: false,
    },
  },
] satisfies Scenario<Input>[];
