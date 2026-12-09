import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "single-flight baseline",
    input: {
      requests: 5,
      revoked: false,
      refreshFails: false,
    },
    expected: {
      refreshes: 1,
      results: ["allowed", "allowed", "allowed", "allowed", "allowed"],
    },
  },
  {
    name: "refresh failure",
    input: {
      requests: 2,
      revoked: false,
      refreshFails: true,
    },
    expected: {
      refreshes: 1,
      results: ["denied", "denied"],
    },
  },
  {
    name: "recovery fresh coordinator",
    input: {
      requests: 1,
      revoked: false,
      refreshFails: false,
    },
    expected: {
      refreshes: 1,
      results: ["allowed"],
    },
  },
  {
    name: "revoked boundary",
    input: {
      requests: 5,
      revoked: true,
      refreshFails: false,
    },
    expected: {
      refreshes: 0,
      results: ["denied", "denied", "denied", "denied", "denied"],
    },
  },
] satisfies Scenario<Input>[];
