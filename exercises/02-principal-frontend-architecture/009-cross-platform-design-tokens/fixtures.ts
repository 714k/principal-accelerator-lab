import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline",
    input: {
      tokens: {
        action: "#123456",
        surface: "#ffffff",
      },
      references: ["action", "surface"],
    },
    expected: {
      css: "--action:#123456;--surface:#ffffff;",
      native: {
        action: "#123456",
        surface: "#ffffff",
      },
    },
  },
  {
    name: "rename breaks reference",
    input: {
      tokens: {
        primary: "#123456",
        surface: "#ffffff",
      },
      references: ["action", "surface"],
    },
    error: "Unresolved",
  },
  {
    name: "recovery updated references",
    input: {
      tokens: {
        action: "#123456",
        surface: "#ffffff",
      },
      references: ["surface"],
    },
    expected: {
      css: "--surface:#ffffff;",
      native: {
        surface: "#ffffff",
      },
    },
  },
  {
    name: "unsafe value",
    input: {
      tokens: {
        action: "red;display:none",
        surface: "#ffffff",
      },
      references: ["action", "surface"],
    },
    error: "Invalid color",
  },
] satisfies Scenario<Input>[];
