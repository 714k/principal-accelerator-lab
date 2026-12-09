import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline",
    input: {
      reachable: true,
      failurePolicy: "Fail",
      limits: {
        cpu: 1,
        memory: 128,
      },
    },
    expected: {
      allowed: true,
      reason: "policy-pass",
    },
  },
  {
    name: "outage fail closed",
    input: {
      reachable: false,
      failurePolicy: "Fail",
      limits: {
        cpu: 1,
        memory: 128,
      },
    },
    expected: {
      allowed: false,
      reason: "transport-failure",
    },
  },
  {
    name: "recovery endpoint",
    input: {
      reachable: true,
      failurePolicy: "Fail",
      limits: {
        cpu: 1,
        memory: 128,
      },
    },
    expected: {
      allowed: true,
      reason: "policy-pass",
    },
  },
  {
    name: "ignore transport failure",
    input: {
      reachable: false,
      failurePolicy: "Ignore",
      limits: {
        cpu: 1,
        memory: 128,
      },
    },
    expected: {
      allowed: true,
      reason: "transport-failure",
    },
  },
  {
    name: "ignore cannot bypass policy",
    input: {
      reachable: true,
      failurePolicy: "Ignore",
      limits: null,
    },
    expected: {
      allowed: false,
      reason: "missing-limits",
    },
  },
] satisfies Scenario<Input>[];
