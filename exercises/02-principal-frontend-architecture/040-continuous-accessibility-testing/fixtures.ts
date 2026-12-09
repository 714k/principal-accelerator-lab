import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline wraps",
    input: {
      focusables: ["close", "input", "save"],
      start: 2,
      keys: ["Tab"],
      trap: true,
    },
    expected: "close",
  },
  {
    name: "trap regression",
    input: {
      focusables: ["close", "input", "save"],
      start: 2,
      keys: ["Tab"],
      trap: false,
    },
    expected: "escaped",
  },
  {
    name: "recovery reverse wrap",
    input: {
      focusables: ["close", "input", "save"],
      start: 0,
      keys: ["Shift+Tab"],
      trap: true,
    },
    expected: "save",
  },
  {
    name: "empty dialog",
    input: {
      focusables: [],
      start: 2,
      keys: ["Tab"],
      trap: true,
    },
    error: "Invalid initial",
  },
] satisfies Scenario<Input>[];
