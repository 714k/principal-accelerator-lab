import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline public tool",
    input: {
      trusted: ["support-server", "sales-server"],
      scopes: ["public"],
      tools: [
        {
          server: "support-server",
          name: "search",
          scope: "private",
        },
        {
          server: "sales-server",
          name: "search",
          scope: "public",
        },
      ],
    },
    expected: [
      {
        identity: '["sales-server","search"]',
        scope: "public",
      },
    ],
  },
  {
    name: "untrusted discovery",
    input: {
      trusted: [],
      scopes: ["public"],
      tools: [
        {
          server: "support-server",
          name: "search",
          scope: "private",
        },
        {
          server: "sales-server",
          name: "search",
          scope: "public",
        },
      ],
    },
    expected: [],
  },
  {
    name: "recovery private authorized scope",
    input: {
      trusted: ["support-server", "sales-server"],
      scopes: ["private"],
      tools: [
        {
          server: "support-server",
          name: "search",
          scope: "private",
        },
        {
          server: "sales-server",
          name: "search",
          scope: "public",
        },
      ],
    },
    expected: [
      {
        identity: '["support-server","search"]',
        scope: "private",
      },
    ],
  },
  {
    name: "no scopes",
    input: {
      trusted: ["support-server", "sales-server"],
      scopes: [],
      tools: [
        {
          server: "support-server",
          name: "search",
          scope: "private",
        },
        {
          server: "sales-server",
          name: "search",
          scope: "public",
        },
      ],
    },
    expected: [],
  },
] satisfies Scenario<Input>[];
