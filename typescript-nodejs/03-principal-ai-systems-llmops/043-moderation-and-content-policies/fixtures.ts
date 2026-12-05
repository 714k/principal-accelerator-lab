import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline blocks late violation",
    input: {
      chunks: ["safe ", "BAD content"],
      blockedMarker: "BAD",
    },
    expected: {
      emitted: "safe ",
      stopped: true,
      violationEmitted: false,
    },
  },
  {
    name: "split marker detected",
    input: {
      chunks: ["BA", "D"],
      blockedMarker: "BAD",
    },
    expected: {
      emitted: "BA",
      stopped: true,
      violationEmitted: false,
    },
  },
  {
    name: "recovery allowed stream",
    input: {
      chunks: ["safe ", "answer"],
      blockedMarker: "BAD",
    },
    expected: {
      emitted: "safe answer",
      stopped: false,
      violationEmitted: false,
    },
  },
  {
    name: "empty policy rejected",
    input: {
      chunks: ["safe ", "BAD content"],
      blockedMarker: "",
    },
    error: "Empty policy",
  },
] satisfies Scenario<Input>[];
