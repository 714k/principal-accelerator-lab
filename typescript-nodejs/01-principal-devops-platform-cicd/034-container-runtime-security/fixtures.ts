import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline temp write",
    input: {
      uid: 1000,
      readOnly: true,
      capabilities: [],
      operation: "write-temp",
    },
    expected: "allow",
  },
  {
    name: "root write denied",
    input: {
      uid: 1000,
      readOnly: true,
      capabilities: [],
      operation: "write-root",
    },
    expected: "deny",
  },
  {
    name: "recovery allowed operation",
    input: {
      uid: 1000,
      readOnly: true,
      capabilities: [],
      operation: "write-temp",
    },
    expected: "allow",
  },
  {
    name: "capability escalation",
    input: {
      uid: 1000,
      readOnly: true,
      capabilities: ["CHOWN"],
      operation: "write-temp",
    },
    expected: "reject-profile",
  },
] satisfies Scenario<Input>[];
