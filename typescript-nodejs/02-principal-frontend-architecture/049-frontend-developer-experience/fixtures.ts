import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline current runtime",
    input: {
      app: "billing",
      runtime: 22,
      required: 22,
      now: 100,
      exception: null,
    },
    expected: "standard",
  },
  {
    name: "outdated blocked",
    input: {
      app: "billing",
      runtime: 20,
      required: 22,
      now: 100,
      exception: null,
    },
    expected: "blocked",
  },
  {
    name: "recovery approved exception",
    input: {
      app: "billing",
      runtime: 20,
      required: 22,
      now: 100,
      exception: {
        app: "billing",
        expires: 101,
        owner: "team-b",
      },
    },
    expected: "exception",
  },
  {
    name: "expiry boundary",
    input: {
      app: "billing",
      runtime: 20,
      required: 22,
      now: 100,
      exception: {
        app: "billing",
        expires: 100,
        owner: "team-b",
      },
    },
    expected: "blocked",
  },
] satisfies Scenario<Input>[];
