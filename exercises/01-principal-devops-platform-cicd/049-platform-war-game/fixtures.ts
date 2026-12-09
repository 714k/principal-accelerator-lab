import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline independent recovery",
    input: {
      primaryChannel: false,
      backupChannel: true,
      fenced: true,
      acknowledged: ["a", "b"],
      recovered: ["a", "b"],
      rto: 20,
      elapsed: 15,
    },
    expected: {
      safe: true,
      blockers: [],
      missing: [],
    },
  },
  {
    name: "compound failure",
    input: {
      primaryChannel: false,
      backupChannel: false,
      fenced: false,
      acknowledged: ["a", "b"],
      recovered: ["a"],
      rto: 20,
      elapsed: 15,
    },
    expected: {
      safe: false,
      blockers: ["communications", "writer-fencing", "data-loss"],
      missing: ["b"],
    },
  },
  {
    name: "recovery within objective",
    input: {
      primaryChannel: false,
      backupChannel: true,
      fenced: true,
      acknowledged: ["a", "b"],
      recovered: ["a", "b"],
      rto: 20,
      elapsed: 20,
    },
    expected: {
      safe: true,
      blockers: [],
      missing: [],
    },
  },
  {
    name: "over RTO",
    input: {
      primaryChannel: false,
      backupChannel: true,
      fenced: true,
      acknowledged: ["a", "b"],
      recovered: ["a", "b"],
      rto: 20,
      elapsed: 21,
    },
    expected: {
      safe: false,
      blockers: ["rto"],
      missing: [],
    },
  },
] satisfies Scenario<Input>[];
