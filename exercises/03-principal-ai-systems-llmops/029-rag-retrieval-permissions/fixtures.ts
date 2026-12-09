import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline final-use filter",
    input: {
      team: "sales",
      candidates: ["public", "support-only"],
      latestACL: {
        public: ["support", "sales"],
        "support-only": ["support"],
      },
    },
    expected: ["public"],
  },
  {
    name: "revoked after retrieval",
    input: {
      team: "sales",
      candidates: ["public", "support-only"],
      latestACL: {
        public: ["support"],
        "support-only": ["support"],
      },
    },
    expected: [],
  },
  {
    name: "recovery authorized support",
    input: {
      team: "support",
      candidates: ["public", "support-only"],
      latestACL: {
        public: ["support", "sales"],
        "support-only": ["support"],
      },
    },
    expected: ["public", "support-only"],
  },
  {
    name: "unknown document denied",
    input: {
      team: "sales",
      candidates: ["missing"],
      latestACL: {
        public: ["support", "sales"],
        "support-only": ["support"],
      },
    },
    expected: [],
  },
] satisfies Scenario<Input>[];
