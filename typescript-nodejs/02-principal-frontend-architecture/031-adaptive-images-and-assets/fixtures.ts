import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline candidate",
    input: {
      viewport: 300,
      dpr: 2,
      candidates: [
        {
          width: 320,
          bytes: 100,
        },
        {
          width: 640,
          bytes: 200,
        },
        {
          width: 1280,
          bytes: 500,
        },
      ],
      budget: 300,
    },
    expected: {
      width: 640,
      bytes: 200,
      withinBudget: true,
    },
  },
  {
    name: "oversized requirement",
    input: {
      viewport: 700,
      dpr: 2,
      candidates: [
        {
          width: 320,
          bytes: 100,
        },
        {
          width: 640,
          bytes: 200,
        },
        {
          width: 1280,
          bytes: 500,
        },
      ],
      budget: 300,
    },
    expected: {
      width: 1280,
      bytes: 500,
      withinBudget: false,
    },
  },
  {
    name: "recovery smaller viewport",
    input: {
      viewport: 160,
      dpr: 2,
      candidates: [
        {
          width: 320,
          bytes: 100,
        },
        {
          width: 640,
          bytes: 200,
        },
        {
          width: 1280,
          bytes: 500,
        },
      ],
      budget: 300,
    },
    expected: {
      width: 320,
      bytes: 100,
      withinBudget: true,
    },
  },
  {
    name: "no assets",
    input: {
      viewport: 300,
      dpr: 2,
      candidates: [],
      budget: 300,
    },
    error: "No candidates",
  },
] satisfies Scenario<Input>[];
