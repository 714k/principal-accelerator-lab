import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline restricted profile",
    input: {
      network: false,
      readOnly: true,
      uid: 1000,
      hostSecrets: false,
      memoryMb: 128,
      pids: 16,
      cpuSeconds: 1,
    },
    expected: {
      admit: true,
      violations: [],
    },
  },
  {
    name: "network and secret exposure",
    input: {
      network: true,
      readOnly: true,
      uid: 1000,
      hostSecrets: true,
      memoryMb: 128,
      pids: 16,
      cpuSeconds: 1,
    },
    expected: {
      admit: false,
      violations: ["network", "host-secrets"],
    },
  },
  {
    name: "recovery tighter limits",
    input: {
      network: false,
      readOnly: true,
      uid: 1000,
      hostSecrets: false,
      memoryMb: 64,
      pids: 8,
      cpuSeconds: 1,
    },
    expected: {
      admit: true,
      violations: [],
    },
  },
  {
    name: "unbounded CPU",
    input: {
      network: false,
      readOnly: true,
      uid: 1000,
      hostSecrets: false,
      memoryMb: 128,
      pids: 16,
      cpuSeconds: 0,
    },
    expected: {
      admit: false,
      violations: ["cpu-limit"],
    },
  },
] satisfies Scenario<Input>[];
