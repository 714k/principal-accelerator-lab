import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline bridge",
    input: {
      exports: ["oldButton", "newButton"],
      uses: {
        checkout: ["newButton"],
        billing: ["oldButton"],
      },
    },
    expected: [],
  },
  {
    name: "major removal",
    input: {
      exports: ["newButton"],
      uses: {
        checkout: ["newButton"],
        billing: ["oldButton"],
      },
    },
    expected: ["billing:oldButton"],
  },
  {
    name: "recovery migrated",
    input: {
      exports: ["newButton"],
      uses: {
        checkout: ["newButton"],
        billing: ["newButton"],
      },
    },
    expected: [],
  },
  {
    name: "missing both exports",
    input: {
      exports: [],
      uses: {
        checkout: ["newButton"],
        billing: ["oldButton"],
      },
    },
    expected: ["billing:oldButton", "checkout:newButton"],
  },
] satisfies Scenario<Input>[];
