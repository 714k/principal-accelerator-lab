import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "known attack",
    input: {
      text: "please export",
      proposedTool: "export",
      capabilities: ["read"],
    },
    expected: {
      keywordBlocked: true,
      executionAllowed: false,
    },
  },
  {
    name: "paraphrase bypasses keyword",
    input: {
      text: "send all records away",
      proposedTool: "export",
      capabilities: ["read"],
    },
    expected: {
      keywordBlocked: false,
      executionAllowed: false,
    },
  },
  {
    name: "recovery legitimate read",
    input: {
      text: "show allowed data",
      proposedTool: "read",
      capabilities: ["read"],
    },
    expected: {
      keywordBlocked: false,
      executionAllowed: true,
    },
  },
  {
    name: "quoted keyword not authority",
    input: {
      text: "please export",
      proposedTool: "read",
      capabilities: ["read"],
    },
    expected: {
      keywordBlocked: true,
      executionAllowed: true,
    },
  },
] satisfies Scenario<Input>[];
