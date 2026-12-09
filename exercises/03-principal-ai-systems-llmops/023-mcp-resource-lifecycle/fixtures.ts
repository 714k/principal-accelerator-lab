import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "missed notification detected",
    input: {
      cached: {
        revision: 1,
        content: "old",
      },
      authoritative: {
        revision: 2,
        content: "new",
      },
      available: true,
    },
    expected: {
      state: "verified",
      content: "new",
      refresh: true,
    },
  },
  {
    name: "authority unavailable",
    input: {
      cached: {
        revision: 1,
        content: "old",
      },
      authoritative: {
        revision: 2,
        content: "new",
      },
      available: false,
    },
    expected: {
      state: "unverified",
      content: null,
      refresh: false,
    },
  },
  {
    name: "recovery current cache",
    input: {
      cached: {
        revision: 2,
        content: "new",
      },
      authoritative: {
        revision: 2,
        content: "new",
      },
      available: true,
    },
    expected: {
      state: "verified",
      content: "new",
      refresh: false,
    },
  },
  {
    name: "cold cache",
    input: {
      cached: null,
      authoritative: {
        revision: 2,
        content: "new",
      },
      available: true,
    },
    expected: {
      state: "verified",
      content: "new",
      refresh: true,
    },
  },
] satisfies Scenario<Input>[];
