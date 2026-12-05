import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline render",
    input: {
      template: "Policy: {{policy}}. Question: {{question}}",
      required: ["policy", "question"],
      values: {
        policy: "read only",
        question: "refund?",
      },
    },
    expected: "Policy: read only. Question: refund?",
  },
  {
    name: "breaking prompt",
    input: {
      template: "Question: {{question}}",
      required: ["policy", "question"],
      values: {
        policy: "read only",
        question: "refund?",
      },
    },
    error: "Removed required",
  },
  {
    name: "recovery additive template",
    input: {
      template: "Policy: {{policy}}. Question: {{question}}. Done.",
      required: ["policy", "question"],
      values: {
        policy: "read only",
        question: "refund?",
      },
    },
    expected: "Policy: read only. Question: refund?. Done.",
  },
  {
    name: "missing value",
    input: {
      template: "Policy: {{policy}}. Question: {{question}}",
      required: ["policy", "question"],
      values: {
        question: "refund?",
      },
    },
    error: "Missing variable",
  },
] satisfies Scenario<Input>[];
