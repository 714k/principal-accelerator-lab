import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "before deadline",
    input: {
      usage: {
        checkout: 0,
        billing: 2,
      },
      now: 99,
      deadline: 100,
      exception: null,
    },
    expected: "coexist",
  },
  {
    name: "deadline with use",
    input: {
      usage: {
        checkout: 0,
        billing: 2,
      },
      now: 100,
      deadline: 100,
      exception: null,
    },
    expected: "block",
  },
  {
    name: "recovery migrated",
    input: {
      usage: {
        checkout: 0,
        billing: 0,
      },
      now: 100,
      deadline: 100,
      exception: null,
    },
    expected: "retire",
  },
  {
    name: "exception expiry",
    input: {
      usage: {
        checkout: 0,
        billing: 2,
      },
      now: 100,
      deadline: 100,
      exception: {
        service: "billing",
        expires: 100,
        approver: "owner",
      },
    },
    expected: "block",
  },
  {
    name: "approved coexistence",
    input: {
      usage: {
        checkout: 0,
        billing: 2,
      },
      now: 100,
      deadline: 100,
      exception: {
        service: "billing",
        expires: 101,
        approver: "owner",
      },
    },
    expected: "coexist:exception",
  },
] satisfies Scenario<Input>[];
