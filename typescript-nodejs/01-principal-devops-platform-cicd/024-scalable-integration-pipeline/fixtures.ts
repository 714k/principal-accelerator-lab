import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "shared change",
    input: {
      dependencies: {
        shared: [],
        checkout: ["shared"],
        billing: ["shared"],
        docs: [],
      },
      changed: ["shared"],
    },
    expected: ["billing", "checkout", "shared"],
  },
  {
    name: "missing graph node",
    input: {
      dependencies: {
        shared: [],
        checkout: ["shared"],
        billing: ["shared"],
        docs: [],
      },
      changed: ["missing"],
    },
    error: "Unknown",
  },
  {
    name: "recovery leaf-only change",
    input: {
      dependencies: {
        shared: [],
        checkout: ["shared"],
        billing: ["shared"],
        docs: [],
      },
      changed: ["checkout"],
    },
    expected: ["checkout"],
  },
  {
    name: "no changes",
    input: {
      dependencies: {
        shared: [],
        checkout: ["shared"],
        billing: ["shared"],
        docs: [],
      },
      changed: [],
    },
    expected: [],
  },
] satisfies Scenario<Input>[];
