import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline stable snapshot",
    input: {
      server: false,
      provider: true,
      refresh: false,
      preserveSnapshot: true,
    },
    expected: {
      initial: false,
      mismatch: false,
      current: false,
    },
  },
  {
    name: "provider causes mismatch",
    input: {
      server: false,
      provider: true,
      refresh: false,
      preserveSnapshot: false,
    },
    expected: {
      initial: true,
      mismatch: true,
      current: true,
    },
  },
  {
    name: "recovery explicit refresh",
    input: {
      server: false,
      provider: true,
      refresh: true,
      preserveSnapshot: true,
    },
    expected: {
      initial: false,
      mismatch: false,
      current: true,
    },
  },
  {
    name: "unchanged provider",
    input: {
      server: false,
      provider: false,
      refresh: true,
      preserveSnapshot: true,
    },
    expected: {
      initial: false,
      mismatch: false,
      current: false,
    },
  },
] satisfies Scenario<Input>[];
