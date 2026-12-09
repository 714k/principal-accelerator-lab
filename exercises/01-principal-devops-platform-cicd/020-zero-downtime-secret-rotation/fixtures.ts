import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline overlap",
    input: {
      accepted: ["v1", "v2"],
      consumers: {
        checkout: "v2",
        billing: "v1",
      },
      retire: "v1",
    },
    expected: {
      blockers: ["billing"],
      accepted: ["v1", "v2"],
    },
  },
  {
    name: "premature revoke",
    input: {
      accepted: ["v2"],
      consumers: {
        checkout: "v2",
        billing: "v1",
      },
      retire: "v1",
    },
    error: "authenticate",
  },
  {
    name: "recovery migration",
    input: {
      accepted: ["v1", "v2"],
      consumers: {
        checkout: "v2",
        billing: "v2",
      },
      retire: "v1",
    },
    expected: {
      blockers: [],
      accepted: ["v2"],
    },
  },
  {
    name: "repeat revocation",
    input: {
      accepted: ["v2"],
      consumers: {
        checkout: "v2",
        billing: "v2",
      },
      retire: "v1",
    },
    expected: {
      blockers: [],
      accepted: ["v2"],
    },
  },
] satisfies Scenario<Input>[];
