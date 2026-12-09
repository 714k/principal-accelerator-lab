import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline mixed adoption",
    input: {
      apps: [
        {
          name: "checkout",
          version: 2,
          legacyRequests: 0,
        },
        {
          name: "billing",
          version: 1,
          legacyRequests: 5,
        },
      ],
      now: 100,
      rollbackUntil: 200,
    },
    expected: {
      adoption: 0.5,
      retire: false,
      blockers: ["billing"],
      keepRollback: true,
    },
  },
  {
    name: "declared migration but old traffic",
    input: {
      apps: [
        {
          name: "billing",
          version: 2,
          legacyRequests: 1,
        },
      ],
      now: 200,
      rollbackUntil: 200,
    },
    expected: {
      adoption: 1,
      retire: false,
      blockers: ["billing"],
      keepRollback: false,
    },
  },
  {
    name: "recovery complete retirement",
    input: {
      apps: [
        {
          name: "checkout",
          version: 2,
          legacyRequests: 0,
        },
        {
          name: "billing",
          version: 2,
          legacyRequests: 0,
        },
      ],
      now: 200,
      rollbackUntil: 200,
    },
    expected: {
      adoption: 1,
      retire: true,
      blockers: [],
      keepRollback: false,
    },
  },
  {
    name: "rollback window still open",
    input: {
      apps: [
        {
          name: "checkout",
          version: 2,
          legacyRequests: 0,
        },
      ],
      now: 100,
      rollbackUntil: 200,
    },
    expected: {
      adoption: 1,
      retire: false,
      blockers: [],
      keepRollback: true,
    },
  },
] satisfies Scenario<Input>[];
