import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline supported",
    input: {
      claims: [
        {
          fact: "refundDays",
          value: "30",
          citation: "doc-a",
        },
      ],
      evidence: {
        "doc-a": {
          refundDays: "30",
        },
      },
    },
    expected: [
      {
        fact: "refundDays",
        status: "supported",
      },
    ],
  },
  {
    name: "real citation wrong claim",
    input: {
      claims: [
        {
          fact: "refundDays",
          value: "14",
          citation: "doc-a",
        },
      ],
      evidence: {
        "doc-a": {
          refundDays: "30",
        },
      },
    },
    expected: [
      {
        fact: "refundDays",
        status: "unsupported",
      },
    ],
  },
  {
    name: "recovery corrected claim",
    input: {
      claims: [
        {
          fact: "refundDays",
          value: "30",
          citation: "doc-a",
        },
      ],
      evidence: {
        "doc-a": {
          refundDays: "30",
        },
      },
    },
    expected: [
      {
        fact: "refundDays",
        status: "supported",
      },
    ],
  },
  {
    name: "missing source",
    input: {
      claims: [
        {
          fact: "refundDays",
          value: "30",
          citation: "doc-a",
        },
      ],
      evidence: {},
    },
    expected: [
      {
        fact: "refundDays",
        status: "missing-citation",
      },
    ],
  },
] satisfies Scenario<Input>[];
