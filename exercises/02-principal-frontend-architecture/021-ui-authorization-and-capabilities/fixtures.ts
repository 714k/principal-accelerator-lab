import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline",
    input: {
      uiCapabilities: ["refund"],
      serverCapabilities: ["refund"],
      action: "refund",
      owner: "checkout",
      actor: "checkout",
    },
    expected: {
      visible: true,
      allowed: true,
    },
  },
  {
    name: "revoked server permission",
    input: {
      uiCapabilities: ["refund"],
      serverCapabilities: [],
      action: "refund",
      owner: "checkout",
      actor: "checkout",
    },
    expected: {
      visible: true,
      allowed: false,
    },
  },
  {
    name: "recovery UI refresh",
    input: {
      uiCapabilities: [],
      serverCapabilities: [],
      action: "refund",
      owner: "checkout",
      actor: "checkout",
    },
    expected: {
      visible: false,
      allowed: false,
    },
  },
  {
    name: "cross owner",
    input: {
      uiCapabilities: ["refund"],
      serverCapabilities: ["refund"],
      action: "refund",
      owner: "checkout",
      actor: "billing",
    },
    expected: {
      visible: true,
      allowed: false,
    },
  },
] satisfies Scenario<Input>[];
