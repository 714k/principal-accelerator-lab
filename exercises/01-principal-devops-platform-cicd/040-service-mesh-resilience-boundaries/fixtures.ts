import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "nested retry overload",
    input: {
      requests: 10,
      appAttempts: 3,
      meshAttempts: 3,
      capacity: 50,
    },
    expected: {
      attempts: 90,
      amplification: 9,
      overload: 40,
    },
  },
  {
    name: "larger failure spike",
    input: {
      requests: 20,
      appAttempts: 3,
      meshAttempts: 3,
      capacity: 50,
    },
    expected: {
      attempts: 180,
      amplification: 9,
      overload: 130,
    },
  },
  {
    name: "recovery one owner",
    input: {
      requests: 10,
      appAttempts: 3,
      meshAttempts: 1,
      capacity: 50,
    },
    expected: {
      attempts: 30,
      amplification: 3,
      overload: 0,
    },
  },
  {
    name: "no traffic",
    input: {
      requests: 0,
      appAttempts: 3,
      meshAttempts: 3,
      capacity: 50,
    },
    expected: {
      attempts: 0,
      amplification: 9,
      overload: 0,
    },
  },
] satisfies Scenario<Input>[];
