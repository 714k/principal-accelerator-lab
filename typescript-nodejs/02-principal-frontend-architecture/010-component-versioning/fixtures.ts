import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline bridge",
    input: {
      version: "bridge",
      clicks: 2,
    },
    expected: {
      saves: 2,
      compatible: true,
    },
  },
  {
    name: "behavioral regression",
    input: {
      version: "broken-v2",
      clicks: 2,
    },
    expected: {
      saves: 4,
      compatible: false,
    },
  },
  {
    name: "recovery rollback",
    input: {
      version: "v1",
      clicks: 2,
    },
    expected: {
      saves: 2,
      compatible: true,
    },
  },
  {
    name: "no interaction",
    input: {
      version: "bridge",
      clicks: 0,
    },
    expected: {
      saves: 0,
      compatible: true,
    },
  },
] satisfies Scenario<Input>[];
