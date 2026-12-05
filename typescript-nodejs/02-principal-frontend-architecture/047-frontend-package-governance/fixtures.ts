import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline",
    input: {
      private: true,
      registry: "internal",
      version: "2.1.0",
      approved: ["2.1.0"],
      consumers: {
        checkout: "2.1.0",
        billing: "2.1.0",
      },
    },
    expected: {
      allowed: true,
      reasons: [],
    },
  },
  {
    name: "public target mistake",
    input: {
      private: true,
      registry: "public",
      version: "2.1.0",
      approved: ["2.1.0"],
      consumers: {
        checkout: "2.1.0",
        billing: "2.1.0",
      },
    },
    expected: {
      allowed: false,
      reasons: ["private-package-public-target"],
    },
  },
  {
    name: "recovery approved target",
    input: {
      private: true,
      registry: "internal",
      version: "2.1.0",
      approved: ["2.1.0"],
      consumers: {
        checkout: "2.1.0",
        billing: "2.1.0",
      },
    },
    expected: {
      allowed: true,
      reasons: [],
    },
  },
  {
    name: "rejected consumer resolution",
    input: {
      private: true,
      registry: "internal",
      version: "2.1.0",
      approved: ["2.1.0"],
      consumers: {
        billing: "1.0.0",
      },
    },
    expected: {
      allowed: false,
      reasons: ["billing:unapproved-resolution"],
    },
  },
] satisfies Scenario<Input>[];
