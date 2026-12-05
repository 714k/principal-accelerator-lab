import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline minimized",
    input: {
      input: {
        question: "Use secret_TEST123 for refund",
        email: "synthetic@example.test",
        customerId: "c1",
      },
    },
    expected: {
      question: "Use [redacted] for refund",
    },
  },
  {
    name: "email inside question",
    input: {
      input: {
        question: "Ask synthetic@example.test",
      },
    },
    expected: {
      question: "Ask [email]",
    },
  },
  {
    name: "recovery clean question",
    input: {
      input: {
        question: "refund policy?",
        extra: "private",
      },
    },
    expected: {
      question: "refund policy?",
    },
  },
  {
    name: "missing task",
    input: {
      input: {
        email: "synthetic@example.test",
      },
    },
    error: "Missing question",
  },
] satisfies Scenario<Input>[];
