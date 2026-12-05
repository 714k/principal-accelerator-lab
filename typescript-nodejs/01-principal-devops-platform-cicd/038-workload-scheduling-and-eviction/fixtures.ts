import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline blocked drain",
    input: {
      ready: 2,
      minAvailable: 2,
      evict: 1,
      spare: 0,
    },
    expected: {
      allowed: false,
      remaining: 1,
    },
  },
  {
    name: "unsafe eviction",
    input: {
      ready: 2,
      minAvailable: 2,
      evict: 3,
      spare: 0,
    },
    expected: {
      allowed: false,
      remaining: 2,
    },
  },
  {
    name: "recovery ready spare",
    input: {
      ready: 2,
      minAvailable: 2,
      evict: 1,
      spare: 1,
    },
    expected: {
      allowed: true,
      remaining: 2,
    },
  },
  {
    name: "zero eviction",
    input: {
      ready: 2,
      minAvailable: 2,
      evict: 0,
      spare: 0,
    },
    expected: {
      allowed: true,
      remaining: 2,
    },
  },
] satisfies Scenario<Input>[];
