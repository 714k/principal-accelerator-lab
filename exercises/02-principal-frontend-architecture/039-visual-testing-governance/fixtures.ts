import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "font approval still blocks clipping",
    input: {
      approvedCauses: ["font"],
      findings: [
        {
          id: "a",
          cause: "font",
          critical: false,
        },
        {
          id: "b",
          cause: "geometry",
          critical: true,
        },
      ],
    },
    expected: ["b"],
  },
  {
    name: "unreviewed change",
    input: {
      approvedCauses: [],
      findings: [
        {
          id: "a",
          cause: "font",
          critical: false,
        },
        {
          id: "b",
          cause: "geometry",
          critical: true,
        },
      ],
    },
    expected: ["a", "b"],
  },
  {
    name: "recovery fixed geometry",
    input: {
      approvedCauses: ["font"],
      findings: [
        {
          id: "a",
          cause: "font",
          critical: false,
        },
      ],
    },
    expected: [],
  },
  {
    name: "critical font cannot waive",
    input: {
      approvedCauses: ["font"],
      findings: [
        {
          id: "a",
          cause: "font",
          critical: true,
        },
      ],
    },
    expected: ["a"],
  },
] satisfies Scenario<Input>[];
