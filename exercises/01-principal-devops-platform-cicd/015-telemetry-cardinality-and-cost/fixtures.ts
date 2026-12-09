import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline",
    input: {
      allowed: ["service", "status"],
      labels: [
        {
          service: "checkout",
          status: "500",
          request_id: "a",
        },
        {
          service: "checkout",
          status: "500",
          request_id: "b",
        },
        {
          service: "billing",
          status: "200",
          request_id: "c",
        },
      ],
      budget: 2,
    },
    expected: {
      raw: 3,
      series: 2,
      withinBudget: true,
    },
  },
  {
    name: "unsafe label",
    input: {
      allowed: ["service", "status", "request_id"],
      labels: [
        {
          service: "checkout",
          status: "500",
          request_id: "a",
        },
        {
          service: "checkout",
          status: "500",
          request_id: "b",
        },
        {
          service: "billing",
          status: "200",
          request_id: "c",
        },
      ],
      budget: 2,
    },
    expected: {
      raw: 3,
      series: 3,
      withinBudget: false,
    },
  },
  {
    name: "recovery",
    input: {
      allowed: ["service", "status"],
      labels: [
        {
          service: "checkout",
          status: "500",
          request_id: "a",
        },
        {
          service: "checkout",
          status: "500",
          request_id: "b",
        },
        {
          service: "billing",
          status: "200",
          request_id: "c",
        },
      ],
      budget: 3,
    },
    expected: {
      raw: 3,
      series: 2,
      withinBudget: true,
    },
  },
  {
    name: "empty observations",
    input: {
      allowed: ["service", "status"],
      labels: [],
      budget: 2,
    },
    expected: {
      raw: 0,
      series: 0,
      withinBudget: true,
    },
  },
] satisfies Scenario<Input>[];
