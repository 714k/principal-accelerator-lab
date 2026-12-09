import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline",
    input: {
      routes: [
        {
          name: "checkout",
          payload: "hello",
          budget: 5,
        },
        {
          name: "billing",
          payload: "ok",
          budget: 3,
        },
      ],
    },
    expected: [
      {
        route: "checkout",
        bytes: 5,
        pass: true,
      },
      {
        route: "billing",
        bytes: 2,
        pass: true,
      },
    ],
  },
  {
    name: "route regression",
    input: {
      routes: [
        {
          name: "checkout",
          payload: "toolarge",
          budget: 5,
        },
      ],
    },
    expected: [
      {
        route: "checkout",
        bytes: 8,
        pass: false,
      },
    ],
  },
  {
    name: "recovery smaller asset",
    input: {
      routes: [
        {
          name: "checkout",
          payload: "ok",
          budget: 5,
        },
      ],
    },
    expected: [
      {
        route: "checkout",
        bytes: 2,
        pass: true,
      },
    ],
  },
  {
    name: "multibyte boundary",
    input: {
      routes: [
        {
          name: "billing",
          payload: "£",
          budget: 1,
        },
      ],
    },
    expected: [
      {
        route: "billing",
        bytes: 2,
        pass: false,
      },
    ],
  },
] satisfies Scenario<Input>[];
