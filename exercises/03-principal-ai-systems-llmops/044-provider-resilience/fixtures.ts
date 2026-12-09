import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline fallback",
    input: {
      required: ["tools", "private"],
      providers: [
        {
          name: "primary",
          quota: 0,
          capabilities: ["tools", "private"],
        },
        {
          name: "alternate",
          quota: 10,
          capabilities: ["tools", "private"],
        },
      ],
    },
    expected: {
      route: "alternate",
      state: "available",
    },
  },
  {
    name: "alternate lacks tools",
    input: {
      required: ["tools", "private"],
      providers: [
        {
          name: "primary",
          quota: 0,
          capabilities: ["tools", "private"],
        },
        {
          name: "alternate",
          quota: 10,
          capabilities: ["private"],
        },
      ],
    },
    expected: {
      route: null,
      state: "degraded",
    },
  },
  {
    name: "primary recovery",
    input: {
      required: ["tools", "private"],
      providers: [
        {
          name: "primary",
          quota: 5,
          capabilities: ["tools", "private"],
        },
        {
          name: "alternate",
          quota: 10,
          capabilities: ["tools", "private"],
        },
      ],
    },
    expected: {
      route: "primary",
      state: "available",
    },
  },
  {
    name: "no providers",
    input: {
      required: ["tools", "private"],
      providers: [],
    },
    expected: {
      route: null,
      state: "degraded",
    },
  },
] satisfies Scenario<Input>[];
