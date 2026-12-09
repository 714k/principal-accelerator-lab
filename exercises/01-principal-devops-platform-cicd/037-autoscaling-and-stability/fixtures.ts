import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "spike and recovery",
    input: {
      arrivals: [30, 30, 0],
      downstream: 20,
      perWorker: 10,
      maxWorkers: 10,
    },
    expected: [
      {
        workers: 2,
        completed: 20,
        backlog: 10,
      },
      {
        workers: 2,
        completed: 20,
        backlog: 20,
      },
      {
        workers: 2,
        completed: 20,
        backlog: 0,
      },
    ],
  },
  {
    name: "limited workers",
    input: {
      arrivals: [30],
      downstream: 20,
      perWorker: 10,
      maxWorkers: 1,
    },
    expected: [
      {
        workers: 1,
        completed: 10,
        backlog: 20,
      },
    ],
  },
  {
    name: "recovered idle",
    input: {
      arrivals: [0],
      downstream: 20,
      perWorker: 10,
      maxWorkers: 10,
    },
    expected: [
      {
        workers: 0,
        completed: 0,
        backlog: 0,
      },
    ],
  },
  {
    name: "zero downstream invalid",
    input: {
      arrivals: [30, 30, 0],
      downstream: 0,
      perWorker: 10,
      maxWorkers: 10,
    },
    error: "downstream",
  },
] satisfies Scenario<Input>[];
