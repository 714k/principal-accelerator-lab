import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline timeline",
    input: {
      start: 0,
      detected: 5,
      acknowledged: 8,
      recovered: 20,
      commander: "platform",
      responders: ["checkout", "billing"],
    },
    expected: {
      detection: 5,
      acknowledgement: 3,
      recovery: 20,
    },
  },
  {
    name: "missing responder",
    input: {
      start: 0,
      detected: 5,
      acknowledged: 8,
      recovered: 20,
      commander: "platform",
      responders: ["checkout"],
    },
    error: "role",
  },
  {
    name: "recovery quicker drill",
    input: {
      start: 0,
      detected: 5,
      acknowledged: 8,
      recovered: 12,
      commander: "platform",
      responders: ["checkout", "billing"],
    },
    expected: {
      detection: 5,
      acknowledgement: 3,
      recovery: 12,
    },
  },
  {
    name: "out-of-order event",
    input: {
      start: 0,
      detected: 5,
      acknowledged: 4,
      recovered: 20,
      commander: "platform",
      responders: ["checkout", "billing"],
    },
    error: "event order",
  },
] satisfies Scenario<Input>[];
