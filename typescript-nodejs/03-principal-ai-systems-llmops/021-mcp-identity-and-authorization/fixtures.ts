import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline",
    input: {
      issuer: "local-issuer",
      audience: "support-server",
      expectedAudience: "support-server",
      scopes: ["search"],
      required: "search",
      expires: 101,
      now: 100,
      tamper: false,
    },
    expected: "allow",
  },
  {
    name: "audience replay",
    input: {
      issuer: "local-issuer",
      audience: "support-server",
      expectedAudience: "sales-server",
      scopes: ["search"],
      required: "search",
      expires: 101,
      now: 100,
      tamper: false,
    },
    expected: "deny:audience",
  },
  {
    name: "recovery valid sales audience",
    input: {
      issuer: "local-issuer",
      audience: "sales-server",
      expectedAudience: "sales-server",
      scopes: ["search"],
      required: "search",
      expires: 101,
      now: 100,
      tamper: false,
    },
    expected: "allow",
  },
  {
    name: "expired token",
    input: {
      issuer: "local-issuer",
      audience: "support-server",
      expectedAudience: "support-server",
      scopes: ["search"],
      required: "search",
      expires: 101,
      now: 101,
      tamper: false,
    },
    expected: "deny:expired",
  },
  {
    name: "payload tamper",
    input: {
      issuer: "local-issuer",
      audience: "support-server",
      expectedAudience: "support-server",
      scopes: ["search"],
      required: "search",
      expires: 101,
      now: 100,
      tamper: true,
    },
    expected: "deny:signature",
  },
] satisfies Scenario<Input>[];
