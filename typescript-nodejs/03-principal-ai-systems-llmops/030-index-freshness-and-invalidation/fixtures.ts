import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline cascade invalidation",
    input: {
      index: ["a", "b"],
      cache: [
        {
          key: "answer-a",
          sources: ["a"],
        },
        {
          key: "answer-b",
          sources: ["b"],
        },
        {
          key: "combined",
          sources: ["a", "b"],
        },
      ],
      deleted: ["a"],
    },
    expected: {
      index: ["b"],
      cache: ["answer-b"],
      invalidated: ["answer-a", "combined"],
    },
  },
  {
    name: "all sources revoked",
    input: {
      index: ["a", "b"],
      cache: [
        {
          key: "answer-a",
          sources: ["a"],
        },
        {
          key: "answer-b",
          sources: ["b"],
        },
        {
          key: "combined",
          sources: ["a", "b"],
        },
      ],
      deleted: ["a", "b"],
    },
    expected: {
      index: [],
      cache: [],
      invalidated: ["answer-a", "answer-b", "combined"],
    },
  },
  {
    name: "recovery unaffected source",
    input: {
      index: ["a", "b"],
      cache: [
        {
          key: "answer-a",
          sources: ["a"],
        },
        {
          key: "answer-b",
          sources: ["b"],
        },
        {
          key: "combined",
          sources: ["a", "b"],
        },
      ],
      deleted: [],
    },
    expected: {
      index: ["a", "b"],
      cache: ["answer-a", "answer-b", "combined"],
      invalidated: [],
    },
  },
  {
    name: "idempotent tombstone",
    input: {
      index: ["a", "b"],
      cache: [
        {
          key: "answer-a",
          sources: ["a"],
        },
        {
          key: "answer-b",
          sources: ["b"],
        },
        {
          key: "combined",
          sources: ["a", "b"],
        },
      ],
      deleted: ["a", "a"],
    },
    expected: {
      index: ["b"],
      cache: ["answer-b"],
      invalidated: ["answer-a", "combined"],
    },
  },
] satisfies Scenario<Input>[];
