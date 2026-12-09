import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "fallback recovery point",
    input: {
      now: 100,
      maxAge: 30,
      backups: [
        {
          id: "old",
          at: 80,
          records: ["a"],
          corrupt: false,
        },
        {
          id: "new",
          at: 90,
          records: ["a", "b"],
          corrupt: true,
        },
      ],
    },
    expected: {
      id: "old",
      records: ["a"],
      age: 20,
    },
  },
  {
    name: "no usable point",
    input: {
      now: 100,
      maxAge: 5,
      backups: [
        {
          id: "old",
          at: 80,
          records: ["a"],
          corrupt: false,
        },
        {
          id: "new",
          at: 90,
          records: ["a", "b"],
          corrupt: true,
        },
      ],
    },
    expected: null,
  },
  {
    name: "recovery new verified",
    input: {
      now: 100,
      maxAge: 30,
      backups: [
        {
          id: "new",
          at: 90,
          records: ["a", "b"],
          corrupt: false,
        },
      ],
    },
    expected: {
      id: "new",
      records: ["a", "b"],
      age: 10,
    },
  },
  {
    name: "freshness boundary",
    input: {
      now: 100,
      maxAge: 20,
      backups: [
        {
          id: "old",
          at: 80,
          records: ["a"],
          corrupt: false,
        },
        {
          id: "new",
          at: 90,
          records: ["a", "b"],
          corrupt: true,
        },
      ],
    },
    expected: {
      id: "old",
      records: ["a"],
      age: 20,
    },
  },
] satisfies Scenario<Input>[];
