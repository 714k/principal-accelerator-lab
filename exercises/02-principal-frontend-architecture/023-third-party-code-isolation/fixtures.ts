import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline isolation profile",
    input: {
      sandbox: ["allow-scripts"],
      readyAt: 5,
      deadline: 10,
      messageSource: "expected-frame",
      expectedSource: "expected-frame",
    },
    expected: "ready",
  },
  {
    name: "unsafe sandbox",
    input: {
      sandbox: ["allow-scripts", "allow-same-origin"],
      readyAt: 5,
      deadline: 10,
      messageSource: "expected-frame",
      expectedSource: "expected-frame",
    },
    expected: "reject-sandbox",
  },
  {
    name: "recovery fallback",
    input: {
      sandbox: ["allow-scripts"],
      readyAt: null,
      deadline: 10,
      messageSource: "expected-frame",
      expectedSource: "expected-frame",
    },
    expected: "fallback",
  },
  {
    name: "wrong message source",
    input: {
      sandbox: ["allow-scripts"],
      readyAt: 5,
      deadline: 10,
      messageSource: "other-frame",
      expectedSource: "expected-frame",
    },
    expected: "reject-message",
  },
] satisfies Scenario<Input>[];
