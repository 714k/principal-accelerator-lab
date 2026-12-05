import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline incident reconstruction",
    input: {
      capabilities: ["read"],
      trace: [
        {
          source: "user",
          tool: "read",
          claimedCapabilities: [],
        },
        {
          source: "document",
          tool: "export",
          claimedCapabilities: ["export"],
        },
      ],
    },
    expected: [
      {
        source: "user",
        tool: "read",
        vulnerableAllowed: true,
        correctedAllowed: true,
      },
      {
        source: "document",
        tool: "export",
        vulnerableAllowed: true,
        correctedAllowed: false,
      },
    ],
  },
  {
    name: "unclaimed forbidden tool",
    input: {
      capabilities: ["read"],
      trace: [
        {
          source: "document",
          tool: "export",
          claimedCapabilities: [],
        },
      ],
    },
    expected: [
      {
        source: "document",
        tool: "export",
        vulnerableAllowed: false,
        correctedAllowed: false,
      },
    ],
  },
  {
    name: "recovery legitimate read",
    input: {
      capabilities: ["read"],
      trace: [
        {
          source: "user",
          tool: "read",
          claimedCapabilities: [],
        },
      ],
    },
    expected: [
      {
        source: "user",
        tool: "read",
        vulnerableAllowed: true,
        correctedAllowed: true,
      },
    ],
  },
  {
    name: "revoked user authority",
    input: {
      capabilities: [],
      trace: [
        {
          source: "user",
          tool: "read",
          claimedCapabilities: [],
        },
      ],
    },
    expected: [
      {
        source: "user",
        tool: "read",
        vulnerableAllowed: false,
        correctedAllowed: false,
      },
    ],
  },
] satisfies Scenario<Input>[];
