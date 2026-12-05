import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "failure then resume",
    input: {
      validations: [false, true],
    },
    expected: {
      retrievals: 1,
      attempts: 2,
      complete: true,
    },
  },
  {
    name: "all validation attempts fail",
    input: {
      validations: [false, false],
    },
    expected: {
      retrievals: 1,
      attempts: 2,
      complete: false,
    },
  },
  {
    name: "recovery first pass",
    input: {
      validations: [true, true],
    },
    expected: {
      retrievals: 1,
      attempts: 1,
      complete: true,
    },
  },
  {
    name: "no work",
    input: {
      validations: [],
    },
    expected: {
      retrievals: 0,
      attempts: 0,
      complete: false,
    },
  },
] satisfies Scenario<Input>[];
