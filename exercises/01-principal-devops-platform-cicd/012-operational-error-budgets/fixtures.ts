import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline",
    input: {
      now: 100,
      observedAt: 90,
      maxAge: 10,
      service: "billing",
      allowedErrors: 10,
      errors: 5,
      exception: null,
    },
    expected: "release",
  },
  {
    name: "budget exhausted",
    input: {
      now: 100,
      observedAt: 90,
      maxAge: 10,
      service: "billing",
      allowedErrors: 10,
      errors: 11,
      exception: null,
    },
    expected: "hold:budget",
  },
  {
    name: "approved recovery",
    input: {
      now: 100,
      observedAt: 90,
      maxAge: 10,
      service: "billing",
      allowedErrors: 10,
      errors: 11,
      exception: {
        service: "billing",
        approver: "lead",
        expires: 101,
      },
    },
    expected: "release:exception",
  },
  {
    name: "expiry boundary",
    input: {
      now: 100,
      observedAt: 90,
      maxAge: 10,
      service: "billing",
      allowedErrors: 10,
      errors: 11,
      exception: {
        service: "billing",
        approver: "lead",
        expires: 100,
      },
    },
    expected: "hold:budget",
  },
  {
    name: "stale telemetry",
    input: {
      now: 100,
      observedAt: 89,
      maxAge: 10,
      service: "billing",
      allowedErrors: 10,
      errors: 5,
      exception: null,
    },
    expected: "hold:stale",
  },
] satisfies Scenario<Input>[];
