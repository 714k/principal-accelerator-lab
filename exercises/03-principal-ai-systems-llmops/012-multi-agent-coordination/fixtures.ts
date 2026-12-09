import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline current authority",
    input: {
      revision: 2,
      proposals: [
        {
          agent: "support",
          revision: 2,
          decision: "allow",
        },
        {
          agent: "sales",
          revision: 1,
          decision: "deny",
        },
      ],
    },
    expected: {
      decision: "allow",
      stale: ["sales"],
    },
  },
  {
    name: "current disagreement",
    input: {
      revision: 2,
      proposals: [
        {
          agent: "support",
          revision: 2,
          decision: "allow",
        },
        {
          agent: "sales",
          revision: 2,
          decision: "deny",
        },
      ],
    },
    expected: {
      decision: "escalate",
      stale: [],
    },
  },
  {
    name: "recovery revised agreement",
    input: {
      revision: 2,
      proposals: [
        {
          agent: "support",
          revision: 2,
          decision: "allow",
        },
        {
          agent: "sales",
          revision: 2,
          decision: "allow",
        },
      ],
    },
    expected: {
      decision: "allow",
      stale: [],
    },
  },
  {
    name: "no current proposals",
    input: {
      revision: 3,
      proposals: [
        {
          agent: "support",
          revision: 2,
          decision: "allow",
        },
        {
          agent: "sales",
          revision: 1,
          decision: "deny",
        },
      ],
    },
    expected: {
      decision: "escalate",
      stale: ["support", "sales"],
    },
  },
] satisfies Scenario<Input>[];
