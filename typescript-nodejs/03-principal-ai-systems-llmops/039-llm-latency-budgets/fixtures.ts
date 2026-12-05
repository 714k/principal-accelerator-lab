import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline primary",
    input: {
      budget: 100,
      required: "private",
      routes: [
        {
          name: "primary",
          retrieval: 10,
          ttft: 20,
          tool: 10,
          capabilities: ["private"],
        },
        {
          name: "alternate",
          retrieval: 10,
          ttft: 10,
          tool: 10,
          capabilities: ["private"],
        },
      ],
    },
    expected: {
      route: "primary",
      total: 40,
    },
  },
  {
    name: "primary latency spike",
    input: {
      budget: 100,
      required: "private",
      routes: [
        {
          name: "primary",
          retrieval: 10,
          ttft: 200,
          tool: 10,
          capabilities: ["private"],
        },
        {
          name: "alternate",
          retrieval: 10,
          ttft: 10,
          tool: 10,
          capabilities: ["private"],
        },
      ],
    },
    expected: {
      route: "alternate",
      total: 30,
    },
  },
  {
    name: "recovery primary healthy",
    input: {
      budget: 100,
      required: "private",
      routes: [
        {
          name: "primary",
          retrieval: 10,
          ttft: 20,
          tool: 10,
          capabilities: ["private"],
        },
        {
          name: "alternate",
          retrieval: 10,
          ttft: 10,
          tool: 10,
          capabilities: ["private"],
        },
      ],
    },
    expected: {
      route: "primary",
      total: 40,
    },
  },
  {
    name: "no compliant route",
    input: {
      budget: 100,
      required: "restricted",
      routes: [
        {
          name: "primary",
          retrieval: 10,
          ttft: 20,
          tool: 10,
          capabilities: ["private"],
        },
        {
          name: "alternate",
          retrieval: 10,
          ttft: 10,
          tool: 10,
          capabilities: ["private"],
        },
      ],
    },
    expected: {
      route: null,
      total: null,
    },
  },
] satisfies Scenario<Input>[];
