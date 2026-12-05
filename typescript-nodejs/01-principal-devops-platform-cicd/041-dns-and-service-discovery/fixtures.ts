import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "before TTL",
    input: {
      cachedAddress: "old",
      cachedAt: 0,
      ttl: 5,
      now: 4,
      authoritative: "new",
      connection: "old",
    },
    expected: {
      address: "old",
      refresh: false,
      reconnect: false,
    },
  },
  {
    name: "retired connection at TTL",
    input: {
      cachedAddress: "old",
      cachedAt: 0,
      ttl: 5,
      now: 5,
      authoritative: "new",
      connection: "old",
    },
    expected: {
      address: "new",
      refresh: true,
      reconnect: true,
    },
  },
  {
    name: "recovered connection",
    input: {
      cachedAddress: "old",
      cachedAt: 0,
      ttl: 5,
      now: 5,
      authoritative: "new",
      connection: "new",
    },
    expected: {
      address: "new",
      refresh: true,
      reconnect: false,
    },
  },
  {
    name: "clock regression",
    input: {
      cachedAddress: "old",
      cachedAt: 10,
      ttl: 5,
      now: 4,
      authoritative: "new",
      connection: "old",
    },
    expected: {
      address: "new",
      refresh: true,
      reconnect: true,
    },
  },
] satisfies Scenario<Input>[];
