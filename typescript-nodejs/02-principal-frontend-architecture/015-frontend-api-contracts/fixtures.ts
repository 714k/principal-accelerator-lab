import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline",
    input: {
      status: "paid",
    },
    expected: {
      state: "success",
      canRetry: false,
    },
  },
  {
    name: "unknown future enum",
    input: {
      status: "partially-paid",
    },
    expected: {
      state: "unavailable",
      canRetry: false,
    },
  },
  {
    name: "recovery known failure",
    input: {
      status: "failed",
    },
    expected: {
      state: "error",
      canRetry: true,
    },
  },
  {
    name: "malformed value",
    input: {
      status: null,
    },
    expected: {
      state: "unavailable",
      canRetry: false,
    },
  },
] satisfies Scenario<Input>[];
