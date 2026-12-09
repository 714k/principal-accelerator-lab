import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline completed stream",
    input: {
      chunks: ["hello", " world"],
      disconnectAfter: null,
    },
    expected: {
      text: "hello world",
      state: "complete",
      effects: 1,
    },
  },
  {
    name: "disconnect after first chunk",
    input: {
      chunks: ["hello", " world"],
      disconnectAfter: 1,
    },
    expected: {
      text: "hello",
      state: "incomplete",
      effects: 0,
    },
  },
  {
    name: "recovery new stream",
    input: {
      chunks: ["retry"],
      disconnectAfter: null,
    },
    expected: {
      text: "retry",
      state: "complete",
      effects: 1,
    },
  },
  {
    name: "disconnect before output",
    input: {
      chunks: ["hello", " world"],
      disconnectAfter: 0,
    },
    expected: {
      text: "",
      state: "incomplete",
      effects: 0,
    },
  },
] satisfies Scenario<Input>[];
