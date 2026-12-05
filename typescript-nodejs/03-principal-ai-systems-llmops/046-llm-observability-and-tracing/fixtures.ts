import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline validation failure",
    input: {
      spans: [
        {
          stage: "retrieve",
          version: "r1",
          latency: 5,
          ok: true,
          raw: "private",
        },
        {
          stage: "validate",
          version: "v1",
          latency: 2,
          ok: false,
          raw: "sensitive error",
        },
      ],
    },
    expected: {
      spans: [
        {
          stage: "retrieve",
          version: "r1",
          latency: 5,
          status: "ok",
        },
        {
          stage: "validate",
          version: "v1",
          latency: 2,
          status: "error",
        },
      ],
      failedStages: ["validate"],
      totalLatency: 7,
    },
  },
  {
    name: "unapproved stage excluded",
    input: {
      spans: [
        {
          stage: "private-prompt",
          version: "x",
          latency: 1,
          ok: false,
          raw: "secret",
        },
      ],
    },
    expected: {
      spans: [],
      failedStages: [],
      totalLatency: 0,
    },
  },
  {
    name: "recovery valid output",
    input: {
      spans: [
        {
          stage: "validate",
          version: "v1",
          latency: 2,
          ok: true,
          raw: "sensitive error",
        },
      ],
    },
    expected: {
      spans: [
        {
          stage: "validate",
          version: "v1",
          latency: 2,
          status: "ok",
        },
      ],
      failedStages: [],
      totalLatency: 2,
    },
  },
  {
    name: "invalid duration",
    input: {
      spans: [
        {
          stage: "retrieve",
          version: "r1",
          latency: -1,
          ok: true,
          raw: "private",
        },
      ],
    },
    error: "latency",
  },
] satisfies Scenario<Input>[];
