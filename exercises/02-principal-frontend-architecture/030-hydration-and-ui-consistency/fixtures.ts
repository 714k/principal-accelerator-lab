import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline snapshot",
    input: {
      server: {
        time: 100,
        theme: "light",
      },
      client: {
        time: 200,
        theme: "dark",
      },
      useSnapshot: true,
    },
    expected: {
      initialMatch: true,
      initial: {
        time: 100,
        theme: "light",
      },
      afterEffect: {
        time: 200,
        theme: "dark",
      },
    },
  },
  {
    name: "hydration mismatch",
    input: {
      server: {
        time: 100,
        theme: "light",
      },
      client: {
        time: 200,
        theme: "dark",
      },
      useSnapshot: false,
    },
    expected: {
      initialMatch: false,
      initial: {
        time: 200,
        theme: "dark",
      },
      afterEffect: {
        time: 200,
        theme: "dark",
      },
    },
  },
  {
    name: "recovery matching state",
    input: {
      server: {
        time: 100,
        theme: "light",
      },
      client: {
        time: 100,
        theme: "light",
      },
      useSnapshot: false,
    },
    expected: {
      initialMatch: true,
      initial: {
        time: 100,
        theme: "light",
      },
      afterEffect: {
        time: 100,
        theme: "light",
      },
    },
  },
  {
    name: "zero timestamp",
    input: {
      server: {
        time: 0,
        theme: "light",
      },
      client: {
        time: 200,
        theme: "dark",
      },
      useSnapshot: true,
    },
    expected: {
      initialMatch: true,
      initial: {
        time: 0,
        theme: "light",
      },
      afterEffect: {
        time: 200,
        theme: "dark",
      },
    },
  },
] satisfies Scenario<Input>[];
