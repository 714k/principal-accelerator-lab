import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline",
    input: {
      artifact: "bundle",
      tamper: false,
      builder: "trusted-ci",
      critical: 0,
      sbom: ["node"],
    },
    expected: {
      allowed: true,
      violations: [],
    },
  },
  {
    name: "signed but vulnerable",
    input: {
      artifact: "bundle",
      tamper: false,
      builder: "trusted-ci",
      critical: 1,
      sbom: ["node"],
    },
    expected: {
      allowed: false,
      violations: ["vulnerabilities"],
    },
  },
  {
    name: "recovery rebuild",
    input: {
      artifact: "patched",
      tamper: false,
      builder: "trusted-ci",
      critical: 0,
      sbom: ["node"],
    },
    expected: {
      allowed: true,
      violations: [],
    },
  },
  {
    name: "tamper",
    input: {
      artifact: "bundle",
      tamper: true,
      builder: "trusted-ci",
      critical: 0,
      sbom: ["node"],
    },
    expected: {
      allowed: false,
      violations: ["signature"],
    },
  },
] satisfies Scenario<Input>[];
