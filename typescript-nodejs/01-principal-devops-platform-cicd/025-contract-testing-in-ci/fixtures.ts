import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline",
    input: {
      provider: {
        queueName: "q",
        quota: 4,
      },
      consumers: {
        billing: {
          queueName: "string",
        },
        checkout: {
          quota: "number",
        },
      },
    },
    expected: [],
  },
  {
    name: "breaking removal",
    input: {
      provider: {
        quota: 4,
      },
      consumers: {
        billing: {
          queueName: "string",
        },
        checkout: {
          quota: "number",
        },
      },
    },
    expected: ["billing:queueName"],
  },
  {
    name: "recovery additive",
    input: {
      provider: {
        queueName: "q",
        quota: 4,
        name: "q",
      },
      consumers: {
        billing: {
          queueName: "string",
        },
        checkout: {
          quota: "number",
        },
      },
    },
    expected: [],
  },
  {
    name: "type mismatch",
    input: {
      provider: {
        queueName: "q",
        quota: "4",
      },
      consumers: {
        billing: {
          queueName: "string",
        },
        checkout: {
          quota: "number",
        },
      },
    },
    expected: ["checkout:quota"],
  },
] satisfies Scenario<Input>[];
