import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "saved preference baseline",
    input: {
      saved: "light",
      system: "dark",
      foreground: "#000000",
      background: "#ffffff",
      minimum: 4.5,
    },
    expected: {
      theme: "light",
      contrast: 21,
      passes: true,
    },
  },
  {
    name: "unreadable palette",
    input: {
      saved: "light",
      system: "dark",
      foreground: "#ffffff",
      background: "#ffffff",
      minimum: 4.5,
    },
    expected: {
      theme: "light",
      contrast: 1,
      passes: false,
    },
  },
  {
    name: "recovery system preference",
    input: {
      saved: null,
      system: "dark",
      foreground: "#000000",
      background: "#ffffff",
      minimum: 4.5,
    },
    expected: {
      theme: "dark",
      contrast: 21,
      passes: true,
    },
  },
  {
    name: "invalid color",
    input: {
      saved: "light",
      system: "dark",
      foreground: "red",
      background: "#ffffff",
      minimum: 4.5,
    },
    error: "Invalid color",
  },
] satisfies Scenario<Input>[];
