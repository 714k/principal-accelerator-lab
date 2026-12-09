import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "provider a baseline",
    input: {
      provider: "a",
      payload: {
        text: "hello",
        tokens: 4,
      },
    },
    expected: {
      answer: "hello",
      usage: 4,
    },
  },
  {
    name: "malformed provider",
    input: {
      provider: "a",
      payload: {
        text: 3,
        tokens: 4,
      },
    },
    error: "Malformed answer",
  },
  {
    name: "provider b recovery",
    input: {
      provider: "b",
      payload: {
        content: "hello",
        usage: 4,
      },
    },
    expected: {
      answer: "hello",
      usage: 4,
    },
  },
  {
    name: "invalid usage",
    input: {
      provider: "a",
      payload: {
        text: "hello",
        tokens: -1,
      },
    },
    error: "usage",
  },
] satisfies Scenario<Input>[];
