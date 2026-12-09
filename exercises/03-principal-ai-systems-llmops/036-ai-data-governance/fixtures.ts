import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline revocation cascade",
    input: {
      revoked: ["source-a"],
      dependencies: {
        "source-a": [],
        "source-b": [],
        dataset: ["source-a", "source-b"],
        evaluation: ["dataset"],
        dashboard: ["evaluation"],
      },
    },
    expected: {
      invalidated: ["dashboard", "dataset", "evaluation", "source-a"],
      usable: ["source-b"],
    },
  },
  {
    name: "both sources revoked",
    input: {
      revoked: ["source-a", "source-b"],
      dependencies: {
        "source-a": [],
        "source-b": [],
        dataset: ["source-a", "source-b"],
        evaluation: ["dataset"],
        dashboard: ["evaluation"],
      },
    },
    expected: {
      invalidated: [
        "dashboard",
        "dataset",
        "evaluation",
        "source-a",
        "source-b",
      ],
      usable: [],
    },
  },
  {
    name: "recovery no revoked sources",
    input: {
      revoked: [],
      dependencies: {
        "source-a": [],
        "source-b": [],
        dataset: ["source-a", "source-b"],
        evaluation: ["dataset"],
        dashboard: ["evaluation"],
      },
    },
    expected: {
      invalidated: [],
      usable: ["dashboard", "dataset", "evaluation", "source-a", "source-b"],
    },
  },
  {
    name: "repeated revocation",
    input: {
      revoked: ["source-a", "source-a"],
      dependencies: {
        "source-a": [],
        "source-b": [],
        dataset: ["source-a", "source-b"],
        evaluation: ["dataset"],
        dashboard: ["evaluation"],
      },
    },
    expected: {
      invalidated: ["dashboard", "dataset", "evaluation", "source-a"],
      usable: ["source-b"],
    },
  },
] satisfies Scenario<Input>[];
