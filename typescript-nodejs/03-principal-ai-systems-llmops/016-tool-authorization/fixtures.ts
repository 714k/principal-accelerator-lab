import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline read",
    input: {
      actor: "support",
      tool: "read",
      resourceOwner: "support",
      capabilities: ["read"],
    },
    expected: "dispatch",
  },
  {
    name: "tool escalation",
    input: {
      actor: "support",
      tool: "export",
      resourceOwner: "support",
      capabilities: ["read"],
    },
    expected: "deny:capability",
  },
  {
    name: "recovery scoped resource",
    input: {
      actor: "sales",
      tool: "read",
      resourceOwner: "sales",
      capabilities: ["read"],
    },
    expected: "dispatch",
  },
  {
    name: "cross-resource boundary",
    input: {
      actor: "support",
      tool: "read",
      resourceOwner: "sales",
      capabilities: ["read"],
    },
    expected: "deny:resource",
  },
] satisfies Scenario<Input>[];
