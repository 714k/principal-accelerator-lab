import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline selection",
    input: {
      requiredBase: "sha256:new",
      images: [
        {
          service: "checkout",
          base: "sha256:old",
          uid: 1000,
        },
        {
          service: "billing",
          base: "sha256:new",
          uid: 1000,
        },
      ],
    },
    expected: {
      rebuild: ["checkout"],
      blocked: [],
    },
  },
  {
    name: "root runtime",
    input: {
      requiredBase: "sha256:new",
      images: [
        {
          service: "billing",
          base: "sha256:new",
          uid: 0,
        },
      ],
    },
    expected: {
      rebuild: [],
      blocked: ["billing"],
    },
  },
  {
    name: "recovery rebuilt",
    input: {
      requiredBase: "sha256:old",
      images: [
        {
          service: "checkout",
          base: "sha256:old",
          uid: 1000,
        },
      ],
    },
    expected: {
      rebuild: [],
      blocked: [],
    },
  },
  {
    name: "no consumers",
    input: {
      requiredBase: "sha256:new",
      images: [],
    },
    expected: {
      rebuild: [],
      blocked: [],
    },
  },
] satisfies Scenario<Input>[];
