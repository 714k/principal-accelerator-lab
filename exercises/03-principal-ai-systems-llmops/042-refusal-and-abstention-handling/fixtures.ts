import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline answer",
    input: {
      policyAllowed: true,
      hasEvidence: true,
      modelRefused: false,
    },
    expected: {
      state: "answer",
      action: "show-provenance",
    },
  },
  {
    name: "policy refusal",
    input: {
      policyAllowed: false,
      hasEvidence: true,
      modelRefused: false,
    },
    expected: {
      state: "refusal",
      action: "explain-policy",
    },
  },
  {
    name: "recoverable model refusal",
    input: {
      policyAllowed: true,
      hasEvidence: true,
      modelRefused: true,
    },
    expected: {
      state: "unnecessary-refusal",
      action: "review-or-retry",
    },
  },
  {
    name: "missing evidence",
    input: {
      policyAllowed: true,
      hasEvidence: false,
      modelRefused: false,
    },
    expected: {
      state: "abstention",
      action: "request-evidence",
    },
  },
] satisfies Scenario<Input>[];
