import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline",
    input: {
      issuer: "platform",
      audience: "checkout",
      expectedAudience: "checkout",
      expires: 101,
      now: 100,
      tamper: false,
    },
    expected: "allow",
  },
  {
    name: "cross audience",
    input: {
      issuer: "platform",
      audience: "checkout",
      expectedAudience: "billing",
      expires: 101,
      now: 100,
      tamper: false,
    },
    expected: "deny:audience",
  },
  {
    name: "recovery correct audience",
    input: {
      issuer: "platform",
      audience: "billing",
      expectedAudience: "billing",
      expires: 101,
      now: 100,
      tamper: false,
    },
    expected: "allow",
  },
  {
    name: "expiry boundary",
    input: {
      issuer: "platform",
      audience: "checkout",
      expectedAudience: "checkout",
      expires: 100,
      now: 100,
      tamper: false,
    },
    expected: "deny:expired",
  },
  {
    name: "modified payload",
    input: {
      issuer: "platform",
      audience: "checkout",
      expectedAudience: "checkout",
      expires: 101,
      now: 100,
      tamper: true,
    },
    expected: "deny:signature",
  },
] satisfies Scenario<Input>[];
