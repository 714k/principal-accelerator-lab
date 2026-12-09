import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline tenant isolation",
    input: {
      requests: [
        {
          team: "support",
          permissions: ["private", "public"],
          revision: 1,
          query: "refund",
          answer: "support answer",
        },
        {
          team: "sales",
          permissions: ["public"],
          revision: 1,
          query: "refund",
          answer: "sales answer",
        },
      ],
    },
    expected: [
      {
        hit: false,
        answer: "support answer",
      },
      {
        hit: false,
        answer: "sales answer",
      },
    ],
  },
  {
    name: "permission downgrade miss",
    input: {
      requests: [
        {
          team: "support",
          permissions: ["private", "public"],
          revision: 1,
          query: "refund",
          answer: "support answer",
        },
        {
          team: "support",
          permissions: ["public"],
          revision: 1,
          query: "refund",
          answer: "public answer",
        },
      ],
    },
    expected: [
      {
        hit: false,
        answer: "support answer",
      },
      {
        hit: false,
        answer: "public answer",
      },
    ],
  },
  {
    name: "recovery safe hit",
    input: {
      requests: [
        {
          team: "support",
          permissions: ["private", "public"],
          revision: 1,
          query: "refund",
          answer: "support answer",
        },
        {
          team: "support",
          permissions: ["public", "private"],
          revision: 1,
          query: "refund",
          answer: "unused",
        },
      ],
    },
    expected: [
      {
        hit: false,
        answer: "support answer",
      },
      {
        hit: true,
        answer: "support answer",
      },
    ],
  },
  {
    name: "revision invalidation",
    input: {
      requests: [
        {
          team: "sales",
          permissions: ["public"],
          revision: 1,
          query: "refund",
          answer: "sales answer",
        },
        {
          team: "sales",
          permissions: ["public"],
          revision: 2,
          query: "refund",
          answer: "fresh",
        },
      ],
    },
    expected: [
      {
        hit: false,
        answer: "sales answer",
      },
      {
        hit: false,
        answer: "fresh",
      },
    ],
  },
] satisfies Scenario<Input>[];
