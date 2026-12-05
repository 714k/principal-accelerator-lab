import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline",
    input: {
      draft: "keep me",
      chunkAvailable: true,
    },
    expected: {
      draft: "keep me",
      view: "billing-ready",
    },
  },
  {
    name: "missing chunk",
    input: {
      draft: "keep me",
      chunkAvailable: false,
    },
    expected: {
      draft: "keep me",
      view: "billing-fallback",
    },
  },
  {
    name: "recovery retry",
    input: {
      draft: "keep me",
      chunkAvailable: true,
    },
    expected: {
      draft: "keep me",
      view: "billing-ready",
    },
  },
  {
    name: "empty draft preserved",
    input: {
      draft: "",
      chunkAvailable: true,
    },
    expected: {
      draft: "",
      view: "billing-ready",
    },
  },
] satisfies Scenario<Input>[];
