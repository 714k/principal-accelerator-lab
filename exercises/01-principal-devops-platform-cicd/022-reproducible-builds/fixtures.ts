import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline",
    input: {
      source: "app",
      dependencies: {
        a: "one",
        b: "two",
      },
      lock: {
        a: "one",
        b: "two",
      },
    },
    expected: {
      reproducible: true,
      dependencyCount: 2,
      bytes: 33,
    },
  },
  {
    name: "mutable dependency",
    input: {
      source: "app",
      dependencies: {
        a: "changed",
        b: "two",
      },
      lock: {
        a: "one",
        b: "two",
      },
    },
    error: "drift",
  },
  {
    name: "recovery pinned",
    input: {
      source: "new",
      dependencies: {
        a: "one",
        b: "two",
      },
      lock: {
        a: "one",
        b: "two",
      },
    },
    expected: {
      reproducible: true,
      dependencyCount: 2,
      bytes: 33,
    },
  },
  {
    name: "empty dependency set",
    input: {
      source: "app",
      dependencies: {},
      lock: {},
    },
    expected: {
      reproducible: true,
      dependencyCount: 0,
      bytes: 10,
    },
  },
] satisfies Scenario<Input>[];
