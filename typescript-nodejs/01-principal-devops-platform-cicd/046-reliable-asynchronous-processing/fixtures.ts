import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "duplicate baseline",
    input: {
      events: [
        {
          id: "a",
          service: "checkout",
          sequence: 1,
          delta: 5,
        },
        {
          id: "a",
          service: "checkout",
          sequence: 1,
          delta: 5,
        },
        {
          id: "b",
          service: "billing",
          sequence: 1,
          delta: 3,
        },
      ],
    },
    expected: {
      state: {
        checkout: {
          sequence: 1,
          value: 5,
        },
        billing: {
          sequence: 1,
          value: 3,
        },
      },
      quarantine: [],
    },
  },
  {
    name: "out of order",
    input: {
      events: [
        {
          id: "c",
          service: "checkout",
          sequence: 2,
          delta: 2,
        },
      ],
    },
    expected: {
      state: {},
      quarantine: ["c:gap"],
    },
  },
  {
    name: "recovery replay in order",
    input: {
      events: [
        {
          id: "a",
          service: "checkout",
          sequence: 1,
          delta: 5,
        },
        {
          id: "c",
          service: "checkout",
          sequence: 2,
          delta: 2,
        },
      ],
    },
    expected: {
      state: {
        checkout: {
          sequence: 2,
          value: 7,
        },
      },
      quarantine: [],
    },
  },
  {
    name: "conflicting retry",
    input: {
      events: [
        {
          id: "a",
          service: "checkout",
          sequence: 1,
          delta: 5,
        },
        {
          id: "a",
          service: "checkout",
          sequence: 1,
          delta: 6,
        },
      ],
    },
    expected: {
      state: {
        checkout: {
          sequence: 1,
          value: 5,
        },
      },
      quarantine: ["a:conflict"],
    },
  },
] satisfies Scenario<Input>[];
