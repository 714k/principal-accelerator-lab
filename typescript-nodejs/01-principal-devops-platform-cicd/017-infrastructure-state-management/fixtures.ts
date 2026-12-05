import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline import",
    input: {
      revision: 2,
      expectedRevision: 2,
      lockedBy: "job-a",
      actor: "job-a",
      state: ["checkout"],
      observed: ["checkout", "billing"],
    },
    expected: {
      revision: 3,
      state: ["billing", "checkout"],
      imported: ["billing"],
    },
  },
  {
    name: "concurrent writer",
    input: {
      revision: 2,
      expectedRevision: 2,
      lockedBy: "job-a",
      actor: "job-b",
      state: ["checkout"],
      observed: ["checkout", "billing"],
    },
    error: "Lock denied",
  },
  {
    name: "recovery checkpoint",
    input: {
      revision: 3,
      expectedRevision: 3,
      lockedBy: "job-a",
      actor: "job-a",
      state: ["billing", "checkout"],
      observed: ["checkout", "billing"],
    },
    expected: {
      revision: 4,
      state: ["billing", "checkout"],
      imported: [],
    },
  },
  {
    name: "stale revision",
    input: {
      revision: 2,
      expectedRevision: 1,
      lockedBy: "job-a",
      actor: "job-a",
      state: ["checkout"],
      observed: ["checkout", "billing"],
    },
    error: "Stale state",
  },
] satisfies Scenario<Input>[];
