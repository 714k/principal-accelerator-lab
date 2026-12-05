import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline first batch",
    input: {
      rows: [
        {
          id: 1,
          name: "A",
          display: null,
        },
        {
          id: 2,
          name: "B",
          display: null,
        },
      ],
      batch: 1,
      legacyReaders: 1,
      contract: false,
    },
    expected: {
      rows: [
        {
          id: 1,
          name: "A",
          display: "A",
        },
        {
          id: 2,
          name: "B",
          display: null,
        },
      ],
      pending: 1,
      contracted: false,
    },
  },
  {
    name: "premature contraction",
    input: {
      rows: [
        {
          id: 1,
          name: "A",
          display: null,
        },
        {
          id: 2,
          name: "B",
          display: null,
        },
      ],
      batch: 1,
      legacyReaders: 1,
      contract: true,
    },
    error: "Unsafe",
  },
  {
    name: "recovery complete",
    input: {
      rows: [
        {
          id: 1,
          name: "A",
          display: null,
        },
        {
          id: 2,
          name: "B",
          display: null,
        },
      ],
      batch: 2,
      legacyReaders: 0,
      contract: true,
    },
    expected: {
      rows: [
        {
          id: 1,
          name: "A",
          display: "A",
        },
        {
          id: 2,
          name: "B",
          display: "B",
        },
      ],
      pending: 0,
      contracted: true,
    },
  },
  {
    name: "invalid chunk size",
    input: {
      rows: [
        {
          id: 1,
          name: "A",
          display: null,
        },
        {
          id: 2,
          name: "B",
          display: null,
        },
      ],
      batch: 0,
      legacyReaders: 1,
      contract: false,
    },
    error: "batch",
  },
] satisfies Scenario<Input>[];
