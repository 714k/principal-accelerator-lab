import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline redacted capped",
    input: {
      limit: 1,
      errors: [
        {
          code: "E_FETCH",
          message: "user synthetic@example.test token=abc",
        },
        {
          code: "E_FETCH",
          message: "again token=def",
        },
      ],
    },
    expected: {
      E_FETCH: {
        count: 2,
        samples: ["user [email] token=[redacted]"],
      },
    },
  },
  {
    name: "unsafe fingerprint",
    input: {
      limit: 1,
      errors: [
        {
          code: "user@example.test",
          message: "token=secret",
        },
      ],
    },
    expected: {
      E_UNKNOWN: {
        count: 1,
        samples: ["token=[redacted]"],
      },
    },
  },
  {
    name: "recovery safe error",
    input: {
      limit: 1,
      errors: [
        {
          code: "E_FETCH",
          message: "offline",
        },
      ],
    },
    expected: {
      E_FETCH: {
        count: 1,
        samples: ["offline"],
      },
    },
  },
  {
    name: "sampling disabled",
    input: {
      limit: 0,
      errors: [
        {
          code: "E_FETCH",
          message: "user synthetic@example.test token=abc",
        },
        {
          code: "E_FETCH",
          message: "again token=def",
        },
      ],
    },
    expected: {
      E_FETCH: {
        count: 2,
        samples: [],
      },
    },
  },
] satisfies Scenario<Input>[];
