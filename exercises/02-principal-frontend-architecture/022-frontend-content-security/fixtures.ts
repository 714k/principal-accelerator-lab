import type { Input } from "./lab.ts";
import type { Scenario } from "../../shared/scenarios.ts";

export const scenarios = [
  {
    name: "baseline nonce",
    input: {
      nonce: "local-fixture-123",
      scriptNonce: "local-fixture-123",
      inline: true,
    },
    expected: {
      header:
        "default-src 'none'; script-src 'nonce-local-fixture-123'; object-src 'none'; base-uri 'none'",
      modeledAllowed: true,
    },
  },
  {
    name: "injected untrusted script",
    input: {
      nonce: "local-fixture-123",
      scriptNonce: null,
      inline: true,
    },
    expected: {
      header:
        "default-src 'none'; script-src 'nonce-local-fixture-123'; object-src 'none'; base-uri 'none'",
      modeledAllowed: false,
    },
  },
  {
    name: "recovery trusted script",
    input: {
      nonce: "local-fixture-123",
      scriptNonce: "local-fixture-123",
      inline: true,
    },
    expected: {
      header:
        "default-src 'none'; script-src 'nonce-local-fixture-123'; object-src 'none'; base-uri 'none'",
      modeledAllowed: true,
    },
  },
  {
    name: "header injection",
    input: {
      nonce: "x'; unsafe-inline",
      scriptNonce: "local-fixture-123",
      inline: true,
    },
    error: "Invalid nonce",
  },
] satisfies Scenario<Input>[];
