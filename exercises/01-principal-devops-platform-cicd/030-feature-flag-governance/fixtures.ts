import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline",
    input: {
      now: 100,
      expires: 200,
      owner: "checkout",
      default: false,
      provider: true,
    },
    expected: {
      value: true,
      reason: "provider",
    },
  },
  {
    name: "provider outage",
    input: {
      now: 100,
      expires: 200,
      owner: "checkout",
      default: false,
      provider: null,
    },
    expected: {
      value: false,
      reason: "provider-unavailable",
    },
  },
  {
    name: "recovery",
    input: {
      now: 100,
      expires: 200,
      owner: "checkout",
      default: false,
      provider: false,
    },
    expected: {
      value: false,
      reason: "provider",
    },
  },
  {
    name: "expiry boundary",
    input: {
      now: 200,
      expires: 200,
      owner: "checkout",
      default: false,
      provider: true,
    },
    expected: {
      value: false,
      reason: "expired",
    },
  },
] satisfies Scenario<Input>[];
