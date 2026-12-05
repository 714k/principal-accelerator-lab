import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline",
    input: {
      built: "artifact-v2",
      promoted: "artifact-v2",
      approved: ["artifact-v1", "artifact-v2"],
      schema: 2,
      supportedSchemas: [1, 2],
    },
    expected: "promote",
  },
  {
    name: "rebuild during promotion",
    input: {
      built: "artifact-v2",
      promoted: "artifact-v2-new",
      approved: ["artifact-v1", "artifact-v2"],
      schema: 2,
      supportedSchemas: [1, 2],
    },
    expected: "reject:rebuilt",
  },
  {
    name: "rollback recovery",
    input: {
      built: "artifact-v1",
      promoted: "artifact-v1",
      approved: ["artifact-v1", "artifact-v2"],
      schema: 1,
      supportedSchemas: [1, 2],
    },
    expected: "promote",
  },
  {
    name: "schema mismatch",
    input: {
      built: "artifact-v2",
      promoted: "artifact-v2",
      approved: ["artifact-v1", "artifact-v2"],
      schema: 3,
      supportedSchemas: [1, 2],
    },
    expected: "reject:config-schema",
  },
] satisfies Scenario<Input>[];
