import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "failure and recovery",
    input: {
      draft: "unsaved",
      attempts: [false, true],
    },
    expected: {
      draft: "unsaved",
      history: ["local-fallback", "billing"],
    },
  },
  {
    name: "persistent failure",
    input: {
      draft: "unsaved",
      attempts: [false, false],
    },
    expected: {
      draft: "unsaved",
      history: ["local-fallback", "local-fallback"],
    },
  },
  {
    name: "healthy retry",
    input: {
      draft: "unsaved",
      attempts: [true],
    },
    expected: {
      draft: "unsaved",
      history: ["billing"],
    },
  },
  {
    name: "no navigation",
    input: {
      draft: "unsaved",
      attempts: [],
    },
    expected: {
      draft: "unsaved",
      history: [],
    },
  },
] satisfies Scenario<Input>[];
