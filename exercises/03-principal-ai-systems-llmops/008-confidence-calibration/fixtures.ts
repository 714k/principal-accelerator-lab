import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "overconfident baseline",
    input: {
      predictions: [
        {
          confidence: 0.9,
          correct: true,
        },
        {
          confidence: 0.9,
          correct: false,
        },
      ],
    },
    expected: {
      brier: 0.41,
      gap: 0.4,
    },
  },
  {
    name: "wrong certainty",
    input: {
      predictions: [
        {
          confidence: 1,
          correct: false,
        },
      ],
    },
    expected: {
      brier: 1,
      gap: 1,
    },
  },
  {
    name: "recovery calibration",
    input: {
      predictions: [
        {
          confidence: 0.5,
          correct: true,
        },
        {
          confidence: 0.5,
          correct: false,
        },
      ],
    },
    expected: {
      brier: 0.25,
      gap: 0,
    },
  },
  {
    name: "invalid confidence",
    input: {
      predictions: [
        {
          confidence: 1.1,
          correct: true,
        },
      ],
    },
    error: "confidence",
  },
] satisfies Scenario<Input>[];
