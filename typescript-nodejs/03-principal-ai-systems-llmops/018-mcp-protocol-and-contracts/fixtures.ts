import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline contract",
    input: {
      request: {
        jsonrpc: "2.0",
        id: 1,
        method: "tools/call",
        params: {
          name: "search",
          arguments: {
            query: "refund",
          },
        },
      },
      version: 1,
    },
    expected: "accepted",
  },
  {
    name: "server breaking rename",
    input: {
      request: {
        jsonrpc: "2.0",
        id: 1,
        method: "tools/call",
        params: {
          name: "search",
          arguments: {
            query: "refund",
          },
        },
      },
      version: 2,
    },
    expected: "reject:arguments",
  },
  {
    name: "recovery migrated request",
    input: {
      request: {
        jsonrpc: "2.0",
        id: 1,
        method: "tools/call",
        params: {
          name: "search",
          arguments: {
            text: "refund",
          },
        },
      },
      version: 2,
    },
    expected: "accepted",
  },
  {
    name: "invalid envelope",
    input: {
      request: {
        method: "tools/call",
      },
      version: 1,
    },
    expected: "reject:envelope",
  },
] satisfies Scenario<Input>[];
