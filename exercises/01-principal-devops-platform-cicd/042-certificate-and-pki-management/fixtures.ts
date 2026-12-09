import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "overlap baseline",
    input: {
      chainCA: "ca-new",
      trust: ["ca-old", "ca-new"],
      host: "billing.local",
      certificateHost: "billing.local",
      now: 100,
      notBefore: 50,
      notAfter: 200,
    },
    expected: "accept",
  },
  {
    name: "old pin fails",
    input: {
      chainCA: "ca-new",
      trust: ["ca-old"],
      host: "billing.local",
      certificateHost: "billing.local",
      now: 100,
      notBefore: 50,
      notAfter: 200,
    },
    expected: "reject:trust",
  },
  {
    name: "recovery new trust",
    input: {
      chainCA: "ca-new",
      trust: ["ca-new"],
      host: "billing.local",
      certificateHost: "billing.local",
      now: 100,
      notBefore: 50,
      notAfter: 200,
    },
    expected: "accept",
  },
  {
    name: "expiry boundary",
    input: {
      chainCA: "ca-new",
      trust: ["ca-old", "ca-new"],
      host: "billing.local",
      certificateHost: "billing.local",
      now: 200,
      notBefore: 50,
      notAfter: 200,
    },
    expected: "reject:validity",
  },
] satisfies Scenario<Input>[];
