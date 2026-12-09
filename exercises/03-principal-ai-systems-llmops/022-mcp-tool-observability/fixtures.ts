import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline retry recovery",
    input: {
      maxAttempts: 2,
      outcomes: [
        {
          ok: false,
          rawError: "private synthetic secret",
        },
        {
          ok: true,
          rawError: "",
        },
      ],
    },
    expected: {
      state: "complete",
      logs: [
        {
          attempt: 1,
          status: "tool_error",
        },
        {
          attempt: 2,
          status: "ok",
        },
      ],
    },
  },
  {
    name: "cap exhausted",
    input: {
      maxAttempts: 1,
      outcomes: [
        {
          ok: false,
          rawError: "private synthetic secret",
        },
        {
          ok: true,
          rawError: "",
        },
      ],
    },
    expected: {
      state: "failed",
      logs: [
        {
          attempt: 1,
          status: "tool_error",
        },
      ],
    },
  },
  {
    name: "healthy first attempt",
    input: {
      maxAttempts: 2,
      outcomes: [
        {
          ok: true,
          rawError: "",
        },
      ],
    },
    expected: {
      state: "complete",
      logs: [
        {
          attempt: 1,
          status: "ok",
        },
      ],
    },
  },
  {
    name: "invalid cap",
    input: {
      maxAttempts: 0,
      outcomes: [
        {
          ok: false,
          rawError: "private synthetic secret",
        },
        {
          ok: true,
          rawError: "",
        },
      ],
    },
    error: "attempt cap",
  },
] satisfies Scenario<Input>[];
