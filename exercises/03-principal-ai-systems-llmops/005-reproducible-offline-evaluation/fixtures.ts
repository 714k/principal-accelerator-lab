import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline reproducible ordering",
    input: {
      dataset: [
        {
          id: "a",
          label: "yes",
        },
        {
          id: "b",
          label: "no",
        },
      ],
      comparison: [
        {
          id: "b",
          label: "no",
        },
        {
          id: "a",
          label: "yes",
        },
      ],
      outputs: {
        a: "yes",
        b: "no",
      },
    },
    expected: {
      correct: 2,
      total: 2,
      accuracy: 1,
    },
  },
  {
    name: "mutable label",
    input: {
      dataset: [
        {
          id: "a",
          label: "yes",
        },
        {
          id: "b",
          label: "no",
        },
      ],
      comparison: [
        {
          id: "a",
          label: "no",
        },
        {
          id: "b",
          label: "no",
        },
      ],
      outputs: {
        a: "yes",
        b: "no",
      },
    },
    error: "Dataset drift",
  },
  {
    name: "recovery candidate comparison",
    input: {
      dataset: [
        {
          id: "a",
          label: "yes",
        },
        {
          id: "b",
          label: "no",
        },
      ],
      comparison: [
        {
          id: "b",
          label: "no",
        },
        {
          id: "a",
          label: "yes",
        },
      ],
      outputs: {
        a: "yes",
        b: "yes",
      },
    },
    expected: {
      correct: 1,
      total: 2,
      accuracy: 0.5,
    },
  },
  {
    name: "empty dataset",
    input: {
      dataset: [],
      comparison: [],
      outputs: {
        a: "yes",
        b: "no",
      },
    },
    error: "Invalid dataset",
  },
] satisfies Scenario<Input>[];
