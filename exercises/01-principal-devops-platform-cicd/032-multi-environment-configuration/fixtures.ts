import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline merge",
    input: {
      base: {
        timeout: 100,
        retries: 2,
      },
      override: {
        timeout: 200,
      },
      current: {
        timeout: 100,
        retries: 2,
      },
    },
    expected: {
      accepted: true,
      config: {
        timeout: 200,
        retries: 2,
      },
    },
  },
  {
    name: "invalid override",
    input: {
      base: {
        timeout: 100,
        retries: 2,
      },
      override: {
        timeout: null,
      },
      current: {
        timeout: 100,
        retries: 2,
      },
    },
    expected: {
      accepted: false,
      config: {
        timeout: 100,
        retries: 2,
      },
    },
  },
  {
    name: "recovery",
    input: {
      base: {
        timeout: 100,
        retries: 2,
      },
      override: {
        timeout: 150,
      },
      current: {
        timeout: 100,
        retries: 2,
      },
    },
    expected: {
      accepted: true,
      config: {
        timeout: 150,
        retries: 2,
      },
    },
  },
  {
    name: "retry boundary",
    input: {
      base: {
        timeout: 100,
        retries: 2,
      },
      override: {
        retries: 6,
      },
      current: {
        timeout: 100,
        retries: 2,
      },
    },
    expected: {
      accepted: false,
      config: {
        timeout: 100,
        retries: 2,
      },
    },
  },
] satisfies Scenario<Input>[];
