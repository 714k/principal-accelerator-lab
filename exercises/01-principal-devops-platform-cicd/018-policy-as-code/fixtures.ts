import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline private",
    input: {
      service: "billing",
      public: false,
      policyVersion: 2,
      now: 100,
      exception: null,
    },
    expected: {
      allowed: true,
      reason: "private",
    },
  },
  {
    name: "failure public",
    input: {
      service: "billing",
      public: true,
      policyVersion: 2,
      now: 100,
      exception: null,
    },
    expected: {
      allowed: false,
      reason: "deny-public",
    },
  },
  {
    name: "recovery exception",
    input: {
      service: "billing",
      public: true,
      policyVersion: 2,
      now: 100,
      exception: {
        rule: "deny-public",
        service: "billing",
        approver: "security",
        expires: 101,
      },
    },
    expected: {
      allowed: true,
      reason: "approved-exception",
    },
  },
  {
    name: "expiry boundary",
    input: {
      service: "billing",
      public: true,
      policyVersion: 2,
      now: 100,
      exception: {
        rule: "deny-public",
        service: "billing",
        approver: "security",
        expires: 100,
      },
    },
    expected: {
      allowed: false,
      reason: "deny-public",
    },
  },
] satisfies Scenario<Input>[];
